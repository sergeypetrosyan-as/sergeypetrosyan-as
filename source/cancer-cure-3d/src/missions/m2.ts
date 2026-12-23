// Mission 2 — Discover the Tumour.
// Layout (world units):
//   tumour   : a lumpy ball of cancer cells, radius ≈ 4, centred on the origin, with a necrotic core (radius ≈ 1.2)
//   vessel   : a blood vessel (radius 0.9) running bottom-to-top on the +X side, x ≈ 8.5, curving away at the top
//   sprouts  : capillaries growing from the vessel (≈ (7.4, 0, −0.5)) towards the tumour rim
//   immune   : T cells, regulatory T cells and macrophages on the −X / upper side of the rim (radius 4.3 … 5.5)
//   distant  : a small patch of normal tissue near the far end of the vessel (≈ (4.5, 9.5, −5)), the metastatic site
// The default view looks down −Z, so the cut-away hides the half of the tumour nearest the camera (large z).
import * as THREE from 'three';
import { CELL_COLORS, makeCell, makeSwarm, type Cell } from '../bio/cells.ts';
import { organicMaterial, type OrganicMaterial } from '../bio/common.ts';
import { makeAmbientMotes, makeBackdrop, makeCapillaries, makeMatrixFibers, makeVessel } from '../bio/environment.ts';
import { makeMotes } from '../bio/molecules.ts';
import { Rng, TAU, clamp01, damp, lerp, smooth } from '../core/util.ts';
import { formatNumber } from '../i18n.ts';
import { addLabLights, Eased, PropBag } from './kit.ts';
import { makeHalo, pickSphere, tintTo } from './m1-pick.ts';
import type { LabelHandle, MissionFactory, Step } from './types.ts';

const ORIGIN = new THREE.Vector3();
const X = new THREE.Vector3(1, 0, 0);
const v3 = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
/** A label anchor fixed in the scene (one vector, no per-frame allocation). */
const still = (p: THREE.Vector3): (() => THREE.Vector3) => () => p;

/** Tumour radius. */
const RT = 4;
// Colour ramps by oxygen level (0 none … 1 full): natural look and the false-colour oxygen map.
const NAT = [new THREE.Color(0x3c2a30), new THREE.Color(0x521a30), new THREE.Color(0x9c2a52)];
const OXY = [new THREE.Color(0x2450d8), new THREE.Color(0x9a48b4), new THREE.Color(0xff4632)];
const DEAD_NAT = new THREE.Color(0x40343a), DEAD_OXY = new THREE.Color(0x5c636c);
const ramp = (c: THREE.Color[], k: number, out: THREE.Color): THREE.Color => (k < 0.5 ? out.copy(c[0]!).lerp(c[1]!, k * 2) : out.copy(c[1]!).lerp(c[2]!, (k - 0.5) * 2));

