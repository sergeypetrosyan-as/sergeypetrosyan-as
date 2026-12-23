// Mission 6 — Radiotherapy. Four stages share the origin; only one is visible at a time.
// Stage A ("photon"): one DNA helix standing at the origin, a beam crossing it along +X at y ≈ 0.3,
//   water molecules at (-1.35, 0.9, 0.7). Camera ≈ (0.6, 0.8, 11).
// Stage R ("repair"): two helices at x = ∓2.4, y ≈ -1.6 (healthy / tumour), their cells above at y = 2.5. Camera ≈ (-0.9, 1.4, 17).
// Stage B ("fractions", "oxygen"): a tumour clump (r ≈ 2) wrapped in healthy tissue (r ≈ 4.7); the beam runs
//   along X through the middle (radius 2.4). Camera ≈ (0, 1.6, 15.5).
// Stage C ("plan"): a body cross-section in the XY plane, see m6-planview.ts. Camera ≈ (-0.7, 0.5, 19).
import * as THREE from 'three';
import type { LabelHandle, MissionFactory, Step } from './types.ts';
import { addLabLights, PropBag } from './kit.ts';
import { Tissue } from './m5-tissue.ts';
import { PLAN, SUGGESTED_PLAN } from './m6-plan.ts';
import { makePlanView } from './m6-planview.ts';
import { makeCell } from '../bio/cells.ts';
import { makeBeam, makeDna, makeMotes, makeProtein, type Dna, type Prop } from '../bio/molecules.ts';
import { makeAmbientMotes, makeBackdrop, makeMatrixFibers } from '../bio/environment.ts';
import { glowTexture, organicMaterial } from '../bio/common.ts';
import { Rng, clamp01, damp, smooth, span } from '../core/util.ts';
import { formatNumber } from '../i18n.ts';

interface Brk { id: number; f: number; type: 'single' | 'double'; k: number; state: 'open' | 'fixing' | 'failed' }
interface Enzyme { prop: Prop; home: THREE.Vector3; target: Brk | null; t: number }

// Fractionation model (arbitrary units; a linear-quadratic survival rule per fraction, the standard
// textbook simplification). A cell survives one fraction of size d with probability exp(-(a·d + b·d²)).
// Tumour cells: mostly "linear" damage (a large). Healthy late-reacting tissue: small a, relatively large b,
// which is the model's way of saying it repairs well between small fractions but not after one huge dose.
// Expected outcome, total 16: one dose → tumour ≈ 0 left, healthy in the beam ≈ 4 % left;
// eight fractions of 2 → tumour ≈ 0 left, healthy in the beam ≈ 54 % left.
// Hypoxic cells feel a third of the dose (oxygen enhancement), so about one in ten survives the course.
const LQ = { aT: 0.4, bT: 0.04, aH: 0.015, bH: 0.012, total: 16, fractions: 8, hypoxicFactor: 3 } as const;
const BEAM_R = 2.4;
const SLOTS = [0.5, 0.28, 0.72, 0.4, 0.15, 0.85, 0.6, 0.21, 0.79, 0.34, 0.66, 0.92, 0.08];
// Most X-ray damage to DNA is indirect (through water radicals); single-strand breaks far outnumber double ones.
const PULSES: readonly { type: 'single' | 'double'; direct: boolean }[] = [
  { type: 'single', direct: false }, { type: 'single', direct: false }, { type: 'double', direct: false },
  { type: 'single', direct: true }, { type: 'single', direct: false }, { type: 'double', direct: true }, { type: 'single', direct: false },
];

