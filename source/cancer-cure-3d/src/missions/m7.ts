// Mission 7 — Personalized Medicine. The player sits in on a fictional tumour board: reads a pathology and
// biomarker report, watches illustrative response models on a "digital twin" specimen, and weighs strategies
// against the tumour's biology and the person. It teaches why choices differ, never what to choose for anyone.
//
// Scene layout (world units, origin = centre of the tumour specimen):
//   tumour cluster      ellipsoid ≈ 2.5 × 2.0 × 2.2 around (0, 0, 0)
//   resistant sub-clone around (1.45, 0.85, 1.3), growing outward (+x, +y, +z)
//   pathology cell      (-0.5, 0.5, 2.6), on the front of the cluster
//   biopsy core         (-3.9, 0.7, 1.4)
//   DNA helix           (4.0, 0.3, 1.0)
//   T cell (hero)       (2.7, 2.5, 0.8)
//   healthy tissue      curved sheet centred ≈ (-3.5, -1.3, -2.9)
//   blood vessel        behind and above, from (-7, 2.6, -3.4) to (7, 3.6, -2.2)
//   holographic stage   rings at y = -3.3
// Camera home: (0, 1.4, 11.5) looking at (0, 0.1, 0).
import * as THREE from 'three';
import { makeCell } from '../bio/cells.ts';
import { glowTexture, organicMaterial } from '../bio/common.ts';
import { makeAmbientMotes, makeBackdrop, makeMatrixFibers, makeVessel } from '../bio/environment.ts';
import { makeDna, makeMotes } from '../bio/molecules.ts';
import { formatNumber } from '../i18n.ts';
import { Eased, PropBag, addLabLights } from './kit.ts';
import * as P from './m7-panel.ts';
import { makeSpecimen, type CaseId, type StrategyId } from './m7-specimen.ts';
import type { Evidence, LabelHandle, MissionFactory, Readout } from './types.ts';

const STRATEGIES: readonly StrategyId[] = ['targeted', 'immuno', 'chemo', 'trial'];
const STRATEGY_NAME: Record<StrategyId, string> = { targeted: 'm7.ui.stratTargeted', immuno: 'm7.ui.stratImmuno', chemo: 'm7.ui.stratChemo', trial: 'm7.ui.stratTrial' };
const STRATEGY_EVIDENCE: Record<StrategyId, Evidence> = { targeted: 'established', immuno: 'established', chemo: 'established', trial: 'experimental' };
/** Qualitative pips (0..4) for the comparison table; null = not known. Teaching estimates only. */
const BARS: Record<CaseId, Record<StrategyId, { fit: number | null; burden: number | null; tested: number }>> = {
  A: { targeted: { fit: 4, burden: 2, tested: 4 }, immuno: { fit: 1, burden: 2, tested: 3 }, chemo: { fit: 2, burden: 3, tested: 4 }, trial: { fit: null, burden: null, tested: 1 } },
  B: { targeted: { fit: 0, burden: 2, tested: 4 }, immuno: { fit: 4, burden: 2, tested: 4 }, chemo: { fit: 2, burden: 3, tested: 4 }, trial: { fit: null, burden: null, tested: 1 } },
};
/** The option each case's biomarkers point to. */
const MATCHED: Record<CaseId, StrategyId> = { A: 'targeted', B: 'immuno' };
const CAPTION: Record<CaseId, Record<StrategyId, string>> = {
  A: { targeted: 'm7.ui.capTargeted', immuno: 'm7.ui.capImmuno', chemo: 'm7.ui.capChemo', trial: 'm7.ui.capTrial' },
  B: { targeted: 'm7.ui.capTargetedB', immuno: 'm7.ui.capImmunoB', chemo: 'm7.ui.capChemo', trial: 'm7.ui.capTrial' },
};

type TestId = 'egfr' | 'alk' | 'pdl1';
const TESTS: readonly TestId[] = ['egfr', 'alk', 'pdl1'];
const TEST_KEYS: Record<TestId, { button: string; name: string; result: string; meaning: string; caption: string; tone: P.Tone }> = {
  egfr: { button: 'm7.ui.testEgfr', name: 'm7.ui.nameEgfr', result: 'm7.ui.resEgfr', meaning: 'm7.ui.meanEgfr', caption: 'm7.ui.capEgfr', tone: 'good' },
  alk: { button: 'm7.ui.testAlk', name: 'm7.ui.nameAlk', result: 'm7.ui.resAlk', meaning: 'm7.ui.meanAlk', caption: 'm7.ui.capAlk', tone: 'neutral' },
  pdl1: { button: 'm7.ui.testPdl1', name: 'm7.ui.namePdl1', result: 'm7.ui.resPdl1', meaning: 'm7.ui.meanPdl1', caption: 'm7.ui.capPdl1', tone: 'warn' },
};
type RetestId = 'liquid' | 'rebiopsy';
const TEST_SECONDS = 2.4;

type Stage = 'meet' | 'biomarkers' | 'compare' | 'fit' | 'second' | 'progression';

