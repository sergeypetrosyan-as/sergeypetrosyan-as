// A clump of tissue for the chemotherapy and radiotherapy missions: one instanced swarm plus plain
// per-cell state (shown size, tint) that eases toward goals, so cells can die, hide and regrow smoothly.
import * as THREE from 'three';
import { makeSwarm, type CellKind, type CellSwarm } from '../bio/cells.ts';
import { Rng, TAU } from '../core/util.ts';

const _p = new THREE.Vector3(), _c = new THREE.Color(), _q = new THREE.Quaternion(), _e = new THREE.Euler();

export interface TissueOptions {
  kind: CellKind; count: number;
  /** Size unit of one cell (see makeSwarm). */
  cellRadius: number;
  /** Radius of the clump. */
  spread: number;
  seed: number;
  /** 'blob' = loose ball of cells; 'fibres' = aligned rows (long cells along X); 'disc' = flat-ish slab facing +Z. */
  layout?: 'blob' | 'fibres' | 'disc';
  /** Leaves an empty ball of this radius in the middle (for tissue wrapped around something). */
  hollow?: number;
  /** Cutaway: no cells in front of this z (group space), so the camera on +Z can see inside. */
  cutFront?: number;
  /** Resting tint (multiplies the kind's colour in linear space); reset() returns to it. Default white. */
  baseTint?: readonly [number, number, number];
}

export class Tissue {
  readonly swarm: CellSwarm;
  readonly group: THREE.Group;
  readonly n: number;
  /** Cell centres in the group's space. */
  readonly pos: Float32Array;
  /** Distance of each cell from the clump centre, 0..1 of the farthest. */
  readonly depth: Float32Array;
  /** Cell indices ordered from the centre outward. */
  readonly order: Int32Array;
  /** rank[i] = position of cell i in `order`. */
  readonly rank: Int32Array;
  /** Shown size 0..1 (eased) and its goal. */
  readonly show: Float32Array;
  readonly goal: Float32Array;
  /** General-purpose per-cell flags for the mission's simulation. */
  readonly flag: Uint8Array;
  private readonly base: Float32Array;
  private readonly tint: Float32Array;
  private readonly tintGoal: Float32Array;
  private readonly quat: Float32Array;
  private settled = false;
  readonly baseTint: readonly [number, number, number];