export const createM6: MissionFactory = (ctx) => {
  const low = ctx.quality === 'low';
  const group = new THREE.Group();
  const bag = new PropBag();
  const fmt = (v: number): string => formatNumber(Math.round(v));
  const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
  const _v = new THREE.Vector3(), _w = new THREE.Vector3();
  const loose: { dispose(): void }[] = [];

  // ───────── environment
  const background = new THREE.Color(0x04080d);
  const backdrop = bag.add(makeBackdrop({ top: 0x0c2a3c, bottom: 0x02060a, glow: 0x1a5068 }));
  const ambient = bag.add(makeAmbientMotes({ count: low ? 140 : 300, radius: 16, seed: 6 }));
  const fibres = bag.add(makeMatrixFibers({ radius: 17, count: low ? 40 : 80, color: 0x5f8fa8, seed: 6 }));
  fibres.group.position.set(0, 0, -10);
  group.add(backdrop.group, ambient.group, fibres.group);
  addLabLights(group, { keyColor: 0xe0f4ff, rimColor: 0x8fd0ff, ambientColor: 0x5fa8c8, ambient: 0.8 });
  const lamp = new THREE.PointLight(0xbfe8ff, 12, 16, 2);
  lamp.position.set(1, 3, 5);
  group.add(lamp);

  const stageA = new THREE.Group(), stageR = new THREE.Group(), stageB = new THREE.Group(), stageC = new THREE.Group();
  group.add(stageA, stageR, stageB, stageC);
  const motes = bag.add(makeMotes({ max: low ? 250 : 500, size: 0.1 }));
  group.add(motes.group);

  // One beam prop, re-aimed for each stage. It always runs along +X.
  const beam = bag.add(makeBeam({ length: 19, width: 1.5, color: 0x9fd4ff }));
  beam.group.rotation.y = Math.PI / 2;
  group.add(beam.group);
  const beamState = { idle: 0, level: 0 };
  function aimBeam(from: THREE.Vector3, width: number, idle: number): void {
    beam.group.visible = true; beam.group.position.copy(from); beam.setWidth(width);
    beamState.idle = idle; beamState.level = idle;
  }
  const kickBeam = (k = 1): void => { beamState.level = Math.max(beamState.level, k); };

  // ───────── stage A: photon meets DNA
  const dnaMain = bag.add(makeDna({ radius: 0.5, length: 6.6, seed: 6 }));
  dnaMain.group.rotation.z = 0.12;
  stageA.add(dnaMain.group);
  const mainBreaks: Brk[] = [];
  const breakWorld = (dna: Dna, f: number, out: THREE.Vector3): THREE.Vector3 => dna.group.localToWorld(dna.pointAt(f, out));

  // Water: a few molecules beside the helix, in the beam path.
  const WATER = V(-1.35, 0.9, 0.7);
  const water = new THREE.Group();
  water.position.copy(WATER);
  {
    const N = 6, r = new Rng(61), m = new THREE.Matrix4();
    const oxy = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.13, 2), organicMaterial({ color: 0xd9584c, rimStrength: 0.5, roughness: 0.35, clearcoat: 0.6 }), N);
    const hyd = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.08, 2), organicMaterial({ color: 0xe8eef5, rimStrength: 0.4, roughness: 0.35, clearcoat: 0.6 }), N * 2);
    for (let i = 0; i < N; i++) {
      const c = V(r.range(-0.55, 0.55), r.range(-0.45, 0.45), r.range(-0.4, 0.4)), a = r.range(0, Math.PI * 2);
      oxy.setMatrixAt(i, m.makeTranslation(c.x, c.y, c.z));
      // The two hydrogens sit about 104° apart.
      for (let h = 0; h < 2; h++) { const b = a + (h ? 0.91 : -0.91); hyd.setMatrixAt(i * 2 + h, m.makeTranslation(c.x + Math.cos(b) * 0.15, c.y + Math.sin(b) * 0.15, c.z)); }
    }
    water.add(oxy, hyd);
  }
  stageA.add(water);
  const waterGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0x9fe8ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  waterGlow.scale.setScalar(2.4); waterGlow.raycast = () => undefined;
  water.add(waterGlow);

  // The travelling radical.
  const radical = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff0a0 }));
  const radicalGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd060, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 }));
  radicalGlow.scale.setScalar(0.9); radicalGlow.raycast = () => undefined;
  radical.add(radicalGlow); radical.raycast = () => undefined; radical.visible = false;
  stageA.add(radical);

  // Invisible pick targets: the beam upstream of the helix, and the newest break of each kind.
  const pickMat = new THREE.MeshBasicMaterial({ visible: false });
  const beamPick = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 4.2, 10), pickMat);
  beamPick.rotation.z = Math.PI / 2; beamPick.position.set(-5.4, 0.3, 0.2);
  const breakPickGeo = new THREE.SphereGeometry(0.8, 10, 8);
  const ssbPick = new THREE.Mesh(breakPickGeo, pickMat), dsbPick = new THREE.Mesh(breakPickGeo, pickMat);
  ssbPick.visible = dsbPick.visible = false;
  stageA.add(beamPick);
  dnaMain.group.add(ssbPick, dsbPick);
  loose.push(pickMat, beamPick.geometry, breakPickGeo);
  function syncPicks(): void {
    for (const [type, pick] of [['single', ssbPick], ['double', dsbPick]] as const) {
      const b = [...mainBreaks].reverse().find((x) => x.type === type);
      pick.visible = !!b;
      if (b) dnaMain.pointAt(b.f, pick.position);
    }
  }

  const enz1: Enzyme = { prop: bag.add(makeProtein({ radius: 0.42, seed: 8, color: 0x5fc79a, lobes: 6 })), home: V(1.7, -2.3, 0.8), target: null, t: 0 };
  enz1.prop.group.position.copy(enz1.home);
  stageA.add(enz1.prop.group);

  const shot = { pulses: 0, busy: false, wait: 0, f: 0, type: 'single' as 'single' | 'double', direct: false, fly: 0, saidDirect: false, saidIndirect: false };
  const radFrom = new THREE.Vector3(), radTo = new THREE.Vector3();
  function firePulse(): void {
    if (shot.busy) return;
    const spec = PULSES[shot.pulses % PULSES.length]!;
    shot.pulses++; shot.busy = true;
    shot.type = spec.type === 'double' && mainBreaks.filter((b) => b.type === 'double').length >= 3 ? 'single' : spec.type;
    shot.direct = spec.direct;
    let slot = SLOTS.find((s) => mainBreaks.every((b) => Math.abs(b.f - s) > 0.05));
    if (slot === undefined) {
      // The helix is full: the oldest single-strand break counts as repaired to make room.
      const old = mainBreaks.find((b) => b.type === 'single' && b !== enz1.target) ?? mainBreaks[0]!;
      dnaMain.repair(old.id, 1); mainBreaks.splice(mainBreaks.indexOf(old), 1);
      if (enz1.target === old) enz1.target = null;
      slot = old.f;
    }
    shot.f = slot;
    kickBeam(1); ctx.audio.sfx('beam'); ctx.camera.shake(0.12);
    if (shot.direct) { shot.wait = 0.18; shot.fly = -1; }
    else {
      // Radiolysis: a water molecule in the beam path is ionised; the radical drifts the short way to the DNA.
      shot.wait = 0.25; shot.fly = 0;
      radFrom.copy(WATER); breakWorld(dnaMain, shot.f, radTo);
      waterGlow.material.opacity = 1;
      motes.emit(WATER, low ? 10 : 20, { speed: 1.1, life: 0.9, color: 0x9fe8ff, size: 0.09 });
    }
  }
  function landBreak(): void {
    const id = dnaMain.breakAt(shot.f, shot.type);
    mainBreaks.push({ id, f: shot.f, type: shot.type, k: 0, state: 'open' });
    syncPicks();
    ctx.audio.sfx('dnaBreak');
    if (shot.type === 'double') ctx.renderer.flash(0xff9a60, 0.18);
    motes.emit(breakWorld(dnaMain, shot.f, _v), low ? 8 : 16, { speed: 0.9, life: 1, color: shot.type === 'double' ? 0xff8a50 : 0xffd080, size: 0.09 });
    if (shot.direct && !shot.saidDirect) { shot.saidDirect = true; ctx.caption('m6.ui.cap_direct', 7); }
    if (!shot.direct && !shot.saidIndirect) { shot.saidIndirect = true; ctx.caption('m6.ui.cap_indirect', 8); }
    shot.busy = false; radical.visible = false;
  }
  function stepPhoton(dt: number, time: number): void {
    waterGlow.material.opacity = damp(waterGlow.material.opacity, 0, 3, dt);
    water.rotation.y = Math.sin(time * 0.5) * 0.4; water.position.y = WATER.y + Math.sin(time * 0.9) * 0.06;
    if (shot.busy) {
      if (shot.wait > 0) shot.wait -= dt;
      else if (shot.fly < 0) landBreak();
      else {
        shot.fly = Math.min(1, shot.fly + dt / 0.95);
        radical.visible = true;
        radical.position.lerpVectors(radFrom, radTo, smooth(shot.fly));
        radical.position.y += Math.sin(shot.fly * Math.PI) * 0.5;
        if (shot.fly >= 1) landBreak();
      }
    }
    // One repair protein keeps up with single-strand breaks only when they pile up; double breaks stay.
    const e = enz1;
    if (!e.target && mainBreaks.filter((b) => b.type === 'single').length >= 3) e.target = mainBreaks.find((b) => b.type === 'single') ?? null;
    const goal = e.target ? dnaMain.pointAt(e.target.f, _v).applyEuler(dnaMain.group.rotation).add(_w.set(0.85, 0, 0.45)) : _v.copy(e.home);
    e.prop.group.position.lerp(goal, 1 - Math.exp(-2.6 * dt));
    if (e.target && e.prop.group.position.distanceTo(goal) < 0.2) {
      e.target.k += dt / 1.5;
      dnaMain.repair(e.target.id, Math.min(1, e.target.k));
      if (e.target.k >= 1) { mainBreaks.splice(mainBreaks.indexOf(e.target), 1); e.target = null; syncPicks(); ctx.audio.sfx('release', { gain: 0.6 }); }
    }
  }

  // ───────── stage R: the repair race
  interface HelixSim { dna: Dna; holder: THREE.Group; enzymes: Enzyme[]; enzGroup: THREE.Group; breaks: Brk[]; pending: { at: number; f: number; type: 'single' | 'double' }[]; good: boolean; clock: number }
  function makeHelix(x: number, seed: number, nEnz: number, good: boolean): HelixSim {
    const holder = new THREE.Group(), enzGroup = new THREE.Group();
    holder.position.set(x, -1.6, 0);
    const dna = bag.add(makeDna({ radius: 0.42, length: 5.2, seed }));
    holder.add(dna.group, enzGroup);
    const enzymes: Enzyme[] = [];
    for (let j = 0; j < nEnz; j++) {
      const home = V(j % 2 ? -1.25 : 1.25, -1.8 + j * 1.7, 0.6);
      const prop = bag.add(makeProtein({ radius: 0.36, seed: seed * 10 + j, color: 0x5fc79a, lobes: 6 }));
      prop.group.position.copy(home);
      enzGroup.add(prop.group);
      enzymes.push({ prop, home, target: null, t: 0 });
    }
    stageR.add(holder);
    return { dna, holder, enzymes, enzGroup, breaks: [], pending: [], good, clock: 0 };
  }
  const helixH = makeHelix(-2.4, 14, 3, true), helixT = makeHelix(2.4, 15, 1, false);
  const cellH = bag.add(makeCell({ kind: 'healthy', radius: 0.95, seed: 14, detail: 2 }));
  const cellT = bag.add(makeCell({ kind: 'cancer', radius: 0.95, seed: 15, detail: 2 }));
  cellH.group.position.set(-2.4, 2.5, 0); cellT.group.position.set(2.4, 2.5, 0);
  stageR.add(cellH.group, cellT.group);
  const race = { fired: false, divide: -1, done: false };
  const DOSE: readonly { f: number; type: 'single' | 'double' }[] = [
    { f: 0.14, type: 'single' }, { f: 0.3, type: 'double' }, { f: 0.44, type: 'single' }, { f: 0.58, type: 'single' }, { f: 0.72, type: 'double' }, { f: 0.88, type: 'single' },
  ];
  function resetHelix(h: HelixSim): void {
    h.dna.clearMarks(); h.breaks.length = 0; h.pending.length = 0; h.clock = 0;
    for (const e of h.enzymes) { e.target = null; e.t = 0; }
  }
  function resetRace(): void {
    resetHelix(helixH); resetHelix(helixT);
    race.fired = false; race.divide = -1; race.done = false;
    for (const c of [cellH, cellT]) { c.state.dividing = 0; c.state.apoptosis = 0; c.state.active = 0; }
    fateLabels();
  }
  const settled = (h: HelixSim): boolean => h.pending.length === 0 && h.breaks.every((b) => b.state === 'failed');
  const openCount = (h: HelixSim, type?: 'single' | 'double'): number => h.breaks.filter((b) => !type || b.type === type).length;
  function stepHelix(h: HelixSim, dt: number): void {
    h.clock += dt;
    while (h.pending.length && h.pending[0]!.at <= h.clock) {
      const p = h.pending.shift()!;
      h.breaks.push({ id: h.dna.breakAt(p.f, p.type), f: p.f, type: p.type, k: 0, state: 'open' });
      motes.emit(breakWorld(h.dna, p.f, _v), low ? 6 : 12, { speed: 0.8, life: 0.9, color: p.type === 'double' ? 0xff8a50 : 0xffd080, size: 0.09 });
      if (h === helixH) ctx.audio.sfx('dnaBreak', { gain: 0.7 });
    }
    for (const e of h.enzymes) {
      if (!e.target) {
        e.target = h.breaks.find((b) => b.state === 'open') ?? null;
        if (e.target) { e.target.state = 'fixing'; e.t = 0; }
      }
      const goal = e.target ? h.dna.pointAt(e.target.f, _v).add(_w.set(e.home.x > 0 ? 0.75 : -0.75, 0, 0.4)) : _v.copy(e.home);
      e.prop.group.position.lerp(goal, 1 - Math.exp(-3 * dt));
      const b = e.target;
      if (!b || e.prop.group.position.distanceTo(goal) > 0.2) continue;
      if (b.type === 'double' && !h.good) {
        // Faulty double-strand break repair: the attempt starts and falls apart.
        e.t += dt;
        h.dna.repair(b.id, 0.42 * Math.sin(Math.PI * Math.min(1, e.t / 2.4)));
        if (e.t >= 2.4) { h.dna.repair(b.id, 0); b.state = 'failed'; e.target = null; }
      } else {
        b.k += dt / (b.type === 'double' ? 2.6 : h.good ? 1.2 : 1.4);
        h.dna.repair(b.id, Math.min(1, b.k));
        if (b.k >= 1) { h.breaks.splice(h.breaks.indexOf(b), 1); e.target = null; if (h === helixH) ctx.audio.sfx('release', { gain: 0.5 }); }
      }
    }
  }
  function fireRace(): void {
    if (race.fired) return;
    race.fired = true;
    kickBeam(1); ctx.audio.sfx('beam'); ctx.camera.shake(0.15);
    for (const h of [helixH, helixT]) { h.clock = 0; DOSE.forEach((d, j) => h.pending.push({ at: 0.25 + j * 0.16, f: d.f, type: d.type })); }
    ctx.caption('m6.ui.cap_race', 9);
  }
  let fateH: LabelHandle | null = null, fateT: LabelHandle | null = null;
  const FATE_H = V(-2.4, 3.85, 0), FATE_T = V(2.4, 3.85, 0);
  function fateLabels(): void {
    fateH?.remove(); fateT?.remove(); fateH = fateT = null;
    if (race.divide > 2.4) fateH = ctx.label('m6.ui.fate_ok', () => FATE_H, { tone: 'good' });
    if (race.divide > 2.4) fateT = ctx.label('m6.ui.fate_dead', () => FATE_T, { tone: 'bad' });
  }
  function stepRace(dt: number): void {
    stepHelix(helixH, dt); stepHelix(helixT, dt);
    if (race.divide < 0) return;
    const before = race.divide;
    race.divide += dt;
    cellH.state.dividing = smooth(clamp01(race.divide / 3.2));
    // The tumour cell starts mitosis with broken chromosomes, stalls, and dies.
    cellT.state.dividing = 0.56 * smooth(clamp01(race.divide / 1.8));
    cellT.state.active = smooth(span(race.divide, 1.4, 2.2));
    cellT.state.apoptosis = clamp01((race.divide - 2.2) / 3);
    if (before < 2.2 && race.divide >= 2.2) ctx.audio.sfx('apoptosis');
    if (before < 2.4 && race.divide >= 2.4) fateLabels();
    if (before < 3.2 && race.divide >= 3.2) ctx.audio.sfx('divide');
    if (race.divide > 5.4 && !race.done) { race.done = true; ctx.caption('m6.ui.cap_fate', 9); }
  }

  // ───────── stage B: fractionation and oxygen
  const tumourB = new Tissue({ kind: 'cancer', count: low ? 50 : 90, cellRadius: 0.36, spread: 2.0, seed: 31 });
  const healthyB = new Tissue({ kind: 'healthy', count: low ? 70 : 125, cellRadius: 0.4, spread: 4.7, hollow: 2.35, cutFront: 0.7, seed: 32 });
  stageB.add(tumourB.group, healthyB.group);
  bag.add(tumourB); bag.add(healthyB);
  const inBeam = new Uint8Array(healthyB.n);
  let inBeamTotal = 0;
  for (let i = 0; i < healthyB.n; i++) { const y = healthyB.pos[i * 3 + 1]!, z = healthyB.pos[i * 3 + 2]!; if (y * y + z * z < BEAM_R * BEAM_R) { inBeam[i] = 1; inBeamTotal++; } }
  // Hypoxic core: the tumour cells nearest the centre.
  const CORE_R = 1.5;
  let coreTotal = 0;
  for (let i = 0; i < tumourB.n; i++) if (Math.hypot(tumourB.pos[i * 3]!, tumourB.pos[i * 3 + 1]!, tumourB.pos[i * 3 + 2]!) < CORE_R) { tumourB.flag[i] = 1; coreTotal++; }
  const coreFlags = tumourB.flag.slice();
  const coreShell = new THREE.Mesh(new THREE.SphereGeometry(CORE_R + 0.15, 28, 20), new THREE.MeshBasicMaterial({ color: 0x4f6cff, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false }));
  coreShell.visible = false;
  stageB.add(coreShell);

  const course = { running: false, i: 0, n: 1, d: 16, t: 0, hit: false, hypoxic: false, rng: new Rng(1), done: null as (() => void) | null };
  const healthyLeft = (): number => { let c = 0; for (let i = 0; i < healthyB.n; i++) if (inBeam[i] && healthyB.goal[i]! > 0) c++; return c; };
  function paintCore(on: boolean): void {
    coreShell.visible = on;
    for (let i = 0; i < tumourB.n; i++) if (coreFlags[i]) tumourB.setTint(i, on ? 0.3 : 1, on ? 5 : 1, on ? 6.5 : 1);
  }
  function resetBlock(hypoxic: boolean): void {
    tumourB.reset(); healthyB.reset(); tumourB.flag.set(coreFlags);
    course.running = false; course.i = 0; course.hypoxic = hypoxic;
    paintCore(hypoxic);
  }
  function startCourse(n: number, d: number, hypoxic: boolean, seed: number, done: () => void): void {
    resetBlock(hypoxic);
    Object.assign(course, { running: true, i: 0, n, d, t: 0, hit: false, hypoxic, rng: new Rng(seed), done });
  }
  function stepCourse(dt: number): void {
    if (!course.running) return;
    const c = course, big = c.n === 1;
    if (c.t === 0) { kickBeam(1); ctx.audio.sfx('beam', { gain: big ? 1 : 0.7 }); if (big) { ctx.camera.shake(0.4); ctx.renderer.flash(0xbfe0ff, 0.25); } }
    c.t += dt;
    if (!c.hit && c.t >= 0.4) {
      c.hit = true;
      let died = 0;
      for (let i = 0; i < tumourB.n; i++) {
        if (tumourB.goal[i]! <= 0) continue;
        const d = c.hypoxic && coreFlags[i] ? c.d / LQ.hypoxicFactor : c.d;
        if (c.rng.chance(1 - Math.exp(-(LQ.aT * d + LQ.bT * d * d)))) { tumourB.setGoal(i, 0); tumourB.setTint(i, 0.3, 0.3, 0.3); died++; }
      }
      for (let i = 0; i < healthyB.n; i++) {
        if (!inBeam[i] || healthyB.goal[i]! <= 0) continue;
        if (c.rng.chance(1 - Math.exp(-(LQ.aH * c.d + LQ.bH * c.d * c.d)))) { healthyB.setGoal(i, 0); healthyB.setTint(i, 0.3, 0.3, 0.3); died++; }
        else { healthyB.setTint(i, 1.7, 1.2, 0.6, true); healthyB.setTint(i, 1, 1, 1); } // stressed, then repaired before the next fraction
      }
      if (died) ctx.audio.sfx('apoptosis', { gain: 0.4 });
    }
    if (c.t >= (big ? 2.2 : 1.25)) {
      c.i++; c.t = 0; c.hit = false;
      if (c.i >= c.n) { c.running = false; const f = c.done; c.done = null; f?.(); }
    }
  }
  const results = { single: null as { t: number; h: number } | null, fractions: null as { t: number; h: number } | null, oxic: null as number | null, hypoxic: null as number | null };
  const ui = { core: 'oxic' as 'oxic' | 'hypoxic' };

  // ───────── stage C: planning
  const plan = makePlanView(low);
  stageC.add(plan.group);
  const planning = { fails: 0, deliveries: 0, delivered: false, usedSuggest: false };
  function planControls(): void {
    const b = plan.beams[plan.selected]!;
    ctx.controls([
      {
        kind: 'choice', id: 'beam', label: 'm6.ui.beam_pick', value: String(plan.selected),
        options: [{ id: '0', label: 'm6.ui.beam1' }, { id: '1', label: 'm6.ui.beam2' }, { id: '2', label: 'm6.ui.beam3' }],
        onChange: (id) => { plan.selected = Number(id); planControls(); },
      },
      { kind: 'slider', id: 'angle', label: 'm6.ui.angle', min: 0, max: 355, step: 5, value: b.angle, format: (v) => ctx.t('m6.ui.deg', { n: fmt(v) }), onChange: (v) => { b.angle = v; plan.refresh(); } },
      { kind: 'slider', id: 'intensity', label: 'm6.ui.intensity', min: 0, max: PLAN.maxIntensity, step: 1, value: b.intensity, format: (v) => (v > 0 ? fmt(v) : ctx.t('m6.ui.off')), onChange: (v) => { b.intensity = v; plan.refresh(); } },
      { kind: 'button', id: 'deliver', label: 'm6.ui.deliver', primary: true, enabled: () => !plan.delivering, onPress: deliverPlan },
      { kind: 'button', id: 'suggest', label: 'm6.ui.suggest', enabled: () => planning.fails >= 3 && !plan.delivering && !planning.delivered, onPress: suggestPlan },
    ]);
  }
  function deliverPlan(): void {
    if (plan.delivering) return;
    ctx.audio.sfx('beam');
    plan.deliver(() => {
      planning.deliveries++;
      const s = plan.score;
      if (s.ok) {
        ctx.audio.sfx('objective');
        ctx.caption(s.healthyPeak > PLAN.pathWarn ? 'm6.ui.cap_plan_ok_hot' : 'm6.ui.cap_plan_ok', 10);
        if (!planning.delivered && !planning.usedSuggest) ctx.achieve('m6_planner');
        planning.delivered = true;
      } else {
        planning.fails++;
        ctx.audio.sfx('warning', { gain: 0.6 });
        ctx.toast(s.oar > PLAN.oarLimit ? 'm6.ui.toast_oar' : 'm6.ui.toast_low', 'warn');
        if (planning.fails === 3) ctx.caption('m6.ui.cap_hint', 8);
      }
    });
  }
  function suggestPlan(): void {
    SUGGESTED_PLAN.forEach((b, i) => { plan.beams[i]!.angle = b.angle; plan.beams[i]!.intensity = b.intensity; });
    planning.usedSuggest = true;
    plan.refresh(); planControls();
    ctx.toast('m6.ui.toast_suggest', 'neutral');
    deliverPlan();
  }

  // ───────── shared step plumbing
  const labels: LabelHandle[] = [];
  const addLabel = (key: string, at: THREE.Vector3 | (() => THREE.Vector3), opts?: Parameters<typeof ctx.label>[2]): LabelHandle => {
    const l = ctx.label(key, typeof at === 'function' ? at : () => at, opts);
    labels.push(l);
    return l;
  };
  function clearUi(): void {
    for (const l of labels) l.remove();
    labels.length = 0;
    fateH?.remove(); fateT?.remove(); fateH = fateT = null;
    ctx.controls([]); ctx.readouts([]); ctx.compare(null); ctx.caption(null); ctx.panel(null);
    beam.group.visible = false; beamState.idle = 0; beamState.level = 0;
    motes.clear();
  }
  function fly(pos: THREE.Vector3, look: THREE.Vector3, seconds = 1.8, arc = 0): void {
    ctx.camera.free = false;
    void ctx.camera.flyTo(pos, look, seconds, { arc }).then(() => { ctx.camera.free = true; });
  }
  function show(stage: THREE.Group): void { for (const s of [stageA, stageR, stageB, stageC]) s.visible = s === stage; }
  show(stageA);
  const hl = { enz: 0, core: 0 };
  /** The player has watched the repair race through once and reset it to watch again. */
  let raceSeen = false;
  const beamLabels: LabelHandle[] = [];
  const _l1 = new THREE.Vector3(), _l2 = new THREE.Vector3(), _l3 = new THREE.Vector3();
  let ssbLabel: LabelHandle | null = null, dsbLabel: LabelHandle | null = null, coreLabel: LabelHandle | null = null;
  const none = (): string => ctx.t('m6.ui.none');

  const steps: Step[] = [
    {
      id: 'photon',
      enter: () => {
        show(stageA);
        aimBeam(V(-9, 0.3, 0.2), 1.5, 0.22);
        ctx.inspect.add({ id: 'beam', object: beamPick, evidence: 'simplified', distance: 5, enabled: () => stageA.visible });
        ctx.inspect.add({ id: 'radical', object: water, distance: 2.6, enabled: () => stageA.visible, anchor: () => WATER.clone(), highlight: (k) => { waterGlow.material.opacity = Math.max(waterGlow.material.opacity, 0.7 * k); } });
        ctx.inspect.add({ id: 'ssb', object: ssbPick, distance: 3, enabled: () => stageA.visible && ssbPick.visible, anchor: () => ssbPick.getWorldPosition(new THREE.Vector3()) });
        ctx.inspect.add({ id: 'dsb', object: dsbPick, distance: 3, enabled: () => stageA.visible && dsbPick.visible, anchor: () => dsbPick.getWorldPosition(new THREE.Vector3()) });
        ctx.inspect.add({ id: 'repairEnzyme', object: enz1.prop.group, distance: 2.4, enabled: () => stageA.visible, highlight: (k) => { hl.enz = k; } });
        fly(V(0.6, 0.8, 11), V(0, 0.2, 0), 2.2, 1.5);
        addLabel('m6.ui.lbl_beam', V(-5.4, 1.35, 0.2), { evidence: 'simplified' });
        addLabel('m6.ui.lbl_water', V(WATER.x, WATER.y + 0.75, WATER.z));
        addLabel('m6.ui.lbl_enzyme', () => _l3.copy(enz1.prop.group.position).setY(enz1.prop.group.position.y + 0.6));
        ssbLabel = addLabel('m6.ui.lbl_ssb', () => { ssbPick.getWorldPosition(_l1); _l1.x -= 1.1; _l1.y += 0.25; return _l1; }, { tone: 'warn' });
        dsbLabel = addLabel('m6.ui.lbl_dsb', () => { dsbPick.getWorldPosition(_l2); _l2.x += 1.1; _l2.y += 0.25; return _l2; }, { tone: 'bad' });
        ctx.controls([{ kind: 'button', id: 'fire', label: 'm6.ui.fire', primary: true, enabled: () => !shot.busy, onPress: firePulse }]);
        ctx.readouts([
          { label: 'm6.ui.r_pulses', value: () => fmt(shot.pulses) },
          { label: 'm6.ui.r_ssb', value: () => fmt(mainBreaks.filter((b) => b.type === 'single').length), tone: () => 'warn' },
          { label: 'm6.ui.r_dsb', value: () => fmt(mainBreaks.filter((b) => b.type === 'double').length), tone: () => (mainBreaks.some((b) => b.type === 'double') ? 'bad' : 'neutral') },
        ]);
        ctx.caption('m6.ui.cap_photon', 8);
        ctx.audio.music('explore');
      },
      update: (dt, time) => { stepPhoton(dt, time); ssbLabel?.setVisible(ssbPick.visible); dsbLabel?.setVisible(dsbPick.visible); },
      progress: () => (Math.min(shot.pulses, 3) / 3 + ctx.inspect.count(['beam', 'radical', 'ssb', 'dsb'])) / 5,
      exit: () => { clearUi(); ssbLabel = dsbLabel = null; radical.visible = false; shot.busy = false; },
    },
    {
      id: 'repair', evidence: 'simplified',
      enter: () => {
        show(stageR); resetRace();
        aimBeam(V(-10.5, -1.6, 0), 4.4, 0.1);
        ctx.inspect.add({ id: 'repairEnzyme', object: helixH.enzGroup, distance: 4.5, enabled: () => stageR.visible, anchor: () => V(-2.4, -1.6, 0.5), highlight: (k) => { hl.enz = k; } });
        fly(V(-0.9, 1.4, 17), V(-0.9, 1.4, 0), 2, 1.2);
        addLabel('m6.ui.lbl_healthy', V(-2.4, 1.3, 0), { tone: 'good' });
        addLabel('m6.ui.lbl_tumourcell', V(2.4, 1.3, 0), { tone: 'bad' });
        addLabel('m6.ui.lbl_repair_full', V(-2.4, -4.55, 0.6));
        addLabel('m6.ui.lbl_repair_poor', V(2.4, -4.55, 0.6), { evidence: 'simplified' });
        ctx.controls([
          { kind: 'button', id: 'fire', label: 'm6.ui.fire_both', primary: true, enabled: () => !race.fired, onPress: fireRace },
          { kind: 'button', id: 'divide', label: 'm6.ui.divide', enabled: () => race.fired && settled(helixH) && settled(helixT) && race.divide < 0, onPress: () => { race.divide = 0; ctx.audio.sfx('pulse'); } },
          { kind: 'button', id: 'reset', label: 'm6.ui.reset', enabled: () => race.done, onPress: () => { const was = race.done; resetRace(); raceSeen = raceSeen || was; } },
        ]);
        ctx.readouts([
          { label: 'm6.ui.r_healthy_breaks', value: () => (race.fired ? fmt(openCount(helixH)) : none()), tone: () => (race.fired && openCount(helixH) === 0 && settled(helixH) ? 'good' : 'neutral') },
          { label: 'm6.ui.r_tumour_breaks', value: () => (race.fired ? fmt(openCount(helixT)) : none()), tone: () => (race.fired && settled(helixT) ? 'bad' : 'neutral') },
          { label: 'm6.ui.r_tumour_dsb', value: () => (race.fired ? fmt(openCount(helixT, 'double')) : none()), tone: () => (race.fired ? 'bad' : 'neutral') },
        ]);
        ctx.audio.music('tension');
      },
      update: (dt) => stepRace(dt),
      progress: () => (raceSeen || race.done ? 1 : (race.fired ? 0.35 : 0) + (race.fired && settled(helixH) && settled(helixT) ? 0.3 : 0)),
      exit: clearUi,
    },
    {
      id: 'fractions',
      evidence: 'simplified',
      enter: () => {
        show(stageB); resetBlock(false);
        aimBeam(V(-9.5, 0, 0), BEAM_R * 2, 0.1);
        fly(V(0, 1.6, 15.5), V(0, 0, 0), 2, 1.5);
        addLabel('m6.ui.lbl_tumour', V(0, 2.5, 0), { tone: 'bad' });
        addLabel('m6.ui.lbl_inbeam', V(3.9, -0.2, 0.5));
        addLabel('m6.ui.lbl_outside', V(0, 4.9, 0), { tone: 'good' });
        addLabel('m6.ui.lbl_beam', V(-7.2, 2.9, 0), { evidence: 'simplified' });
        // Each schedule runs once until both have been seen; after that either can be replayed.
        const canRun = (seen: boolean): boolean => !course.running && (!seen || (results.single !== null && results.fractions !== null));
        const run = (which: 'single' | 'fractions') => (): void => {
          if (course.running) return;
          const n = which === 'single' ? 1 : LQ.fractions;
          startCourse(n, LQ.total / n, false, which === 'single' ? 611 : 612, () => {
            results[which] = { t: tumourB.count(), h: healthyLeft() };
            ctx.audio.sfx('scan');
            ctx.caption(results.single && results.fractions ? 'm6.ui.cap_fractions_both' : which === 'single' ? 'm6.ui.cap_single_done' : 'm6.ui.cap_fractions_done', 10);
          });
        };
        ctx.controls([
          { kind: 'button', id: 'single', label: 'm6.ui.run_single', primary: true, enabled: () => canRun(results.single !== null), onPress: run('single') },
          { kind: 'button', id: 'fractions', label: 'm6.ui.run_fractions', primary: true, enabled: () => canRun(results.fractions !== null), onPress: run('fractions') },
        ]);
        const res = (r: { t: number; h: number } | null): string => (r ? ctx.t('m6.ui.result', { tumour: fmt(r.t), healthy: fmt(r.h) }) : none());
        ctx.readouts([
          { label: 'm6.ui.r_fraction', value: () => (course.running ? ctx.t('m6.ui.of', { n: fmt(course.i + 1), total: fmt(course.n) }) : none()) },
          { label: 'm6.ui.r_tumour_left', value: () => ctx.t('m6.ui.of', { n: fmt(tumourB.count()), total: fmt(tumourB.n) }) },
          { label: 'm6.ui.r_healthy_left', value: () => ctx.t('m6.ui.of', { n: fmt(healthyLeft()), total: fmt(inBeamTotal) }) },
          { label: 'm6.ui.r_res_single', value: () => res(results.single) },
          { label: 'm6.ui.r_res_fractions', value: () => res(results.fractions), tone: () => (results.fractions ? 'good' : 'neutral') },
        ]);
        ctx.audio.music('tension');
      },
      update: (dt) => stepCourse(dt),
      progress: () => (results.single ? 0.5 : 0) + (results.fractions ? 0.5 : 0),
      exit: () => { clearUi(); course.running = false; course.done = null; },
    },
    {
      id: 'plan',
      evidence: 'simplified',
      enter: () => {
        show(stageC);
        plan.refresh();
        ctx.inspect.add({ id: 'target', object: plan.targetPick, distance: 5, enabled: () => stageC.visible, highlight: (k) => { plan.highlight.target = k; } });
        ctx.inspect.add({ id: 'oar', object: plan.oarPick, distance: 5, enabled: () => stageC.visible, highlight: (k) => { plan.highlight.oar = k; } });
        ctx.inspect.add({ id: 'linac', object: plan.heads, distance: 5.5, enabled: () => stageC.visible, anchor: () => plan.headPosition(plan.selected, new THREE.Vector3()), highlight: (k) => { plan.highlight.heads = k; } });
        fly(V(-0.7, 0.5, 19), V(-0.7, 0.5, 0), 2.2, 1.5);
        addLabel('m6.ui.lbl_target', V(PLAN.tumour.x + 0.9, PLAN.tumour.y - 1.0, 0.1), { tone: 'bad' });
        addLabel('m6.ui.lbl_oar', V(PLAN.oar.x - 0.6, PLAN.oar.y - 0.75, 0.1), { tone: 'warn' });
        (['m6.ui.beam1', 'm6.ui.beam2', 'm6.ui.beam3'] as const).forEach((key, i) => {
          const at = new THREE.Vector3();
          const l = addLabel(key, () => plan.headPosition(i, at));
          beamLabels[i] = l;
        });
        planControls();
        ctx.readouts([
          { label: 'm6.ui.r_tumour_dose', value: () => ctx.t('m6.ui.dose_min', { n: fmt(plan.score.tumour), target: fmt(PLAN.target) }), tone: () => (plan.score.tumour >= PLAN.target ? 'good' : 'bad') },
          { label: 'm6.ui.r_oar_dose', value: () => ctx.t('m6.ui.dose_max', { n: fmt(plan.score.oar), limit: fmt(PLAN.oarLimit) }), tone: () => (plan.score.oar <= PLAN.oarLimit ? 'good' : 'bad') },
          { label: 'm6.ui.r_path_dose', value: () => fmt(plan.score.healthyPeak), tone: () => (plan.score.healthyPeak > PLAN.pathWarn ? 'warn' : 'neutral') },
          { label: 'm6.ui.r_deliveries', value: () => fmt(planning.deliveries) },
        ]);
        ctx.caption('m6.ui.cap_plan', 9);
        ctx.audio.music('explore');
      },
      update: () => { plan.beams.forEach((b, i) => beamLabels[i]?.setVisible(b.intensity > 0)); },
      progress: () => (planning.delivered ? 1 : (plan.score.tumour >= PLAN.target ? 0.3 : 0) + (plan.score.oar <= PLAN.oarLimit ? 0.3 : 0)),
      exit: () => { clearUi(); beamLabels.length = 0; },
    },
    {
      id: 'oxygen',
      evidence: 'simplified',
      enter: () => {
        show(stageB); ui.core = 'oxic'; resetBlock(false);
        aimBeam(V(-9.5, 0, 0), BEAM_R * 2, 0.1);
        ctx.inspect.add({ id: 'hypoxic', object: coreShell, distance: 5, enabled: () => stageB.visible && coreShell.visible, anchor: () => V(0, 0, 0), highlight: (k) => { hl.core = k; } });
        fly(V(0, 1.6, 15.5), V(0, 0, 0), 2, 1.5);
        addLabel('m6.ui.lbl_field', V(4.0, -0.2, 0.5), { tone: 'warn' });
        addLabel('m6.ui.lbl_outside', V(0, 4.9, 0), { tone: 'good' });
        coreLabel = addLabel('m6.ui.lbl_core', V(0, 1.9, 0.5));
        coreLabel.setVisible(false);
        const canRun = (seen: boolean): boolean => !course.running && (!seen || (results.oxic !== null && results.hypoxic !== null));
        const run = (which: 'oxic' | 'hypoxic') => (): void => {
          if (course.running) return;
          ui.core = which;
          coreLabel?.setVisible(which === 'hypoxic');
          startCourse(LQ.fractions, LQ.total / LQ.fractions, which === 'hypoxic', which === 'hypoxic' ? 622 : 621, () => {
            results[which] = tumourB.count();
            ctx.audio.sfx('scan');
            ctx.caption(which === 'hypoxic' ? 'm6.ui.cap_hypoxic_done' : 'm6.ui.cap_oxic_done', 10);
          });
        };
        ctx.controls([
          { kind: 'button', id: 'oxic', label: 'm6.ui.run_oxic', primary: true, enabled: () => canRun(results.oxic !== null), onPress: run('oxic') },
          { kind: 'button', id: 'hypoxic', label: 'm6.ui.run_hypoxic', primary: true, enabled: () => canRun(results.hypoxic !== null), onPress: run('hypoxic') },
        ]);
        const res = (r: number | null): string => (r === null ? none() : fmt(r));
        ctx.readouts([
          { label: 'm6.ui.r_fraction', value: () => (course.running ? ctx.t('m6.ui.of', { n: fmt(course.i + 1), total: fmt(course.n) }) : none()) },
          { label: 'm6.ui.r_tumour_left', value: () => ctx.t('m6.ui.of', { n: fmt(tumourB.count()), total: fmt(tumourB.n) }) },
          { label: 'm6.ui.r_core_cells', value: () => (ui.core === 'hypoxic' ? fmt(coreTotal) : fmt(0)) },
          { label: 'm6.ui.r_res_oxic', value: () => res(results.oxic), tone: () => (results.oxic !== null ? 'good' : 'neutral') },
          { label: 'm6.ui.r_res_hypoxic', value: () => res(results.hypoxic), tone: () => (results.hypoxic ? 'bad' : 'neutral') },
        ]);
        ctx.caption('m6.ui.cap_oxygen', 9);
        ctx.audio.music('tension');
      },
      update: (dt) => stepCourse(dt),
      progress: () => (results.oxic !== null ? 0.5 : 0) + (results.hypoxic !== null ? 0.5 : 0),
      exit: () => { clearUi(); coreLabel = null; course.running = false; course.done = null; },
    },
  ];
  return {
    group, steps,
    quiz: [
      { id: 'indirect', options: 3, correct: 1 },
      { id: 'doublebreak', options: 3, correct: 0 },
      { id: 'fractions', options: 3, correct: 2 },
      { id: 'crossing', options: 3, correct: 1 },
      { id: 'oxygen', options: 3, correct: 0 },
    ],
    home: { pos: V(0.6, 1.6, 15), look: V(0, 0.2, 0) },
    bounds: 10, minDist: 1.2, maxDist: 30,
    look: { exposure: 1.06, bloomStrength: 0.8, bloomThreshold: 0.72 },
    background, fog: new THREE.FogExp2(0x04080d, 0.018),
    update: (dt, time) => {
      beamState.level = damp(beamState.level, beamState.idle, 2.4, dt);
      beam.setIntensity(beamState.level);
      ambient.follow(ctx.camera.target);
      enz1.prop.group.scale.setScalar(1 + 0.12 * hl.enz);
      helixH.enzGroup.children.forEach((c) => c.scale.setScalar(1 + 0.12 * hl.enz));
      coreShell.material.opacity = 0.1 + 0.05 * Math.sin(time * 1.6) + 0.12 * hl.core;
      if (stageC.visible) plan.update(dt, time);
      bag.update(dt, time);
    },
    dispose: () => {
      for (const l of labels) l.remove();
      fateH?.remove(); fateT?.remove();
      plan.dispose();
      for (const o of loose) o.dispose();
      bag.dispose(group);
    },
  };
};
