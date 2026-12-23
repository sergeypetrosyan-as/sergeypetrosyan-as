// The "digital twin" specimen of mission 7: a tumour cell cluster made of sub-clones, a patch of healthy
// tissue and a few T cells, plus the illustrative response model that plays when a strategy is selected.
// Everything here is a teaching model: counts, speeds and colours are arbitrary (evidence: simplified).
import * as THREE from 'three';
import { CELL_COLORS, makeSwarm, type CellSwarm } from '../bio/cells.ts';
import { Rng, clamp01, lerp } from '../core/util.ts';

export type CaseId = 'A' | 'B';
export type StrategyId = 'targeted' | 'immuno' | 'chemo' | 'trial';

/** Per case and strategy: the fraction of each clone that responds, the stress on healthy tissue (0..1),
 *  how many T cells engage (0..1 of those present) and how much of the resistant clone's room regrows. */
interface Response { kill: readonly [number, number, number]; stress: number; engage: number; regrow: number; unknown?: boolean }
const MODEL: Record<CaseId, Record<StrategyId, Response>> = {
  // Case A: EGFR-mutant lung cancer, low PD-L1. Clone 2 does not depend on EGFR.
  A: {
    targeted: { kill: [0.95, 0.9, 0], stress: 0.25, engage: 0, regrow: 0.3 },
    immuno: { kill: [0.08, 0.08, 0.08], stress: 0.28, engage: 0.5, regrow: 0 },
    chemo: { kill: [0.55, 0.55, 0.5], stress: 0.8, engage: 0, regrow: 0 },
    trial: { kill: [0, 0, 0], stress: 0, engage: 0, regrow: 0, unknown: true },
  },
  // Case B: MSI-high colorectal cancer with a KRAS mutation.
  B: {
    targeted: { kill: [0.03, 0.03, 0.03], stress: 0.25, engage: 0, regrow: 0 },
    immuno: { kill: [0.86, 0.86, 0.8], stress: 0.28, engage: 1, regrow: 0 },
    chemo: { kill: [0.5, 0.5, 0.5], stress: 0.8, engage: 0, regrow: 0 },
    trial: { kill: [0, 0, 0], stress: 0, engage: 0, regrow: 0, unknown: true },
  },
};

// Instance tints multiply the swarm's base colour, so a target colour is expressed as target ÷ base (in linear space).
const CANCER = new THREE.Color(CELL_COLORS.cancer);
const toward = (hex: number): THREE.Color => { const c = new THREE.Color(hex); return c.setRGB(c.r / CANCER.r, c.g / CANCER.g, c.b / CANCER.b); };
const TINTS: Record<CaseId, readonly [THREE.Color, THREE.Color, THREE.Color]> = {
  A: [new THREE.Color(1, 1, 1), toward(0xd9603a), toward(0x7a4fd0)],
  B: [toward(0xb8523a), toward(0xc97a35), toward(0xa84466)],
};
const STAIN = toward(0xb07a2a);     // brown-gold, like an immunohistochemistry stain
const COUNTER = toward(0x8fa0c8);   // pale blue counterstain on negative cells
const DEAD = toward(0x5a5560);
const GHOST = toward(0x6fa0b8);
const STRESS = new THREE.Color(1.25, 0.8, 0.42);
const T_REST = new THREE.Color(0.8, 0.85, 0.95);
const T_ACTIVE = new THREE.Color(1.25, 1.3, 1.1);

const ALIVE = 0, DYING = 1, GONE = 2, DORMANT = 3, GROWING = 4;