export const createM2: MissionFactory = (ctx) => {
  const group = new THREE.Group();
  const bag = new PropBag();
  const low = ctx.quality === 'low';
  const rng = new Rng(2024);
  const pct = (k: number): string => ctx.t('m2.ui.pct', { n: Math.round(k * 100) });

  // ───────────────────────────────────────────── atmosphere
  addLabLights(group, { key: 2.2, rim: 1.5, ambient: 0.65, keyColor: 0xffe6e0, rimColor: 0xff6a7a, ambientColor: 0x7a9ac8 });
  const backdrop = bag.add(makeBackdrop({ top: 0x2a1424, bottom: 0x05060c, glow: 0x6a2038 }));
  const ambient = bag.add(makeAmbientMotes({ count: low ? 160 : 340, radius: 16, color: 0xe0b8c0, size: 0.08, seed: 8 }));
  group.add(backdrop.group, ambient.group);
  const coreLamp = new THREE.PointLight(0xff5a6a, 10, 14, 1.8);
  coreLamp.position.set(-2, 5, 6);
  group.add(coreLamp);

  // ───────────────────────────────────────────── vessel
  const curve = new THREE.CatmullRomCurve3([v3(9.6, -12, -3.5), v3(8.7, -6, -1.8), v3(8.3, -0.5, -0.6), v3(8.9, 5, -1.6), v3(7.2, 9.5, -4.2), v3(3.4, 12, -7)], false, 'catmullrom', 0.5);
  const vessel = bag.add(makeVessel({ curve, radius: 0.9, cells: low ? 50 : 90, seed: 3, exterior: true }));
  vessel.setFlow(2.4);
  group.add(vessel.group);
  const vesselMid = v3(0, 0, 0), sproutRoot = v3(0, 0, 0), sproutRoot2 = v3(0, 0, 0);
  vessel.at(0.45, vesselMid);
  vessel.at(0.47, sproutRoot); sproutRoot.addScaledVector(sproutRoot.clone().negate().normalize(), 0.85);
  vessel.at(0.3, sproutRoot2); sproutRoot2.addScaledVector(sproutRoot2.clone().negate().normalize(), 0.85);
  const sproutTarget = sproutRoot.clone().normalize().multiplyScalar(RT * 0.9), sproutTarget2 = sproutRoot2.clone().normalize().multiplyScalar(RT * 0.9);
  const caps = [
    bag.add(makeCapillaries({ from: sproutRoot, toward: sproutTarget, branches: 5, radius: 0.11, chaotic: true, seed: 4 })),
    bag.add(makeCapillaries({ from: sproutRoot2, toward: sproutTarget2, branches: 4, radius: 0.1, chaotic: true, seed: 9 })),
  ];
  const sproutG = new THREE.Group();
  const sproutMid = sproutRoot.clone().lerp(sproutTarget, 0.5), vegfSpot = sproutRoot.clone().lerp(sproutTarget, 0.75).add(v3(0, 0.9, 0));
  const sproutPick = pickSphere(0.9), sproutHalo = makeHalo(0xff8a70, 3);
  sproutPick.position.copy(sproutMid); sproutHalo.sprite.position.copy(sproutMid);
  for (const c of caps) { c.setGrowth(0); sproutG.add(c.group); }
  sproutG.add(sproutPick, sproutHalo.sprite);
  group.add(sproutG);

  // Metastasis geometry: where a cell enters the vessel, and the distant site near its far end.
  const U_IN = 0.43, U_OUT = 0.9;
  const entry = v3(0, 0, 0), exitPoint = v3(0, 0, 0), siteCentre = v3(0, 0, 0);
  vessel.at(U_IN, entry); vessel.at(U_OUT, exitPoint);
  siteCentre.copy(exitPoint).add(v3(-0.7, -1.9, 1.1));
  const breakaway = entry.clone().normalize().multiplyScalar(RT * 0.98); // on the rim, facing the vessel
  const wallPoint = entry.clone().addScaledVector(breakaway.clone().sub(entry).normalize(), 0.9);

  // ───────────────────────────────────────────── tumour cells
  const N = low ? 230 : 420, EXTRA = low ? 60 : 110, MET = 12;
  const cellR = low ? 0.54 : 0.44, gap = low ? 0.84 : 0.68;
  const tumour = makeSwarm('cancer', N + EXTRA + MET, { radius: cellR, seed: 6 });
  group.add(tumour.group);
  const total = N + EXTRA + MET;
  const pos: THREE.Vector3[] = [];
  const baseO2 = new Float32Array(total), capNear = new Float32Array(total), size = new Float32Array(total);
  const necrotic = new Uint8Array(total);
  const dir = new THREE.Vector3(), cand = new THREE.Vector3();
  const lump = (d: THREE.Vector3): number => RT * (1 + 0.1 * Math.sin(3.1 * d.x + 1) * Math.cos(2.7 * d.y) + 0.08 * Math.sin(4.3 * d.z + 2.2 * d.x));
  // Room is left for the immune and support cells that sit in the rim.
  const fibroDirs = [v3(-0.72, -0.62, 0.3), v3(0.5, 0.7, 0.5), v3(-0.15, 0.85, -0.5), v3(0.42, -0.75, 0.5)].map((d) => d.normalize());
  const macroSpots = [v3(-0.32, -0.7, 0.64).normalize().multiplyScalar(4.25), v3(-0.28, 0.74, 0.62).normalize().multiplyScalar(4.5)];
  const tmpKeep = new THREE.Vector3();
  const free = (p: THREE.Vector3, upTo: number, min: number): boolean => {
    for (const m of macroSpots) if (m.distanceToSquared(p) < 1.1) return false;
    for (const f of fibroDirs) if (tmpKeep.copy(f).multiplyScalar(5.05).distanceToSquared(p) < 0.8) return false;
    for (let j = 0; j < upTo; j++) if (pos[j]!.distanceToSquared(p) < min * min) return false;
    return true;
  };
  for (let i = 0, tries = 0; i < N && tries < 90000; tries++) {
    dir.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1));
    if (dir.lengthSq() > 1 || dir.lengthSq() < 0.001) continue;
    dir.normalize();
    const edge = lump(dir), r = edge * Math.cbrt(rng.next());
    if (r < 1.15) continue;
    cand.copy(dir).multiplyScalar(r);
    if (!free(cand, i, gap)) continue;
    pos.push(cand.clone());
    const depth = r / edge;
    baseO2[i] = smooth(clamp01((depth - 0.38) / 0.5));
    necrotic[i] = depth < 0.4 && rng.chance(0.75) ? 1 : 0;
    size[i] = necrotic[i] ? rng.range(0.7, 0.85) : rng.range(0.9, 1.1);
    i++;
  }
  const placed = pos.length; // normally N; fewer only if packing ran out of tries
  // Cells that appear once a blood supply arrives: a new outer layer, thickest on the vessel side.
  const extras: THREE.Vector3[] = [];
  for (let tries = 0; extras.length < EXTRA && tries < 40000; tries++) {
    dir.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1));
    if (dir.lengthSq() > 1 || dir.lengthSq() < 0.001) continue;
    dir.normalize();
    // Nothing new on the −X side, where the immune cells stand.
    if (dir.x < -0.1 || !rng.chance(0.25 + 0.75 * dir.x)) continue;
    cand.copy(dir).multiplyScalar(lump(dir) * rng.range(1.02, 1.24));
    if (!free(cand, pos.length, gap) || extras.some((e) => e.distanceToSquared(cand) < gap * gap)) continue;
    extras.push(cand.clone());
  }
  extras.sort((a, b) => a.distanceToSquared(sproutTarget) - b.distanceToSquared(sproutTarget));
  const extraStart = pos.length;
  for (const e of extras) { baseO2[pos.length] = 0.95; size[pos.length] = rng.range(0.9, 1.08); pos.push(e); }
  const metStart = pos.length;
  for (let i = 0; i < MET; i++) {
    const a = rng.range(0, TAU), y = rng.range(-1, 1), r = i === 0 ? 0 : rng.range(0.45, 1.0), h = Math.sqrt(1 - y * y);
    baseO2[pos.length] = 1; size[pos.length] = rng.range(0.85, 1.05);
    pos.push(siteCentre.clone().add(v3(Math.cos(a) * h * r, y * r, Math.sin(a) * h * r)));
  }
  const tips = caps.flatMap((c) => c.tips);
  for (let i = 0; i < metStart; i++) {
    let best = Infinity;
    for (const t of tips) best = Math.min(best, t.distanceToSquared(pos[i]!));
    capNear[i] = Math.exp(-Math.sqrt(best) / 1.5);
  }

  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 5), organicMaterial({ color: 0x3a2c30, rim: 0x8a6468, rimStrength: 0.35, inner: 0x2a1c20, innerStrength: 0.2, wobble: 0.16, wobbleScale: 1.6, wobbleSpeed: 0.08, detail: 0.8, roughness: 0.85, clearcoat: 0.05, seed: 12 }));
  const coreMat = core.material as OrganicMaterial;
  const tumourMat = tumour.mesh.material as OrganicMaterial;
  // The kit's cancer glow is tuned for single hero cells; several hundred of them together need far less.
  const tumourGlow = { rim: (tumourMat.organic?.uRimStrength.value ?? 0.75) * 0.7, inner: (tumourMat.organic?.uInnerStrength.value ?? 0.32) * 0.28 };
  const coreHalo = makeHalo(0xaab4c8, 4.2);
  group.add(core, coreHalo.sprite);

  // View state, repainted at most once per frame.
  let oxygenView = false, cut = 0, dirty = true, metShown = 0, hypoxicShare = 0, livingShown = 0;
  /** 0..1 blood supply delivered by the new capillaries. */
  const supply = new Eased(0, 0.7);
  let paintedSupply = -1;
  const col = new THREE.Color(), tintOut = new THREE.Color();
  const o2At = (i: number): number => clamp01(baseO2[i]! + 0.7 * supply.value * capNear[i]!);
  const paint = (): void => {
    dirty = false; paintedSupply = supply.value;
    const zCut = lerp(RT * 1.5, -0.25, cut), shownExtra = supply.value * extras.length;
    let hyp = 0, alive = 0;
    for (let i = 0; i < pos.length; i++) {
      const p = pos[i]!;
      let grow = 1;
      if (i >= metStart) grow = smooth(clamp01(metShown - (i - metStart)));
      else if (i >= extraStart) grow = smooth(clamp01(shownExtra - (i - extraStart)));
      const visible = grow > 0.01 && (i >= metStart || p.z <= zCut);
      const o2 = o2At(i);
      if (i < metStart && grow > 0.5 && !necrotic[i]) { alive++; if (o2 < 0.35) hyp++; }
      if (necrotic[i]) col.copy(oxygenView ? DEAD_OXY : DEAD_NAT); else ramp(oxygenView ? OXY : NAT, o2, col);
      tumour.setTransform(i, p, size[i]! * grow);
      tumour.setTint(i, tintTo(CELL_COLORS.cancer, col, tintOut), visible ? 1 : 0);
    }
    tumour.commit();
    hypoxicShare = alive > 0 ? hyp / alive : 0; livingShown = alive;
    coreMat.color.set(oxygenView ? 0x565c66 : 0x3a2c30);
    // The cells' own pink glow would muddy the false colours of the map.
    if (tumourMat.organic) { tumourMat.organic.uRimStrength.value = tumourGlow.rim * (oxygenView ? 0.35 : 1); tumourMat.organic.uInnerStrength.value = tumourGlow.inner * (oxygenView ? 0.6 : 1); }
  };

  // ───────────────────────────────────────────── surrounding tissue
  const SITE = 22, healthyN = low ? 80 : 150;
  const healthy = makeSwarm('healthy', healthyN + SITE, { radius: 0.5, seed: 4 });
  const curvePts = curve.getSpacedPoints(40);
  let normalSpot: THREE.Vector3 | null = null;
  for (let i = 0, tries = 0; i < healthyN && tries < 20000; tries++) {
    dir.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1));
    if (dir.lengthSq() > 1 || dir.lengthSq() < 0.001) continue;
    cand.copy(dir.normalize()).multiplyScalar(rng.range(6, 10));
    // Keep the view from the front, the vessel, the sprouts and the immune cells clear.
    if (cand.z > 2.5 && Math.abs(cand.x) < 7 && Math.abs(cand.y) < 5.5) continue;
    if (cand.x < -3 && cand.z > -1) continue;
    if (cand.x > 4.5 && cand.x < 8 && Math.abs(cand.y) < 4) continue;
    if (curvePts.some((c) => c.distanceToSquared(cand) < 3.2) || cand.distanceToSquared(siteCentre) < 36) continue;
    healthy.setTransform(i, cand, rng.range(0.85, 1.1));
    const tone = rng.range(0.42, 0.62);
    healthy.setTint(i, col.setRGB(tone, tone, tone));
    if (!normalSpot && cand.y < -4 && cand.z > 0) normalSpot = cand.clone();
    i++;
  }
  for (let i = 0; i < SITE; i++) {
    // A bed of normal cells behind and below the spot where a cell may settle, open towards +Z (the viewer).
    const a = rng.range(0, TAU), y = rng.range(-1, 0.7), h = Math.sqrt(1 - y * y), r = rng.range(1.5, 2.6);
    cand.copy(siteCentre).add(v3(Math.cos(a) * h * r, y * r, -Math.abs(Math.sin(a)) * h * r));
    if (curvePts.some((c) => c.distanceToSquared(cand) < 1.6)) { healthy.setTransform(healthyN + i, cand, 0); continue; }
    healthy.setTransform(healthyN + i, cand, rng.range(0.9, 1.1));
    healthy.setTint(healthyN + i, col.setRGB(0.7, 0.7, 0.7));
  }
  healthy.commit();
  group.add(healthy.group);

  const matrixG = new THREE.Group();
  const fibres = bag.add(makeMatrixFibers({ radius: 9.5, count: low ? 80 : 150, color: 0x77869c, seed: 7 }));
  const matrixSpot = v3(3.1, -4.7, 3.6), matrixPick = pickSphere(1.1), matrixHalo = makeHalo(0xb8c8e0, 3.4);
  matrixPick.position.copy(matrixSpot); matrixHalo.sprite.position.copy(matrixSpot);
  matrixG.add(fibres.group, matrixPick, matrixHalo.sprite);
  group.add(matrixG);

  // A stretch of basement membrane between the tumour and the vessel (the barrier an invading cell must cross).
  const basement = new THREE.Mesh(
    new THREE.SphereGeometry(RT * 1.2, 28, 18, Math.PI - 0.55, 1.1, Math.PI / 2 - 0.55, 1.1) /* phi = π is the +X side, facing the vessel */,
    organicMaterial({ color: 0xd8c2a0, rim: 0xfff0d0, rimStrength: 0.5, innerStrength: 0.05, opacity: 0.16, transparent: true, depthWrite: false, side: THREE.DoubleSide, wobble: 0.05, wobbleScale: 1.2, roughness: 0.6 }),
  );
  basement.raycast = () => { /* decorative */ };
  basement.renderOrder = 3; basement.visible = false;
  group.add(basement);
  const basementSpot = breakaway.clone().normalize().multiplyScalar(RT * 1.2);

  // ───────────────────────────────────────────── support and immune cells
  const detail = low ? 0 : 1;
  const cells: Cell[] = [];
  const add = (parent: THREE.Group, kind: 'fibroblast' | 'tcell' | 'treg' | 'macrophage', radius: number, seed: number, at: THREE.Vector3): Cell => {
    const c = makeCell({ kind, radius, seed, detail });
    c.group.position.copy(at);
    parent.add(c.group); cells.push(c);
    return c;
  };
  const fibroG = new THREE.Group(), tG = new THREE.Group(), tregG = new THREE.Group(), macroG = new THREE.Group();
  group.add(fibroG, tG, tregG, macroG);
  const fibros = fibroDirs.map((d, i) => {
    const c = add(fibroG, 'fibroblast', 0.8, 50 + i, d.clone().multiplyScalar(5.05));
    // Long axis (local X) lies along the tumour surface.
    const tangent = v3(0.3, 1, 0.2).cross(d).normalize();
    c.group.quaternion.setFromUnitVectors(X, tangent);
    return c;
  });
  const macros = macroSpots.map((p, i) => add(macroG, 'macrophage', 0.6, 60 + i, p));
  const tDirs = [v3(-0.9, 0.32, 0.3), v3(-0.72, 0.62, 0.3), v3(-0.82, -0.2, 0.52), v3(-0.5, 0.8, -0.3)].map((d) => d.normalize());
  const tAxes = tDirs.map((d, i) => v3(0.2 + i * 0.3, 1, -0.4 + i * 0.2).cross(d).normalize());
  const tcells = tDirs.map((d, i) => add(tG, 'tcell', 0.78, 70 + i, d.clone().multiplyScalar(5.6)));
  const tregDirs = [v3(-0.86, 0.46, 0.36), v3(-0.95, 0.02, 0.4)].map((d) => d.normalize());
  const tregs = tregDirs.map((d, i) => add(tregG, 'treg', 0.78, 80 + i, d.clone().multiplyScalar(5.0)));
  for (const c of tregs) c.state.markers = 0.5;
  const signal = bag.add(makeMotes({ max: low ? 250 : 500, size: 0.09 }));
  group.add(signal.group);
  let signalClock = 0, immuneStep = false;
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();

  // ───────────────────────────────────────────── angiogenesis state
  let presses = 0, growth = 0, signalDelay = 0, vegfClock = 0, saidSprout = false, saidArrived = false;
  const growthGoal = (): number => Math.min(1, presses / 3);
  const emitVegf = (n: number): void => {
    for (let k = 0; k < n; k++) {
      // From a cell that is short of oxygen, drifting towards the vessel.
      let i = rng.int(0, Math.max(0, placed - 1));
      for (let t = 0; t < 6 && (necrotic[i] || o2At(i) > 0.45); t++) i = rng.int(0, Math.max(0, placed - 1));
      signal.emit(pos[i]!, 1, { speed: 0.5, life: 4.2, color: 0xffd27a, size: 0.11, attract: sproutRoot });
    }
  };

  // ───────────────────────────────────────────── metastasis state
  const traveller = makeCell({ kind: 'cancer', radius: 0.44, seed: 91, detail });
  traveller.group.visible = false;
  group.add(traveller.group);
  const metPick = pickSphere(1.5), metHalo = makeHalo(0xff6a90, 4.4);
  metPick.position.copy(siteCentre); metHalo.sprite.position.copy(siteCentre);
  group.add(metPick, metHalo.sprite);
  let attempts = 0, entered = 0, died = 0, seeded = 0, metGrow = 0;
  let trip: { phase: number; t: number; u: number; survive: boolean; dieAt: number } | null = null;
  const launch = (): void => {
    if (trip) return;
    attempts++;
    // Most cells die on the way; in this model one gets through within five attempts.
    const survive = seeded === 0 ? (attempts >= 5 || (attempts === 3 && rng.chance(0.4)) || (attempts === 4 && rng.chance(0.6))) : rng.chance(0.15);
    trip = { phase: 0, t: 0, u: U_IN, survive, dieAt: U_IN + rng.range(0.1, 0.36) };
    traveller.state.apoptosis = 0; traveller.state.health = 1; traveller.state.active = 0.6;
    traveller.group.position.copy(breakaway); traveller.group.scale.setScalar(1); traveller.group.visible = true;
    ctx.audio.sfx('release'); ctx.caption('m2.ui.capDetach', 5);
    if (attempts === 1) {
      // One wide view that holds the tumour's vessel side, the vessel and the distant site.
      fly(v3(3.2, 4.5, 21), v3(3.6, 4.4, -2), 1.8);
    }
  };
  const stepTrip = (dt: number): void => {
    const tr = trip;
    if (!tr) return;
    tr.t += dt;
    const g = traveller.group;
    if (tr.phase === 0) {
      // Squeeze out of the mass and cross the basement membrane, then crawl to the vessel wall.
      const k = clamp01(tr.t / 3.4);
      g.position.lerpVectors(breakaway, wallPoint, smooth(k));
      g.position.y += Math.sin(k * Math.PI * 3) * 0.15;
      if (k >= 1) { tr.phase = 1; tr.t = 0; ctx.caption('m2.ui.capIntra', 5); ctx.audio.sfx('whoosh', { gain: 0.5 }); }
    } else if (tr.phase === 1) {
      // Intravasation: thin and long while passing between the wall cells.
      const k = clamp01(tr.t / 1.5), squeeze = Math.sin(k * Math.PI);
      g.position.lerpVectors(wallPoint, entry, smooth(k));
      g.scale.set(1 - 0.45 * squeeze, 1 + 0.35 * squeeze, 1 - 0.45 * squeeze);
      if (k >= 1) { tr.phase = 2; tr.t = 0; entered++; g.scale.setScalar(1); }
    } else if (tr.phase === 2) {
      tr.u += dt * 0.085;
      vessel.at(tr.u, g.position);
      g.rotation.z += dt * 1.5;
      if (!tr.survive && tr.u >= tr.dieAt) { tr.phase = 3; tr.t = 0; ctx.audio.sfx('apoptosis'); ctx.caption('m2.ui.capDied', 6); }
      else if (tr.survive && tr.u >= U_OUT) { tr.phase = 4; tr.t = 0; ctx.caption('m2.ui.capSeeded', 8); }
    } else if (tr.phase === 3) {
      tr.u += dt * 0.04;
      vessel.at(tr.u, g.position);
      traveller.state.apoptosis = clamp01(tr.t / 1.8);
      if (tr.t >= 1.9) { died++; ctx.toast('m2.ui.toastDied', 'neutral'); g.visible = false; trip = null; }
    } else {
      // Extravasation: out through the wall and into the new tissue.
      const k = clamp01(tr.t / 2.2);
      g.position.lerpVectors(exitPoint, siteCentre, smooth(k));
      if (k >= 1) {
        seeded++; metGrow = Math.max(metGrow, 1); dirty = true;
        ctx.toast('m2.ui.toastSeeded', 'bad'); ctx.audio.sfx('warning');
        g.visible = false; trip = null;
      }
    }
  };

  // ───────────────────────────────────────────── inspectables
  ctx.inspect.add({ id: 'rimCell', object: tumour.mesh, distance: 3.6, enabled: () => cut < 0.3 });
  ctx.inspect.add({
    id: 'fibroblast', object: fibroG, distance: 3.2, anchor: () => fibros[0]!.group.position.clone(),
    highlight: (k) => { for (const c of fibros) c.state.highlight = k; },
  });
  ctx.inspect.add({ id: 'matrix', object: matrixG, distance: 4.5, anchor: () => matrixSpot.clone(), highlight: (k) => matrixHalo.set(k) });
  ctx.inspect.add({
    id: 'core', object: core, distance: 4.2, enabled: () => cut >= 0.7, anchor: () => ORIGIN.clone(),
    highlight: (k) => coreHalo.set(k * 0.6),
    // Always approach from the cut side (+Z), whatever direction the player was looking from.
    onInspect: () => { ctx.achieve('m2_scout'); fly(v3(0, 0.9, 5.8), ORIGIN, 1.1); },
  });
  ctx.inspect.add({ id: 'vessel', object: vessel.group, distance: 5, anchor: () => vesselMid.clone() });
  ctx.inspect.add({ id: 'sprout', object: sproutG, distance: 3.6, enabled: () => growth > 0.5, anchor: () => sproutMid.clone(), highlight: (k) => sproutHalo.set(k) });
  ctx.inspect.add({
    id: 'tcell', object: tG, distance: 2.4, anchor: () => tcells[0]!.group.getWorldPosition(new THREE.Vector3()),
    highlight: (k) => { for (const c of tcells) c.state.highlight = k; },
  });
  ctx.inspect.add({
    id: 'macrophage', object: macroG, distance: 3, anchor: () => macros[0]!.group.position.clone(),
    highlight: (k) => { for (const c of macros) c.state.highlight = k; },
  });
  ctx.inspect.add({
    id: 'treg', object: tregG, distance: 2.4, anchor: () => tregs[0]!.group.position.clone(),
    highlight: (k) => { for (const c of tregs) c.state.highlight = k; },
  });
  ctx.inspect.add({ id: 'metastasis', object: metPick, distance: 4.5, evidence: 'simplified', enabled: () => seeded > 0, anchor: () => siteCentre.clone(), highlight: (k) => metHalo.set(k),
    // From the open (+Z) side of the distant tissue.
    onInspect: () => fly(siteCentre.clone().add(v3(0.6, 0.8, 5.4)), siteCentre, 1.1),
  });

  // ───────────────────────────────────────────── step plumbing
  const labels: LabelHandle[] = [];
  const begin = (): void => { /* steps share one persistent scene: nothing to reset */ };
  const tidy = (): void => {
    for (const l of labels) l.remove();
    labels.length = 0;
    ctx.controls([]); ctx.readouts([]); ctx.caption(null);
    ctx.camera.free = true; scripted = false;
  };
  /** Scripted flight; the free camera returns when it lands (checked every frame in `update`, not through the promise). */
  let scripted = false;
  function fly(pos3: THREE.Vector3, look: THREE.Vector3, seconds: number, arc = 0): void {
    scripted = true;
    ctx.camera.free = false;
    void ctx.camera.flyTo(pos3, look, seconds, { arc });
  }
  const viewChoice = (): Parameters<typeof ctx.controls>[0][number] => ({
    kind: 'choice', id: 'view', label: 'm2.ui.ctlView', value: oxygenView ? 'oxygen' : 'natural',
    options: [{ id: 'natural', label: 'm2.ui.optNatural' }, { id: 'oxygen', label: 'm2.ui.optOxygen' }],
    onChange: (id) => {
      oxygenView = id === 'oxygen'; dirty = true;
      if (oxygenView) { mapSeen = true; ctx.audio.sfx('scan'); ctx.caption('m2.ui.capMap', 7); }
    },
  });
  const level = (o2: number): string => ctx.t(o2 > 0.6 ? 'm2.ui.o2High' : o2 > 0.2 ? 'm2.ui.o2Low' : 'm2.ui.o2None');
  let mapSeen = false, maxCut = 0, saidCut = false;
  const rimDir = v3(0.62, 0.5, 0.6).normalize(), rimSpot = rimDir.clone().multiplyScalar(lump(rimDir) + 0.4), midSpot = v3(-2.3, 0.4, 0), tSpot = new THREE.Vector3();

  const steps: Step[] = [
    {
      id: 'mass',
      enter: () => {
        begin();
        // Sweep from the overview to a three-quarter view; looking left of the tumour (at the origin)
        // puts it to the right of the step panel.
        fly(v3(1.5, 3.2, 16), v3(-2.4, 0, 0), 2.6, 2);
        labels.push(
          ctx.label('m2.ui.lblRim', still(rimSpot)),
          ctx.label('m2.ui.lblFibro', () => fibros[0]!.group.position),
          ctx.label('m2.ui.lblMatrix', still(matrixSpot)),
        );
        if (normalSpot) labels.push(ctx.label('m2.ui.lblNormal', still(normalSpot)));
      },
      progress: () => ctx.inspect.count(['rimCell', 'fibroblast', 'matrix']) / 3,
      exit: tidy,
    },
    {
      id: 'oxygen', evidence: 'simplified',
      enter: () => {
        begin();
        // Straight down −Z, so the cut-away plane (which removes large z first) opens the tumour towards the camera.
        fly(v3(-2.2, 1.6, 15), v3(-2.2, 0, 0), 1.8);
        ctx.controls([
          viewChoice(),
          {
            kind: 'slider', id: 'cut', label: 'm2.ui.ctlCut', min: 0, max: 100, step: 1, value: Math.round(cut * 100), format: (v) => pct(v / 100),
            onChange: (v) => {
              cut = v / 100; maxCut = Math.max(maxCut, cut); dirty = true;
              if (cut >= 0.7 && !saidCut) { saidCut = true; ctx.caption('m2.ui.capCut', 6); ctx.audio.sfx('select'); }
            },
          },
        ]);
        ctx.readouts([
          { label: 'm2.ui.roRimO2', value: () => level(1), tone: () => 'good' },
          { label: 'm2.ui.roCoreO2', value: () => level(0.05 + 0.3 * supply.value), tone: () => 'bad' },
        ]);
        const high = ctx.label('m2.ui.lblO2High', still(rimSpot), { tone: 'good' });
        const lowL = ctx.label('m2.ui.lblO2Low', still(midSpot), { tone: 'warn' });
        const coreL = ctx.label('m2.ui.lblCore', still(ORIGIN), { tone: 'bad' });
        labels.push(high, lowL, coreL);
      },
      update: () => {
        labels[0]?.setVisible(oxygenView);
        labels[1]?.setVisible(oxygenView && cut >= 0.45);
        labels[2]?.setVisible(cut >= 0.7);
      },
      progress: () => (mapSeen ? 0.25 : 0) + 0.35 * Math.min(1, maxCut / 0.7) + (ctx.inspect.seen('core') ? 0.4 : 0),
      exit: () => { tidy(); cut = 0; dirty = true; },
    },
    {
      id: 'angio', evidence: 'simplified',
      enter: () => {
        begin();
        // Tumour on the left, vessel (x ≈ 8.3) on the right, the gap the sprouts must cross in the middle.
        fly(v3(3, 2.2, 15.5), v3(2.4, 0, 0), 2, 1);
        ctx.controls([
          { kind: 'button', id: 'vegf', label: 'm2.ui.btnVegf', primary: true, enabled: () => presses < 3 && signalDelay <= 0, onPress: () => {
            presses++; signalDelay = 2.2;
            emitVegf(low ? 40 : 70);
            ctx.audio.sfx('pulse'); ctx.caption('m2.ui.capVegf', 6);
          } },
          viewChoice(),
        ]);
        ctx.readouts([
          { label: 'm2.ui.roVessel', value: () => pct(growth), tone: () => (growth > 0.6 ? 'warn' : 'neutral') },
          { label: 'm2.ui.roTumour', value: () => formatNumber(livingShown), tone: () => (supply.value > 0.3 ? 'bad' : 'neutral') },
          { label: 'm2.ui.roOxygen', value: () => pct(hypoxicShare), tone: () => 'neutral' },
        ]);
        const sproutL = ctx.label('m2.ui.lblSprout', still(sproutMid), { tone: 'bad' });
        sproutL.setVisible(growth > 0.5);
        const vegfL = ctx.label('m2.ui.lblVegf', still(vegfSpot), { tone: 'warn' });
        vegfL.setVisible(false);
        labels.push(sproutL, ctx.label('m2.ui.lblVessel', still(vesselMid)), vegfL);
      },
      update: (dt) => {
        if (signalDelay > 0) signalDelay -= dt;
        const goal = growthGoal();
        if (growth < goal) {
          // The signal needs a moment to reach the vessel; then the sprouts advance.
          vegfClock += dt;
          if (vegfClock > 0.18) { vegfClock = 0; emitVegf(3); }
          if (signalDelay < 1) {
            growth = Math.min(goal, growth + dt * 0.1);
            for (const c of caps) c.setGrowth(growth);
            if (!saidSprout) { saidSprout = true; ctx.caption('m2.ui.capSprout', 7); ctx.audio.sfx('bind'); }
          }
        }
        labels[0]?.setVisible(growth > 0.5);
        labels[2]?.setVisible(growth < goal && growth < 0.5);
        if (supply.value > 0.5 && !saidArrived) { saidArrived = true; ctx.caption('m2.ui.capArrived', 8); ctx.audio.sfx('warning', { gain: 0.6 }); }
      },
      progress: () => 0.7 * growth + (ctx.inspect.seen('sprout') ? 0.3 : 0),
      exit: () => { tidy(); if (oxygenView) { oxygenView = false; dirty = true; } },
    },
    {
      id: 'immune',
      enter: () => {
        begin();
        immuneStep = true;
        // The immune cells sit on the −X, upper, near side of the rim (≈ (−4.5, 1.5, 1.5)).
        fly(v3(-11, 3.6, 9.5), v3(-5.6, 1.2, 1), 2.2, -1.5);
        ctx.caption('m2.ui.capHeld', 8);
        labels.push(
          ctx.label('m2.ui.lblT', () => tcells[0]!.group.getWorldPosition(tSpot), { tone: 'warn' }),
          ctx.label('m2.ui.lblTreg', () => tregs[0]!.group.position),
          ctx.label('m2.ui.lblMacro', () => macros[0]!.group.position),
        );
      },
      progress: () => ctx.inspect.count(['tcell', 'macrophage', 'treg']) / 3,
      exit: () => { tidy(); immuneStep = false; },
    },
    {
      id: 'meta', evidence: 'simplified',
      enter: () => {
        begin();
        basement.visible = true;
        ctx.audio.music('tension');
        // The vessel-facing side of the rim, where a cell will break away towards the vessel wall at x ≈ 7.4.
        fly(v3(6, 1.5, 11), v3(5.6, 0, 0), 2, 1);
        ctx.controls([{ kind: 'button', id: 'launch', label: 'm2.ui.btnLaunch', primary: true, enabled: () => !trip, onPress: launch }]);
        ctx.readouts([
          { label: 'm2.ui.roEntered', value: () => formatNumber(entered) },
          { label: 'm2.ui.roDied', value: () => formatNumber(died) },
          { label: 'm2.ui.roSeeded', value: () => formatNumber(seeded), tone: () => (seeded > 0 ? 'bad' : 'neutral') },
        ]);
        const travL = ctx.label('m2.ui.lblTraveller', () => traveller.group.position, { tone: 'bad' });
        travL.setVisible(false);
        labels.push(
          travL,
          ctx.label('m2.ui.lblBasement', still(basementSpot)),
          ctx.label('m2.ui.lblSite', still(siteCentre), { evidence: 'simplified' }),
        );
      },
      update: (dt, time) => {
        stepTrip(dt);
        labels[0]?.setVisible(!!trip);
        if (traveller.group.visible) traveller.update(dt, time);
        // The seeded cell divides slowly into a small colony.
        if (seeded > 0 && metGrow < MET) { metGrow = Math.min(MET, metGrow + dt * 0.8); }
        if (Math.abs(metGrow - metShown) > 0.04) { metShown = metGrow; dirty = true; }
      },
      progress: () => (seeded > 0 ? (ctx.inspect.seen('metastasis') ? 1 : 0.7) : Math.min(0.5, entered * 0.12)),
      exit: () => { tidy(); ctx.audio.music('explore'); },
    },
  ];

  ctx.audio.music('explore');
  paint();

  return {
    group, steps,
    quiz: [
      { id: 'q1', options: 3, correct: 1 },
      { id: 'q2', options: 3, correct: 0 },
      { id: 'q3', options: 3, correct: 2 },
      { id: 'q4', options: 3, correct: 1 },
      { id: 'q5', options: 3, correct: 2 },
    ],
    // Overview: tumour at the origin, vessel to the right.
    home: { pos: v3(0, 4, 21), look: v3(0, 0.5, 0) },
    bounds: 13, minDist: 1.2, maxDist: 34,
    look: { exposure: 1.05, bloomStrength: 0.7, bloomThreshold: 0.72, bloomRadius: 0.75, vignette: 0.6 },
    background: new THREE.Color(0x07050a),
    fog: new THREE.FogExp2(0x100810, 0.017),
    update: (dt, time) => {
      bag.update(dt, time);
      ambient.follow(ctx.camera.target);
      if (scripted && !ctx.camera.flying) { scripted = false; ctx.camera.free = true; }
      // Blood supply follows the sprouts once they are most of the way across.
      supply.goal = clamp01((growth - 0.55) / 0.45);
      supply.step(dt);
      if (Math.abs(supply.value - paintedSupply) > 0.015) dirty = true;
      if (dirty) paint();

      // T cells patrol the margin: they press towards the tumour and fall back again.
      for (let i = 0; i < tcells.length; i++) {
        const c = tcells[i]!, reachIn = Math.sin(time * 0.5 + i * 2.1);
        tmp.copy(tDirs[i]!).applyAxisAngle(tAxes[i]!, Math.sin(time * 0.33 + i * 1.7) * 0.2);
        c.group.position.copy(tmp).multiplyScalar(5.6 - 0.4 * reachIn);
        c.group.lookAt(ORIGIN);
        c.state.active = damp(c.state.active, reachIn > 0.3 ? 0.8 : 0.1, 3, dt);
      }
      if (immuneStep) {
        signalClock += dt;
        if (signalClock > 0.45) {
          // Suppressing signals from a regulatory T cell drift towards the nearest killer T cell.
          signalClock = 0;
          const from = tregs[rng.int(0, tregs.length - 1)]!.group.position, to = tcells[rng.int(0, 1)]!.group.position;
          signal.emit(from, 3, { dir: tmp2.copy(to).sub(from), speed: 0.9, spread: 0.3, life: 1.8, color: 0xffc070, size: 0.08 });
        }
      }
      for (const c of cells) c.update(dt, time);
      core.rotation.y = time * 0.01;
    },
    dispose: () => {
      for (const c of cells) c.dispose();
      traveller.dispose(); tumour.dispose(); healthy.dispose();
      bag.dispose(group);
    },
  };
};
