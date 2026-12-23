// Mission 1 — Understanding Cancer.
// Four stages share the origin and are shown one at a time:
//   tissue : an epithelial sheet in the XZ plane (radius ≈ 9), hero cell at the origin      (steps tissue, compare)
//   dna    : a double helix lying along the X axis, 13 units long                           (step dna)
//   cycle  : a dish of dividing cells in the XZ plane (radius ≈ 6), two gene models above  (step cycle)
//   spot   : a second sheet of ~60 cells, a handful of them abnormal                        (step spot)
import * as THREE from 'three';
import { makeCell, makeSwarm, type Cell } from '../bio/cells.ts';
import type { OrganicMaterial } from '../bio/common.ts';
import { makeAmbientMotes, makeBackdrop, makeMatrixFibers } from '../bio/environment.ts';
import { makeDna, makeProtein } from '../bio/molecules.ts';
import { formatNumber } from '../i18n.ts';
import { Rng, TAU, clamp01, lerp, smooth } from '../core/util.ts';
import { addLabLights, Eased, PropBag } from './kit.ts';
import { Colony } from './m1-colony.ts';
import { makeHalo, ndc, pickSphere } from './m1-pick.ts';
import { MorphCell, SpotField } from './m1-spot.ts';
import type { LabelHandle, MissionFactory, Step } from './types.ts';

const ORIGIN = new THREE.Vector3();
const v3 = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
/** A label anchor fixed in the scene (one vector, no per-frame allocation). */
const fixed = (x: number, y: number, z: number): (() => THREE.Vector3) => { const p = new THREE.Vector3(x, y, z); return () => p; };

/** The instanced organelles (mitochondria) of a hero cell: the first instanced mesh outside its nucleus. */
function findOrganelles(cell: Cell): THREE.InstancedMesh | null {
  const found: THREE.InstancedMesh[] = [];
  cell.group.traverse((o) => {
    const im = o as THREE.InstancedMesh;
    if (!im.isInstancedMesh || o === cell.membrane) return;
    for (let p: THREE.Object3D | null = o; p; p = p.parent) if (p === cell.nucleus) return;
    found.push(im);
  });
  return found[0] ?? null;
}