export interface Specimen {
  readonly group: THREE.Group;
  /** Clones 0 and 1 (the bulk of the tumour). */
  readonly main: CellSwarm;
  /** Clone 2: the small sub-clone that resists the matched drug in case A, and the room it can grow into. */
  readonly minor: CellSwarm;
  readonly healthy: CellSwarm;
  readonly tcells: CellSwarm;
  /** Local-space centres, for labels and camera work. */
  readonly minorCentre: THREE.Vector3;
  readonly cloneCentre: THREE.Vector3;
  readonly healthyCentre: THREE.Vector3;
  /** Hover/selection glow per swarm, 0..1. */
  readonly glow: { main: number; minor: number; healthy: number; tcells: number };
  /** PD-L1 stain, 0..1 (eased). */
  stainGoal: number;
  /** Live counts of the model. */
  readonly counts: { tumour: number; resistant: number; stressed: number; activeT: number };
  /** Cells that died / appeared since the last update (for sound). */
  deaths: number; births: number;
  readonly unknown: boolean;
  setCase(c: CaseId): void;
  /** Restarts the response model with a strategy (null = untreated). `holdRegrow` keeps the resistant clone waiting for `advance()`. */
  apply(s: StrategyId | null, holdRegrow?: boolean): void;
  /** Lets the resistant clone grow into all of its room. */
  advance(): void;
  /** 0 = before treatment … 1 = the model's current "after" state. */
  setCompare(k: number): void;
  /** 0..1: how far the first response has played out, and how far the regrowth has. */
  responded(): number;
  regrown(): number;
  update(dt: number, time: number): void;
  dispose(): void;
}

