// Mission 4 — Targeted therapy.
// One scene at the surface of a cancer cell, seen side-on:
//   y > 0  outside the cell (growth factors, antibodies, drug candidates waiting on the upper left)
//   y = 0  the membrane patch (13 × 6), with receptors standing in it around x = 0
//   y < 0  inside the cell: kinase domains, the RAS → RAF → MEK → ERK relay running down from (1.7, −0.85, −0.6)
//          to the top of the nucleus (a dome whose crown is at y ≈ −5.1)
// A small whole cell at (−6.6, −3, −1.5) shows what the signal does (it divides); in the last step a cloud
// of tumour cells at (7.2, 2.6, −3.5) shows the sensitive and resistant populations.
// Camera home: (0.8, 0.2, 13.5) looking at (0.6, −1.2, 0).
import * as THREE from 'three';
import type { LabelHandle, Mission, MissionFactory, Readout, Step } from './types.ts';
import { Eased, PropBag, addLabLights } from './kit.ts';
import { Highlighter, PathFlight, pickProxy, tintToward } from './m3-fx.ts';
import { CELL_COLORS, makeCell, makeSwarm } from '../bio/cells.ts';
import { makeAntibody, makeMembranePatch, makePathway, makeReceptor, makeSmallMolecule, type Receptor } from '../bio/molecules.ts';
import { makeAmbientMotes, makeBackdrop, makeMatrixFibers } from '../bio/environment.ts';
import { organicMaterial } from '../bio/common.ts';
import { Rng, clamp01, lerp, smooth } from '../core/util.ts';
import { formatNumber } from '../i18n.ts';

type StepId = 'signal' | 'mutation' | 'lockKey' | 'antibody' | 'resistance';
type Treatment = 'none' | 'antibody' | 'inhibitor';

interface Mover {
  obj: THREE.Object3D; rest: THREE.Vector3; flight: PathFlight; phase: number;
  /** While set (and no flight is running) the object follows this point: a docked drug rides its swaying receptor. */
  dock: (() => THREE.Vector3) | null;
  /** While set (and no flight is running) the object hovers here, jiggling: a drug that has found nothing to hold on to. */
  hold: THREE.Vector3 | null;
}

const PAIRED = 0.34, APART = 1.0;          // half-distance between two receptors of a pair
const POP = 48;                            // dots in the population cloud
// Cameras sit low (y ≤ 0.5) so the line of sight to the kinase pockets passes under the near edge of the membrane.
const HOME = { pos: new THREE.Vector3(0.8, 0.2, 13.5), look: new THREE.Vector3(0.6, -1.2, 0) };
const CAM_LOCK = { pos: new THREE.Vector3(-1.4, 0.4, 12.5), look: new THREE.Vector3(-0.9, 0.5, 0) };
const CAM_HER2 = { pos: new THREE.Vector3(0.2, 0.5, 13.8), look: new THREE.Vector3(0.5, 0.5, 0) };
const CAM_RESIST = { pos: new THREE.Vector3(2.6, 0.5, 16.5), look: new THREE.Vector3(2.4, -0.4, 0) };
const POP_CENTRE = new THREE.Vector3(7.2, 2.6, -3.5);

