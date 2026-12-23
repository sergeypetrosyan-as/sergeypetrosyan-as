// Mission 5 — Chemotherapy.
// Stage A (steps "cycle", "mechanisms"): a hero cell at (-2.6, 0, 0) inside a clock-like cell-cycle ring,
// and a magnified view of its nucleus at (2.9, 0, 0) (DNA helix / mitotic spindle). Camera ≈ (0.2, 2.3, 13), looking slightly above the scene so the HUD's top corners stay clear.
// Stage B (steps "systemic", "cycles", "limits"): a vessel along X at y ≈ 3.7 above three tissues at
// x = -5.5 (tumour), 0 (bone marrow), 5.5 (muscle). Camera ≈ (0, 1.2, 17); "limits" closes in on the tumour.
import * as THREE from 'three';
import type { LabelHandle, MissionFactory, Step } from './types.ts';
import { addLabLights, PropBag } from './kit.ts';
import { Tissue } from './m5-tissue.ts';
import { makeCell } from '../bio/cells.ts';
import { makeDna, makeMotes, makeSpindle } from '../bio/molecules.ts';
import { makeAmbientMotes, makeBackdrop, makeMatrixFibers, makeVessel } from '../bio/environment.ts';
import { glowTexture } from '../bio/common.ts';
import { Rng, TAU, clamp, clamp01, damp, el, smooth, span } from '../core/util.ts';
import { formatNumber } from '../i18n.ts';

type PhaseId = 'g1' | 's' | 'g2' | 'm';
type HoldId = 'run' | PhaseId;
type DrugId = 'alkyl' | 'antimet' | 'mitotic';

// Shares of the ring are a teaching simplification (real M phase is far shorter than drawn).
const PHASES: readonly { id: PhaseId; from: number; to: number; color: number; key: string }[] = [
  { id: 'g1', from: 0, to: 0.3, color: 0x58b8a6, key: 'm5.ui.phase_g1' },
  { id: 's', from: 0.3, to: 0.6, color: 0x6a94e0, key: 'm5.ui.phase_s' },
  { id: 'g2', from: 0.6, to: 0.75, color: 0xa58ae0, key: 'm5.ui.phase_g2' },
  { id: 'm', from: 0.75, to: 1, color: 0xe0aa5c, key: 'm5.ui.phase_m' },
];
const S0 = 0.3, S1 = 0.6, M0 = 0.75;
/** Where each drug class stops the cycle (fraction of the ring) and the texts that go with it. */
const DRUGS: Record<DrugId, { arrest: number; caption: string; label: string; color: number }> = {
  alkyl: { arrest: S0 + (S1 - S0) * 0.45, caption: 'm5.ui.cap_alkyl', label: 'm5.ui.arrest_alkyl', color: 0xd6e04a },
  antimet: { arrest: S0 + (S1 - S0) * 0.2, caption: 'm5.ui.cap_antimet', label: 'm5.ui.arrest_antimet', color: 0x7fd6ff },
  mitotic: { arrest: M0 + (1 - M0) * 0.4, caption: 'm5.ui.cap_mitotic', label: 'm5.ui.arrest_mitotic', color: 0xffa8d0 },
};

// "Cycles" model, arbitrary units, turn-based so that reading never costs the player anything:
// "Give an infusion" adds drug and plays 1 time unit; "Wait" plays 5 time units.
// Drug fades quickly (rate 3); while present it kills tumour (2.08) and marrow (1.79): one infusion alone
// removes about half the tumour and 45 % of the marrow reserve. The tumour regrows logistically
// (0.05, ceiling 120); marrow recovers toward 100 faster (0.12).
// Checked numerically:
//   infuse, wait, infuse, wait …        → tumour < 10 after 5 infusions, marrow never below 43 (achievement)
//   infuse, wait, wait, …               → 7 infusions, marrow never below 51
//   infuse, wait ×3, …                  → the tumour regrows almost as fast as it is killed (stalls near 15)
//   infuse, infuse, infuse              → marrow 59 → 38 → 28: under the safety line (40), then under the
//                                         crash line (30); infusions are locked until waiting brings it back to 60.
const MODEL = { kT: 2.08, kH: 1.79, fade: 3, rT: 0.05, capT: 120, rH: 0.12, safe: 40, crash: 30, resume: 60, target: 10, infuseSpan: 1, waitSpan: 5, playRate: 2.2 } as const;