export function makeSpecimen(low: boolean, seed = 7): Specimen {
  const rng = new Rng(seed);
  const group = new THREE.Group();
  group.name = 'specimen';
  const N = low ? 110 : 200, f = Math.cbrt(N / 200);
  const NG = low ? 28 : 56;            // growth slots for the resistant clone
  const NT = low ? 13 : 26, NH = low ? 20 : 40;
  const CELL = 0.3;                     // size unit of the tumour cells

  // ── tumour cell positions: loose packing inside an ellipsoid around the origin (≈ 2.5 × 2.0 × 2.2 units)
  const pts: THREE.Vector3[] = [];
  const rx = 2.5 * f, ry = 2.0 * f, rz = 2.2 * f, minD2 = 0.5 * 0.5;
  for (let guard = 0; pts.length < N && guard < N * 400; guard++) {
    const p = new THREE.Vector3(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1));
    if (p.lengthSq() > 1) continue;
    p.set(p.x * rx, p.y * ry, p.z * rz);
    let ok = true;
    for (const q of pts) if (q.distanceToSquared(p) < minD2) { ok = false; break; }
    if (ok) pts.push(p);
  }
  const total0 = pts.length;
  const minorCentre = new THREE.Vector3(1.45, 0.85, 1.3).multiplyScalar(f);
  const cloneCentre = new THREE.Vector3(-1.5, -0.5, 0.9).multiplyScalar(f);
  // Clone 2 = the cells nearest minorCentre; clone 1 = the next group nearest cloneCentre.
  const order2 = pts.map((p, i) => ({ i, d: p.distanceToSquared(minorCentre) })).sort((a, b) => a.d - b.d);
  const clone = new Uint8Array(total0);
  const nMinor = Math.max(6, Math.round(total0 * 0.07));
  for (let k = 0; k < nMinor; k++) clone[order2[k]!.i] = 2;
  const order1 = pts.map((p, i) => ({ i, d: p.distanceToSquared(cloneCentre) })).filter((o) => clone[o.i] !== 2).sort((a, b) => a.d - b.d);
  const nClone1 = Math.round(total0 * 0.26);
  for (let k = 0; k < nClone1 && k < order1.length; k++) clone[order1[k]!.i] = 1;

  // Room for the resistant clone to grow: free spots around it, facing outward, nearest first.
  const out = minorCentre.clone().normalize();
  const slots: THREE.Vector3[] = [];
  for (let guard = 0; slots.length < NG && guard < NG * 600; guard++) {
    const d = new THREE.Vector3(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1));
    if (d.lengthSq() > 1 || d.lengthSq() < 0.01) continue;
    d.normalize();
    if (d.dot(out) < -0.15) continue;
    const p = minorCentre.clone().addScaledVector(d, rng.range(0.55, 2.1) * f);
    let ok = true;
    const tight = guard > NG * 300 ? 0.3 * 0.3 : 0.47 * 0.47;
    for (const q of pts) if (q.distanceToSquared(p) < tight) { ok = false; break; }
    if (ok) for (const q of slots) if (q.distanceToSquared(p) < tight) { ok = false; break; }
    if (ok) slots.push(p);
  }
  slots.sort((a, b) => a.distanceToSquared(minorCentre) - b.distanceToSquared(minorCentre));

  // ── unified cell arrays: [bulk cells … | clone-2 cells … | growth slots …]
  const mainIdx: number[] = [], minorIdx: number[] = [];
  for (let i = 0; i < total0; i++) (clone[i] === 2 ? minorIdx : mainIdx).push(i);
  const nMain = mainIdx.length, nMin = minorIdx.length, nGrow = slots.length, n = nMain + nMin + nGrow;
  const pos = new Float32Array(n * 3), base = new Float32Array(n), sens = new Float32Array(n), delay = new Float32Array(n), phase = new Float32Array(n);
  const cl = new Uint8Array(n), st = new Uint8Array(n), doomed = new Uint8Array(n), stained = new Uint8Array(n);
  const after = new Float32Array(n), tDeath = new Float32Array(n);
  const put = (k: number, p: THREE.Vector3, c: number): void => {
    pos[k * 3] = p.x; pos[k * 3 + 1] = p.y; pos[k * 3 + 2] = p.z;
    base[k] = rng.range(0.86, 1.14); sens[k] = rng.next(); delay[k] = rng.next(); phase[k] = rng.range(0, Math.PI * 2);
    cl[k] = c; stained[k] = rng.chance(0.1) ? 1 : 0;
  };
  mainIdx.forEach((i, k) => put(k, pts[i]!, clone[i]!));
  minorIdx.forEach((i, k) => put(nMain + k, pts[i]!, 2));
  slots.forEach((p, k) => put(nMain + nMin + k, p, 2));
  const growStart = nMain + nMin;

  const main = makeSwarm('cancer', nMain, { radius: CELL, seed: seed + 1 });
  const minor = makeSwarm('cancer', nMin + nGrow, { radius: CELL, seed: seed + 2 });
  group.add(main.group, minor.group);

  // ── healthy tissue: a curved sheet of epithelial cells behind and below the tumour (centre ≈ (-3.4,-1.2,-2.8))
  const healthy = makeSwarm('healthy', NH, { radius: 0.3, seed: seed + 3 });
  const hAxis = new THREE.Vector3(-0.74, -0.27, -0.61).normalize(), hR = 4.7, hCap = low ? 0.42 : 0.56;
  const hPos: THREE.Vector3[] = [], hRand = new Float32Array(NH), hStress = new Float32Array(NH);
  const hQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), hAxis);
  for (let i = 0; i < NH; i++) {
    const cosT = 1 - ((i + 0.5) / NH) * (1 - Math.cos(hCap)), sinT = Math.sqrt(1 - cosT * cosT), a = i * 2.399963;
    hPos.push(new THREE.Vector3(Math.cos(a) * sinT, cosT, Math.sin(a) * sinT).applyQuaternion(hQuat).multiplyScalar(hR + rng.range(-0.12, 0.12)));
    hRand[i] = rng.next();
  }
  const healthyCentre = hAxis.clone().multiplyScalar(hR);
  group.add(healthy.group);

  // ── T cells: patrol on a shell around the tumour; engaged ones move onto a tumour cell
  const tcells = makeSwarm('tcell', NT, { radius: 0.32, seed: seed + 4 });
  const tHome: THREE.Vector3[] = [], tEngage = new Float32Array(NT), tGoal = new Float32Array(NT), tTarget = new Int32Array(NT).fill(-1), tPhase = new Float32Array(NT);
  for (let j = 0; j < NT; j++) {
    const d = new THREE.Vector3(rng.range(-1, 1), rng.range(-0.5, 1), rng.range(-0.4, 1)).normalize();
    tHome.push(d.multiplyScalar(rng.range(3.3, 4.1) * Math.max(f, 0.9)));
    tPhase[j] = rng.range(0, Math.PI * 2);
  }
  group.add(tcells.group);

  // ── model state
  let caseId: CaseId = 'A';
  let strategy: StrategyId | null = null;
  let resp: Response | null = null;
  let tau = 0, compareK = 1, regrowFrac = 0, regrowAt = Infinity, stain = 0, stressGoal = 0, tVisible = 0;
  const counts = { tumour: 0, resistant: 0, stressed: 0, activeT: 0 };
  const glow = { main: 0, minor: 0, healthy: 0, tcells: 0 };
  const RESPONSE_TIME = 4.2;            // seconds for the first response to play out
  const _p = new THREE.Vector3(), _c = new THREE.Color(), _q = new THREE.Vector3();

  const reset = (): void => {
    for (let i = 0; i < n; i++) {
      const slot = i >= growStart;
      st[i] = slot ? DORMANT : ALIVE; after[i] = slot ? 0 : 1; doomed[i] = 0;
    }
    tau = 0; regrowFrac = 0; regrowAt = Infinity;
  };
  const assignTargets = (): void => {
    const engaged = Math.round(tVisible * (resp?.engage ?? 0));
    let cursor = 0;
    for (let j = 0; j < NT; j++) {
      tGoal[j] = j < engaged ? 1 : 0;
      if (j >= engaged) continue;
      // Prefer a cell that will respond; otherwise any bulk cell (the T cell arrives but nothing follows).
      let pickI = -1;
      for (let tries = 0; tries < nMain && pickI < 0; tries++, cursor = (cursor + 37) % nMain) if (doomed[cursor]) pickI = cursor;
      if (pickI < 0) pickI = (j * 53) % nMain;
      cursor = (cursor + 37) % nMain;
      tTarget[j] = pickI;
    }
  };
  reset();

  const api: Specimen = {
    group, main, minor, healthy, tcells, minorCentre, cloneCentre, healthyCentre, glow, counts,
    stainGoal: 0, deaths: 0, births: 0,
    get unknown(): boolean { return !!resp?.unknown; },
    setCase(c) {
      caseId = c;
      tVisible = c === 'A' ? Math.round(NT * 0.4) : NT;
      api.apply(null);
    },
    apply(s, holdRegrow = false) {
      strategy = s; resp = s ? MODEL[caseId][s] : null;
      reset();
      stressGoal = resp?.stress ?? 0;
      if (resp) {
        for (let i = 0; i < growStart; i++) {
          doomed[i] = sens[i]! < resp.kill[cl[i]!]! ? 1 : 0;
          // Immune killing waits for the T cells to arrive; drugs act a little sooner.
          tDeath[i] = (s === 'immuno' ? 1.6 : 0.5) + delay[i]! * (RESPONSE_TIME - 1.9);
        }
        if (!holdRegrow && resp.regrow > 0) { regrowFrac = resp.regrow; regrowAt = RESPONSE_TIME + 0.4; }
      }
      assignTargets();
    },
    advance() { if (regrowAt === Infinity || regrowFrac < 1) { regrowFrac = 1; regrowAt = Math.min(regrowAt, tau); } },
    setCompare(k) { compareK = clamp01(k); },
    responded() { return strategy ? clamp01(tau / RESPONSE_TIME) : 0; },
    regrown() {
      if (nGrow === 0) return 1;
      let g = 0;
      for (let i = growStart; i < n; i++) if (st[i] === ALIVE) g++;
      return g / nGrow;
    },
    update(dt, time) {
      tau += dt;
      api.deaths = 0; api.births = 0;
      stain += (api.stainGoal - stain) * (1 - Math.exp(-2.2 * dt));

      // 1. step the response model (the "after" state)
      for (let i = 0; i < n; i++) {
        const s = st[i]!;
        if (s === ALIVE) { if (doomed[i] && tau > tDeath[i]!) { st[i] = DYING; api.deaths++; } }
        else if (s === DYING) { after[i] = after[i]! - dt * 1.5; if (after[i]! <= 0) { after[i] = 0; st[i] = GONE; } }
        else if (s === DORMANT) {
          const rank = i - growStart;
          if (rank < regrowFrac * nGrow && tau > regrowAt + rank * 0.11) { st[i] = GROWING; api.births++; }
        } else if (s === GROWING) { after[i] = after[i]! + dt * 1.1; if (after[i]! >= 1) { after[i] = 1; st[i] = ALIVE; } }
      }

      // 2. draw the tumour: blend "before" and "after" with the compare slider
      const tints = TINTS[caseId], unknown = !!resp?.unknown, k = compareK;
      let tumour = 0, resistant = 0;
      for (let i = 0; i < n; i++) {
        const inMinor = i >= nMain, swarm = inMinor ? minor : main, slot = inMinor ? i - nMain : i;
        const before = i >= growStart ? 0 : 1;
        // An unknown outcome is drawn as a restless shimmer between "no change" and "some response".
        const a = unknown && before ? 0.74 + 0.26 * Math.sin(time * 1.9 + phase[i]!) : after[i]!;
        const size = lerp(before, a, k);
        if (size <= 0.02) { swarm.setTint(slot, 0xffffff, 0); continue; }
        if (size > 0.5) { tumour++; if (cl[i] === 2) resistant++; }
        _c.copy(tints[cl[i]!]!);
        if (stain > 0.01) _c.lerp(stained[i] ? STAIN : COUNTER, stain * (stained[i] ? 0.95 : 0.55));
        if (unknown) _c.lerp(GHOST, 0.55 * k);
        else if (st[i] === DYING || st[i] === GONE) _c.lerp(DEAD, clamp01((1 - size) * 1.4));
        const g = inMinor ? glow.minor : glow.main;
        if (g > 0) _c.multiplyScalar(1 + 0.7 * g);
        _p.set(pos[i * 3]!, pos[i * 3 + 1]!, pos[i * 3 + 2]!);
        swarm.setTransform(slot, _p, base[i]! * (0.25 + 0.75 * size));
        swarm.setTint(slot, _c, 1);
      }
      counts.tumour = tumour; counts.resistant = caseId === 'A' ? resistant : 0;
      main.commit(); minor.commit();

      // 3. healthy tissue: a stress indicator that follows the strategy's side-effect burden
      let stressed = 0;
      const ease = 1 - Math.exp(-0.9 * dt);
      for (let i = 0; i < NH; i++) {
        const goal = clamp01(stressGoal * (0.45 + 1.0 * hRand[i]!)) * (tau > 0.6 ? 1 : 0);
        hStress[i] = hStress[i]! + (goal - hStress[i]!) * ease;
        const sv = hStress[i]! * k;
        if (sv > 0.3) stressed++;
        _c.setRGB(1, 1, 1).lerp(STRESS, sv);
        if (glow.healthy > 0) _c.multiplyScalar(1 + 0.6 * glow.healthy);
        healthy.setTransform(i, hPos[i]!, 1 - 0.22 * sv);
        healthy.setTint(i, _c, 1);
      }
      counts.stressed = stressed;
      healthy.commit();

      // 4. T cells
      let active = 0;
      const te = 1 - Math.exp(-1.3 * dt);
      for (let j = 0; j < NT; j++) {
        if (j >= tVisible) { tcells.setTint(j, 0xffffff, 0); continue; }
        tEngage[j] = tEngage[j]! + (tGoal[j]! * k - tEngage[j]!) * te;
        const e = tEngage[j]!, h = tHome[j]!, ph = tPhase[j]!;
        _p.set(h.x + Math.sin(time * 0.31 + ph) * 0.22, h.y + Math.sin(time * 0.27 + ph * 1.7) * 0.2, h.z + Math.cos(time * 0.23 + ph) * 0.22);
        const tg = tTarget[j]!;
        if (e > 0.001 && tg >= 0) {
          _q.set(pos[tg * 3]!, pos[tg * 3 + 1]!, pos[tg * 3 + 2]!);
          const len = _q.length() || 1;
          _q.multiplyScalar((len + CELL + 0.2) / len);
          _p.lerp(_q, e * e * (3 - 2 * e));
        }
        if (e > 0.5) active++;
        _c.copy(T_REST).lerp(T_ACTIVE, e);
        if (glow.tcells > 0) _c.multiplyScalar(1 + 0.6 * glow.tcells);
        tcells.setTransform(j, _p, 1);
        tcells.setTint(j, _c, 1);
      }
      counts.activeT = active;
      tcells.commit();
    },
    dispose() { main.dispose(); minor.dispose(); healthy.dispose(); tcells.dispose(); },
  };
  api.setCase('A');
  return api;
}
