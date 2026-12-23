// Mission 3 — Immunotherapy.
// Two stages share the origin and are shown one at a time:
//   cell view      a sheet of ten tissue cells (two rows along X at z = ±1.25, y ≈ 0) with three T cells
//                  hovering above it (y ≈ 3.4). Camera home: (0, 4.6, 11.5) looking at (0, 1, 0).
//   molecular view the contact between one T cell and one tumour cell: the T cell membrane at y = +1.3
//                  (receptors hang down), the tumour membrane at y = −1.3. Camera: (0.6, 0.5, 9.5) → (0.4, 0, 0).
// The simulation is a small state machine: tissue cells (alive, MHC, PD-L1, stress) and T cells
// (idle → go → scan → kill → back, or switched off by PD-L1 until enough antibody has arrived).
import * as THREE from 'three';
import type { Control, LabelHandle, Mission, MissionFactory, Readout, Step } from './types.ts';
import { Eased, PropBag, addLabLights } from './kit.ts';
import { Highlighter, approach, dimMaterials, pointerNdc } from './m3-fx.ts';
import { makeCell, type Cell } from '../bio/cells.ts';
import { makeAntibody, makeMembranePatch, makeMotes, makeReceptor } from '../bio/molecules.ts';
import { makeAmbientMotes, makeBackdrop, makeMatrixFibers } from '../bio/environment.ts';
import { organicMaterial } from '../bio/common.ts';
import { Rng, clamp01, smooth } from '../core/util.ts';
import { formatNumber } from '../i18n.ts';

type View = 'cell' | 'mol';
type StepId = 'patrol' | 'recognise' | 'brake' | 'inhibitor' | 'limits';
type Mode = 'idle' | 'go' | 'scan' | 'kill' | 'back' | 'inflame';
type Target = 'pd1' | 'pdl1';

interface Tissue {
  cell: Cell; tumour: boolean; pos: THREE.Vector3; alive: boolean; dying: boolean; mhc: boolean;
  pdl1: Eased; markers: Eased; stress: number; visited: boolean; claimed: boolean; grow: number;
  /** Highlight sources: the engine's hover/selection and the T cell's scan. */
  hover: number; scan: number;
}
interface TCell {
  cell: Cell; home: THREE.Vector3; pos: THREE.Vector3; mode: Mode; target: Tissue | null; t: number; emit: number;
  exhausted: boolean; wasExhausted: boolean; off: Eased; threshold: number; mats: THREE.MeshPhysicalMaterial[]; phase: number;
}

const UNIT = 0.9;                 // radius of a typical tissue cell in world units
const PD1_COLOR = 0x6f7fe0, PDL1_COLOR = 0xc86ad8, ANTIBODY_COLOR = 0xe0c47a;
const PDL1_PER_CELL = 10;
const CELL_CAM = { pos: new THREE.Vector3(0, 4.6, 11.5), look: new THREE.Vector3(0, 1, 0) };
const MOL_CAM = { pos: new THREE.Vector3(0.6, 0.5, 9.5), look: new THREE.Vector3(0.4, 0, 0) };
const UP = new THREE.Vector3(0, 1, 0);