export const createM1: MissionFactory = (ctx) => {
  const group = new THREE.Group();
  const bag = new PropBag();
  const low = ctx.quality === 'low';
  const rng = new Rng(101);
  const count = (n: number, total: number): string => ctx.t('m1.ui.ofTotal', { n, total });
  const plain = (n: number): string => formatNumber(n);

  // ───────────────────────────────────────────── atmosphere
  addLabLights(group, { key: 2.3, rim: 1.2, ambient: 0.75, rimColor: 0xffa98a });
  const backdrop = bag.add(makeBackdrop({ top: 0x123240, bottom: 0x04070d, glow: 0x2c6a72 }));
  const motes = bag.add(makeAmbientMotes({ count: low ? 140 : 300, radius: 14, color: 0xa8d8e4, size: 0.08, seed: 3 }));
  group.add(backdrop.group, motes.group);

  // ───────────────────────────────────────────── stage: tissue
  const tissueG = new THREE.Group();
  group.add(tissueG);
  const fibres = bag.add(makeMatrixFibers({ radius: 9, count: low ? 60 : 130, color: 0x8fa0b4, seed: 5 }));
  fibres.group.position.y = -6.5; fibres.group.scale.set(1.3, 0.3, 1.3);
  tissueG.add(fibres.group);

  const hero = makeCell({ kind: 'healthy', radius: 1.05, seed: 5, detail: 2 });
  tissueG.add(hero.group);
  const slots: THREE.Vector3[] = [];
  const reach = low ? 7 : 9.2;
  for (let row = -6; row <= 6; row++) for (let col = -6; col <= 6; col++) {
    const x = (col + (row & 1) * 0.5) * 2.0, z = row * 2.0 * 0.866;
    if (Math.hypot(x, z) > reach || Math.hypot(x, z) < 1) continue;
    slots.push(v3(x + rng.range(-0.12, 0.12), rng.range(-0.1, 0.1), z + rng.range(-0.12, 0.12)));
  }
  const tissue = makeSwarm('healthy', slots.length, { radius: 0.95, seed: 2, nuclei: true });
  const spin = new THREE.Quaternion(), yAxis = v3(0, 1, 0);
  slots.forEach((p, i) => tissue.setTransform(i, p, rng.range(0.92, 1.02), spin.setFromAxisAngle(yAxis, rng.range(0, TAU))));
  tissue.commit();
  tissueG.add(tissue.group);
  const tissueMat = tissue.mesh.material as OrganicMaterial;
  const tissueRim = tissueMat.organic?.uRimStrength.value ?? 0.55;

  // Pick targets inside the hero cell (the membrane in front would otherwise always win).
  const nucleusPick = pickSphere(0.4, 4), nucleusHalo = makeHalo(0xb9b0ff, 1.7);
  hero.group.add(nucleusPick, nucleusHalo.sprite);
  const mitoPick = new THREE.Group(), mitoHalo = makeHalo(0xffb080, 0.6), mitoAnchor = new THREE.Object3D();
  const organelles = findOrganelles(hero);
  if (organelles) {
    const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    let first = true;
    for (let i = 0; i < organelles.count; i++) {
      organelles.getMatrixAt(i, m); m.decompose(p, q, s);
      if (s.x < 0.01) continue;
      const proxy = pickSphere(0.17, 4);
      proxy.position.copy(p);
      mitoPick.add(proxy);
      if (first) { mitoAnchor.position.copy(p); first = false; }
    }
    organelles.add(mitoPick, mitoAnchor);
  } else {
    // The kit changed shape: fall back to a fixed spot in the cytoplasm.
    mitoAnchor.position.set(0.6, 0.1, 0.3);
    const proxy = pickSphere(0.22, 4); proxy.position.copy(mitoAnchor.position);
    mitoPick.add(proxy);
    hero.group.add(mitoPick, mitoAnchor);
  }
  mitoAnchor.add(mitoHalo.sprite);
  const mitoPoint = new THREE.Vector3();

  const morph = new MorphCell(1.05, 9);
  morph.group.visible = false;
  tissueG.add(morph.group);
  const morphNucleusPick = pickSphere(0.68, 4);
  morph.group.add(morphNucleusPick);

  // ───────────────────────────────────────────── stage: DNA
  const dnaG = new THREE.Group();
  dnaG.visible = false;
  group.add(dnaG);
  const dnaHolder = new THREE.Group();
  dnaHolder.rotation.z = Math.PI / 2; // helix axis (local +Y) lies along world X
  const dna = bag.add(makeDna({ radius: 0.6, length: 13, seed: 4 }));
  dnaHolder.add(dna.group);
  const dnaLamp = new THREE.PointLight(0x9fd8ff, 14, 16, 1.6);
  dnaLamp.position.set(0, 3, 4);
  dnaG.add(dnaHolder, dnaLamp);
  const enzymes = [0, 1].map((i) => {
    const e = bag.add(makeProtein({ radius: 0.5, seed: 21 + i, color: 0x4fbf9a, lobes: 6 }));
    e.group.visible = false;
    dnaG.add(e.group);
    return e;
  });
  const enzymeIn = new Eased(0, 3.2);
  const mutPick = pickSphere(0.95, 6), mutHalo = makeHalo(0xff6a80, 2.6);
  mutPick.add(mutHalo.sprite);
  dnaG.add(mutPick);
  /** World position of the point at fraction f of the helix axis. */
  const site = (f: number, out: THREE.Vector3): THREE.Vector3 => { dna.group.updateWorldMatrix(true, false); return dna.group.localToWorld(dna.pointAt(f, out)); };

  let events = 0, repaired = 0, mutations = 0, dnaReady = false;
  const kept: number[] = [];
  let ev: { f: number; id: number; t: number; escape: boolean; phase: number; end: number; shown: number } | null = null;
  const evSite = new THREE.Vector3();
  const remark = (): void => { dna.clearMarks(); for (const f of kept) dna.mutate(f, 0xff5d73); };

  const startDamage = (mismatch: boolean): void => {
    if (ev || !dnaReady) return;
    events++;
    const f = 0.24 + ((events * 0.381966) % 1) * 0.52;
    // Repair nearly always wins; this model lets every third or fourth change slip through.
    const escape = events === 3 || (events > 3 && (events - 3) % 4 === 0);
    let id = -1;
    if (mismatch) dna.mutate(f, 0xffb347); else id = dna.breakAt(f, 'single');
    ev = { f, id, t: 0, escape, phase: 0, end: 0, shown: 0 };
    site(f, evSite);
    ctx.audio.sfx('dnaBreak'); ctx.camera.shake(0.35); ctx.renderer.flash(0xffb070, 0.18);
    ctx.caption(mismatch ? 'm1.ui.capMismatch' : 'm1.ui.capDamage', 6);
  };

  // ───────────────────────────────────────────── stage: cell-cycle dish
  const cycleG = new THREE.Group();
  cycleG.visible = false;
  group.add(cycleG);
  const colony = new Colony(low ? 130 : 200, 7);
  const runawayAt = low ? 80 : 95;
  cycleG.add(colony.group);
  const dish = new THREE.Mesh(new THREE.TorusGeometry(6.7, 0.03, 8, 96), new THREE.MeshBasicMaterial({ color: 0x6fb6d8, transparent: true, opacity: 0.35 }));
  dish.rotation.x = Math.PI / 2; dish.position.y = -0.5;
  dish.raycast = () => { /* decorative */ };
  cycleG.add(dish);
  const makeGene = (x: number, seed: number, halo: number): { dna: ReturnType<typeof makeDna>; pick: THREE.Object3D; halo: ReturnType<typeof makeHalo> } => {
    const g = bag.add(makeDna({ radius: 0.3, length: 3.4, seed }));
    const holder = new THREE.Group();
    holder.position.set(x, 2.9, -4.6); holder.rotation.z = Math.PI / 2 + (x < 1 ? 0.35 : -0.35);
    holder.add(g.group);
    const pick = pickSphere(1.5), h = makeHalo(halo, 4);
    holder.add(pick, h.sprite);
    cycleG.add(holder);
    return { dna: g, pick, halo: h };
  };
  const geneA = makeGene(-1, 31, 0x7fe0a8), geneB = makeGene(3.4, 32, 0x8fb8ff);
  let accel = false, brakesLost = false, tA = 0, tB = 0, ranC = false, cfgTime = 0, autoDamaged = false, lastDivide = 0, lastDeath = 0, clock = 0, tense = false;
  colony.onDivide = () => { if (clock - lastDivide > 0.5) { lastDivide = clock; ctx.audio.sfx('divide', { gain: 0.45 }); } };
  colony.onApoptosis = () => { if (clock - lastDeath > 0.7) { lastDeath = clock; ctx.audio.sfx('apoptosis', { gain: 0.5 }); } };
  const applyConfig = (): void => {
    colony.accel = accel; colony.brakesLost = brakesLost; colony.reset();
    cfgTime = 0; autoDamaged = false;
    geneA.dna.clearMarks(); if (accel) geneA.dna.mutate(0.5, 0xff5d73);
    geneB.dna.clearMarks(); if (brakesLost) geneB.dna.breakAt(0.5, 'double');
    ctx.caption(accel && brakesLost ? 'm1.ui.capBoth' : accel ? 'm1.ui.capAccelOnly' : brakesLost ? 'm1.ui.capBrakesOnly' : 'm1.ui.capNormal', 12);
    const wantTense = accel && brakesLost;
    if (wantTense !== tense) { tense = wantTense; ctx.audio.music(tense ? 'tension' : 'explore'); }
  };
  const experiments = (): number => (tA >= 6 ? 1 : 0) + (tB >= 6 ? 1 : 0) + (ranC ? 1 : 0);
  const pausedPoint = new THREE.Vector3();

  // ───────────────────────────────────────────── stage: spot the abnormal cells
  const spotG = new THREE.Group();
  spotG.visible = false;
  group.add(spotG);
  const field = new SpotField(6, 11);
  spotG.add(field.group);
  let hintUsed = false, spotDone = false;
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), hintPoint = new THREE.Vector3();
  const canvas = ctx.renderer.gl.domElement;
  const onSpotClick = (e: PointerEvent): void => {
    if (!spotG.visible || e.button !== 0 || ctx.camera.dragged || ctx.camera.flying) return;
    ray.setFromCamera(ndc(e, mouse), ctx.renderer.camera);
    const r = field.pick(ray);
    if (r === 'right') {
      ctx.audio.sfx('select'); ctx.toast('m1.ui.toastRight', 'good');
      if (field.found >= field.total && !spotDone) {
        spotDone = true;
        const perfect = field.mistakes === 0 && !hintUsed;
        ctx.toast(perfect ? 'm1.ui.toastPerfect' : 'm1.ui.toastAll', 'good');
        if (perfect) ctx.achieve('m1_spotter');
      }
    } else if (r === 'wrong') { ctx.audio.sfx('quizWrong', { gain: 0.6 }); ctx.toast('m1.ui.toastWrong', 'warn'); }
  };
  let listening = false;
  const listen = (on: boolean): void => {
    if (on === listening) return;
    listening = on;
    if (on) canvas.addEventListener('pointerup', onSpotClick); else canvas.removeEventListener('pointerup', onSpotClick);
  };

  // ───────────────────────────────────────────── inspectables (registered once, enabled by stage)
  const inTissue = (): boolean => tissueG.visible && hero.group.visible;
  ctx.inspect.add({
    id: 'healthyCell', object: tissue.mesh, distance: 4.2, enabled: () => tissueG.visible,
    highlight: (k) => { if (tissueMat.organic) tissueMat.organic.uRimStrength.value = tissueRim + 0.35 * k; },
  });
  ctx.inspect.add({ id: 'membrane', object: hero.membrane, distance: 3, enabled: inTissue, anchor: () => v3(0.55, 0.7, 0.55), highlight: (k) => { hero.state.highlight = k; } });
  ctx.inspect.add({ id: 'nucleus', object: nucleusPick, distance: 1.9, enabled: inTissue, anchor: () => ORIGIN.clone(), highlight: (k) => nucleusHalo.set(k) });
  ctx.inspect.add({ id: 'mitochondria', object: mitoPick, distance: 1.3, enabled: inTissue, anchor: () => mitoAnchor.getWorldPosition(new THREE.Vector3()), highlight: (k) => mitoHalo.set(k) });
  ctx.inspect.add({ id: 'dna', object: dna.group, distance: 7.5, enabled: () => dnaG.visible && dnaReady, anchor: () => ORIGIN.clone() });
  ctx.inspect.add({ id: 'mutatedGene', object: mutPick, distance: 3.4, enabled: () => dnaG.visible && mutations > 0, anchor: () => mutPick.position.clone(), highlight: (k) => mutHalo.set(k) });
  ctx.inspect.add({ id: 'oncogene', object: geneA.pick, distance: 4.5, enabled: () => cycleG.visible, anchor: () => geneA.pick.getWorldPosition(new THREE.Vector3()), highlight: (k) => geneA.halo.set(k) });
  ctx.inspect.add({ id: 'suppressor', object: geneB.pick, distance: 4.5, enabled: () => cycleG.visible, anchor: () => geneB.pick.getWorldPosition(new THREE.Vector3()), highlight: (k) => geneB.halo.set(k) });
  const inCancer = (): boolean => tissueG.visible && morph.group.visible && morph.value >= 0.6;
  ctx.inspect.add({ id: 'cancerCell', object: morph.membrane, distance: 3.6, evidence: 'simplified', enabled: inCancer, anchor: () => v3(0.6, 0.7, 0.6), highlight: (k) => { morph.hiCell = k; } });
  ctx.inspect.add({ id: 'cancerNucleus', object: morphNucleusPick, distance: 2.3, evidence: 'simplified', enabled: inCancer, anchor: () => ORIGIN.clone(), highlight: (k) => { morph.hiNucleus = k; } });

  // ───────────────────────────────────────────── step plumbing
  const labels: LabelHandle[] = [];
  const stage = (name: 'tissue' | 'dna' | 'cycle' | 'spot'): void => {
    tissueG.visible = name === 'tissue'; dnaG.visible = name === 'dna'; cycleG.visible = name === 'cycle'; spotG.visible = name === 'spot';
  };
  const begin = (): void => { /* stages are switched by each step: nothing shared to reset */ };
  const tidy = (): void => {
    for (const l of labels) l.remove();
    labels.length = 0;
    ctx.controls([]); ctx.readouts([]); ctx.compare(null); ctx.caption(null);
    ctx.camera.free = true; scripted = false;
  };
  /** Scripted flight; the free camera returns when it lands (checked every frame in `update`, not through the promise). */
  let scripted = false;
  const fly = (pos: THREE.Vector3, look: THREE.Vector3, seconds: number, arc = 0): void => {
    scripted = true;
    ctx.camera.free = false;
    void ctx.camera.flyTo(pos, look, seconds, { arc });
  };
  /** Opening of the DNA step: 0 not running, 1 diving into the nucleus, 2 pulling back from the helix. */
  let dive = 0;

  let maxK = 0;
  const steps: Step[] = [
    {
      id: 'tissue',
      enter: () => {
        begin(); stage('tissue');
        hero.group.visible = true; morph.group.visible = false;
        // Camera: from the overview down to the hero cell at the origin, seen from above and in front.
        fly(v3(0, 5.4, 3.4), ORIGIN, 2.4, 1.2);
        labels.push(
          ctx.label('m1.ui.lblNucleus', fixed(0, 0.42, 0)),
          ctx.label('m1.ui.lblMito', () => mitoAnchor.getWorldPosition(mitoPoint)),
          ctx.label('m1.ui.lblMembrane', fixed(-0.85, 0.55, 0.3)),
        );
      },
      progress: () => ctx.inspect.count(['healthyCell', 'nucleus', 'mitochondria', 'membrane']) / 4,
      exit: tidy,
    },
    {
      id: 'dna', evidence: 'simplified',
      enter: () => {
        begin();
        dnaReady = false;
        // Dive through the membrane into the hero cell's nucleus, then cut to the helix (continued in `update`).
        dive = 1;
        fly(v3(0, 0.2, 1.25), ORIGIN, 1.8);
        ctx.readouts([
          { label: 'm1.ui.roDamage', value: () => plain(events) },
          { label: 'm1.ui.roRepaired', value: () => plain(repaired), tone: () => (repaired > 0 ? 'good' : 'neutral') },
          { label: 'm1.ui.roMutations', value: () => plain(mutations), tone: () => (mutations > 0 ? 'bad' : 'neutral') },
        ]);
        const lDamage = ctx.label('m1.ui.lblDamage', () => evSite, { tone: 'warn' });
        const lRepair = ctx.label('m1.ui.lblRepair', () => enzymes[0]!.group.position, { tone: 'good' });
        const lMut = ctx.label('m1.ui.lblMutation', () => mutPick.position, { tone: 'bad' });
        lDamage.setVisible(false); lRepair.setVisible(false); lMut.setVisible(mutations > 0);
        labels.push(lDamage, lRepair, lMut);
      },
      update: (dt) => {
        if (dive === 1 && !ctx.camera.flying) {
          dive = 2;
          ctx.renderer.flash(0xcfe4ff, 0.7); ctx.audio.sfx('dive');
          stage('dna');
          // The helix spans x = −6.5 … 6.5: stand back along +Z, slightly above and a little left of centre
          // so the helix clears the step panel.
          ctx.camera.set(v3(-1.2, 2.6, 16), v3(-1.2, 0, 0));
          fly(v3(-1.2, 1.5, 10.4), v3(-1.2, 0, 0), 1.6);
        } else if (dive === 2 && !ctx.camera.flying) {
          dive = 0;
          dnaReady = true;
          ctx.controls([
            { kind: 'button', id: 'carcinogen', label: 'm1.ui.btnCarcinogen', primary: true, enabled: () => !ev, onPress: () => startDamage(false) },
            { kind: 'button', id: 'copy', label: 'm1.ui.btnCopyError', enabled: () => !ev, onPress: () => startDamage(true) },
          ]);
        }
        dna.group.rotation.y += dt * 0.12;
        const [lDamage, lRepair, lMut] = labels;
        const k = smooth(enzymeIn.step(dt));
        enzymes.forEach((e, i) => {
          const side = i === 0 ? 1 : -1;
          e.group.visible = k > 0.02;
          // From off-screen above to a dock on either side of the damaged base.
          e.group.position.set(evSite.x + side * lerp(2.6, 0.55, k), evSite.y + lerp(5.5, 0.45 * side, k), evSite.z + lerp(1.5, 0.75, k));
          e.group.scale.setScalar(0.4 + 0.6 * k);
        });
        lRepair?.setVisible(k > 0.3 && !!ev);
        lDamage?.setVisible(!!ev && ev.phase < 3);
        if (!ev) return;
        ev.t += dt;
        if (ev.phase === 0 && ev.t > 0.4) { ev.phase = 1; enzymeIn.goal = ev.escape ? 0.5 : 1; }
        if (ev.phase === 1 && ev.t > 1.9) {
          if (ev.escape) {
            // The DNA is copied before the enzymes finish: the change is fixed in both strands.
            if (ev.id >= 0) dna.repair(ev.id, 1);
            kept.push(ev.f); remark();
            mutations++;
            if (mutations === 1) mutPick.position.copy(evSite);
            lMut?.setVisible(true);
            ctx.renderer.flash(0xff4a5a, 0.3); ctx.camera.shake(0.5); ctx.audio.sfx('warning');
            ctx.caption('m1.ui.capEscaped', 9);
            enzymeIn.goal = 0; ev.phase = 3; ev.end = ev.t + 0.7;
          } else { ev.phase = 2; ctx.audio.sfx('bind'); }
        }
        if (ev.phase === 2) {
          const r = clamp01((ev.t - 1.9) / 1.4);
          if (ev.id >= 0 && r < 1 && r - ev.shown > 0.05) { ev.shown = r; dna.repair(ev.id, r); }
          if (r >= 1) {
            if (ev.id >= 0) dna.repair(ev.id, 1); else remark();
            repaired++;
            ctx.audio.sfx('release'); ctx.caption('m1.ui.capRepaired', 7);
            enzymeIn.goal = 0; ev.phase = 3; ev.end = ev.t + 0.7;
          }
        }
        if (ev.phase === 3 && ev.t > ev.end) ev = null;
      },
      progress: () => (mutations > 0 ? (ctx.inspect.seen('mutatedGene') ? 1 : 0.65) : Math.min(0.45, events * 0.15)),
      exit: () => { tidy(); enzymeIn.goal = 0; dive = 0; if (!dnaG.visible) stage('dna'); },
    },
    {
      id: 'cycle', evidence: 'simplified',
      enter: () => {
        begin(); stage('cycle');
        ctx.audio.sfx('whoosh');
        accel = false; brakesLost = false;
        applyConfig();
        // The dish lies in the XZ plane (radius ≈ 6.7); the two gene models float behind it at (−1, 2.9, −4.6) and (3.4, 2.9, −4.6), clear of the step panel on the left.
        ctx.camera.set(v3(0, 13, 15), v3(0, 0.4, 0));
        fly(v3(0, 8.2, 10.4), v3(0, 0.6, -0.4), 1.8);
        ctx.controls([
          { kind: 'choice', id: 'accel', label: 'm1.ui.ctlAccel', value: 'normal', options: [{ id: 'normal', label: 'm1.ui.optAccelNormal' }, { id: 'stuck', label: 'm1.ui.optAccelStuck' }], onChange: (id) => { accel = id === 'stuck'; applyConfig(); } },
          { kind: 'choice', id: 'brakes', label: 'm1.ui.ctlBrakes', value: 'on', options: [{ id: 'on', label: 'm1.ui.optBrakesOn' }, { id: 'lost', label: 'm1.ui.optBrakesLost' }], onChange: (id) => { brakesLost = id === 'lost'; applyConfig(); } },
          { kind: 'button', id: 'damage', label: 'm1.ui.btnDamage', primary: true, onPress: () => {
            colony.damage(0.35);
            ctx.audio.sfx('dnaBreak'); ctx.renderer.flash(0xffb070, 0.15);
            ctx.caption(brakesLost ? 'm1.ui.capNoCheckpoint' : 'm1.ui.capCheckpoint', 6);
          } },
          { kind: 'button', id: 'reset', label: 'm1.ui.btnReset', onPress: () => { colony.reset(); cfgTime = 0; } },
        ]);
        ctx.readouts([
          { label: 'm1.ui.roCells', value: () => plain(colony.alive) },
          { label: 'm1.ui.roMutated', value: () => plain(colony.damaged), tone: () => (colony.damaged > 3 ? 'warn' : 'neutral') },
          { label: 'm1.ui.roApoptosis', value: () => plain(colony.lost) },
          {
            label: 'm1.ui.roState',
            value: () => ctx.t(accel && brakesLost && colony.alive > 50 ? 'm1.ui.stRunaway' : accel && !brakesLost ? 'm1.ui.stStressed' : 'm1.ui.stControlled'),
            tone: () => (accel && brakesLost && colony.alive > 50 ? 'bad' : accel && !brakesLost ? 'warn' : 'good'),
          },
          { label: 'm1.ui.roTried', value: () => count(experiments(), 3), tone: () => (experiments() >= 3 ? 'good' : 'neutral') },
        ]);
        const lPaused = ctx.label('m1.ui.lblPaused', () => pausedPoint, { tone: 'warn', evidence: 'simplified' });
        lPaused.setVisible(false);
        labels.push(
          lPaused,
          ctx.label('m1.ui.lblOncogene', geneA.pick, { tone: 'neutral' }),
          ctx.label('m1.ui.lblSuppressor', geneB.pick, { tone: 'neutral' }),
        );
      },
      update: (dt, time) => {
        clock = time;
        colony.update(dt, time);
        cfgTime += dt;
        if (accel && !brakesLost) tA += dt;
        if (brakesLost && !accel) {
          tB += dt;
          // Show what the missing brakes mean without waiting for the player to find the button.
          if (!autoDamaged && cfgTime > 2.5) { autoDamaged = true; colony.damage(0.3); ctx.audio.sfx('dnaBreak', { gain: 0.6 }); }
        }
        if (accel && brakesLost && !ranC && colony.alive >= runawayAt) { ranC = true; ctx.audio.sfx('warning'); }
        labels[0]?.setVisible(colony.pausedPoint(pausedPoint));
      },
      progress: () => (Math.min(1, tA / 6) + Math.min(1, tB / 6) + (ranC ? 1 : accel && brakesLost ? Math.min(0.9, colony.alive / runawayAt) : 0)) / 3,
      exit: () => { tidy(); if (tense) { tense = false; ctx.audio.music('explore'); } },
    },
    {
      id: 'compare', evidence: 'simplified',
      enter: () => {
        begin(); stage('tissue');
        ctx.audio.sfx('whoosh');
        hero.group.visible = false; morph.group.visible = true; morph.set(0); maxK = 0;
        // Same tissue, with the morphing cell in the hero's place at the origin.
        ctx.camera.set(v3(0, 10, 9), ORIGIN);
        fly(v3(0.3, 5.2, 3.2), ORIGIN, 1.8, 0.8);
        ctx.compare({ before: 'm1.ui.cmpBefore', after: 'm1.ui.cmpAfter', value: 0, onChange: (k) => { morph.set(k); maxK = Math.max(maxK, k); } });
        labels.push(
          ctx.label('m1.ui.lblSmallNucleus', fixed(0, 0.45, 0), { tone: 'good' }),
          ctx.label('m1.ui.lblRegular', fixed(-0.95, 0.5, 0.3), { tone: 'good' }),
          ctx.label('m1.ui.lblBigNucleus', fixed(0, 0.7, 0), { tone: 'bad' }),
          ctx.label('m1.ui.lblOutline', fixed(-1.25, 0.5, 0.3), { tone: 'bad' }),
          ctx.label('m1.ui.lblNoStop', fixed(1.3, 0.2, 0.5), { tone: 'bad' }),
          ctx.label('m1.ui.lblNoDeath', fixed(0.2, -0.5, 1.15), { tone: 'bad' }),
        );
      },
      update: () => {
        const cancer = morph.value >= 0.6, healthy = morph.value <= 0.3;
        labels.forEach((l, i) => l.setVisible(i < 2 ? healthy : cancer));
      },
      progress: () => (maxK >= 0.95 ? 0.4 : maxK * 0.3) + (ctx.inspect.seen('cancerCell') ? 0.3 : 0) + (ctx.inspect.seen('cancerNucleus') ? 0.3 : 0),
      exit: tidy,
    },
    {
      id: 'spot', evidence: 'simplified',
      enter: () => {
        begin(); stage('spot');
        ctx.audio.sfx('scan');
        // The sheet has radius ≈ 7.6 in the XZ plane: look almost straight down so nuclei can be compared,
        // aiming left of its centre so the whole sheet sits to the right of the step panel.
        ctx.camera.set(v3(-3.4, 9, 14), v3(-3.4, 0, 0));
        fly(v3(-3.4, 19.5, 8), v3(-3.4, 0, -0.4), 2);
        listen(true);
        ctx.controls([{
          kind: 'button', id: 'hint', label: 'm1.ui.btnHint', enabled: () => field.found < field.total,
          onPress: () => { if (field.hint(hintPoint)) { hintUsed = true; ctx.caption('m1.ui.capHint', 6); ctx.audio.sfx('scan', { gain: 0.6 }); } },
        }]);
        ctx.readouts([
          { label: 'm1.ui.roFound', value: () => count(field.found, field.total), tone: () => (field.found >= field.total ? 'good' : 'neutral') },
          { label: 'm1.ui.roMistakes', value: () => plain(field.mistakes), tone: () => (field.mistakes > 0 ? 'warn' : 'neutral') },
        ]);
      },
      update: (dt, time) => field.update(dt, time),
      progress: () => field.found / Math.max(1, field.total),
      exit: () => { tidy(); listen(false); },
    },
  ];

  ctx.audio.music('explore');

  return {
    group, steps,
    quiz: [
      { id: 'q1', options: 3, correct: 1 },
      { id: 'q2', options: 3, correct: 0 },
      { id: 'q3', options: 3, correct: 2 },
      { id: 'q4', options: 3, correct: 1 },
      { id: 'q5', options: 3, correct: 2 },
    ],
    // Overview of the tissue sheet from above and in front.
    home: { pos: v3(0, 10, 9), look: ORIGIN.clone() },
    bounds: 9, minDist: 1.1, maxDist: 26,
    look: { exposure: 1.08, bloomStrength: 0.6, bloomThreshold: 0.74, bloomRadius: 0.7, vignette: 0.55 },
    background: new THREE.Color(0x05080e),
    fog: new THREE.FogExp2(0x07121a, 0.026),
    update: (dt, time) => {
      bag.update(dt, time);
      motes.follow(ctx.camera.target);
      if (scripted && !ctx.camera.flying) { scripted = false; ctx.camera.free = true; }
      if (tissueG.visible) {
        if (hero.group.visible) hero.update(dt, time);
        if (morph.group.visible) morph.update(dt, time);
      }
    },
    dispose: () => {
      listen(false);
      hero.dispose(); tissue.dispose(); colony.dispose();
      bag.dispose(group);
    },
  };
};