export const createM5: MissionFactory = (ctx) => {
  const low = ctx.quality === 'low';
  const group = new THREE.Group();
  const bag = new PropBag();
  const rng = new Rng(505);
  const fmt = (v: number): string => formatNumber(Math.round(v));
  const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

  // ───────── environment
  const background = new THREE.Color(0x05080f);
  const backdrop = bag.add(makeBackdrop({ top: 0x14243c, bottom: 0x03050a, glow: 0x35305c }));
  const ambient = bag.add(makeAmbientMotes({ count: low ? 140 : 300, radius: 16, seed: 5 }));
  const fibres = bag.add(makeMatrixFibers({ radius: 17, count: low ? 40 : 90, color: 0x6a7fa8, seed: 5 }));
  fibres.group.position.set(0, 0, -9);
  group.add(backdrop.group, ambient.group, fibres.group);
  addLabLights(group, { keyColor: 0xe6f2ff, rimColor: 0xffb48a, ambientColor: 0x6f9fd8, ambient: 0.75 });
  const lamp = new THREE.PointLight(0xbfe0ff, 14, 14, 2);
  lamp.position.set(0.5, 2.5, 4);
  group.add(lamp);

  const drugMotes = bag.add(makeMotes({ max: low ? 300 : 600, size: 0.1 }));
  group.add(drugMotes.group);

  // ───────── stage A: the cell cycle
  const stageA = new THREE.Group(), stageB = new THREE.Group();
  stageB.visible = false;
  group.add(stageA, stageB);
  const CELL = V(-2.6, 0, 0), LENS = V(2.9, 0, 0), RING = 2.55;

  const hero = bag.add(makeCell({ kind: 'healthy', radius: 1.5, seed: 5, detail: 2 }));
  hero.group.position.copy(CELL);
  stageA.add(hero.group);

  const ringGroup = new THREE.Group();
  ringGroup.position.copy(CELL);
  stageA.add(ringGroup);
  const ringMats: THREE.MeshStandardMaterial[] = [];
  const ringPoint = (p: number, out: THREE.Vector3, r = RING): THREE.Vector3 => {
    const a = Math.PI / 2 - p * TAU;
    return out.set(CELL.x + Math.cos(a) * r, CELL.y + Math.sin(a) * r, CELL.z);
  };
  for (const ph of PHASES) {
    const gap = 0.05, arc = (ph.to - ph.from) * TAU - gap;
    const mat = new THREE.MeshStandardMaterial({ color: ph.color, emissive: ph.color, emissiveIntensity: 0.25, roughness: 0.5, metalness: 0.1 });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(RING, 0.045, 8, Math.max(12, Math.round(arc * 20)), arc), mat);
    mesh.rotation.z = Math.PI / 2 - ph.to * TAU + gap / 2;
    mesh.raycast = () => undefined;
    ringGroup.add(mesh); ringMats.push(mat);
  }
  // The marker that travels round the ring.
  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const markerGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8 }));
  markerGlow.scale.setScalar(0.9);
  marker.add(markerGlow);
  marker.raycast = () => undefined; markerGlow.raycast = () => undefined;
  stageA.add(marker);
  // Checkpoints: G1/S, G2/M and the spindle checkpoint inside M.
  const gates = new THREE.Group();
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xf2f6ff, emissive: 0x9fd8ff, emissiveIntensity: 0.5, roughness: 0.3, metalness: 0.2, flatShading: true });
  const gateGeo = new THREE.OctahedronGeometry(0.17, 0);
  const GATE_AT = [S0, M0, M0 + (1 - M0) * 0.48];
  for (const p of GATE_AT) {
    const g = new THREE.Mesh(gateGeo, gateMat);
    ringPoint(p, g.position, RING + 0.02);
    g.scale.set(0.8, 1.5, 0.8);
    g.rotation.z = -p * TAU;
    gates.add(g);
  }
  stageA.add(gates);

  // Magnified nucleus: DNA (and its growing copy during S), then the spindle in M.
  const lens = new THREE.Group();
  lens.position.copy(LENS);
  stageA.add(lens);
  const lensRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.02, 6, 96), new THREE.MeshBasicMaterial({ color: 0x8fd0e8, transparent: true, opacity: 0.35 }));
  lensRing.raycast = () => undefined;
  lens.add(lensRing);
  const dnaGroup = new THREE.Group();
  const dna = bag.add(makeDna({ radius: 0.3, length: 4.1, seed: 3 }));
  const dnaCopy = bag.add(makeDna({ radius: 0.3, length: 4.1, seed: 3 }));
  dnaGroup.add(dna.group, dnaCopy.group);
  dnaGroup.rotation.z = 0.18;
  const spindle = bag.add(makeSpindle({ radius: 1.55, chromosomes: 8, seed: 2 }));
  lens.add(dnaGroup, spindle.group);
  const nucleotides = bag.add(makeMotes({ max: 160, size: 0.085 }));
  lens.add(nucleotides.group);
  // Invisible pick target around the cross-linked stretch of the helix.
  const adductPick = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
  dna.group.add(adductPick);

  const cyc = {
    p: 0.04, hold: 'run' as HoldId, speed: 1 / 18, stage: 'cycling' as 'cycling' | 'arrest' | 'dying' | 'dead', t: 0,
    drug: null as DrugId | null, apo: 0, dis: 0, divisions: 0, feed: 0, adducts: 0, adductClock: 0,
  };
  const tried = new Set<DrugId>();
  const hl = { dna: 0, spindle: 0, gates: 0 };
  let mechanismsActive = false;
  let arrestLabel: LabelHandle | null = null;
  const phaseAt = (p: number): (typeof PHASES)[number] => PHASES.find((x) => p < x.to) ?? PHASES[3]!;
  const NUC_COLORS = [0x6fae8f, 0xc77a62, 0xc9a95a, 0x5f8fc4];
  const _v = new THREE.Vector3(), _w = new THREE.Vector3();

  function newCell(): void {
    cyc.p = 0.04; cyc.stage = 'cycling'; cyc.t = 0; cyc.drug = null; cyc.apo = 0; cyc.dis = 0; cyc.adducts = 0; cyc.adductClock = 0;
    dna.clearMarks();
    arrestLabel?.remove(); arrestLabel = null;
  }

  const canApply = (d: DrugId): boolean => cyc.stage === 'cycling' && !cyc.drug && (!tried.has(d) || tried.size === 3);
  function applyDrug(which: DrugId): void {
    if (!canApply(which)) return;
    cyc.drug = which;
    const d = DRUGS[cyc.drug];
    ctx.audio.sfx('inject');
    ctx.caption(d.caption, 9);
    // Drug molecules drift in and soak into the cell and its nucleus.
    drugMotes.emit(_v.set(CELL.x, 4.2, 0.5), low ? 30 : 60, { attract: CELL, speed: 0.8, life: 3.2, color: d.color, size: 0.11 });
    drugMotes.emit(_v.set(LENS.x, 4.2, 0.5), low ? 30 : 60, { attract: LENS, speed: 0.8, life: 3.2, color: d.color, size: 0.11 });
  }

  function stepCycle(dt: number): void {
    const d = cyc.drug ? DRUGS[cyc.drug] : null;
    if (cyc.stage === 'cycling') {
      let v = cyc.speed;
      if (d) {
        // Hurry round to just before the point where this drug bites, then approach it at normal speed.
        const ahead = (d.arrest - cyc.p + 1) % 1;
        if (ahead > 0.1) v *= 5;
        if (ahead < v * dt + 1e-4) {
          cyc.p = d.arrest; cyc.stage = 'arrest'; cyc.t = 0; v = 0;
          ctx.audio.sfx('warning');
          arrestLabel?.remove();
          arrestLabel = ctx.label(d.label, () => ringPoint(cyc.p, _w, RING + 0.55), { tone: 'bad' });
        }
      } else if (cyc.hold !== 'run') {
        const ph = PHASES.find((x) => x.id === cyc.hold)!;
        const stop = ph.from + (ph.to - ph.from) * (ph.id === 'm' ? 0.42 : 0.7);
        if (cyc.p >= stop && cyc.p < ph.to) v = 0;
        else if (cyc.p < ph.from || cyc.p >= ph.to) v *= 5;
      }
      cyc.p += v * dt;
      if (cyc.p >= 1) { cyc.p -= 1; cyc.divisions++; ctx.audio.sfx('divide'); }
    } else if (cyc.stage === 'arrest') {
      cyc.t += dt;
      if (cyc.drug === 'mitotic') cyc.dis = damp(cyc.dis, 1, 1.6, dt);
      if (cyc.t > 2.6) { cyc.stage = 'dying'; cyc.t = 0; ctx.audio.sfx('apoptosis'); }
    } else if (cyc.stage === 'dying') {
      cyc.apo = Math.min(1, cyc.apo + dt / 3.2);
      if (cyc.apo >= 1) {
        cyc.stage = 'dead'; cyc.t = 0;
        if (cyc.drug && !tried.has(cyc.drug)) { tried.add(cyc.drug); ctx.toast('m5.ui.toast_tried', 'good'); }
      }
    } else {
      cyc.t += dt;
      if (cyc.t > 3 && mechanismsActive) newCell();
    }

    // Cross-links appear one by one once an alkylating / platinum drug is in.
    if (cyc.drug === 'alkyl' && cyc.adducts < 5 && cyc.apo < 0.3 && (cyc.adductClock += dt) > 0.45) {
      cyc.adductClock = 0;
      dna.adduct([0.5, 0.22, 0.78, 0.36, 0.64][cyc.adducts++]!);
      ctx.audio.sfx('bind', { gain: 0.6 });
    }

    // What the phase looks like.
    const p = cyc.p, inM = p >= M0, mProg = inM ? (p - M0) / (1 - M0) : 0;
    const rep = p < S0 ? 0 : p < S1 ? (p - S0) / (S1 - S0) : 1;
    const gone = smooth(span(cyc.apo, 0.35, 0.9));
    hero.state.dividing = inM ? 0.1 + 0.9 * mProg : 0;
    hero.state.apoptosis = cyc.apo;
    hero.state.active = cyc.stage === 'arrest' ? 0.6 : 0;
    ringPoint(p, marker.position);
    const active = phaseAt(p);
    PHASES.forEach((ph, i) => { ringMats[i]!.emissiveIntensity = damp(ringMats[i]!.emissiveIntensity, ph === active ? 1.5 : 0.22, 8, dt); });
    marker.material.color.set(cyc.stage === 'cycling' ? 0xffffff : 0xff6b7d);
    markerGlow.material.color.copy(marker.material.color);

    const dnaK = (1 - smooth(span(mProg, 0, 0.1))) * (1 - gone);
    dnaGroup.visible = dnaK > 0.01;
    dnaGroup.scale.setScalar(Math.max(0.001, dnaK) * (1 + 0.05 * hl.dna));
    dnaGroup.rotation.y += dt * 0.35;
    dna.group.position.x = -0.55 * smooth(rep);
    dnaCopy.group.position.x = 0.55 * smooth(rep);
    dnaCopy.group.visible = rep > 0.02;
    dnaCopy.group.scale.set(1, Math.max(0.02, rep), 1);
    const spK = smooth(span(mProg, 0.02, 0.14)) * (1 - gone);
    spindle.group.visible = spK > 0.01;
    spindle.group.scale.setScalar(Math.max(0.001, spK) * (1 + 0.05 * hl.spindle));
    spindle.setPhase(mProg);
    spindle.setDisrupted(cyc.dis);
    gateMat.emissiveIntensity = 0.5 + 1.6 * hl.gates + (cyc.stage === 'arrest' ? 0.6 + 0.6 * Math.sin(cyc.t * 9) : 0);
    gateMat.emissive.set(cyc.stage === 'arrest' ? 0xff5a6a : 0x9fd8ff);

    // DNA building blocks stream to the helix while it is being copied — unless an antimetabolite cut the supply.
    const copying = p >= S0 && p < S1 && cyc.stage === 'cycling' && cyc.drug !== 'antimet' && stageA.visible;
    if (copying && (cyc.feed += dt) > 0.11) {
      cyc.feed = 0;
      const a = rng.range(0, TAU), y = rng.range(-1.9, 1.9);
      nucleotides.emit(_v.set(Math.cos(a) * 2.3, y, Math.sin(a) * 1.2), 2, { attract: _w.set(0.3, y * 0.8, 0), speed: 0.4, life: 1.3, color: rng.pick(NUC_COLORS), size: 0.09 });
    }
  }

  // ───────── stage B: three tissues under one vessel
  const TUM = V(-5.5, -0.5, 0), MAR = V(0, -0.7, 0), MUS = V(5.5, -0.5, 0);
  const vessel = bag.add(makeVessel({
    curve: new THREE.CatmullRomCurve3([V(-11, 3.9, -0.6), V(-5.5, 3.5, -0.3), V(0, 3.85, -0.6), V(5.5, 3.5, -0.3), V(11, 3.9, -0.6)]),
    radius: 0.78, cells: low ? 30 : 64, exterior: true, seed: 4, segments: 72,
  }));
  stageB.add(vessel.group);
  const tumour = new Tissue({ kind: 'cancer', count: low ? 44 : 84, cellRadius: 0.36, spread: 1.95, seed: 11 });
  const marrow = new Tissue({ kind: 'stem', count: low ? 36 : 66, cellRadius: 0.37, spread: 1.8, seed: 12 });
  const muscle = new Tissue({ kind: 'fibroblast', count: low ? 24 : 36, cellRadius: 0.42, spread: 2, seed: 13, layout: 'fibres', baseTint: [1.35, 0.6, 0.55] });
  tumour.group.position.copy(TUM); marrow.group.position.copy(MAR); muscle.group.position.copy(MUS);
  stageB.add(tumour.group, marrow.group, muscle.group);
  bag.add(tumour); bag.add(marrow); bag.add(muscle);
  const tissues = [
    { t: tumour, at: TUM, cycling: 0.8, u: 0.25 },
    { t: marrow, at: MAR, cycling: 0.55, u: 0.5 },
    { t: muscle, at: MUS, cycling: 0.04, u: 0.75 },
  ];
  const dieAt = tissues.map((x) => new Float32Array(x.t.n).fill(Infinity));

  // Survivors for the last step: two hero cells stand in for one resting and one resistant cell.
  const frontMost = (from: number, to: number): number => {
    let best = tumour.order[from]!;
    for (let k = from; k < Math.min(to, tumour.n); k++) { const i = tumour.order[k]!; if (tumour.pos[i * 3 + 2]! > tumour.pos[best * 3 + 2]!) best = i; }
    return best;
  };
  const qIdx = frontMost(0, 6), rIdx = frontMost(Math.floor(tumour.n * 0.22), Math.floor(tumour.n * 0.45));
  const survivorQ = new Set<number>([qIdx]), survivorR = new Set<number>([rIdx]);
  for (let k = 0; k < 6 && survivorQ.size < 5; k++) survivorQ.add(tumour.order[k]!);
  for (const f of [0.3, 0.52, 0.7]) { const i = tumour.order[Math.floor(tumour.n * f)]!; if (!survivorQ.has(i) && survivorR.size < 3) survivorR.add(i); }
  const heroQ = bag.add(makeCell({ kind: 'cancer', radius: 0.4, seed: 21, detail: 2 }));
  const heroR = bag.add(makeCell({ kind: 'cancer', radius: 0.4, seed: 22, detail: 2 }));
  heroQ.state.health = 0.72;
  heroR.state.markers = 1; heroR.state.active = 0.35;
  tumour.position(qIdx, heroQ.group.position).add(TUM);
  tumour.position(rIdx, heroR.group.position).add(TUM);
  heroQ.group.visible = heroR.group.visible = false;
  stageB.add(heroQ.group, heroR.group);
  // Regrowth plan: who descends from a resistant survivor, and when each cell reappears (0..1).
  const lineageR = new Uint8Array(tumour.n), appearAt = new Float32Array(tumour.n);
  {
    const a = new THREE.Vector3(), b = new THREE.Vector3();
    const nearest = (i: number, set: Set<number>): number => { let d = Infinity; tumour.position(i, a); for (const j of set) d = Math.min(d, a.distanceTo(tumour.position(j, b))); return d; };
    for (let i = 0; i < tumour.n; i++) {
      const dR = nearest(i, survivorR), dQ = nearest(i, survivorQ);
      lineageR[i] = dR * 0.8 < dQ * 1.5 ? 1 : 0;
      appearAt[i] = lineageR[i] ? clamp01(dR / 3.4) * 0.8 : 0.35 + clamp01(dQ / 3.4) * 0.65;
    }
  }

  function resetTissues(): void {
    for (const [k, x] of tissues.entries()) { x.t.reset(); dieAt[k]!.fill(Infinity); }
    heroQ.group.visible = heroR.group.visible = false;
  }

  function burstToTissues(color: number): void {
    for (const x of tissues) {
      vessel.at(x.u, _v);
      drugMotes.emit(_v, low ? 22 : 45, { attract: x.at, speed: 0.9, life: 2.6, color, size: 0.12 });
    }
  }

  // "systemic": one infusion.
  const inf = { t: -1, done: false, crawl: 0 };
  /** The player has already watched one infusion and reset the tissues to watch again. */
  let replayed = false;
  function setupSystemic(): void {
    resetTissues();
    inf.t = -1; inf.done = false;
    const r = new Rng(77);
    for (const x of tissues) {
      for (let i = 0; i < x.t.n; i++) {
        const cyc1 = r.chance(x.cycling);
        x.t.flag[i] = cyc1 ? 1 : 0;
        if (cyc1) x.t.setShade(i, 1.3, 1.3, 1.3, true); else x.t.setShade(i, 0.42, 0.42, 0.55, true);
      }
    }
  }
  function stepSystemic(dt: number): void {
    if (inf.t < 0 || inf.done) return;
    const before = inf.t;
    inf.t += dt;
    if (inf.t < 1.6 && (inf.crawl += dt) > 0.08) {
      // The drug front travels down the vessel.
      inf.crawl = 0;
      vessel.at(clamp01(inf.t / 1.6), _v);
      drugMotes.emit(_v, 4, { speed: 0.35, life: 1.6, color: 0xd6e04a, size: 0.13 });
    }
    if (before < 1.6 && inf.t >= 1.6) burstToTissues(0xd6e04a);
    if (before < 3 && inf.t >= 3) {
      const r = new Rng(91);
      tissues.forEach((x, k) => { for (let i = 0; i < x.t.n; i++) if (x.t.flag[i] && r.chance(0.86)) dieAt[k]![i] = 3 + r.range(0, 2.6); });
      ctx.caption('m5.ui.cap_systemic', 8);
    }
    let pending = false, died = false;
    tissues.forEach((x, k) => {
      const d = dieAt[k]!;
      for (let i = 0; i < x.t.n; i++) {
        if (d[i]! === Infinity) continue;
        if (inf.t >= d[i]!) { d[i] = Infinity; x.t.setGoal(i, 0); x.t.setShade(i, 0.3, 0.3, 0.3); died = true; } else pending = true;
      }
    });
    if (died && Math.random() < 0.25) ctx.audio.sfx('apoptosis', { gain: 0.35 });
    if (inf.t > 3.2 && !pending) { inf.done = true; ctx.audio.sfx('scan'); }
  }

  // "cycles": the dosing model.
  const sim = { T: 100, H: 100, drug: 0, time: 0, advance: 0, started: false, infusions: 0, safe: true, crashed: false, won: false, shownT: -1, shownH: -1, sample: 0, redraw: 0 };
  const history: { t: number; T: number; H: number }[] = [];
  const canvas = el('canvas');
  const chartBox = el('div');
  function buildChart(): void {
    chartBox.replaceChildren();
    chartBox.style.cssText = 'display:flex;flex-direction:column;gap:6px;font-size:12px;flex:none';
    canvas.width = 560; canvas.height = 260;
    canvas.style.cssText = 'position:static;display:block;width:100%;height:128px;flex:none;border:1px solid rgba(140,190,220,0.25);border-radius:3px;background:rgba(4,8,14,0.6)';
    const legend = el('div');
    legend.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px 12px;opacity:0.9';
    for (const [color, key] of [['#e0558a', 'm5.ui.chart_tumour'], ['#6fe3c5', 'm5.ui.chart_marrow'], ['#ffc163', 'm5.ui.chart_safe'], ['#9fb4c8', 'm5.ui.chart_target']] as const) {
      const item = el('span'), dot = el('i');
      dot.style.cssText = `display:inline-block;width:9px;height:9px;margin-right:5px;border-radius:2px;background:${color}`;
      item.append(dot, ctx.t(key));
      legend.append(item);
    }
    chartBox.append(el('strong', '', ctx.t('m5.ui.chart_title')), canvas, legend, el('small', '', ctx.t('m5.ui.chart_note')));
  }
  function drawChart(): void {
    const g = canvas.getContext('2d');
    if (!g) return;
    const W = canvas.width, Hh = canvas.height, pad = 10, top = 125;
    const X = (t: number, span0: number): number => pad + (t / span0) * (W - pad * 2), Y = (v: number): number => Hh - pad - (clamp(v, 0, top) / top) * (Hh - pad * 2);
    const total = Math.max(30, sim.time * 1.08);
    g.clearRect(0, 0, W, Hh);
    g.lineWidth = 1.5; g.setLineDash([7, 6]);
    g.strokeStyle = '#ffc163'; g.beginPath(); g.moveTo(pad, Y(MODEL.safe)); g.lineTo(W - pad, Y(MODEL.safe)); g.stroke();
    g.strokeStyle = '#9fb4c8'; g.beginPath(); g.moveTo(pad, Y(MODEL.target)); g.lineTo(W - pad, Y(MODEL.target)); g.stroke();
    g.setLineDash([]); g.lineWidth = 3; g.lineJoin = 'round';
    for (const [color, pickV] of [['#e0558a', (h: { T: number; H: number }) => h.T], ['#6fe3c5', (h: { T: number; H: number }) => h.H]] as const) {
      g.strokeStyle = color; g.beginPath();
      history.forEach((h, i) => { if (i === 0) g.moveTo(X(h.t, total), Y(pickV(h))); else g.lineTo(X(h.t, total), Y(pickV(h))); });
      g.stroke();
    }
  }
  function showCounts(force = false): void {
    const nT = Math.round(tumour.n * clamp01(sim.T / 108)), nH = Math.round(marrow.n * clamp01(sim.H / 100));
    if (force || nT !== sim.shownT) { sim.shownT = nT; for (let i = 0; i < tumour.n; i++) tumour.setGoal(i, tumour.rank[i]! < nT ? 1 : 0); }
    if (force || nH !== sim.shownH) { sim.shownH = nH; for (let i = 0; i < marrow.n; i++) marrow.setGoal(i, marrow.rank[i]! < nH ? 1 : 0); }
  }
  function resetModel(): void {
    Object.assign(sim, { T: 100, H: 100, drug: 0, time: 0, advance: 0, started: false, infusions: 0, safe: true, crashed: false, won: false, shownT: -1, shownH: -1, sample: 0, redraw: 0 });
    history.length = 0; history.push({ t: 0, T: 100, H: 100 });
    resetTissues(); showCounts(true); drawChart();
  }
  const modelBusy = (): boolean => sim.advance > 0;
  function infuse(): void {
    if (sim.crashed || sim.won || modelBusy()) return;
    sim.started = true; sim.drug += 1; sim.infusions++; sim.advance = MODEL.infuseSpan;
    ctx.audio.sfx('inject');
    burstToTissues(0xd6e04a);
  }
  function waitTurn(): void {
    if (sim.won || modelBusy()) return;
    sim.started = true; sim.advance = MODEL.waitSpan;
    ctx.audio.sfx('pulse', { gain: 0.6 });
  }
  function stepModel(dt: number): void {
    if (!modelBusy() || sim.won) return;
    // Play out the chosen span of model time in small fixed sub-steps (identical at any frame rate).
    let left = Math.min(sim.advance, dt * MODEL.playRate);
    sim.advance = sim.advance - left < 1e-6 ? 0 : sim.advance - left;
    while (left > 1e-6) {
      const h = Math.min(left, 0.02); left -= h;
      sim.T += (MODEL.rT * sim.T * (1 - sim.T / MODEL.capT) - MODEL.kT * sim.drug * sim.T) * h;
      sim.H += (MODEL.rH * (100 - sim.H) - MODEL.kH * sim.drug * sim.H) * h;
      sim.drug *= Math.exp(-MODEL.fade * h);
      sim.time += h;
    }
    if (sim.safe && sim.H < MODEL.safe) { sim.safe = false; ctx.toast('m5.ui.toast_unsafe', 'warn'); ctx.audio.sfx('warning', { gain: 0.6 }); }
    if (!sim.crashed && sim.H < MODEL.crash) { sim.crashed = true; ctx.caption('m5.ui.cap_crash', 10); ctx.audio.sfx('warning'); ctx.camera.shake(0.5); }
    if (sim.crashed && sim.H >= MODEL.resume) { sim.crashed = false; ctx.toast('m5.ui.toast_recovered', 'good'); }
    if (!modelBusy() && sim.T < MODEL.target) {
      sim.won = true;
      ctx.caption(sim.safe ? 'm5.ui.cap_won_safe' : 'm5.ui.cap_won', 10);
      if (sim.safe) ctx.achieve('m5_balance');
    }
    if ((sim.sample += dt) > 0.1 || !modelBusy()) { sim.sample = 0; history.push({ t: sim.time, T: sim.T, H: sim.H }); if (history.length > 900) history.splice(1, 2); }
    if ((sim.redraw += dt) > 0.1 || !modelBusy()) { sim.redraw = 0; drawChart(); }
    showCounts();
  }

  // "limits": survivors and regrowth.
  const lim = { k: 1, regrow: -1, shown: 0, resistant: 0 };
  const isSurvivor = (i: number): boolean => survivorQ.has(i) || survivorR.has(i);
  function showLimits(): void {
    let shown = 0, res = 0;
    for (let i = 0; i < tumour.n; i++) {
      if (i === qIdx || i === rIdx) { tumour.setGoal(i, 0); shown++; if (i === rIdx) res++; continue; }
      let on: boolean;
      if (isSurvivor(i)) on = true;
      else if (lim.regrow >= 0) on = lim.regrow >= appearAt[i]!;
      else on = tumour.rank[i]! < (1 - lim.k) * tumour.n;
      tumour.setGoal(i, on ? 1 : 0);
      if (survivorQ.has(i)) tumour.setTint(i, 0.35, 6, 6);
      else if (survivorR.has(i) || (lim.regrow >= 0 && lineageR[i])) tumour.setTint(i, 1.5, 12, 0.3);
      else tumour.setTint(i, 1, 1, 1);
      if (on) { shown++; if (survivorR.has(i) || (lim.regrow >= 0 && lineageR[i])) res++; }
    }
    lim.shown = shown; lim.resistant = res;
  }

  // ───────── shared step plumbing
  const labels: LabelHandle[] = [];
  const addLabel = (key: string, at: THREE.Vector3 | (() => THREE.Vector3), opts?: Parameters<typeof ctx.label>[2]): void => {
    labels.push(ctx.label(key, typeof at === 'function' ? at : () => at, opts));
  };
  function clearUi(): void {
    for (const l of labels) l.remove();
    labels.length = 0;
    arrestLabel?.remove(); arrestLabel = null;
    ctx.controls([]); ctx.readouts([]); ctx.compare(null); ctx.caption(null); ctx.panel(null);
  }
  function fly(pos: THREE.Vector3, look: THREE.Vector3, seconds = 1.8, arc = 0): void {
    ctx.camera.free = false;
    void ctx.camera.flyTo(pos, look, seconds, { arc }).then(() => { ctx.camera.free = true; });
  }
  function showStage(a: boolean): void { stageA.visible = a; stageB.visible = !a; if (a) nucleotides.clear(); drugMotes.clear(); }
  function ringLabels(): void {
    for (const ph of PHASES) { const at = ringPoint((ph.from + ph.to) / 2, new THREE.Vector3(), RING + 0.5); addLabel(ph.key, at); }
    addLabel('m5.ui.lens', V(LENS.x, 2.75, 0), { evidence: 'simplified' });
  }
  function cycleControls(): void {
    ctx.controls([{
      kind: 'choice', id: 'hold', label: 'm5.ui.hold', value: cyc.hold,
      options: [{ id: 'run', label: 'm5.ui.hold_run' }, { id: 'g1', label: 'm5.ui.hold_g1' }, { id: 's', label: 'm5.ui.hold_s' }, { id: 'g2', label: 'm5.ui.hold_g2' }, { id: 'm', label: 'm5.ui.hold_m' }],
      onChange: (id) => { cyc.hold = id as HoldId; ctx.audio.sfx('select'); },
    }]);
  }
  const holdFor = (h: PhaseId) => (): void => { if (!mechanismsActive && cyc.hold !== h) { cyc.hold = h; cycleControls(); } };

  let registered = false;
  function registerStageA(): void {
    if (registered) return;
    registered = true;
    ctx.inspect.add({ id: 'cycleCell', object: hero.group, distance: 5.2, enabled: () => stageA.visible, anchor: () => CELL.clone(), highlight: (k) => { hero.state.highlight = k; } });
    ctx.inspect.add({ id: 'replication', object: dnaGroup, distance: 5.5, enabled: () => stageA.visible, anchor: () => LENS.clone(), highlight: (k) => { hl.dna = k; }, onInspect: holdFor('s') });
    ctx.inspect.add({ id: 'spindle', object: spindle.group, distance: 5.5, enabled: () => stageA.visible, anchor: () => LENS.clone(), highlight: (k) => { hl.spindle = k; }, onInspect: holdFor('m') });
    ctx.inspect.add({ id: 'checkpoint', object: gates, evidence: 'simplified', distance: 4.5, enabled: () => stageA.visible, anchor: () => ringPoint(GATE_AT[1]!, new THREE.Vector3()), highlight: (k) => { hl.gates = k; } });
  }

  const steps: Step[] = [
    {
      id: 'cycle',
      enter: () => {
        showStage(true); newCell(); mechanismsActive = false; cyc.hold = 'run';
        registerStageA();
        fly(V(0.2, 2.3, 13), V(0.2, 1.9, 0), 2.2, 1.5);
        ringLabels(); cycleControls();
        ctx.readouts([
          { label: 'm5.ui.r_phase', value: () => ctx.t(phaseAt(cyc.p).key) },
          { label: 'm5.ui.r_divisions', value: () => fmt(cyc.divisions) },
        ]);
        ctx.caption('m5.ui.cap_cycle', 9);
        ctx.audio.music('explore');
      },
      progress: () => ctx.inspect.count(['replication', 'spindle', 'checkpoint']) / 3,
      exit: clearUi,
    },
    {
      id: 'mechanisms',
      enter: () => {
        showStage(true); newCell(); mechanismsActive = true; cyc.hold = 'run';
        registerStageA();
        ctx.inspect.add({ id: 'adduct', object: adductPick, distance: 3.2, enabled: () => stageA.visible && cyc.adducts > 0 && dnaGroup.visible, anchor: () => adductPick.getWorldPosition(new THREE.Vector3()) });
        fly(V(0.2, 2.3, 13), V(0.2, 1.9, 0), 1.2);
        ringLabels();
        // Each class can be applied once until all three have been seen; after that any of them can be replayed.
        ctx.controls([
          { kind: 'button', id: 'alkyl', label: 'm5.ui.apply_alkyl', primary: true, enabled: () => canApply('alkyl'), onPress: () => applyDrug('alkyl') },
          { kind: 'button', id: 'antimet', label: 'm5.ui.apply_antimet', primary: true, enabled: () => canApply('antimet'), onPress: () => applyDrug('antimet') },
          { kind: 'button', id: 'mitotic', label: 'm5.ui.apply_mitotic', primary: true, enabled: () => canApply('mitotic'), onPress: () => applyDrug('mitotic') },
        ]);
        ctx.readouts([
          { label: 'm5.ui.r_phase', value: () => ctx.t(phaseAt(cyc.p).key) },
          { label: 'm5.ui.r_state', value: () => ctx.t(cyc.stage === 'cycling' ? 'm5.ui.state_cycling' : cyc.stage === 'arrest' ? 'm5.ui.state_arrest' : 'm5.ui.state_apoptosis'), tone: () => (cyc.stage === 'cycling' ? 'good' : cyc.stage === 'arrest' ? 'warn' : 'bad') },
          { label: 'm5.ui.r_tried', value: () => ctx.t('m5.ui.of', { n: fmt(tried.size), total: fmt(3) }) },
        ]);
        ctx.audio.music('tension');
      },
      progress: () => tried.size / 3,
      exit: () => { clearUi(); mechanismsActive = false; newCell(); },
    },
    {
      id: 'systemic',
      enter: () => {
        showStage(false); setupSystemic();
        ctx.inspect.add({ id: 'vessel', object: vessel.group, distance: 5, anchor: () => V(0, 3.8, -0.5) });
        ctx.inspect.add({ id: 'marrow', object: marrow.swarm.mesh, distance: 6, anchor: () => MAR.clone() });
        ctx.inspect.add({ id: 'quietTissue', object: muscle.swarm.mesh, distance: 6, anchor: () => MUS.clone() });
        fly(V(-0.8, 2.8, 19.5), V(-0.8, 2.6, 0), 2.4, 2);
        addLabel('m5.ui.lbl_tumour', V(TUM.x, 1.9, 0), { tone: 'bad' });
        addLabel('m5.ui.lbl_marrow', V(MAR.x, 1.6, 0));
        addLabel('m5.ui.lbl_muscle', V(MUS.x, 1.3, 0));
        addLabel('m5.ui.lbl_vessel', V(-8.5, 4.9, 0));
        ctx.controls([
          { kind: 'button', id: 'infuse', label: 'm5.ui.infuse_once', primary: true, enabled: () => inf.t < 0, onPress: () => { inf.t = 0; ctx.audio.sfx('inject'); } },
          { kind: 'button', id: 'again', label: 'm5.ui.reset_tissues', enabled: () => inf.done, onPress: () => { const was = inf.done; setupSystemic(); inf.done = false; replayed = was; } },
        ]);
        const row = (k: number) => (): string => ctx.t('m5.ui.of', { n: fmt(tissues[k]!.t.count()), total: fmt(tissues[k]!.t.n) });
        const lost = (k: number): number => 1 - tissues[k]!.t.count() / tissues[k]!.t.n;
        ctx.readouts([
          { label: 'm5.ui.r_tumour_cells', value: row(0), tone: () => (lost(0) > 0.3 ? 'good' : 'neutral') },
          { label: 'm5.ui.r_marrow_cells', value: row(1), tone: () => (lost(1) > 0.3 ? 'warn' : 'neutral') },
          { label: 'm5.ui.r_muscle_cells', value: row(2), tone: () => 'neutral' },
        ]);
        ctx.caption('m5.ui.cap_legend', 10);
        ctx.audio.music('explore');
      },
      update: (dt) => stepSystemic(dt),
      progress: () => (inf.done || replayed ? 1 : inf.t >= 0 ? 0.5 : 0),
      exit: clearUi,
    },
    {
      id: 'cycles',
      evidence: 'simplified',
      enter: () => {
        showStage(false); resetModel();
        fly(V(-3.2, 2.4, 18), V(-3.2, 2.2, 0), 1.6);
        addLabel('m5.ui.lbl_tumour', V(TUM.x, 1.9, 0), { tone: 'bad' });
        addLabel('m5.ui.lbl_marrow', V(MAR.x, 1.6, 0));
        buildChart(); drawChart(); ctx.panel(chartBox);
        ctx.controls([
          { kind: 'button', id: 'infuse', label: 'm5.ui.infuse', primary: true, enabled: () => !sim.crashed && !sim.won && !modelBusy(), onPress: infuse },
          { kind: 'button', id: 'wait', label: 'm5.ui.wait', enabled: () => sim.started && !sim.won && !modelBusy(), onPress: waitTurn },
          // Restarting is offered once there is something to improve on: a finished run or a breached safety line.
          { kind: 'button', id: 'restart', label: 'm5.ui.restart', enabled: () => (sim.won || !sim.safe) && !modelBusy(), onPress: () => { resetModel(); ctx.caption(null); } },
        ]);
        ctx.readouts([
          { label: 'm5.ui.r_tumour', value: () => fmt(sim.T), tone: () => (sim.T < MODEL.target ? 'good' : sim.T > 100 ? 'bad' : 'neutral') },
          { label: 'm5.ui.r_marrow', value: () => fmt(sim.H), tone: () => (sim.H < MODEL.crash || sim.crashed ? 'bad' : sim.H < MODEL.safe ? 'warn' : 'good') },
          { label: 'm5.ui.r_status', value: () => ctx.t(sim.won ? 'm5.ui.status_won' : sim.crashed ? 'm5.ui.status_crash' : modelBusy() ? 'm5.ui.status_busy' : 'm5.ui.status_ready'), tone: () => (sim.crashed ? 'bad' : 'neutral') },
          { label: 'm5.ui.r_infusions', value: () => fmt(sim.infusions) },
          { label: 'm5.ui.r_time', value: () => fmt(sim.time) },
        ]);
        ctx.caption('m5.ui.cap_cycles', 10);
        ctx.audio.music('tension');
      },
      update: (dt) => stepModel(dt),
      progress: () => (sim.won ? 1 : clamp((100 - sim.T) / 90, 0, 0.95)),
      exit: clearUi,
    },
    {
      id: 'limits',
      enter: () => {
        showStage(false); resetTissues();
        lim.k = 1; lim.regrow = -1;
        heroQ.group.visible = heroR.group.visible = true;
        showLimits();
        ctx.inspect.add({ id: 'quiescent', object: heroQ.group, distance: 2.6, highlight: (k) => { heroQ.state.highlight = k; } });
        ctx.inspect.add({ id: 'resistant', object: heroR.group, evidence: 'simplified', distance: 2.6, highlight: (k) => { heroR.state.highlight = k; } });
        fly(V(TUM.x + 0.6, 0.3, 8.2), V(TUM.x, TUM.y, 0), 2, 1.5);
        addLabel('m5.ui.lbl_quiescent', () => heroQ.group.getWorldPosition(_w).setY(heroQ.group.position.y + 0.6));
        addLabel('m5.ui.lbl_resistant', () => heroR.group.getWorldPosition(_v).setY(heroR.group.position.y + 0.6), { tone: 'warn' });
        ctx.compare({ before: 'm5.ui.cmp_before', after: 'm5.ui.cmp_after', value: 1, onChange: (k) => { if (lim.regrow < 0) { lim.k = k; showLimits(); } } });
        ctx.controls([
          { kind: 'button', id: 'regrow', label: 'm5.ui.regrow', primary: true, enabled: () => lim.regrow < 0, onPress: () => { lim.regrow = 0; ctx.compare(null); ctx.caption('m5.ui.cap_regrow', 10); ctx.audio.sfx('pulse'); } },
        ]);
        ctx.readouts([
          { label: 'm5.ui.r_tumour_cells', value: () => fmt(lim.shown) },
          { label: 'm5.ui.r_resistant', value: () => fmt(lim.resistant), tone: () => (lim.regrow >= 0 ? 'warn' : 'neutral') },
        ]);
        ctx.caption('m5.ui.cap_limits', 9);
        ctx.audio.music('explore');
      },
      update: (dt) => {
        if (lim.regrow >= 0 && lim.regrow < 1) {
          const before = lim.shown;
          lim.regrow = Math.min(1, lim.regrow + dt / 8);
          showLimits();
          if (lim.shown > before && Math.random() < 0.3) ctx.audio.sfx('divide', { gain: 0.3 });
        }
      },
      progress: () => (ctx.inspect.count(['quiescent', 'resistant']) + (lim.regrow >= 0 ? 1 : 0)) / 3,
      exit: clearUi,
    },
  ];
  return {
    group, steps,
    quiz: [
      { id: 'dividing', options: 3, correct: 1 },
      { id: 'taxane', options: 3, correct: 0 },
      { id: 'pauses', options: 3, correct: 2 },
      { id: 'survivors', options: 3, correct: 1 },
      { id: 'antimetabolite', options: 3, correct: 2 },
    ],
    home: { pos: V(0.2, 1.4, 15), look: V(0.2, 0, 0) },
    bounds: 12, minDist: 1.2, maxDist: 30,
    look: { exposure: 1.08, bloomStrength: 0.7, bloomThreshold: 0.74 },
    background, fog: new THREE.FogExp2(0x05080f, 0.019),
    update: (dt, time) => {
      if (stageA.visible) stepCycle(dt);
      ambient.follow(ctx.camera.target);
      lamp.position.set(ctx.camera.target.x + 0.5, 2.6, 4.5);
      gates.children.forEach((g, i) => { g.rotation.y = time * 0.8 + i; });
      heroR.state.active = 0.3 + 0.12 * Math.sin(time * 2.2);
      bag.update(dt, time);
    },
    dispose: () => {
      arrestLabel?.remove();
      for (const l of labels) l.remove();
      adductPick.geometry.dispose(); adductPick.material.dispose();
      bag.dispose(group);
    },
  };
};