export const createM7: MissionFactory = (ctx) => {
  const t = ctx.t, low = ctx.quality === 'low';
  const group = new THREE.Group();
  const bag = new PropBag();
  const v3 = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

  // ───────────────────────── environment
  const background = new THREE.Color(0x050a12);
  const fog = new THREE.FogExp2(0x061019, 0.028);
  addLabLights(group, { key: 2.3, rim: 1.2, ambient: 0.75, keyColor: 0xe4f6ff, rimColor: 0xff8fa8, ambientColor: 0x66b8d8 });
  const stageLight = new THREE.PointLight(0x5fe3ff, 14, 16, 2); stageLight.position.set(0, -2.6, 0.5);
  const dnaLight = new THREE.PointLight(0x9fd0ff, 0, 7, 2); dnaLight.position.set(4.4, 0.6, 2.2);
  group.add(stageLight, dnaLight);

  const backdrop = bag.add(makeBackdrop({ top: 0x0a1a2a, bottom: 0x03060b, glow: 0x123a55 }));
  const ambient = bag.add(makeAmbientMotes({ count: low ? 110 : 240, radius: 16, color: 0x8fdcf5, size: 0.07 }));
  const fibers = bag.add(makeMatrixFibers({ count: low ? 16 : 34, radius: 13, color: 0x3d6f8a, seed: 71 }));
  group.add(backdrop.group, ambient.group, fibers.group);

  // Blood vessel behind and above the specimen.
  const vesselPath = new THREE.CatmullRomCurve3([v3(-7.5, 2.4, -3.6), v3(-3, 3.3, -3.0), v3(1.5, 2.9, -2.9), v3(7.5, 3.7, -2.1)]);
  const vessel = bag.add(makeVessel({ curve: vesselPath, radius: 0.62, cells: low ? 20 : 44, seed: 72, exterior: true }));
  group.add(vessel.group);

  // Holographic stage: thin rings of light under the specimen and a faint column around it.
  const holo = new THREE.Group(); holo.position.y = -3.3;
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x5fe3ff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const rings: THREE.Mesh[] = [];
  for (const [r0, r1] of [[3.9, 3.95], [3.3, 3.32], [2.2, 2.24], [4.6, 4.61]] as const) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 96), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.raycast = () => undefined;
    rings.push(ring); holo.add(ring);
  }
  // Dashed tick ring that turns slowly.
  const ticks = new THREE.Mesh(new THREE.RingGeometry(4.15, 4.3, 72, 1, 0, Math.PI * 2), new THREE.MeshBasicMaterial({ color: 0x5fe3ff, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, wireframe: true, fog: false }));
  ticks.rotation.x = -Math.PI / 2; ticks.raycast = () => undefined; holo.add(ticks);
  const columnMat = new THREE.MeshBasicMaterial({ color: 0x4fc8f0, transparent: true, opacity: 0.035, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const column = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.9, 7.4, 64, 1, true), columnMat);
  column.position.y = 3.7; column.raycast = () => undefined; holo.add(column);
  // The scanner: a ring that sweeps up through the specimen while a test runs.
  const scanMat = new THREE.MeshBasicMaterial({ color: 0x9ff0ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const scan = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.025, 6, 96), scanMat);
  scan.rotation.x = Math.PI / 2; scan.raycast = () => undefined; holo.add(scan);
  const pad = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0x2aa8d8, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  pad.scale.set(11, 3.2, 1); pad.position.y = -0.1; pad.raycast = () => undefined; holo.add(pad);
  group.add(holo);

  // ───────────────────────── specimen
  const spec = bag.add(makeSpecimen(low, 7));
  group.add(spec.group);

  // Pathology: one tumour cell in full detail on the front of the cluster (large, irregular nucleus).
  const pathCell = bag.add(makeCell({ kind: 'cancer', radius: 0.52, seed: 11, detail: 2 }));
  pathCell.group.position.set(-0.5, 0.5, low ? 2.2 : 2.6);
  // A resistant cell in detail; appears when the sub-clone regrows. Its markers stand for extra MET receptor copies.
  const resistCell = bag.add(makeCell({ kind: 'cancer', radius: 0.46, seed: 23, detail: 1 }));
  resistCell.group.position.copy(spec.minorCentre).multiplyScalar(1.5);
  const resistShow = new Eased(0, 2.5);
  const tHero = bag.add(makeCell({ kind: 'tcell', radius: 0.62, seed: 5, detail: 2 }));
  tHero.group.position.set(2.7, 2.5, 0.8);
  group.add(pathCell.group, resistCell.group, tHero.group);

  // Biopsy core: a glassy cylinder of tissue, as a needle would remove it.
  const biopsy = new THREE.Group();
  biopsy.position.set(-3.9, 0.7, 1.4); biopsy.rotation.set(0.25, 0.3, 1.05);
  const coreMat = organicMaterial({ color: 0xd98aa0, rim: 0xcfefff, rimStrength: 0.9, inner: 0xff9ab0, innerStrength: 0.1, opacity: 0.32, transparent: true, depthWrite: false, roughness: 0.2, clearcoat: 0.8, seed: 31 });
  const core = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 2.3, 6, 20), coreMat);
  core.renderOrder = 3;
  const bitMat = organicMaterial({ color: 0xb0285a, rim: 0xff5f9a, rimStrength: 0.7, inner: 0xff3a5a, innerStrength: 0.25, wobble: 0.02, wobbleScale: 5, seed: 32 });
  const bits = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.12, 2), bitMat, 14);
  {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4;
      p.set(Math.cos(a) * 0.09, -1.1 + (i / 13) * 2.2, Math.sin(a) * 0.09);
      s.setScalar(0.85 + ((i * 7) % 5) * 0.08);
      bits.setMatrixAt(i, m.compose(p, q, s));
    }
    bits.instanceMatrix.needsUpdate = true;
  }
  biopsy.add(bits, core);
  group.add(biopsy);
  let biopsyGlow = 0;

  // DNA helix: appears for the sequencing test.
  const dna = bag.add(makeDna({ radius: 0.27, length: 3.9, seed: 9 }));
  dna.group.position.set(4.0, 0.3, 1.0); dna.group.rotation.set(0.15, 0, -0.32);
  const dnaShow = new Eased(0, 3);
  let dnaGlow = 0;
  dna.group.scale.setScalar(0.001); dna.group.visible = false;
  group.add(dna.group);
  const MUT_F = 0.56;
  const mutationPoint = (): THREE.Vector3 => dna.group.localToWorld(dna.pointAt(MUT_F, new THREE.Vector3()));

  // Circulating tumour DNA: small glowing fragments drifting along the vessel (shown at progression).
  const CT = low ? 10 : 18;
  const ctMat = new THREE.MeshBasicMaterial({ color: 0xc9a0ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const ctMesh = new THREE.InstancedMesh(new THREE.TorusGeometry(0.07, 0.018, 5, 12, Math.PI * 1.3), ctMat, CT);
  ctMesh.frustumCulled = false; ctMesh.renderOrder = 4; ctMesh.raycast = () => undefined;
  const ctShow = new Eased(0, 2), ctPhase = new Float32Array(CT), ctOff = new Float32Array(CT * 2);
  for (let i = 0; i < CT; i++) { ctPhase[i] = (i * 0.618) % 1; ctOff[i * 2] = Math.sin(i * 12.9) * 0.32; ctOff[i * 2 + 1] = Math.cos(i * 7.3) * 0.32; }
  // Invisible pick target on the vessel for the fragments (they are too small to click one by one).
  const ctPick = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
  ctPick.position.copy(vesselPath.getPointAt(0.52));
  group.add(ctMesh, ctPick);
  let ctGlow = 0;

  // Sparks for results and cell deaths.
  const motes = bag.add(makeMotes({ max: low ? 200 : 420, size: 0.1 }));
  group.add(motes.group);

  // ───────────────────────── state
  let stage: Stage = 'meet';
  let caseId: CaseId = 'A';
  let selected: StrategyId | null = null;
  const tried = new Set<StrategyId>();
  let sliderUsed = false;
  const testState: Record<TestId, 'idle' | 'running' | 'done'> = { egfr: 'idle', alk: 'idle', pdl1: 'idle' };
  let running: TestId | RetestId | null = null, runClock = 0, scanClock = -1;
  const firstPick: Record<CaseId, StrategyId | null> = { A: null, B: null };
  const viewed: Record<CaseId, Set<StrategyId>> = { A: new Set(), B: new Set() };
  let advanced = false;
  const retest: Record<RetestId, 'idle' | 'running' | 'done'> = { liquid: 'idle', rebiopsy: 'idle' };
  let sfxClock = 0, missionTime = 0, vesselGlow = 0;
  const ORDER: readonly Stage[] = ['meet', 'biomarkers', 'compare', 'fit', 'second', 'progression'];
  const labels: LabelHandle[] = [];
  const timers: { at: number; fn: () => void }[] = [];

  const after = (seconds: number, fn: () => void): void => { timers.push({ at: missionTime + seconds, fn }); };
  const clearLabels = (): void => { for (const l of labels) l.remove(); labels.length = 0; };
  const fly = (pos: THREE.Vector3, look: THREE.Vector3, seconds = 1.6, arc = 0): void => {
    ctx.camera.free = false;
    void ctx.camera.flyTo(pos, look, seconds, { arc }).then(() => { ctx.camera.free = true; });
  };
  const worldOf = (local: THREE.Vector3, lift = 0): (() => THREE.Vector3) => () => { const p = group.localToWorld(local.clone()); p.y += lift; return p; };
  const leaveStep = (): void => {
    ctx.controls([]); ctx.readouts([]); ctx.compare(null); ctx.caption(null); ctx.panel(null);
    clearLabels(); timers.length = 0; running = null; scanClock = -1;
  };

  // ───────────────────────── the chart
  const patientKey = (): string => (caseId === 'A' ? 'm7.ui.patientA' : 'm7.ui.patientB');
  const head = (): HTMLElement => P.header(t('m7.ui.fictional'), t(patientKey()));
  const identity = (withGoal: boolean): HTMLElement[] => {
    const c = caseId;
    const rows = [P.field(t('m7.ui.rowType'), t(`m7.ui.type${c}`)), P.field(t('m7.ui.rowStage'), t(`m7.ui.stage${c}`))];
    if (withGoal) rows.push(P.field(t('m7.ui.rowGoal'), t(`m7.ui.goal${c}`)));
    return rows;
  };
  const testRow = (id: TestId): HTMLElement => {
    const k = TEST_KEYS[id], s = testState[id];
    return P.reportRow(t(k.name), s === 'done' ? t(k.result) : t(s === 'running' ? 'm7.ui.running' : 'm7.ui.pending'), s === 'done' ? t(k.meaning) : null, k.tone);
  };
  const strategyDetail = (s: StrategyId): HTMLElement => {
    const b = BARS[caseId][s], ev = STRATEGY_EVIDENCE[s], unknown = t('m7.ui.barUnknown');
    return P.card(ev === 'experimental' ? 'warn' : 'neutral',
      P.badge(ev, t(`evidence.${ev}`), t(`evidence.${ev}Hint`)),
      P.pips(t('m7.ui.barBenefit'), b.fit, 'good', unknown),
      P.pips(t('m7.ui.barBurden'), b.burden, 'warn', unknown),
      P.pips(t('m7.ui.barEvidence'), b.tested, 'neutral', unknown),
      P.labelled(t('m7.ui.forLabel'), t(`m7.ui.${caseId}_${s}_for`), 'good'),
      P.labelled(t('m7.ui.limitsLabel'), t(`m7.ui.${caseId}_${s}_limits`), 'warn'),
    );
  };
  const strategyButtons = (visited: Set<StrategyId>, onPress: (s: StrategyId) => void): HTMLElement =>
    P.options(STRATEGIES.map((s) => ({ label: t(STRATEGY_NAME[s]), selected: selected === s, visited: visited.has(s), onPress: () => onPress(s) })));
  const feedback = (s: StrategyId): HTMLElement =>
    P.card(s === MATCHED[caseId] ? 'good' : 'neutral', P.section(t('m7.ui.boardWeighs')), P.text(t(`m7.ui.${caseId}_${s}_fb`)));

  const paint = (): void => {
    const note = P.disclaimer(t('m7.ui.notAdvice'));
    if (stage === 'meet') {
      ctx.panel(P.chart(head(), ...identity(true), P.section(t('m7.ui.tnmTitle')), P.text(t('m7.ui.tnmT')), P.text(t('m7.ui.tnmN')), P.text(t('m7.ui.tnmM')), P.text(t('m7.ui.tnmStage'), true), note));
    } else if (stage === 'biomarkers') {
      ctx.panel(P.chart(head(), ...identity(false), P.section(t('m7.ui.reportTitle')), ...TESTS.map(testRow), note));
    } else if (stage === 'compare') {
      ctx.panel(P.chart(head(), P.section(t('m7.ui.strategiesTitle')), strategyButtons(tried, selectStrategy),
        selected ? strategyDetail(selected) : P.text(t('m7.ui.selectPrompt'), true),
        P.text(t('m7.ui.triedCount', { n: formatNumber(tried.size), total: formatNumber(STRATEGIES.length) }), true), P.text(t('m7.ui.barsNote'), true), note));
    } else if (stage === 'fit') {
      ctx.panel(P.chart(head(), P.section(t('m7.ui.factorsTitle')),
        P.field(t('m7.ui.factorFitness'), t('m7.ui.factorFitnessA')), P.field(t('m7.ui.factorIllness'), t('m7.ui.factorIllnessA')),
        P.field(t('m7.ui.factorAge'), t('m7.ui.factorAgeA')), P.field(t('m7.ui.factorWishes'), t('m7.ui.factorWishesA')),
        P.section(t('m7.ui.pickTitle')), P.text(t('m7.ui.pickPrompt'), true), strategyButtons(viewed.A, pick), selected ? feedback(selected) : null, note));
    } else if (stage === 'second') {
      ctx.panel(P.chart(head(), ...identity(true), P.section(t('m7.ui.reportTitle')),
        P.reportRow(t('m7.ui.nameMsi'), t('m7.ui.resMsi'), t('m7.ui.meanMsi'), 'good'), P.reportRow(t('m7.ui.nameKras'), t('m7.ui.resKras'), t('m7.ui.meanKras'), 'warn'),
        P.section(t('m7.ui.factorsTitle')), P.field(t('m7.ui.factorFitness'), t('m7.ui.factorFitnessB')), P.field(t('m7.ui.factorWishes'), t('m7.ui.factorWishesB')),
        P.section(t('m7.ui.pickTitle')), P.text(t('m7.ui.pickPrompt'), true), strategyButtons(viewed.B, pick), selected ? feedback(selected) : null, note));
    } else {
      const row = (id: RetestId, name: string, res: string, mean: string): HTMLElement =>
        P.reportRow(t(name), retest[id] === 'done' ? t(res) : t(retest[id] === 'running' ? 'm7.ui.running' : 'm7.ui.pending'), retest[id] === 'done' ? t(mean) : null, 'warn');
      ctx.panel(P.chart(head(), ...identity(false), P.section(t('m7.ui.progressTitle')),
        row('liquid', 'm7.ui.nameLiquid', 'm7.ui.resLiquid', 'm7.ui.meanLiquid'), row('rebiopsy', 'm7.ui.nameRebiopsy', 'm7.ui.resRebiopsy', 'm7.ui.meanRebiopsy'), note));
    }
  };

  // ───────────────────────── readouts
  const modelReadouts = (): Readout[] => {
    const list: Readout[] = [
      { label: 'm7.ui.readTumour', value: () => (spec.unknown ? t('m7.ui.unknown') : formatNumber(spec.counts.tumour)), tone: () => (spec.unknown ? 'warn' : 'neutral') },
      { label: 'm7.ui.readStress', value: () => (spec.unknown ? t('m7.ui.unknown') : formatNumber(spec.counts.stressed)), tone: () => (spec.unknown || spec.counts.stressed > (low ? 6 : 12) ? 'warn' : 'neutral') },
      { label: 'm7.ui.readTcells', value: () => formatNumber(spec.counts.activeT), tone: () => (spec.counts.activeT > 0 ? 'good' : 'neutral') },
    ];
    if (caseId === 'A') list.splice(1, 0, { label: 'm7.ui.readResistant', value: () => (spec.unknown ? t('m7.ui.unknown') : formatNumber(spec.counts.resistant)), tone: () => (spec.unknown ? 'warn' : spec.counts.resistant > (low ? 10 : 20) ? 'bad' : 'neutral') });
    return list;
  };

  // ───────────────────────── interactions
  const playStrategy = (s: StrategyId): void => {
    selected = s;
    spec.apply(s);
    spec.setCompare(1);
    ctx.caption(CAPTION[caseId][s], 7);
    ctx.audio.sfx(s === 'immuno' ? 'pulse' : 'inject');
    ctx.compare({ before: 'm7.ui.compareBefore', after: 'm7.ui.compareAfter', value: 1, onChange: (k) => { spec.setCompare(k); if (k < 0.6) sliderUsed = true; } });
  };
  function selectStrategy(s: StrategyId): void {
    const fresh = !tried.has(s);
    tried.add(s);
    playStrategy(s);
    if (fresh && tried.size === 3) { ctx.toast('m7.ui.toastThree', 'good'); ctx.audio.sfx('objective'); }
    paint();
  }
  function pick(s: StrategyId): void {
    const matched = s === MATCHED[caseId];
    if (firstPick[caseId] === null) {
      firstPick[caseId] = s;
      if (caseId === 'A' && matched) ctx.achieve('m7_tumorBoard');
    }
    if (!viewed[caseId].has(s)) {
      ctx.toast(matched ? (caseId === 'B' ? 'm7.ui.toastSecond' : 'm7.ui.toastMatched') : 'm7.ui.toastOther', matched ? 'good' : 'warn');
      if (matched) ctx.audio.sfx('objective');
    }
    viewed[caseId].add(s);
    playStrategy(s);
    paint();
  }
  const pickProgress = (c: CaseId): number => (viewed[c].has(MATCHED[c]) ? 1 : firstPick[c] ? 0.5 : 0);

  const testButtons = (): void => {
    ctx.controls(TESTS.map((id) => ({ kind: 'button' as const, id, label: TEST_KEYS[id].button, primary: testState[id] === 'idle', enabled: () => running === null && testState[id] === 'idle', onPress: () => runTest(id) })));
  };
  function runTest(id: TestId): void {
    if (running || testState[id] !== 'idle') return;
    running = id; runClock = 0; scanClock = 0; testState[id] = 'running';
    ctx.audio.sfx('scan');
    clearLabels();
    if (id === 'egfr') fly(v3(4.9, 0.9, 5.6), v3(4.0, 0.3, 1.0), 1.5, 0.6);       // in front of the helix
    else if (id === 'alk') fly(v3(3.2, 1.2, 8.2), v3(2.2, 0.3, 0.8), 1.5);          // helix and cluster together
    else { fly(v3(-0.6, 0.9, 7.6), v3(-0.3, 0.3, 1.2), 1.5); spec.stainGoal = 1; } // close on the front of the cluster
    paint();
  }
  const finishTest = (id: TestId): void => {
    testState[id] = 'done'; running = null;
    ctx.caption(TEST_KEYS[id].caption, 6);
    ctx.toast('m7.ui.toastTestDone', 'good');
    ctx.audio.sfx('objective');
    if (id === 'egfr') {
      dna.mutate(MUT_F, 0xff5a6e);
      ctx.audio.sfx('zap', { gain: 0.6 });
      motes.emit(group.worldToLocal(mutationPoint()), 26, { speed: 0.7, spread: 1, life: 1.3, color: 0xff7a8a, size: 0.1 });
      labels.push(ctx.label('m7.ui.labelMutation', mutationPoint, { tone: 'bad' }));
    } else if (id === 'pdl1') {
      labels.push(ctx.label('m7.ui.labelPdl1', pathCell.group, { tone: 'warn', evidence: 'simplified' }));
    }
    testButtons(); paint();
  };

  const retestButtons = (): void => {
    ctx.controls([
      { kind: 'button', id: 'advance', label: 'm7.ui.advance', primary: !advanced, enabled: () => !advanced && spec.responded() >= 1, onPress: advance },
      { kind: 'button', id: 'liquid', label: 'm7.ui.liquid', primary: advanced && retest.liquid === 'idle', enabled: () => running === null && retest.liquid === 'idle', onPress: () => runRetest('liquid') },
      { kind: 'button', id: 'rebiopsy', label: 'm7.ui.rebiopsy', primary: advanced && retest.rebiopsy === 'idle', enabled: () => running === null && retest.rebiopsy === 'idle', onPress: () => runRetest('rebiopsy') },
    ]);
  };
  function advance(): void {
    if (advanced) return;
    advanced = true;
    spec.advance();
    resistShow.goal = 1; ctShow.goal = 1;
    ctx.caption('m7.ui.capRegrow', 7);
    ctx.audio.sfx('warning'); ctx.audio.music('tension');
    labels.push(ctx.label('m7.ui.labelResistant', resistCell.group, { tone: 'bad', evidence: 'simplified' }));
    fly(v3(4.6, 2.6, 8.4), v3(1.6, 0.9, 1.2), 2.2, 0.8);                           // three-quarter view of the regrowing clone
    retestButtons();
  }
  function runRetest(id: RetestId): void {
    if (running || retest[id] !== 'idle') return;
    if (!advanced || spec.regrown() < 0.5) { ctx.toast('m7.ui.needTime', 'warn'); return; }
    running = id; runClock = 0; scanClock = 0; retest[id] = 'running';
    ctx.audio.sfx('scan');
    if (id === 'liquid') fly(v3(1.2, 3.6, 4.4), ctPick.position.clone(), 1.8, 0.5);  // up to the vessel
    else fly(v3(3.9, 2.2, 5.6), resistCell.group.position.clone(), 1.8, 0.5);        // close on the resistant clone
    retestButtons(); paint();
  }
  const finishRetest = (id: RetestId): void => {
    retest[id] = 'done'; running = null;
    ctx.toast('m7.ui.toastTestDone', 'good');
    ctx.audio.sfx('objective');
    if (id === 'liquid') {
      ctx.caption('m7.ui.capLiquid', 6);
      labels.push(ctx.label('m7.ui.labelCtdna', ctPick, { tone: 'warn' }));
    } else {
      ctx.caption('m7.ui.capRebiopsy', 6);
      ctx.audio.sfx('bind', { gain: 0.7 });
    }
    retestButtons(); paint();
  };

  // ───────────────────────── inspectables
  const afterStage = (s: Stage): boolean => ORDER.indexOf(stage) >= ORDER.indexOf(s);
  ctx.inspect.add({ id: 'biopsy', object: core, distance: 4.2, highlight: (k) => { biopsyGlow = k; } });
  ctx.inspect.add({ id: 'pathology', object: pathCell.group, distance: 2.4, highlight: (k) => { pathCell.state.highlight = k; } });
  ctx.inspect.add({ id: 'subclone', object: spec.minor.mesh, evidence: 'simplified', distance: 4.2, anchor: worldOf(spec.minorCentre), enabled: () => stage !== 'progression' && stage !== 'second', highlight: (k) => { spec.glow.minor = k; } });
  ctx.inspect.add({ id: 'resistant', object: spec.minor.mesh, distance: 4.4, anchor: worldOf(spec.minorCentre.clone().multiplyScalar(1.25)), enabled: () => stage === 'progression' && advanced, highlight: (k) => { spec.glow.minor = k; resistCell.state.highlight = k; } });
  ctx.inspect.add({ id: 'vessel', object: vessel.group, distance: 5, anchor: () => group.localToWorld(vesselPath.getPointAt(0.42)), highlight: (k) => { vesselGlow = k; } });
  ctx.inspect.add({ id: 'tcell', object: tHero.group, distance: 2.2, highlight: (k) => { tHero.state.highlight = k; spec.glow.tcells = k * 0.6; } });
  ctx.inspect.add({ id: 'dna', object: dna.group, distance: 4.6, enabled: () => testState.egfr === 'done' && stage !== 'second', highlight: (k) => { dnaGlow = k; } });
  ctx.inspect.add({ id: 'pdl1', object: spec.main.mesh, distance: 4.4, enabled: () => testState.pdl1 === 'done' && stage === 'biomarkers', highlight: (k) => { spec.glow.main = k * 0.5; } });
  ctx.inspect.add({ id: 'healthy', object: spec.healthy.mesh, evidence: 'simplified', distance: 4.5, enabled: () => afterStage('compare'), highlight: (k) => { spec.glow.healthy = k; } });
  ctx.inspect.add({ id: 'ctdna', object: ctPick, distance: 3.2, enabled: () => retest.liquid === 'done', highlight: (k) => { ctGlow = k; } });

  // ───────────────────────── frame
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _tan = new THREE.Vector3(), _e = new THREE.Euler();
  const update = (dt: number, time: number): void => {
    missionTime += dt;
    for (let i = timers.length - 1; i >= 0; i--) if (timers[i]!.at <= missionTime) { const fn = timers[i]!.fn; timers.splice(i, 1); fn(); }

    // A running laboratory test.
    if (running) {
      runClock += dt;
      if (runClock >= TEST_SECONDS) {
        const id = running;
        if (id === 'liquid' || id === 'rebiopsy') finishRetest(id); else finishTest(id);
      }
    }
    // Scanner ring: one sweep up through the specimen per test.
    if (scanClock >= 0) {
      scanClock += dt / TEST_SECONDS;
      const k = Math.min(1, scanClock);
      scan.position.y = 0.4 + k * 6.2;
      scanMat.opacity = 0.75 * Math.sin(k * Math.PI);
      if (scanClock >= 1) { scanClock = -1; scanMat.opacity = 0; }
    }

    // Hologram.
    rings[1]!.rotation.z = time * 0.05; ticks.rotation.z = -time * 0.035;
    ringMat.opacity = 0.42 + 0.08 * Math.sin(time * 0.9);
    columnMat.opacity = 0.03 + 0.012 * Math.sin(time * 0.6) + (running ? 0.02 : 0);

    // Specimen parts.
    pathCell.state.markers += ((testState.pdl1 === 'done' && stage === 'biomarkers' ? 0.28 : 0) - pathCell.state.markers) * Math.min(1, dt * 2);
    const rs = resistShow.step(dt);
    resistCell.group.visible = rs > 0.01;
    resistCell.group.scale.setScalar(Math.max(0.001, rs));
    resistCell.state.markers += ((retest.rebiopsy === 'done' ? 1 : 0) - resistCell.state.markers) * Math.min(1, dt * 1.5);
    resistCell.state.active = retest.rebiopsy === 'done' ? 0.5 + 0.2 * Math.sin(time * 2) : 0;
    tHero.state.active += ((spec.counts.activeT > 0 ? 0.8 : 0) - tHero.state.active) * Math.min(1, dt * 2);
    tHero.group.position.y = 2.5 + Math.sin(time * 0.5) * 0.12;
    coreMat.organic.uRimStrength.value = 0.9 + biopsyGlow * 1.4;
    biopsy.rotation.y = 0.3 + Math.sin(time * 0.2) * 0.08;

    const ds = dnaShow.step(dt);
    dna.group.visible = ds > 0.01;
    dna.group.scale.setScalar(Math.max(0.001, ds * (1 + 0.05 * dnaGlow)));
    dna.group.rotation.y = time * 0.22;
    dnaLight.intensity = ds * (5 + dnaGlow * 6 + (running === 'egfr' || running === 'alk' ? 5 + 3 * Math.sin(time * 9) : 0));

    // Circulating tumour DNA drifting along the vessel.
    const cs = ctShow.step(dt);
    ctMesh.visible = cs > 0.01;
    if (ctMesh.visible) {
      ctMat.opacity = cs * (0.55 + 0.4 * ctGlow + (running === 'liquid' || retest.liquid === 'done' ? 0.3 : 0));
      for (let i = 0; i < CT; i++) {
        const u = (ctPhase[i]! + time * 0.035) % 1;
        vesselPath.getPointAt(u, _p); vesselPath.getTangentAt(u, _tan);
        _p.x += _tan.z * ctOff[i * 2]!; _p.y += ctOff[i * 2 + 1]!; _p.z -= _tan.x * ctOff[i * 2]!;
        _q.setFromEuler(_e.set(time * 0.7 + i, time * 0.5 + i * 2, i));
        ctMesh.setMatrixAt(i, _m.compose(_p, _q, _s.setScalar(Math.sin(u * Math.PI) > 0.08 ? 1 : 0)));
      }
      ctMesh.instanceMatrix.needsUpdate = true;
    }

    bag.update(dt, time);

    // Sound and sparks for the model's cell deaths and divisions (throttled).
    sfxClock -= dt;
    if (sfxClock <= 0 && (spec.deaths > 0 || spec.births > 0)) {
      ctx.audio.sfx(spec.deaths > 0 ? 'apoptosis' : 'divide', { gain: 0.35, pitch: 0.9 + Math.random() * 0.3 });
      sfxClock = 0.4;
    }
    vessel.setPulse(58 + vesselGlow * 30);
  };

  // ───────────────────────── steps
  const MEET_IDS = ['biopsy', 'pathology', 'subclone'];

  return {
    group, background, fog,
    home: { pos: v3(0, 1.4, 11.5), look: v3(0, 0.1, 0) },
    bounds: 9, minDist: 1.2, maxDist: 22,
    look: { exposure: 1.08, bloomStrength: 0.7, bloomThreshold: 0.74, bloomRadius: 0.65, vignette: 0.6 },
    steps: [
      {
        id: 'meet',
        enter: () => {
          stage = 'meet'; caseId = 'A'; selected = null;
          ctx.audio.music('explore');
          fly(v3(-1.6, 1.3, 10.4), v3(-0.4, 0.2, 0), 2.4, 0.8);                    // wide, slightly left: core, cluster and sub-clone in view
          labels.push(ctx.label('m7.ui.labelBiopsy', biopsy), ctx.label('m7.ui.labelSubclone', worldOf(spec.minorCentre, 0.7), { evidence: 'simplified' }));
          paint();
        },
        progress: () => ctx.inspect.count(MEET_IDS) / MEET_IDS.length,
        exit: leaveStep,
      },
      {
        id: 'biomarkers',
        enter: () => {
          stage = 'biomarkers';
          dnaShow.goal = 1;
          fly(v3(2.0, 1.1, 10.6), v3(1.3, 0.2, 0.4), 2, 0.5);                      // cluster left of centre, helix on the right
          testButtons(); paint();
        },
        progress: () => TESTS.filter((id) => testState[id] === 'done').length / TESTS.length,
        exit: () => { leaveStep(); spec.stainGoal = 0; },
      },
      {
        id: 'compare', evidence: 'simplified',
        enter: () => {
          stage = 'compare'; selected = null;
          spec.stainGoal = 0; spec.apply(null); spec.setCompare(1);
          fly(v3(-0.6, 1.7, 11.8), v3(-0.4, 0, 0), 2, 0.5);                        // whole specimen with the healthy tissue behind
          labels.push(ctx.label('m7.ui.labelHealthy', worldOf(spec.healthyCentre, 0.9), { evidence: 'simplified' }));
          ctx.readouts(modelReadouts());
          paint();
        },
        progress: () => Math.min(tried.size, 3) / 3 * 0.8 + (sliderUsed ? 0.2 : 0),
        exit: leaveStep,
      },
      {
        id: 'fit', evidence: 'simplified',
        enter: () => {
          stage = 'fit'; selected = null;
          spec.apply(null); spec.setCompare(1);
          fly(v3(0.4, 1.5, 11.4), v3(0, 0.1, 0), 1.8);
          ctx.readouts(modelReadouts());
          paint();
        },
        progress: () => pickProgress('A'),
        exit: leaveStep,
      },
      {
        id: 'second', evidence: 'simplified',
        enter: () => {
          stage = 'second'; caseId = 'B'; selected = null;
          dnaShow.goal = 0;                                                         // the helix shows Patient A's mutation
          spec.setCase('B'); spec.setCompare(1);
          ctx.renderer.flash(0x5fe3ff, 0.35); ctx.audio.sfx('whoosh');
          fly(v3(-1.4, 2.2, 11.2), v3(0, 0.2, 0), 2.2, 1.2);
          ctx.readouts(modelReadouts());
          paint();
        },
        progress: () => pickProgress('B'),
        exit: leaveStep,
      },
      {
        id: 'progression', evidence: 'simplified',
        enter: () => {
          stage = 'progression'; caseId = 'A'; selected = null;
          dnaShow.goal = 1;
          spec.setCase('A'); spec.apply('targeted', true); spec.setCompare(1);
          ctx.renderer.flash(0x5fe3ff, 0.35); ctx.audio.sfx('whoosh');
          fly(v3(2.4, 1.9, 10.6), v3(0.6, 0.3, 0.4), 2.2, 0.8);                    // cluster with the sub-clone toward the camera
          ctx.caption('m7.ui.capResponse', 6);
          after(0.4, () => ctx.audio.sfx('inject'));
          ctx.readouts([
            { label: 'm7.ui.readTumour', value: () => formatNumber(spec.counts.tumour) },
            { label: 'm7.ui.readResistant', value: () => formatNumber(spec.counts.resistant), tone: () => (spec.counts.resistant > 20 ? 'bad' : 'neutral') },
          ]);
          retestButtons(); paint();
        },
        progress: () => 0.25 * (advanced ? Math.min(1, spec.regrown() / 0.9) : 0) + 0.25 * (retest.liquid === 'done' ? 1 : 0)
          + 0.25 * (retest.rebiopsy === 'done' ? 1 : 0) + 0.25 * (ctx.inspect.seen('resistant') ? 1 : 0),
        exit: () => { leaveStep(); ctx.audio.music('hope'); },
      },
    ],
    quiz: [
      { id: 'q1', options: 3, correct: 1 },
      { id: 'q2', options: 3, correct: 0 },
      { id: 'q3', options: 3, correct: 2 },
      { id: 'q4', options: 3, correct: 1 },
      { id: 'q5', options: 3, correct: 0 },
    ],
    update,
    dispose: () => {
      clearLabels(); timers.length = 0;
      ctx.panel(null); ctx.compare(null);
      bag.dispose(group);
    },
  };
};