export const createM3: MissionFactory = (ctx) => {
  const group = new THREE.Group();
  const bag = new PropBag();
  const glow = new Highlighter();
  const low = ctx.quality === 'low';
  const rng = new Rng(303);
  const ui = (k: string): string => `m3.ui.${k}`;
  const num = (n: number): string => formatNumber(Math.round(n));
  const percent = (x: number): string => ctx.t(ui('valPercent'), { n: num(x * 100) });

  // ───────── environment
  const backdrop = bag.add(makeBackdrop({ top: 0x0b2536, bottom: 0x03080f, glow: 0x1a5068 }));
  const ambient = bag.add(makeAmbientMotes({ count: low ? 140 : 300, radius: 14, color: 0xa8dcf5 }));
  group.add(backdrop.group, ambient.group);
  addLabLights(group, { key: 2.3, rim: 1.2, ambient: 0.75, rimColor: 0xff8a9a });
  const warm = new THREE.PointLight(0xff6a8a, 5, 16); warm.position.set(0, 2.4, 3.5);
  group.add(warm);

  const cellStage = new THREE.Group(), molStage = new THREE.Group();
  molStage.visible = false;
  group.add(cellStage, molStage);
  const fibres = bag.add(makeMatrixFibers({ radius: 11, count: low ? 80 : 170, color: 0x8ea4ba, seed: 3 }));
  fibres.group.position.set(0, -1.5, -2);
  cellStage.add(fibres.group);
  const fx = bag.add(makeMotes({ max: low ? 300 : 600, size: 0.09 }));
  cellStage.add(fx.group);

  // ───────── tissue: two rows of five; the middle three of each row are tumour cells
  const tissue: Tissue[] = [];
  const XS = [-4.6, -2.3, 0, 2.3, 4.6];
  for (let row = 0; row < 2; row++) for (let i = 0; i < 5; i++) {
    const tumour = i >= 1 && i <= 3;
    const cell = bag.add(makeCell({ kind: tumour ? 'cancer' : 'healthy', radius: UNIT, seed: 11 + row * 5 + i, detail: 1 }));
    const pos = new THREE.Vector3(XS[i]! + rng.range(-0.12, 0.12), rng.range(-0.15, 0.15), row === 0 ? -1.25 : 1.25);
    cell.group.position.copy(pos);
    cell.state.markers = 0.5;
    cellStage.add(cell.group);
    tissue.push({ cell, tumour, pos, alive: true, dying: false, mhc: true, pdl1: new Eased(0, 2), markers: new Eased(0.5, 3), stress: 0, visited: false, claimed: false, grow: 1, hover: 0, scan: 0 });
  }
  const tumours = tissue.filter((c) => c.tumour), healthy = tissue.filter((c) => !c.tumour);
  const refTumour = tissue[7]!, refHealthy = tissue[5]!;   // front row: middle tumour cell, left healthy cell

  // PD-L1 knobs on the tumour cells: one instanced mesh, laid on the live cell surfaces every frame.
  const pdl1Mat = organicMaterial({ color: 0xffffff, rim: PDL1_COLOR, rimStrength: 0.7, inner: PDL1_COLOR, innerStrength: 0.3, emissive: PDL1_COLOR, emissiveIntensity: 0.35, roughness: 0.4 });
  const pdl1Mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), pdl1Mat, tumours.length * PDL1_PER_CELL);
  pdl1Mesh.frustumCulled = false;
  pdl1Mesh.raycast = () => { /* decorative */ };
  cellStage.add(pdl1Mesh);
  const pdl1Live = new THREE.Color(PDL1_COLOR), pdl1Capped = new THREE.Color(0x8f8676);

  // ───────── T cells
  const tcells: TCell[] = [];
  const HOMES = [new THREE.Vector3(-3.3, 3.3, 0.2), new THREE.Vector3(0, 3.7, 0.4), new THREE.Vector3(3.3, 3.3, 0.2)];
  const THRESHOLDS = [0.6, 0.3, 0.9];
  for (let i = 0; i < 3; i++) {
    const cell = bag.add(makeCell({ kind: 'tcell', radius: UNIT, seed: 31 + i, detail: i === 1 ? 2 : 1 }));
    cell.state.markers = 0.4; cell.state.active = 0.15;
    cell.update(0, 0);   // builds the receptor studs now, so their material is known to the dimmer below
    cell.group.position.copy(HOMES[i]!);
    cellStage.add(cell.group);
    tcells.push({ cell, home: HOMES[i]!, pos: HOMES[i]!.clone(), mode: 'idle', target: null, t: 0, emit: 0, exhausted: false, wasExhausted: false, off: new Eased(0, 3), threshold: THRESHOLDS[i]!, mats: [], phase: i * 2.1 });
  }
  const hero = tcells[1]!;

  // Enlarged single receptors on three cells, so the molecules can be inspected at the cell scale.
  const stud = (host: Cell, kind: 'tcr' | 'mhc', dir: THREE.Vector3): ReturnType<typeof makeReceptor> => {
    const r = bag.add(makeReceptor({ kind, scale: 0.27, seed: 5 }));
    dir.normalize();
    r.group.position.copy(dir).multiplyScalar(host.radius * 0.96);
    r.group.quaternion.setFromUnitVectors(UP, dir);
    host.group.add(r.group);
    return r;
  };
  const tcrStud = stud(hero.cell, 'tcr', new THREE.Vector3(0, -0.78, 0.62));
  const antigenStud = stud(refTumour.cell, 'mhc', new THREE.Vector3(0, 0.78, 0.62));
  const selfStud = stud(refHealthy.cell, 'mhc', new THREE.Vector3(0, 0.78, 0.62));
  // The self peptide is drawn in the green of the healthy cell's own markers rather than antigen amber.
  selfStud.group.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && m.geometry.type === 'CapsuleGeometry') { const mat = m.material as THREE.MeshPhysicalMaterial; mat.color.set(0x8fd9b8); mat.emissive.set(0x4fb890); }
  });
  const studMats = dimMaterials(tcrStud.group);
  for (const t of tcells) t.mats = dimMaterials(t.cell.group).filter((m) => !studMats.includes(m));

  // ───────── molecular stage
  const tumourMembrane = bag.add(makeMembranePatch({ width: 9, depth: 5, color: 0xb98a94, density: low ? 3 : 5 }));
  tumourMembrane.group.position.y = -1.3;
  const tMembrane = bag.add(makeMembranePatch({ width: 9, depth: 5, color: 0x7fa6c8, density: low ? 3 : 5 }));
  tMembrane.group.position.y = 1.3;
  const mhcM = bag.add(makeReceptor({ kind: 'mhc', seed: 2 })); mhcM.group.position.set(-1.7, -1.3, 0);
  const tcrM = bag.add(makeReceptor({ kind: 'tcr', seed: 3 })); tcrM.group.position.set(-1.7, 1.3, 0); tcrM.group.rotation.z = Math.PI;
  const pd1M = bag.add(makeReceptor({ kind: 'pd1', color: PD1_COLOR, seed: 4 })); pd1M.group.position.set(1.5, 1.3, 0); pd1M.group.rotation.z = Math.PI;
  const pdl1M = bag.add(makeReceptor({ kind: 'pdl1', color: PDL1_COLOR, seed: 6 })); pdl1M.group.position.set(1.5, -1.3, 0);
  const antibody = bag.add(makeAntibody({ color: ANTIBODY_COLOR, scale: 0.62, seed: 2 }));
  antibody.group.rotation.z = 0.95;   // one arm points along −X, toward the receptor it will cover
  antibody.group.visible = false;
  const mfx = bag.add(makeMotes({ max: low ? 160 : 320, size: 0.07 }));
  molStage.add(tumourMembrane.group, tMembrane.group, mhcM.group, tcrM.group, pd1M.group, pdl1M.group, antibody.group, mfx.group);

  // ───────── state
  let step: StepId = 'patrol';
  let view: View = 'cell';
  let pdl1On = false;
  let target: Target = 'pd1';
  let amount = 3;
  let blockGoal = 0;
  const blockade = new Eased(0, 0.8);
  const molK = new Eased(0, 2.2);           // 0 = checkpoint engaged … 1 = checkpoint blocked (molecular view)
  let compareValue = 0;
  let partialTimer = 0;
  let mhcLoss = false, overactive = false;
  let hider: Tissue | null = null;
  let molEmit = 0, drugEmit = 0;
  const stats = { kills: 0, stepKills: 0, healthyChecked: 0, exhausted: 0, released: false, reactivated: 0, freedKills: 0, hiddenTried: false, inflamedSeen: false, triedMhc: false, triedOver: false };
  const synapse = new THREE.Vector3();
  let synapseOn = false;
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
  const mat4 = new THREE.Matrix4(), quat = new THREE.Quaternion(), scl = new THREE.Vector3(), col = new THREE.Color();

  const aliveTumours = (): number => tumours.reduce((n, c) => n + (c.alive ? 1 : 0), 0);
  const activeT = (): number => tcells.reduce((n, t) => n + (t.exhausted ? 0 : 1), 0);
  const inflammation = (): number => healthy.reduce((s, c) => s + c.stress, 0) / healthy.length;

  function revive(c: Tissue): void {
    c.alive = true; c.dying = false; c.visited = false; c.claimed = false; c.mhc = true; c.stress = 0; c.grow = 0;
    c.cell.state.apoptosis = 0; c.cell.state.health = 1; c.cell.state.active = 0;
  }
  /** Surviving tumour cells keep dividing between steps: make sure at least `n` are present. */
  function ensureTumours(n: number): void {
    for (const c of tumours) { if (aliveTumours() >= n) break; if (!c.alive) revive(c); }
  }
  function recall(t: TCell): void {
    if (t.target) {
      t.target.claimed = false;
      if (t.target.alive && t.target.tumour) { t.target.cell.state.apoptosis = 0; t.target.cell.state.active = 0; }
      t.target = null;
    }
    if (t.mode !== 'idle') t.mode = 'back';
  }
  const contact = (t: TCell, c: Tissue, out: THREE.Vector3): THREE.Vector3 =>
    out.copy(c.pos).add(v3.set(0.12, c.cell.radius + t.cell.radius * 0.8, 0.25));

  function send(c: Tissue): void {
    if (!c.alive || c.claimed || step === 'patrol') return;
    let best: TCell | null = null, bestD = Infinity;
    for (const t of tcells) {
      if (t.exhausted || (t.mode !== 'idle' && t.mode !== 'back')) continue;
      const d = t.pos.distanceToSquared(c.pos);
      if (d < bestD) { best = t; bestD = d; }
    }
    if (!best) { ctx.toast(ui('toastNoActive'), 'warn'); ctx.audio.sfx('warning', { gain: 0.6 }); return; }
    best.mode = 'go'; best.target = c; best.t = 0; c.claimed = true;
    ctx.audio.sfx('whoosh', { gain: 0.6 });
  }
  function sendNext(): void {
    const free = (c: Tissue): boolean => c.alive && !c.claimed;
    let pick: Tissue | undefined;
    if (step === 'recognise') pick = stats.stepKills >= 3 ? healthy.find((c) => free(c) && !c.visited) : tumours.find(free);
    else if (step === 'limits' && hider && free(hider)) pick = hider;
    else pick = tumours.find((c) => free(c) && !c.visited) ?? tumours.find(free);
    pick ??= tissue.find((c) => free(c) && !c.visited);
    if (pick) send(pick);
  }

  // ───────── clicking a tissue cell sends a T cell to it (the engine's own click only opens inspectables)
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  const pickList: THREE.Object3D[] = [...tissue.map((c) => c.cell.membrane), ...tcells.map((t) => t.cell.membrane)];
  const byMembrane = new Map<THREE.Object3D, Tissue>(tissue.map((c) => [c.cell.membrane, c]));
  const dom = ctx.renderer.gl.domElement;
  const onPointerUp = (e: PointerEvent): void => {
    if (e.button !== 0 || ctx.camera.dragged || ctx.camera.flying || view !== 'cell' || step === 'patrol') return;
    ray.setFromCamera(pointerNdc(e, mouse), ctx.camera.camera);
    const hit = ray.intersectObjects(pickList, false)[0];
    const c = hit ? byMembrane.get(hit.object) : undefined;   // a T cell in front is not a target
    if (c) send(c);
  };
  dom.addEventListener('pointerup', onPointerUp);

  // ───────── labels (visibility re-evaluated every frame)
  const labels: { h: LabelHandle; vis: () => boolean }[] = [];
  const addLabel = (key: string, anchor: THREE.Object3D | (() => THREE.Vector3), vis: () => boolean, tone?: 'good' | 'warn' | 'bad' | 'neutral', simplified = false): void => {
    labels.push({ h: ctx.label(ui(key), anchor, { tone, evidence: simplified ? 'simplified' : undefined }), vis });
  };
  const clearLabels = (): void => { for (const l of labels) l.h.remove(); labels.length = 0; };
  const inCell = (): boolean => view === 'cell', inMol = (): boolean => view === 'mol';
  const fixed = (x: number, y: number, z: number): (() => THREE.Vector3) => { const p = new THREE.Vector3(x, y, z); return () => p; };
  const above = (c: { pos: THREE.Vector3; cell: Cell }, lift = 0.3): (() => THREE.Vector3) => { const p = new THREE.Vector3(); return () => p.copy(c.pos).setY(c.pos.y + c.cell.radius + lift); };
  function exhaustedLabels(): void {
    for (const t of tcells) addLabel('lblExhausted', above(t, 0.15), () => inCell() && t.exhausted, 'bad');
  }
  function molLabels(withAntibody = false): void {
    addLabel('lblTMembrane', fixed(-3.7, 1.9, 0), inMol);
    addLabel('lblTumourMembrane', fixed(-3.7, -1.9, 0), inMol);
    addLabel('lblTcrMhc', fixed(-1.7, 0, 0.2), inMol);
    addLabel('lblPd1', () => v1.copy(pd1M.group.position).setY(0.85), inMol);
    addLabel('lblPdl1', () => v2.copy(pdl1M.group.position).setY(-0.75), inMol);
    addLabel('lblStop', () => v3.copy(pd1M.group.position).setY(2.25), () => inMol() && molK.value < 0.4, 'bad', true);
    // The two never show together: the antibody label appears once the brake is covered.
    if (withAntibody) addLabel('lblAntibody', () => antibody.group.position, () => inMol() && molK.value > 0.6, 'good');
  }

  // ───────── view switching and per-step panels
  function setView(v: View, fly = true): void {
    if (v === view) return;
    view = v;
    ctx.renderer.flash(0x02060a, 0.85);
    cellStage.visible = v === 'cell'; molStage.visible = v === 'mol';
    ctx.renderer.dof = v === 'mol';
    const cam = v === 'cell' ? CELL_CAM : MOL_CAM;
    if (fly) { ctx.camera.set(cam.pos, cam.look); ctx.camera.free = true; }
    ctx.audio.sfx(v === 'mol' ? 'dive' : 'whoosh', { gain: 0.7 });
    if (v === 'mol') ctx.caption(ui('capMol'), 5);
    panels();
  }
  const viewButton = (): Control => ({ kind: 'button', id: 'view', label: ui(view === 'cell' ? 'btnMolView' : 'btnCellView'), onPress: () => setView(view === 'cell' ? 'mol' : 'cell') });
  const sendButton = (): Control => ({ kind: 'button', id: 'send', label: ui('btnSendNext'), enabled: () => view === 'cell', onPress: sendNext });
  const onOff = (id: string, label: string, value: boolean, set: (on: boolean) => void): Control => ({
    kind: 'choice', id, label: ui(label), value: value ? 'on' : 'off',
    options: [{ id: 'off', label: ui('optOff') }, { id: 'on', label: ui('optOn') }], onChange: (o) => set(o === 'on'),
  });
  const roTumour: Readout = { label: ui('roTumour'), value: () => num(aliveTumours()), tone: () => (aliveTumours() === 0 ? 'good' : 'neutral') };
  const roKilled: Readout = { label: ui('roKilled'), value: () => num(stats.kills), tone: () => (stats.kills > 0 ? 'good' : 'neutral') };
  const roActive: Readout = { label: ui('roActive'), value: () => ctx.t(ui('valOfTotal'), { n: num(activeT()), total: num(tcells.length) }), tone: () => (activeT() === 0 ? 'bad' : activeT() < tcells.length ? 'warn' : 'good') };
  const roBlockade: Readout = { label: ui('roBlockade'), value: () => percent(blockade.value), tone: () => (blockade.value > 0.85 ? 'good' : 'neutral') };
  const roInflammation: Readout = { label: ui('roInflammation'), value: () => percent(inflammation()), tone: () => (inflammation() > 0.5 ? 'bad' : inflammation() > 0.15 ? 'warn' : 'good') };

  /** (Re)issues the controls, readouts and compare slider of the current step for the current view. */
  function panels(): void {
    ctx.compare(null);
    if (step === 'patrol') { ctx.controls([]); ctx.readouts([]); }
    else if (step === 'recognise') { ctx.controls([sendButton()]); ctx.readouts([roKilled, roTumour]); }
    else if (step === 'brake') { ctx.controls([sendButton(), viewButton()]); ctx.readouts([roActive, roTumour]); }
    else if (step === 'inhibitor') {
      ctx.controls([
        { kind: 'choice', id: 'target', label: ui('ctlTarget'), value: target, options: [{ id: 'pd1', label: ui('optPd1') }, { id: 'pdl1', label: ui('optPdl1') }], onChange: (o) => { target = o === 'pdl1' ? 'pdl1' : 'pd1'; } },
        { kind: 'slider', id: 'amount', label: ui('ctlAmount'), min: 1, max: 10, step: 1, value: amount, format: (x) => num(x), onChange: (x) => { amount = x; } },
        { kind: 'button', id: 'release', label: ui('btnRelease'), primary: true, enabled: () => blockGoal < 1, onPress: release },
        sendButton(), viewButton(),
      ]);
      ctx.readouts([roBlockade, roActive, roKilled]);
      if (view === 'mol' && stats.released) ctx.compare({ before: ui('cmpBefore'), after: ui('cmpAfter'), value: compareValue, onChange: (k) => { compareValue = k; } });
    } else {
      ctx.controls([
        onOff('mhcLoss', 'ctlMhcLoss', mhcLoss, setMhcLoss),
        onOff('overactive', 'ctlOveractive', overactive, setOveractive),
        sendButton(),
      ]);
      ctx.readouts([roActive, roInflammation, roTumour]);
    }
  }

  function release(): void {
    stats.released = true;
    blockGoal = clamp01(blockGoal + amount / 8);
    compareValue = 1;
    partialTimer = blockGoal < 0.9 ? 3.2 : 0;
    ctx.audio.sfx('inject');
    ctx.toast(ui('toastReleased'), 'neutral');
    // A cloud of antibody enters from the upper left and drifts toward the cells that carry its target.
    const n = (low ? 10 : 20) + amount * 3;
    for (const c of target === 'pd1' ? tcells : tumours.filter((x) => x.alive)) fx.emit(v1.set(-7, 6, 2), Math.ceil(n / 3), { speed: 1.2, life: 4, color: ANTIBODY_COLOR, size: 0.1, attract: c.pos });
    panels();
  }

  function setMhcLoss(on: boolean): void {
    mhcLoss = on;
    if (on) {
      stats.triedMhc = true;
      if (aliveTumours() === 0) ensureTumours(1);
      hider = tumours.find((c) => c.alive && !c.claimed) ?? tumours.find((c) => c.alive) ?? null;
      if (hider) { hider.mhc = false; hider.visited = false; }
      ctx.audio.sfx('warning', { gain: 0.5 });
    } else { if (hider) hider.mhc = true; hider = null; }
  }
  function setOveractive(on: boolean): void {
    overactive = on;
    if (on) {
      stats.triedOver = true;
      ctx.toast(ui('toastInflamed'), 'warn'); ctx.audio.sfx('warning', { gain: 0.5 });
    } else {
      for (const t of tcells) if (t.mode === 'inflame') recall(t);
      ctx.toast(ui('toastCalm'), 'good');
    }
  }

  // ───────── simulation
  function stepTCell(t: TCell, dt: number, time: number): void {
    const s = t.cell.state, c = t.target;
    t.off.goal = t.exhausted ? 1 : 0; t.off.step(dt);
    switch (t.mode) {
      case 'idle': {
        const bob = t.exhausted ? 0.04 : 0.22;
        v1.copy(t.home); v1.y += Math.sin(time * 0.8 + t.phase) * bob - t.off.value * 0.35; v1.x += Math.cos(time * 0.55 + t.phase) * bob;
        approach(t.pos, v1, 1.2 * dt);
        s.active += ((t.exhausted ? 0 : 0.15) - s.active) * Math.min(1, dt * 3);
        if (overactive && !t.exhausted && step === 'limits') {
          const h = healthy.filter((x) => !x.claimed).sort((a, b) => a.pos.distanceToSquared(t.pos) - b.pos.distanceToSquared(t.pos))[0];
          if (h) { t.mode = 'inflame'; t.target = h; h.claimed = true; }
        }
        break;
      }
      case 'go':
        if (!c || !c.alive) { recall(t); break; }
        s.active += (0.55 - s.active) * Math.min(1, dt * 3);
        if (approach(t.pos, contact(t, c, v1), 3.4 * dt)) { t.mode = 'scan'; t.t = 0; ctx.audio.sfx('scan', { gain: 0.6 }); }
        break;
      case 'scan':
        if (!c || !c.alive) { recall(t); break; }
        t.t += dt;
        contact(t, c, v1); v1.x += Math.sin(time * 9) * 0.05; v1.z += Math.cos(time * 7) * 0.05;
        approach(t.pos, v1, 1.5 * dt);
        c.scan = 0.35;
        if (t.t >= 1.1) resolve(t, c);
        break;
      case 'kill': {
        if (!c) { recall(t); break; }
        t.t += dt; t.emit -= dt;
        s.active += (1 - s.active) * Math.min(1, dt * 5);
        const k = clamp01(t.t / 2.4);
        c.cell.state.apoptosis = Math.max(c.cell.state.apoptosis, k * 0.5);
        c.cell.state.active = smooth(k * 2);
        synapse.copy(t.pos).lerp(c.pos, 0.5); synapseOn = true;
        if (t.emit <= 0) {
          t.emit = 0.09;
          // Perforin (pale) and granzymes (orange) cross the synapse toward the target.
          v2.copy(c.pos).sub(t.pos).normalize();
          fx.emit(v1.copy(t.pos).addScaledVector(v2, t.cell.radius * 0.8), low ? 1 : 2, { dir: v2, speed: 0.9, spread: 0.3, life: 1.3, color: Math.random() < 0.5 ? 0xfff2c8 : 0xff8a4a, size: 0.07, attract: c.pos });
        }
        if (k >= 1) {
          c.alive = false; c.dying = true; c.claimed = false; t.target = null; t.mode = 'back';
          stats.kills++; stats.stepKills++;
          ctx.audio.sfx('apoptosis'); ctx.camera.shake(0.12);
          ctx.toast(ui('toastKilled'), 'good');
          if (t.wasExhausted && stats.released) {
            if (stats.freedKills === 0) ctx.caption(ui('capFreed'), 6);
            stats.freedKills++;
            ctx.achieve('m3_brakesOff');
          }
        }
        break;
      }
      case 'inflame':
        if (!c || !overactive || t.exhausted) { recall(t); break; }
        s.active += (1 - s.active) * Math.min(1, dt * 3);
        contact(t, c, v1); v1.x += Math.sin(time * 3 + t.phase) * 0.12;
        approach(t.pos, v1, 2.2 * dt);
        t.emit -= dt;
        if (t.emit <= 0 && t.pos.distanceTo(c.pos) < c.cell.radius + 1.2) {
          t.emit = 0.3;
          fx.emit(t.pos, 1, { speed: 0.7, life: 1.8, color: 0xf0a0d8, size: 0.06 });   // inflammatory signals
        }
        break;
      case 'back':
        s.active += ((t.exhausted ? 0 : 0.15) - s.active) * Math.min(1, dt * 3);
        if (approach(t.pos, t.home, (t.exhausted ? 1.3 : 2.6) * dt)) t.mode = 'idle';
        break;
    }
    t.cell.group.position.copy(t.pos);
    t.cell.group.scale.setScalar(1 - 0.1 * t.off.value);
  }

  function resolve(t: TCell, c: Tissue): void {
    c.visited = true;
    const leave = (): void => { c.claimed = false; t.target = null; t.mode = 'back'; };
    if (!c.tumour) {
      stats.healthyChecked++;
      ctx.toast(ui('toastNoMatch'), 'neutral'); ctx.audio.sfx('uiBack', { gain: 0.7 });
      leave();
    } else if (!c.mhc) {
      stats.hiddenTried = true;
      ctx.toast(ui('toastHidden'), 'warn'); ctx.audio.sfx('warning', { gain: 0.6 });
      leave();
    } else if (pdl1On && blockade.value < t.threshold) {
      t.exhausted = true; t.wasExhausted = true; stats.exhausted++;
      ctx.toast(ui('toastExhausted'), 'bad'); ctx.audio.sfx('warning');
      leave();
    } else {
      t.mode = 'kill'; t.t = 0; t.emit = 0;
      ctx.toast(ui('toastMatch'), 'good'); ctx.audio.sfx('bind');
      ctx.audio.sfx('zap', { gain: 0.5 });
    }
  }

  function stepTissue(c: Tissue, dt: number): void {
    const s = c.cell.state;
    if (c.dying) { s.apoptosis = Math.min(1, s.apoptosis + dt / 2.6); if (s.apoptosis >= 1) c.dying = false; }
    if (c.grow < 1) c.grow = Math.min(1, c.grow + dt / 1.6);
    c.cell.group.scale.setScalar(Math.max(0.001, smooth(c.grow)));
    c.markers.goal = c.mhc ? 0.5 : 0; s.markers = c.markers.step(dt);
    c.pdl1.goal = c.tumour && pdl1On && c.alive ? 1 : 0; c.pdl1.step(dt);
    if (!c.tumour) {
      // Healthy tissue under over-active T cells: stressed where a T cell sits, less so around it; it recovers when the brakes return.
      const attended = tcells.some((t) => t.mode === 'inflame' && t.target === c && t.pos.distanceTo(c.pos) < c.cell.radius + 1.4);
      const goal = overactive && step === 'limits' ? (attended ? 0.85 : 0.5) : 0;
      c.stress += Math.sign(goal - c.stress) * Math.min(Math.abs(goal - c.stress), dt * (goal > c.stress ? 0.22 : 0.3));
      s.active = c.stress; s.health = 1 - 0.22 * c.stress;
    }
    c.scan = Math.max(0, c.scan - dt * 2);
    s.highlight = Math.max(c.hover, c.scan);
  }

  function layPdl1(): void {
    let i = 0;
    const capped = target === 'pdl1' ? blockade.value : 0;
    col.copy(pdl1Live).lerp(pdl1Capped, capped);
    for (const c of tumours) {
      const size = 0.085 * c.pdl1.value * smooth(c.grow) * (1 - smooth(clamp01(c.cell.state.apoptosis * 1.6)));
      for (let k = 0; k < PDL1_PER_CELL; k++, i++) {
        c.cell.surfacePosition(30 + k, v1);
        const len = v1.length() || 1;
        v1.multiplyScalar((len * smooth(c.grow) + 0.05) / len).add(c.pos);
        pdl1Mesh.setMatrixAt(i, mat4.compose(v1, quat, scl.setScalar(size)));
        pdl1Mesh.setColorAt(i, col);
      }
    }
    pdl1Mesh.instanceMatrix.needsUpdate = true;
    if (pdl1Mesh.instanceColor) pdl1Mesh.instanceColor.needsUpdate = true;
    pdl1Mesh.visible = pdl1On;
  }

  function stepMolecular(dt: number): void {
    // In the inhibitor step the compare slider drives the view once antibodies have been released.
    molK.goal = step === 'inhibitor' || step === 'limits' ? (stats.released ? compareValue : 0) : 0;
    const k = molK.step(dt), slide = smooth(k), engaged = 1 - k;
    const bound = target === 'pd1' ? pd1M : pdl1M, other = target === 'pd1' ? pdl1M : pd1M;
    bound.group.position.x = 1.5 + 1.15 * slide; other.group.position.x = 1.5;
    pd1M.setBlocked(target === 'pd1' ? k : 0); pdl1M.setBlocked(target === 'pdl1' ? k : 0);
    pd1M.setActivity(engaged);                 // the stop signal inside the T cell
    tcrM.setActivity(0.12 + 0.88 * k);         // the activating signal gets through once the brake is covered
    mhcM.setActivity(0);
    antibody.group.visible = k > 0.02;
    if (antibody.group.visible) {
      // Dock the tip of one arm on the receptor's binding face; approach from the right, in front.
      bound.site.getWorldPosition(v1);
      antibody.tips[0].getWorldPosition(v2).sub(antibody.group.getWorldPosition(v3));
      v1.sub(v2);
      const away = 1 - slide;
      antibody.group.position.set(v1.x + 4.5 * away, v1.y + 0.5 * away, v1.z + 2.6 * away);
    }
    molEmit -= dt;
    if (molEmit <= 0 && view === 'mol') {
      molEmit = 0.12;
      if (engaged > 0.5) {
        pd1M.kinaseSite.getWorldPosition(v1);
        mfx.emit(v1, 1, { dir: UP, speed: 0.7, spread: 0.25, life: 1.4, color: 0xff5a66, size: 0.07 });
      } else if (k > 0.7) {
        // Freed T cell: lytic granules release perforin and granzymes toward the tumour membrane.
        v2.set(0, -1, 0);
        mfx.emit(v1.set(-0.4 + Math.random() * 0.6, 0.9, (Math.random() - 0.5) * 1.2), 1, { dir: v2, speed: 0.8, spread: 0.2, life: 2, color: Math.random() < 0.5 ? 0xfff2c8 : 0xff8a4a, size: 0.07 });
      }
    }
  }

  // ───────── inspectables
  const tcrGlow = glow.add(tcrStud.group), antigenGlow = glow.add(antigenStud.group), selfGlow = glow.add(selfStud.group);
  const pd1Glow = glow.add(pd1M.group), pdl1Glow = glow.add(pdl1M.group), antibodyGlow = glow.add(antibody.group);
  ctx.inspect.add({ id: 'tcr', object: tcrStud.group, evidence: 'simplified', distance: 1.6, enabled: inCell, highlight: tcrGlow });
  ctx.inspect.add({ id: 'tumourAntigen', object: antigenStud.group, evidence: 'simplified', distance: 1.7, enabled: () => inCell() && refTumour.alive, highlight: antigenGlow });
  ctx.inspect.add({ id: 'selfPeptide', object: selfStud.group, evidence: 'simplified', distance: 1.7, enabled: inCell, highlight: selfGlow });
  ctx.inspect.add({ id: 'tcell', object: hero.cell.membrane, distance: 2.6, enabled: inCell, anchor: () => hero.pos.clone(), highlight: (k) => { hero.cell.state.highlight = k; } });
  // The two reference tissue cells are inspectable only during the patrol; afterwards a click on a cell sends a T cell.
  ctx.inspect.add({ id: 'tumourCell', object: refTumour.cell.membrane, distance: 3.4, enabled: () => inCell() && step === 'patrol' && refTumour.alive, anchor: () => refTumour.pos.clone(), highlight: (k) => { refTumour.hover = k; } });
  ctx.inspect.add({ id: 'healthyCell', object: refHealthy.cell.membrane, distance: 3.2, enabled: () => inCell() && step === 'patrol', anchor: () => refHealthy.pos.clone(), highlight: (k) => { refHealthy.hover = k; } });
  ctx.inspect.add({ id: 'pd1', object: pd1M.group, distance: 3.6, enabled: inMol, highlight: pd1Glow });
  ctx.inspect.add({ id: 'pdl1', object: pdl1M.group, distance: 3.6, enabled: inMol, highlight: pdl1Glow });
  ctx.inspect.add({ id: 'antibody', object: antibody.group, distance: 3.6, enabled: () => inMol() && molK.value > 0.6, highlight: antibodyGlow });

  // ───────── steps
  const leaveStep = (): void => { clearLabels(); ctx.controls([]); ctx.readouts([]); ctx.compare(null); ctx.caption(null); };
  const begin = (id: StepId): void => {
    step = id; stats.stepKills = 0;
    for (const c of tissue) c.visited = false;
    setView('cell', false);
    ctx.camera.free = false;
    void ctx.camera.flyTo(CELL_CAM.pos, CELL_CAM.look, 1.6, { arc: 0.8 }).then(() => { ctx.camera.free = true; });
    panels();
  };

  const steps: Step[] = [
    {
      id: 'patrol', evidence: 'established',
      enter: () => {
        begin('patrol');
        ctx.caption(ui('capPatrol'), 6);
        addLabel('lblTcell', above(hero), inCell);
        addLabel('lblTumour', above(tissue[2]!), inCell, 'bad');
        addLabel('lblHealthy', above(tissue[0]!), inCell, 'good');
      },
      progress: () => ctx.inspect.count(['tcell', 'tcr', 'tumourAntigen', 'selfPeptide', 'tumourCell', 'healthyCell']) / 6,
      exit: leaveStep,
    },
    {
      id: 'recognise', evidence: 'established',
      enter: () => {
        begin('recognise');
        ensureTumours(4);
        addLabel('lblSynapse', () => synapse, () => inCell() && synapseOn, 'good');
      },
      progress: () => (Math.min(3, stats.stepKills) + Math.min(1, stats.healthyChecked)) / 4,
      exit: leaveStep,
    },
    {
      id: 'brake', evidence: 'established',
      enter: () => {
        begin('brake');
        ensureTumours(3);
        pdl1On = true; blockGoal = 0; blockade.value = blockade.goal = 0; stats.exhausted = 0;
        for (const t of tcells) { t.exhausted = false; t.wasExhausted = false; }
        ctx.caption(ui('capBrake'), 7);
        ctx.audio.music('tension');
        const shown = tumours.find((c) => c.alive) ?? refTumour;
        addLabel('lblPdl1Cells', above(shown, 0.35), () => inCell() && shown.alive, 'warn');
        exhaustedLabels();
        molLabels();
      },
      progress: () => ((stats.exhausted > 0 ? 1 : 0) + (ctx.inspect.seen('pd1') ? 1 : 0) + (ctx.inspect.seen('pdl1') ? 1 : 0)) / 3,
      exit: leaveStep,
    },
    {
      id: 'inhibitor', evidence: 'simplified',
      enter: () => {
        begin('inhibitor');
        ensureTumours(3);
        pdl1On = true; blockGoal = 0; blockade.value = blockade.goal = 0; compareValue = 0;
        stats.released = false; stats.reactivated = 0; stats.freedKills = 0;
        for (const t of tcells) { recall(t); t.exhausted = true; t.wasExhausted = true; }
        ctx.caption(ui('capInhibitor'), 7);
        exhaustedLabels();
        molLabels(true);
      },
      progress: () => ((stats.released ? 1 : 0) + (stats.reactivated > 0 ? 1 : 0) + (stats.freedKills > 0 ? 1 : 0)) / 3,
      exit: leaveStep,
    },
    {
      id: 'limits', evidence: 'established',
      enter: () => {
        // The drug is present at full effect in this step: what follows are limits it cannot remove.
        pdl1On = true; stats.released = true; blockGoal = 1; blockade.value = blockade.goal = 1; compareValue = 1;
        for (const t of tcells) { recall(t); t.exhausted = false; }
        mhcLoss = false; overactive = false; hider = null;
        ensureTumours(2);
        begin('limits');
        ctx.caption(ui('capLimits'), 7);
        ctx.audio.music('explore');
        addLabel('lblHidden', () => (hider ? v1.copy(hider.pos).setY(hider.pos.y + hider.cell.radius + 0.3) : v1.set(0, -99, 0)), () => inCell() && mhcLoss && !!hider && hider.alive, 'warn');
        addLabel('lblInflamed', above(healthy[1]!, 0.3), () => inCell() && inflammation() > 0.3, 'bad', true);
      },
      progress: () => (stats.hiddenTried ? 0.5 : stats.triedMhc ? 0.25 : 0) + (stats.inflamedSeen ? 0.5 : stats.triedOver ? 0.25 : 0),
      exit: () => { leaveStep(); if (overactive) setOveractive(false); if (mhcLoss) setMhcLoss(false); },
    },
  ];

  const mission: Mission = {
    group, steps,
    quiz: [
      { id: 'q1', options: 3, correct: 1 },
      { id: 'q2', options: 3, correct: 0 },
      { id: 'q3', options: 3, correct: 2 },
      { id: 'q4', options: 3, correct: 1 },
      { id: 'q5', options: 3, correct: 2 },
    ],
    // The mission opens from further back and the first step flies in to the tissue.
    home: { pos: new THREE.Vector3(3, 8.5, 21), look: CELL_CAM.look.clone() },
    bounds: 9, minDist: 1.2, maxDist: 24,
    look: { exposure: 1.1, bloomStrength: 0.7, bloomThreshold: 0.74, vignette: 0.6 },
    background: new THREE.Color(0x040a12),
    fog: new THREE.FogExp2(0x06131f, 0.034),
    update: (dt, time) => {
      // Antibody arriving: the blockade builds up, and each T cell wakes once enough has reached it.
      blockade.goal = blockGoal; blockade.step(dt);
      if (step === 'inhibitor' || step === 'limits') {
        for (const t of tcells) if (t.exhausted && blockade.value >= t.threshold) {
          t.exhausted = false; stats.reactivated++;
          ctx.toast(ui('toastReactivated'), 'good'); ctx.audio.sfx('release');
          if (stats.reactivated === 1) ctx.audio.music('hope');
        }
        if (partialTimer > 0 && (partialTimer -= dt) <= 0 && tcells.some((t) => t.exhausted)) ctx.toast(ui('toastPartial'), 'warn');
        drugEmit -= dt;
        if (drugEmit <= 0 && blockade.value > 0.05 && view === 'cell') {
          // A faint haze of antibody stays around the cells that carry its target.
          drugEmit = 0.35;
          const hosts = target === 'pd1' ? tcells : tumours.filter((c) => c.alive);
          const host = hosts[Math.floor(Math.random() * hosts.length)];
          if (host) fx.emit(v1.copy(host.pos).add(v2.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(2.6)), 1, { speed: 0.3, life: 2.2, color: ANTIBODY_COLOR, size: 0.07, attract: host.pos });
        }
      }
      synapseOn = false;
      for (const t of tcells) stepTCell(t, dt, time);
      for (const c of tissue) stepTissue(c, dt);
      if (inflammation() >= 0.5) stats.inflamedSeen = true;
      stepMolecular(dt);
      layPdl1();

      bag.update(dt, time);
      // After the cells have painted themselves: a switched-off T cell is dimmed, and hover glows are added.
      for (const t of tcells) if (t.off.value > 0.01) { const k = 1 - 0.62 * t.off.value; for (const m of t.mats) m.color.multiplyScalar(k); }
      glow.apply(dt);
      antigenStud.group.visible = refTumour.alive;
      for (const l of labels) l.h.setVisible(l.vis());
      ambient.follow(ctx.camera.target);
      if (view === 'mol') ctx.renderer.focusDistance = ctx.camera.distance;
    },
    dispose: () => {
      dom.removeEventListener('pointerup', onPointerUp);
      clearLabels();
      ctx.renderer.dof = false;
      pdl1Mesh.dispose();
      bag.dispose(group);
    },
  };
  return mission;
};