export const createM4: MissionFactory = (ctx) => {
  const group = new THREE.Group();
  const bag = new PropBag();
  const glow = new Highlighter();
  const low = ctx.quality === 'low';
  const rng = new Rng(404);
  const ui = (k: string): string => `m4.ui.${k}`;
  const num = (n: number): string => formatNumber(Math.round(n));
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();

  // ───────── environment
  const backdrop = bag.add(makeBackdrop({ top: 0x0c2a3c, bottom: 0x04060d, glow: 0x1d4f66 }));
  const ambient = bag.add(makeAmbientMotes({ count: low ? 140 : 300, radius: 15, color: 0xa8d8f0 }));
  const fibres = bag.add(makeMatrixFibers({ radius: 9, count: low ? 50 : 110, color: 0x8ea4ba, seed: 7 }));
  fibres.group.position.set(0, 10.5, -5);   // extracellular matrix, well above the membrane
  group.add(backdrop.group, ambient.group, fibres.group);
  addLabLights(group, { key: 2.2, rim: 1.2, ambient: 0.75, rimColor: 0xffa070 });
  const nucleusLight = new THREE.PointLight(0xffb060, 0, 16); nucleusLight.position.set(1.6, -4, 2.6);
  group.add(nucleusLight);

  const membrane = bag.add(makeMembranePatch({ width: 13, depth: 6, color: 0x7fa6b8, density: low ? 3 : 5 }));
  group.add(membrane.group);

  // ───────── EGFR: a normal pair and a mutant pair share the same two places in the membrane
  const egfrGroup = new THREE.Group(), her2Group = new THREE.Group(), recSlot = new THREE.Group();
  her2Group.visible = false;
  egfrGroup.add(recSlot);
  group.add(egfrGroup, her2Group);
  const rtk = (color: number, seed: number, flip: boolean): Receptor => {
    const r = bag.add(makeReceptor({ kind: 'rtk', color, seed }));
    if (flip) r.group.rotation.y = Math.PI;   // the left receptor of a pair is turned so both ATP pockets face outward
    return r;
  };
  const wt = [rtk(0x5b8fb0, 1, true), rtk(0x5b8fb0, 2, false)] as const;
  const mut = [rtk(0xc9785e, 3, true), rtk(0xc9785e, 4, false)] as const;
  recSlot.add(wt[0].group, mut[0].group);
  egfrGroup.add(wt[1].group, mut[1].group);
  // The changed pocket of the resistant clone: a small bump beside the ATP site of each mutant kinase.
  const gateMat = new THREE.MeshStandardMaterial({ color: 0xff5a4a, emissive: 0xff3a2a, emissiveIntensity: 0.6, roughness: 0.35 });
  const gateGeo = new THREE.IcosahedronGeometry(0.1, 2);
  const gates = mut.map((r) => {
    const g = new THREE.Mesh(gateGeo, gateMat);
    g.position.copy(r.kinaseSite.position).add(v1.set(0.05, 0.13, 0.1));
    g.scale.setScalar(0.001); g.raycast = () => { /* decorative */ };
    r.kinaseSite.parent!.add(g);
    return g;
  });
  const kinaseMesh = (r: Receptor): THREE.Object3D => r.kinaseSite.parent!.children.filter((o) => (o as THREE.Mesh).isMesh)[1] ?? r.group;
  const kinaseProxy = pickProxy(0.5, 0.7);
  group.add(kinaseProxy);

  const ligands = [0, 1].map((i) => bag.add(makeSmallMolecule({ kind: 'ligand', scale: 1.7, seed: 3 + i })));
  const LIG_REST = [new THREE.Vector3(-3.1, 3.3, 0.8), new THREE.Vector3(3.0, 3.6, 0.5)];
  const atps = [0, 1].map((i) => bag.add(makeSmallMolecule({ kind: 'atp', scale: 1.5, seed: 7 + i })));
  for (const p of [...ligands, ...atps]) group.add(p.group);

  // ───────── HER2: three pairs crowd the same patch
  const HER_PAIRS = [new THREE.Vector3(-3.4, 0, 0.6), new THREE.Vector3(0, 0, -0.5), new THREE.Vector3(3.4, 0, 0.7)];
  const her: Receptor[] = [];
  for (let i = 0; i < 6; i++) { const r = rtk(0xc77aa6, 10 + i, i % 2 === 0); her.push(r); her2Group.add(r.group); }
  const herDrugs = her.map((_, i) => bag.add(makeSmallMolecule({ kind: 'drug', color: 0x6ad0a0, scale: 2, seed: 20 + i })));
  for (const d of herDrugs) { d.group.visible = false; group.add(d.group); }
  const nk = bag.add(makeCell({ kind: 'nk', radius: 1.1, seed: 5, detail: 1 }));
  nk.group.visible = false;
  group.add(nk.group);

  // ───────── the relay and the nucleus
  const pathway = bag.add(makePathway({ nodes: 4, spacing: 1.2, color: 0x6f9fd0, seed: 4 }));
  pathway.group.position.set(1.7, -0.85, -0.6);
  pathway.setFlow(0);
  group.add(pathway.group);
  const nucleusMat = organicMaterial({ color: 0x3a2a6c, rim: 0x9a8cff, rimStrength: 0.55, inner: 0x5a3a9c, innerStrength: 0.2, wobble: 0.07, wobbleScale: 0.5, wobbleSpeed: 0.15, roughness: 0.6, emissive: 0xffb24d, emissiveIntensity: 0 });
  const nucleus = new THREE.Mesh(new THREE.SphereGeometry(5.5, low ? 32 : 56, low ? 20 : 36), nucleusMat);
  nucleus.position.set(1.6, -10.6, 0);
  nucleus.raycast = () => { /* backdrop for the relay: never picked */ };
  group.add(nucleus);
  const monitor = bag.add(makeCell({ kind: 'cancer', radius: 1.1, seed: 8, detail: 2 }));
  monitor.group.position.set(-6.6, -3, -1.5);
  group.add(monitor.group);

  // ───────── drugs
  const antibodies = [0, 1, 2].map((i) => {
    const a = bag.add(makeAntibody({ color: 0xe0c47a, scale: 0.7, seed: 2 + i }));
    a.group.rotation.z = Math.PI - 0.62;   // hangs with one arm pointing straight down at the receptor; the stem points up and out
    a.group.visible = false;
    group.add(a.group);
    return a;
  });
  const drugB = bag.add(makeSmallMolecule({ kind: 'chemo', color: 0x9d8fe0, scale: 2.2, seed: 4 }));
  const tki = [0, 1].map((i) => bag.add(makeSmallMolecule({ kind: 'drug', scale: 2.2, seed: 11 + i })));
  const gen2 = [0, 1].map((i) => bag.add(makeSmallMolecule({ kind: 'drug', color: 0x8ae06a, scale: 2.3, seed: 15 + i })));
  for (const p of [drugB, ...tki, ...gen2]) { p.group.visible = false; group.add(p.group); }
  const movers: Mover[] = [];
  const mover = (obj: THREE.Object3D, x: number, y: number, z: number): Mover => {
    const m: Mover = { obj, rest: new THREE.Vector3(x, y, z), flight: new PathFlight(), phase: movers.length * 1.7, dock: null, hold: null };
    obj.position.copy(m.rest); movers.push(m);
    return m;
  };
  const moverA = mover(antibodies[0]!.group, -5.3, 3.9, 0.6), moverB = mover(drugB.group, -3.7, 3.3, 0.9);
  const moverC = [mover(tki[0]!.group, -2.1, 3.4, 0.7), mover(tki[1]!.group, -1.7, 3.75, 0.3)];
  const moverG = [mover(gen2[0]!.group, -2.6, 3.5, 0.8), mover(gen2[1]!.group, 2.5, 3.6, 0.6)];
  const pockets = [new THREE.Vector3(), new THREE.Vector3()];
  const pocket = (i: number): THREE.Vector3 => mut[i]!.kinaseSite.getWorldPosition(pockets[i]!);
  /** Where an antibody's hinge must be for the tip of its first arm to touch a receptor's binding site. */
  const tipDock = (a: (typeof antibodies)[number], r: Receptor, out: THREE.Vector3): THREE.Vector3 => {
    a.tips[0].getWorldPosition(v2).sub(a.group.getWorldPosition(v3));
    return r.site.getWorldPosition(out).sub(v2);
  };

  // ───────── the tumour cell population (last step)
  const swarm = makeSwarm('cancer', POP, { radius: 0.3, seed: 5 });
  swarm.group.visible = false;
  group.add(swarm.group);
  const popPos: THREE.Vector3[] = [], popScale = new Float32Array(POP), popKind = new Uint8Array(POP);   // 0 empty, 1 sensitive, 2 resistant
  for (let i = 0; i < POP; i++) {
    do v1.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)); while (v1.lengthSq() > 1);
    popPos.push(v1.clone().multiplyScalar(2.1).multiply(v2.set(1.15, 1, 0.8)).add(POP_CENTRE));
  }
  const tintS = tintToward(CELL_COLORS.cancer, 0xd9a3ba), tintR = tintToward(CELL_COLORS.cancer, 0xf2b23e);

  // ───────── state
  let step: StepId = 'signal';
  let scene: 'egfr' | 'her2' = 'egfr';
  let mutant = false;
  let ligand: 'free' | 'binding' | 'bound' | 'leaving' = 'free';
  let boundTimer = 0;
  const ligK = new Eased(0, 2.4), pairK = new Eased(0, 3), recAct = new Eased(0, 3), signal = new Eased(0, 2.5);
  const block = new Eased(0, 3), atpK = new Eased(0, 4), gate = new Eased(0, 2.5);
  let blockGoal = 0;
  let busy = false, docked = false;
  let treatment: Treatment = 'none';
  let compareValue = 1;
  const abK = new Eased(0, 2.2), tkiK = new Eased(0, 2.2);
  let meter = 0, divisions = 0, flashK = 0;
  let sens = 46, resist = 2, popClock = 0;
  let phase: 'gen1' | 'gen2' = 'gen1';
  let emerged = false, retested = false, switching = false, controlled = false;
  const stats = { signalled: false, tries: 0, triedAb: false, triedTki: false, compared: false };
  const timers: { t: number; fn: () => void }[] = [];
  const after = (seconds: number, fn: () => void): void => { timers.push({ t: seconds, fn }); };

  function applyScene(): void {
    egfrGroup.visible = recSlot.visible = scene === 'egfr';
    her2Group.visible = scene === 'her2';
    for (const r of wt) r.group.visible = !mutant;
    for (const r of mut) r.group.visible = mutant;
    for (const l of ligands) l.group.visible = scene === 'egfr' && !mutant;
    swarm.group.visible = step === 'resistance';
  }
  function resetDrugs(showCandidates: boolean): void {
    timers.length = 0; busy = false; docked = false; blockGoal = 0;
    for (const m of movers) { m.flight.cancel(); m.dock = null; m.hold = null; m.obj.position.copy(m.rest); m.obj.visible = false; }
    if (showCandidates) { moverA.obj.visible = moverB.obj.visible = true; for (const m of moverC) m.obj.visible = true; }
  }
  /** Puts the two inhibitor molecules straight into the two ATP pockets (treatment already under way). */
  function dockTki(list: Mover[]): void {
    list.forEach((m, i) => { m.obj.visible = true; m.flight.cancel(); m.dock = () => pocket(i); });
  }

  // ───────── step 1: a growth factor arrives, the signal fires, and stops again
  function releaseLigand(): void {
    if (ligand !== 'free' || mutant || scene !== 'egfr') return;
    ligand = 'binding';
    ctx.audio.sfx('release');
  }

  // ───────── step 3: lock and key
  function dockA(): void {
    if (busy || docked) return;
    busy = true; stats.tries++;
    ctx.audio.sfx('whoosh', { gain: 0.6 });
    const hover = tipDock(antibodies[0]!, mut[1]!, new THREE.Vector3()).add(v1.set(0.25, 0.45, 0.2));
    moverA.flight.start([moverA.obj.position, hover.clone().add(v1.set(-1.6, 1.6, 0.6)), hover], 1.9, () => {
      moverA.hold = hover;
      after(1.1, () => {
        ctx.toast(ui('toastNoTarget'), 'warn'); ctx.audio.sfx('uiBack');
        moverA.hold = null;
        moverA.flight.start([moverA.obj.position, hover.clone().add(v1.set(-1.6, 1.6, 0.6)), moverA.rest], 1.7, () => { busy = false; });
      });
    });
  }
  function dockB(): void {
    if (busy || docked) return;
    busy = true; stats.tries++;
    ctx.audio.sfx('whoosh', { gain: 0.6 });
    // Across the membrane beside the receptor, then up to the ATP pocket of the left kinase.
    const a = new THREE.Vector3(-2.7, 1.3, 0.9), b = new THREE.Vector3(-1.7, -0.95, 0.7), at = pocket(0).clone().add(v1.set(-0.32, 0.04, 0.18));
    moverB.flight.start([moverB.obj.position, a, b, at], 2.1, () => {
      moverB.hold = at;
      after(1.0, () => {
        ctx.toast(ui('toastNoFit'), 'warn'); ctx.audio.sfx('uiBack');
        moverB.hold = null;
        moverB.flight.start([moverB.obj.position, b, a, moverB.rest], 1.9, () => { busy = false; });
      });
    });
  }
  function dockC(): void {
    if (busy || docked) return;
    busy = true;
    const first = stats.tries === 0;
    stats.tries++;
    ctx.audio.sfx('whoosh', { gain: 0.6 });
    const via = [[new THREE.Vector3(-2.6, 1.3, 0.8), new THREE.Vector3(-1.8, -0.9, 0.6)], [new THREE.Vector3(1.5, 1.4, 1.3), new THREE.Vector3(1.15, -1, 1)]];
    moverC.forEach((m, i) => m.flight.start([m.obj.position, via[i]![0]!, via[i]![1]!, pocket(i)], 2.2 + i * 0.25, () => {
      m.dock = () => pocket(i);
      if (i === 0) return;
      busy = false; docked = true; blockGoal = 1;
      ctx.toast(ui('toastFit'), 'good'); ctx.audio.sfx('bind');
      // Skilful outcome: the matching drug was the first one tried.
      if (first) ctx.achieve('m4_lockAndKey');
    }));
  }

  // ───────── step 5: resistance
  function emerge(): void {
    emerged = true; blockGoal = 0; docked = false;
    moverC.forEach((m, i) => {
      // The first inhibitor loses its grip on the changed pocket and drifts off into the cell.
      m.dock = null;
      const side = i === 0 ? -1 : 1, p = m.obj.position;
      m.flight.start([p, p.clone().add(v1.set(side * 1.6, -1.2, 1.6)), new THREE.Vector3(side * 6.5, -5, 4)], 3, () => { m.obj.visible = false; });
    });
    ctx.toast(ui('toastResistant'), 'bad'); ctx.caption(ui('capEmerged'), 7); ctx.audio.sfx('warning');
  }
  function retest(): void {
    if (!emerged || retested) return;
    retested = true;
    ctx.toast(ui('toastRetest'), 'neutral'); ctx.audio.sfx('scan');
  }
  function switchDrug(): void {
    if (!retested || switching) return;
    switching = true;
    ctx.audio.sfx('inject');
    const via = [[new THREE.Vector3(-2.6, 1.3, 0.8), new THREE.Vector3(-1.8, -0.9, 0.6)], [new THREE.Vector3(1.5, 1.4, 1.3), new THREE.Vector3(1.15, -1, 1)]];
    moverG.forEach((m, i) => {
      m.obj.visible = true; m.obj.position.copy(m.rest);
      m.flight.start([m.rest, via[i]![0]!, via[i]![1]!, pocket(i)], 2.3 + i * 0.25, () => {
        m.dock = () => pocket(i);
        if (i === 0) return;
        phase = 'gen2'; blockGoal = 1; docked = true;
        ctx.toast(ui('toastNextGen'), 'good'); ctx.audio.sfx('bind');
      });
    });
  }
  function stepPopulation(dt: number): void {
    if (phase === 'gen1') {
      sens = Math.max(1.5, sens - 0.16 * sens * dt);
      resist += 0.26 * resist * Math.max(0, 1 - (sens + resist) / (POP - 2)) * dt;
      if (!emerged && resist >= 14) emerge();
    } else {
      sens = Math.max(1.5, sens - 0.16 * sens * dt);
      resist = Math.max(3, resist - 0.22 * resist * dt);
      if (!controlled && resist <= 8) { controlled = true; ctx.caption(ui('capResidual'), 8); ctx.audio.music('hope'); }
    }
    // Reconcile the dots with the model, one change at a time, so cells visibly appear and vanish.
    popClock -= dt;
    if (popClock <= 0) {
      popClock = 0.07;
      let nS = 0, nR = 0;
      for (let i = 0; i < POP; i++) { if (popKind[i] === 1) nS++; else if (popKind[i] === 2) nR++; }
      const wantS = Math.round(sens), wantR = Math.round(resist);
      const find = (kind: number): number => { const start = rng.int(0, POP - 1); for (let j = 0; j < POP; j++) { const i = (start + j) % POP; if (popKind[i] === kind && (kind !== 0 || popScale[i]! < 0.02)) return i; } return -1; };
      if (nS > wantS) { const i = find(1); if (i >= 0) popKind[i] = 0; }
      else if (nS < wantS) { const i = find(0); if (i >= 0) { popKind[i] = 1; swarm.setTint(i, tintS, 1); } }
      if (nR > wantR) { const i = find(2); if (i >= 0) popKind[i] = 0; }
      else if (nR < wantR) { const i = find(0); if (i >= 0) { popKind[i] = 2; swarm.setTint(i, tintR, 1); } }
    }
    for (let i = 0; i < POP; i++) {
      const goal = popKind[i] === 0 ? 0 : 1, s = popScale[i]!;
      if (Math.abs(goal - s) < 0.001) continue;
      popScale[i] = s + (goal - s) * Math.min(1, dt * 4);
      swarm.setTransform(i, popPos[i]!, popScale[i]!);
    }
    swarm.commit();
  }
  function seedPopulation(): void {
    sens = 46; resist = 2; phase = 'gen1'; emerged = retested = switching = controlled = false; popClock = 0;
    for (let i = 0; i < POP; i++) {
      popKind[i] = i < 2 ? 2 : 1; popScale[i] = 1;
      swarm.setTransform(i, popPos[i]!, 1); swarm.setTint(i, i < 2 ? tintR : tintS, 1);
    }
    swarm.commit();
  }

  // ───────── labels
  const labels: { h: LabelHandle; vis: () => boolean }[] = [];
  const always = (): boolean => true;
  const addLabel = (key: string, anchor: THREE.Object3D | (() => THREE.Vector3), vis: () => boolean = always, tone?: 'good' | 'warn' | 'bad' | 'neutral', simplified = false): void => {
    labels.push({ h: ctx.label(ui(key), anchor, { tone, evidence: simplified ? 'simplified' : undefined }), vis });
  };
  const fixed = (x: number, y: number, z: number): (() => THREE.Vector3) => { const p = new THREE.Vector3(x, y, z); return () => p; };
  const over = (o: THREE.Object3D, lift: number): (() => THREE.Vector3) => { const p = new THREE.Vector3(); return () => p.copy(o.position).setY(o.position.y + lift); };
  const resting = (m: Mover): boolean => m.obj.visible && !m.flight.active && !m.dock && !m.hold;

  // ───────── readouts and step plumbing
  const roSignal: Readout = { label: ui('roSignal'), value: () => ctx.t(ui('valPercent'), { n: num(signal.value * 100) }), tone: () => (signal.value > 0.6 ? 'bad' : signal.value > 0.2 ? 'warn' : 'good') };
  const roDivisions: Readout = { label: ui('roDivisions'), value: () => num(divisions), tone: () => 'neutral' };
  const roSensitive: Readout = { label: ui('roSensitive'), value: () => num(sens), tone: () => 'neutral' };
  const roResistant: Readout = { label: ui('roResistant'), value: () => num(resist), tone: () => (resist > 20 ? 'bad' : resist > 8 ? 'warn' : 'good') };

  const leaveStep = (): void => {
    for (const l of labels) l.h.remove();
    labels.length = 0; timers.length = 0;
    ctx.controls([]); ctx.readouts([]); ctx.compare(null); ctx.caption(null);
  };
  const begin = (id: StepId, cam: { pos: THREE.Vector3; look: THREE.Vector3 }): void => {
    step = id;
    applyScene();
    ctx.camera.free = false;
    void ctx.camera.flyTo(cam.pos, cam.look, 1.7, { arc: 0.7 }).then(() => { ctx.camera.free = true; });
  };
  const showCompare = (): void => ctx.compare({ before: ui('cmpBefore'), after: ui('cmpAfter'), value: compareValue, onChange: (k) => { compareValue = k; if (treatment !== 'none') stats.compared = true; } });

  // ───────── inspectables
  const inEgfr = (): boolean => scene === 'egfr';
  const recGlow = glow.add(recSlot), herGlow = glow.add(her[2]!.group);
  const kinGlowA = glow.add(kinaseMesh(wt[0])), kinGlowB = glow.add(kinaseMesh(mut[0]));
  ctx.inspect.add({ id: 'kinase', object: kinaseProxy, distance: 3, enabled: inEgfr, highlight: (k) => { kinGlowA(k); kinGlowB(k); } });
  ctx.inspect.add({ id: 'receptor', object: recSlot, distance: 5.2, enabled: inEgfr, anchor: () => (mutant ? mut[0] : wt[0]).group.position.clone().setY(0.6), highlight: recGlow });
  ctx.inspect.add({ id: 'ligand', object: ligands[0]!.group, distance: 2.2, enabled: () => ligands[0]!.group.visible, highlight: glow.add(ligands[0]!.group) });
  (['ras', 'raf', 'mek', 'erk'] as const).forEach((id, i) => {
    const node = pathway.nodes[i]!;
    ctx.inspect.add({ id, object: node, evidence: 'simplified', distance: 2.6, highlight: glow.add(node) });
  });
  ctx.inspect.add({ id: 'antibody', object: antibodies[0]!.group, distance: 3.4, enabled: () => antibodies[0]!.group.visible, highlight: glow.add(antibodies[0]!.group) });
  ctx.inspect.add({ id: 'wrongDrug', object: drugB.group, distance: 2, enabled: () => drugB.group.visible, highlight: glow.add(drugB.group) });
  ctx.inspect.add({ id: 'tki', object: tki[0]!.group, distance: 2, enabled: () => tki[0]!.group.visible, highlight: glow.add(tki[0]!.group) });
  ctx.inspect.add({ id: 'her2', object: her[2]!.group, distance: 5.2, enabled: () => scene === 'her2', anchor: () => her[2]!.group.position.clone().setY(0.6), highlight: herGlow });
  ctx.inspect.add({ id: 'population', object: swarm.mesh, evidence: 'simplified', distance: 7.5, enabled: () => step === 'resistance', anchor: () => POP_CENTRE.clone() });

  const steps: Step[] = [
    {
      id: 'signal', evidence: 'established',
      enter: () => {
        scene = 'egfr'; mutant = false; ligand = 'free'; resetDrugs(false);
        begin('signal', HOME);
        ctx.caption(ui('capSignal'), 6);
        ctx.controls([{ kind: 'button', id: 'ligand', label: ui('btnLigand'), primary: true, enabled: () => ligand === 'free', onPress: releaseLigand }]);
        ctx.readouts([roSignal, roDivisions]);
        addLabel('lblOutside', fixed(-5.4, 1.3, 0));
        addLabel('lblInside', fixed(-5.4, -1.3, 0));
        addLabel('lblNucleus', fixed(1.6, -5.3, 1.5), () => signal.value > 0.5, 'warn');
        addLabel('lblCell', over(monitor.group, 1.7), always, 'neutral', true);
      },
      progress: () => (ctx.inspect.count(['receptor', 'ligand', 'kinase']) + (stats.signalled ? 1 : 0)) / 4,
      exit: leaveStep,
    },
    {
      id: 'mutation', evidence: 'established',
      enter: () => {
        scene = 'egfr'; resetDrugs(false);
        begin('mutation', HOME);
        ctx.controls([{
          kind: 'choice', id: 'receptor', label: ui('ctlReceptor'), value: mutant ? 'mutant' : 'normal',
          options: [{ id: 'normal', label: ui('optNormal') }, { id: 'mutant', label: ui('optMutant') }],
          onChange: (o) => {
            mutant = o === 'mutant'; ligand = 'free'; ligK.goal = 0;
            applyScene();
            ctx.toast(ui(mutant ? 'toastMutant' : 'toastNormal'), mutant ? 'bad' : 'neutral');
            if (mutant) { ctx.caption(ui('capMutant'), 6); ctx.audio.sfx('warning', { gain: 0.6 }); ctx.audio.music('tension'); }
          },
        }, { kind: 'button', id: 'ligand', label: ui('btnLigand'), enabled: () => ligand === 'free' && !mutant, onPress: releaseLigand }]);
        ctx.readouts([roSignal, roDivisions]);
        addLabel('lblNoLigand', fixed(0, 2.6, 0), () => mutant, 'bad');
        addLabel('lblAtp', () => v1.copy(pocket(1)).setY(pockets[1]!.y - 0.45), () => mutant, 'neutral');
        addLabel('lblNucleus', fixed(1.6, -5.3, 1.5), () => signal.value > 0.5, 'warn');
        addLabel('lblCell', over(monitor.group, 1.7), always, 'neutral', true);
      },
      progress: () => ((mutant ? 1 : 0) + ctx.inspect.count(['ras', 'raf', 'mek', 'erk'])) / 5,
      exit: leaveStep,
    },
    {
      id: 'lockKey', evidence: 'simplified',
      enter: () => {
        scene = 'egfr'; mutant = true; stats.tries = 0;
        resetDrugs(true);
        begin('lockKey', CAM_LOCK);
        ctx.caption(ui('capLock'), 7);
        ctx.controls([
          { kind: 'button', id: 'dockA', label: ui('btnDockA'), enabled: () => !busy && !docked, onPress: dockA },
          { kind: 'button', id: 'dockB', label: ui('btnDockB'), enabled: () => !busy && !docked, onPress: dockB },
          { kind: 'button', id: 'dockC', label: ui('btnDockC'), enabled: () => !busy && !docked, onPress: dockC },
        ]);
        ctx.readouts([roSignal, roDivisions]);
        addLabel('lblA', over(moverA.obj, 0.75), () => resting(moverA));
        addLabel('lblB', over(moverB.obj, 0.55), () => resting(moverB));
        addLabel('lblC', over(moverC[1]!.obj, 0.55), () => resting(moverC[1]!));
        addLabel('lblAtp', () => v1.copy(pocket(1)).setY(pockets[1]!.y - 0.45), () => atpK.value > 0.6, 'neutral');
      },
      progress: () => (docked ? 1 : Math.min(0.6, stats.tries * 0.3)),
      exit: leaveStep,
    },
    {
      id: 'antibody', evidence: 'simplified',
      enter: () => {
        resetDrugs(false);
        scene = 'her2'; treatment = 'none'; compareValue = 1;
        begin('antibody', CAM_HER2);
        ctx.caption(ui('capHer2'), 7);
        ctx.controls([{
          kind: 'choice', id: 'treatment', label: ui('ctlTreatment'), value: 'none',
          options: [{ id: 'none', label: ui('optNone') }, { id: 'antibody', label: ui('optAntibody') }, { id: 'inhibitor', label: ui('optInhibitor') }],
          onChange: (o) => {
            treatment = o === 'antibody' ? 'antibody' : o === 'inhibitor' ? 'inhibitor' : 'none';
            compareValue = 1; showCompare();
            ctx.toast(ui(treatment === 'antibody' ? 'toastAntibody' : treatment === 'inhibitor' ? 'toastInhibitor' : 'toastUntreated'), treatment === 'none' ? 'warn' : 'good');
            ctx.audio.sfx(treatment === 'none' ? 'uiBack' : 'inject');
          },
        }]);
        ctx.readouts([roSignal, roDivisions]);
        showCompare();
        addLabel('lblFlag', () => v1.copy(antibodies[1]!.group.position).add(v2.set(0.45, 0.85, 0)), () => abK.value > 0.75, 'good');
        addLabel('lblNk', over(nk.group, 1.1), () => abK.value > 0.75, 'good');
        addLabel('lblNucleus', fixed(1.6, -5.3, 1.5), () => signal.value > 0.5, 'warn');
      },
      progress: () => ((stats.triedAb ? 1 : 0) + (stats.triedTki ? 1 : 0) + (stats.compared ? 1 : 0)) / 3,
      exit: () => { leaveStep(); treatment = 'none'; },
    },
    {
      id: 'resistance', evidence: 'simplified',
      enter: () => {
        resetDrugs(false);
        scene = 'egfr'; mutant = true;
        begin('resistance', CAM_RESIST);
        seedPopulation();
        // Treatment with the first inhibitor is already under way.
        dockTki(moverC); docked = true; blockGoal = 1; block.value = 1; atpK.value = 0;
        ctx.caption(ui('capResist'), 7);
        ctx.audio.music('tension');
        ctx.controls([
          { kind: 'button', id: 'retest', label: ui('btnRetest'), enabled: () => emerged && !retested, onPress: retest },
          { kind: 'button', id: 'nextGen', label: ui('btnNextGen'), primary: true, enabled: () => retested && !switching, onPress: switchDrug },
        ]);
        ctx.readouts([roSensitive, roResistant, roSignal]);
        addLabel('lblPopulation', fixed(POP_CENTRE.x, POP_CENTRE.y + 2.6, POP_CENTRE.z), always, 'neutral', true);
        addLabel('lblPocket', () => v1.copy(pocket(1)).add(v2.set(0.5, 0.35, 0)), () => retested, 'bad', true);
        addLabel('lblCell', over(monitor.group, 1.7), always, 'neutral', true);
      },
      update: (dt) => stepPopulation(dt),
      progress: () => (emerged ? 1 : clamp01((resist - 2) / 12) * 0.9) / 3 + (retested ? 1 : 0) / 3 + (controlled ? 1 : 0) / 3,
      exit: leaveStep,
    },
  ];

  const mission: Mission = {
    group, steps,
    quiz: [
      { id: 'q1', options: 3, correct: 0 },
      { id: 'q2', options: 3, correct: 2 },
      { id: 'q3', options: 3, correct: 1 },
      { id: 'q4', options: 3, correct: 1 },
      { id: 'q5', options: 3, correct: 2 },
    ],
    // The mission opens from further back and the first step flies in to the membrane.
    home: { pos: new THREE.Vector3(-5, 6, 25), look: HOME.look.clone() },
    bounds: 10, minDist: 1.2, maxDist: 28,
    look: { exposure: 1.08, bloomStrength: 0.75, bloomThreshold: 0.72, vignette: 0.6 },
    background: new THREE.Color(0x040810),
    fog: new THREE.FogExp2(0x06121c, 0.028),
    update: (dt, time) => {
      for (let i = timers.length - 1; i >= 0; i--) { const tm = timers[i]!; if ((tm.t -= dt) <= 0) { timers.splice(i, 1); tm.fn(); } }

      // ── growth factor cycle (normal receptor only)
      if (ligand === 'binding' && ligK.value > 0.97) {
        ligand = 'bound'; boundTimer = 7;
        ctx.toast(ui('toastBound'), 'good'); ctx.audio.sfx('bind'); ctx.audio.sfx('pulse', { gain: 0.7 });
      } else if (ligand === 'bound' && (boundTimer -= dt) <= 0) {
        ligand = 'leaving';
        ctx.toast(ui('toastOff'), 'neutral');
      } else if (ligand === 'leaving' && ligK.value < 0.03) ligand = 'free';
      const engaged = ligand === 'binding' || ligand === 'bound';
      ligK.goal = engaged && !mutant ? 1 : 0; ligK.step(dt);
      pairK.goal = mutant || ligand === 'bound' ? 1 : 0; pairK.step(dt);
      const sep = lerp(APART, PAIRED, smooth(pairK.value));
      wt[0].group.position.x = -sep; wt[1].group.position.x = sep;
      mut[0].group.position.x = -PAIRED; mut[1].group.position.x = PAIRED;
      ligands.forEach((l, i) => {
        wt[i]!.site.getWorldPosition(v1);
        v2.copy(LIG_REST[i]!); v2.y += Math.sin(time * 0.9 + i * 2) * 0.15;
        l.group.position.lerpVectors(v2, v1, smooth(ligK.value));
      });

      // ── receptor activity, drug block and the resulting signal
      block.goal = scene === 'egfr' ? blockGoal : 0; block.step(dt);
      abK.goal = scene === 'her2' && treatment === 'antibody' ? compareValue : 0; abK.step(dt);
      tkiK.goal = scene === 'her2' && treatment === 'inhibitor' ? compareValue : 0; tkiK.step(dt);
      if (abK.value > 0.9) stats.triedAb = true;
      if (tkiK.value > 0.9) stats.triedTki = true;
      recAct.goal = scene === 'her2' || mutant || (ligand === 'bound' && pairK.value > 0.8) ? 1 : 0; recAct.step(dt);
      signal.goal = scene === 'egfr' ? recAct.value * (1 - block.value) : recAct.value * (1 - Math.max(0.82 * abK.value, 0.95 * tkiK.value));
      signal.step(dt);
      if (step === 'signal' && ligand === 'bound' && signal.value > 0.8) stats.signalled = true;
      for (const r of wt) { r.setActivity(recAct.value); r.setBlocked(0); }
      for (const r of mut) { r.setActivity(recAct.value); r.setBlocked(block.value); }
      pathway.setFlow(signal.value);
      const pulse = 0.6 + 0.4 * Math.sin(time * 5);
      nucleusMat.emissiveIntensity = signal.value * (0.1 + 0.22 * pulse);
      nucleusLight.intensity = signal.value * 9 * pulse;

      // ── ATP sits in the pocket of an active kinase until a drug takes its place
      atpK.goal = scene === 'egfr' && recAct.value > 0.5 && blockGoal < 0.5 ? 1 : 0; atpK.step(dt);
      atps.forEach((a, i) => {
        const r = mutant ? mut[i]! : wt[i]!, side = i === 0 ? -1 : 1, away = 1 - atpK.value;
        r.kinaseSite.getWorldPosition(v1);
        a.group.position.set(v1.x + side * away * 1.4, v1.y - away * 0.8, v1.z + away * 0.9);
        a.group.scale.setScalar(Math.max(0.001, smooth(atpK.value)));
        a.group.visible = scene === 'egfr' && atpK.value > 0.02;
      });
      gate.goal = step === 'resistance' && emerged ? 1 : 0; gate.step(dt);
      for (const g of gates) g.scale.setScalar(Math.max(0.001, gate.value));
      (mutant ? mut[0] : wt[0]).kinaseSite.getWorldPosition(kinaseProxy.position);
      kinaseProxy.position.x += 0.22; kinaseProxy.position.y -= 0.05;

      // ── HER2 scene: antibodies outside, inhibitors inside, a natural killer cell drawn to the flagged cell
      if (scene === 'her2') {
        const a = smooth(abK.value), k = smooth(tkiK.value), s = PAIRED + 0.5 * a;
        her.forEach((r, i) => {
          const c = HER_PAIRS[i >> 1]!, side = i % 2 === 0 ? -1 : 1;
          r.group.position.set(c.x + side * s, 0, c.z);
          r.setActivity(1); r.setBlocked(Math.max(tkiK.value, 0.45 * abK.value));
          const d = herDrugs[i]!;
          d.group.visible = tkiK.value > 0.02;
          if (d.group.visible) {
            r.kinaseSite.getWorldPosition(v1);
            d.group.position.set(lerp(v1.x + side * 1.3, v1.x, k), lerp(3 + (i % 3) * 0.3, v1.y, k), lerp(1.7, v1.z, k));
          }
        });
        antibodies.forEach((ab, i) => {
          ab.group.visible = abK.value > 0.02;
          if (!ab.group.visible) return;
          tipDock(ab, her[i * 2 + 1]!, v1);
          const away = 1 - a;
          ab.group.position.set(v1.x + (i - 1) * 1.5 * away, v1.y + 5.5 * away, v1.z + 2 * away);
        });
        nk.group.visible = abK.value > 0.02;
        nk.group.position.set(lerp(10, 5.2, a), lerp(8.5, 4.9, a) + Math.sin(time * 0.7) * 0.12, lerp(-5, -1.4, a));
        nk.state.active = abK.value;
      } else {
        nk.group.visible = false;
        for (const d of herDrugs) d.group.visible = false;
        if (step !== 'lockKey') { antibodies[0]!.group.visible = false; }
        antibodies[1]!.group.visible = antibodies[2]!.group.visible = false;
        // ── drug candidates: in flight, docked, hovering without a grip, or waiting
        for (const m of movers) {
          if (!m.obj.visible || m.flight.step(dt, m.obj.position)) continue;
          if (m.dock) m.obj.position.copy(m.dock());
          else if (m.hold) m.obj.position.set(m.hold.x + Math.sin(time * 11 + m.phase) * 0.05, m.hold.y + Math.sin(time * 13) * 0.04, m.hold.z + Math.cos(time * 9) * 0.05);
          else m.obj.position.set(m.rest.x, m.rest.y + Math.sin(time * 0.9 + m.phase) * 0.1, m.rest.z);
        }
      }

      // ── what the signal does to the whole cell
      meter = signal.value > 0.3 ? meter + (signal.value * dt) / 6 : Math.max(0, meter - dt * 0.5);
      if (meter >= 1) { meter = 0; divisions++; flashK = 1; ctx.audio.sfx('divide', { gain: 0.5 }); }
      flashK = Math.max(0, flashK - dt * 1.5);
      monitor.state.dividing = meter; monitor.state.highlight = flashK;
      monitor.state.active = signal.value * 0.4;

      bag.update(dt, time);
      glow.apply(dt);
      for (const l of labels) l.h.setVisible(l.vis());
      ambient.follow(ctx.camera.target);
    },
    dispose: () => {
      for (const l of labels) l.h.remove();
      labels.length = 0; timers.length = 0;
      swarm.dispose();
      gateGeo.dispose(); gateMat.dispose();
      bag.dispose(group);
    },
  };
  applyScene();
  return mission;
};