  constructor(o: TissueOptions) {
    const n = (this.n = o.count), rng = new Rng(o.seed * 7001 + 11);
    this.swarm = makeSwarm(o.kind, n, { radius: o.cellRadius, seed: o.seed });
    this.group = this.swarm.group;
    this.pos = new Float32Array(n * 3); this.depth = new Float32Array(n);
    this.order = new Int32Array(n); this.rank = new Int32Array(n);
    this.show = new Float32Array(n).fill(1); this.goal = new Float32Array(n).fill(1);
    this.flag = new Uint8Array(n);
    this.base = new Float32Array(n); this.tint = new Float32Array(n * 3).fill(1); this.tintGoal = new Float32Array(n * 3).fill(1);
    this.quat = new Float32Array(n * 4);
    this.baseTint = o.baseTint ?? [1, 1, 1];
    for (let i = 0; i < n; i++) { this.tint.set(this.baseTint, i * 3); this.tintGoal.set(this.baseTint, i * 3); }
    const layout = o.layout ?? 'blob', r = this.swarm.radius;

    if (layout === 'fibres') {
      // Rows of long cells: 3 along X, the rest stacked in Y and Z.
      const perRow = 3, rows = Math.ceil(n / perRow), cols = Math.max(1, Math.round(Math.sqrt(rows / 1.4))), lines = Math.ceil(rows / cols);
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / perRow), k = i % perRow, zi = row % cols, yi = Math.floor(row / cols);
        this.pos.set([
          (k - (perRow - 1) / 2) * r * 4.3 + (row % 2 ? r * 1.1 : -r * 1.1) + rng.range(-0.1, 0.1) * r,
          (yi - (lines - 1) / 2) * r * 1.15 + rng.range(-0.08, 0.08) * r,
          (zi - (cols - 1) / 2) * r * 1.35 + rng.range(-0.08, 0.08) * r,
        ], i * 3);
        _q.setFromEuler(_e.set(rng.range(-0.3, 0.3), rng.range(-0.05, 0.05), rng.range(-0.05, 0.05)));
        this.quat.set([_q.x, _q.y, _q.z, _q.w], i * 4);
        this.base[i] = rng.range(0.92, 1.05);
      }
    } else {
      // Dart throwing with a shrinking exclusion distance: a packed but irregular clump.
      let minD = r * 1.9;
      const flat = layout === 'disc' ? 0.38 : 1, hollow = Math.min(0.95, (o.hollow ?? 0) / o.spread);
      for (let i = 0; i < n; i++) {
        let tries = 0;
        for (;;) {
          do _p.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)); while (_p.lengthSq() > 1 || _p.lengthSq() < hollow * hollow);
          _p.multiplyScalar(o.spread); _p.z *= flat;
          let ok = o.cutFront === undefined || _p.z <= o.cutFront;
          for (let j = 0; j < i && ok; j++) {
            const dx = this.pos[j * 3]! - _p.x, dy = this.pos[j * 3 + 1]! - _p.y, dz = this.pos[j * 3 + 2]! - _p.z;
            if (dx * dx + dy * dy + dz * dz < minD * minD) ok = false;
          }
          if (ok) break;
          if (++tries > 30) { tries = 0; minD *= 0.94; }
        }
        this.pos.set([_p.x, _p.y, _p.z], i * 3);
        _q.setFromEuler(_e.set(rng.range(0, TAU), rng.range(0, TAU), rng.range(0, TAU)));
        this.quat.set([_q.x, _q.y, _q.z, _q.w], i * 4);
        this.base[i] = rng.range(0.85, 1.1);
      }
    }
    let far = 1e-6;
    for (let i = 0; i < n; i++) { this.depth[i] = Math.hypot(this.pos[i * 3]!, this.pos[i * 3 + 1]!, this.pos[i * 3 + 2]!); far = Math.max(far, this.depth[i]!); }
    for (let i = 0; i < n; i++) this.depth[i] = this.depth[i]! / far;
    const idx = Array.from({ length: n }, (_, i) => i).sort((a, b) => this.depth[a]! - this.depth[b]!);
    idx.forEach((cell, k) => { this.order[k] = cell; this.rank[cell] = k; });
    this.flush(true);
  }

  /** Cell centre in the group's space. */
  position(i: number, out: THREE.Vector3): THREE.Vector3 { return out.set(this.pos[i * 3]!, this.pos[i * 3 + 1]!, this.pos[i * 3 + 2]!); }

  setGoal(i: number, g: number): void { if (this.goal[i] !== g) { this.goal[i] = g; this.settled = false; } }
  /** Jumps a cell straight to a size, without easing. */
  snap(i: number, g: number): void { this.goal[i] = g; this.show[i] = g; this.settled = false; }
  /** Tint multiplies the kind's base colour in linear space (values above 1 brighten; large factors shift the hue). */
  setTint(i: number, r: number, g: number, b: number, now = false): void {
    this.tintGoal.set([r, g, b], i * 3);
    if (now) this.tint.set([r, g, b], i * 3);
    this.settled = false;
  }
  /** Tint as a multiple of the tissue's resting tint. */
  setShade(i: number, r: number, g: number, b: number, now = false): void { this.setTint(i, this.baseTint[0] * r, this.baseTint[1] * g, this.baseTint[2] * b, now); }
  /** How many cells are (going to be) shown. */
  count(): number { let c = 0; for (let i = 0; i < this.n; i++) if (this.goal[i]! > 0) c++; return c; }

  /** Everything back to full size and neutral tint. */
  reset(): void {
    this.goal.fill(1); this.show.fill(1); this.flag.fill(0);
    for (let i = 0; i < this.n; i++) { this.tint.set(this.baseTint, i * 3); this.tintGoal.set(this.baseTint, i * 3); }
    this.flush(true);
  }

  private flush(all: boolean): void {
    for (let i = 0; i < this.n; i++) {
      const s = this.show[i]!;
      if (all || s !== this.goal[i]) {
        this.swarm.setTransform(i, this.position(i, _p), this.base[i]! * s, _q.set(this.quat[i * 4]!, this.quat[i * 4 + 1]!, this.quat[i * 4 + 2]!, this.quat[i * 4 + 3]!));
      }
      this.swarm.setTint(i, _c.setRGB(this.tint[i * 3]!, this.tint[i * 3 + 1]!, this.tint[i * 3 + 2]!), s > 0.015 ? 1 : 0);
    }
    this.swarm.commit();
  }

  update(dt: number): void {
    if (this.settled) return;
    const k = 1 - Math.exp(-3.2 * dt);
    let moving = false;
    for (let i = 0; i < this.n; i++) {
      const g = this.goal[i]!, s = this.show[i]!;
      if (s !== g) {
        let v = s + (g - s) * k;
        if (Math.abs(g - v) < 0.012) v = g; else moving = true;
        this.show[i] = v;
        this.swarm.setTransform(i, this.position(i, _p), this.base[i]! * v);
      }
      let changed = false;
      for (let c = 0; c < 3; c++) {
        const j = i * 3 + c, tg = this.tintGoal[j]!, t = this.tint[j]!;
        if (t !== tg) { let v = t + (tg - t) * k; if (Math.abs(tg - v) < 0.01) v = tg; else moving = true; this.tint[j] = v; changed = true; }
      }
      if (changed || s !== g) this.swarm.setTint(i, _c.setRGB(this.tint[i * 3]!, this.tint[i * 3 + 1]!, this.tint[i * 3 + 2]!), this.show[i]! > 0.015 ? 1 : 0);
    }
    this.swarm.commit();
    this.settled = !moving;
  }

  dispose(): void { this.swarm.dispose(); }
}
