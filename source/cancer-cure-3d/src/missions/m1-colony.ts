// Mission 1, step "cycle": a small colony of cells on a dish, stepped as a real state machine.
// A teaching model (speeds, probabilities and counts are arbitrary): each cell rests, runs through the
// cell cycle, may be stopped at a checkpoint, and may die by apoptosis. Two switches change the rules:
//   accel      – proto-oncogene stuck on: cells enter the cycle without growth signals or free space.
//   brakesLost – tumour suppressor lost: no checkpoint arrest and no apoptosis of damaged/over-driven cells.
import * as THREE from 'three';
import { makeCell, makeSwarm, type Cell, type CellSwarm } from '../bio/cells.ts';
import { Rng, clamp01, lerp } from '../core/util.ts';

const FREE = 0, REST = 1, CYCLE = 2, PAUSED = 3, DYING = 4;
/** Cell radius in world units. */
const R = 0.5;
/** Cells a healthy colony grows to before contact inhibition and limited growth signals stop it. */
const CAPACITY = 36;
const DISH = 6.2;

const C_NORMAL = new THREE.Color(1, 1, 1), C_CYCLE = new THREE.Color(1.18, 1.1, 1.02), C_DAMAGED = new THREE.Color(0.62, 0.46, 1.1);
const C_PAUSED = new THREE.Color(0.5, 0.78, 1.3), C_DEAD = new THREE.Color(0.38, 0.38, 0.42);
const _c = new THREE.Color(), _p = new THREE.Vector3();

export class Colony {
  readonly group = new THREE.Group();
  readonly max: number;
  accel = false;
  brakesLost = false;
  /** Living cells (not counting those already dying). */
  alive = 0;
  /** Living cells that carry unrepaired DNA damage. */
  damaged = 0;
  /** Cells waiting at a checkpoint. */
  paused = 0;
  /** Total cells removed by apoptosis since the last reset. */
  lost = 0;
  onDivide: (() => void) | null = null;
  onApoptosis: (() => void) | null = null;

  private swarm: CellSwarm;
  private actors: { cell: Cell; slot: number }[] = [];
  private rng: Rng;
  private st: Uint8Array; private dmg: Uint8Array; private fate: Uint8Array; private crowd: Uint8Array;
  private x: Float32Array; private y: Float32Array; private z: Float32Array; private t: Float32Array; private size: Float32Array;

  constructor(max: number, seed = 7) {
    this.max = max;
    this.rng = new Rng(seed);
    this.swarm = makeSwarm('healthy', max, { radius: R, seed, nuclei: true });
    this.group.add(this.swarm.group);
    for (let i = 0; i < 2; i++) {
      const cell = makeCell({ kind: 'healthy', radius: R, seed: 40 + i, detail: 1 });
      cell.group.visible = false;
      this.group.add(cell.group);
      this.actors.push({ cell, slot: -1 });
    }
    this.st = new Uint8Array(max); this.dmg = new Uint8Array(max); this.fate = new Uint8Array(max); this.crowd = new Uint8Array(max);
    this.x = new Float32Array(max); this.y = new Float32Array(max); this.z = new Float32Array(max); this.t = new Float32Array(max); this.size = new Float32Array(max);
    this.reset();
  }

  /** A fresh colony of a dozen healthy cells. */
  reset(): void {
    this.st.fill(FREE); this.dmg.fill(0); this.lost = 0;
    for (const a of this.actors) { a.slot = -1; a.cell.group.visible = false; }
    for (let i = 0; i < 12; i++) {
      const a = i * 2.39996, r = 0.62 * Math.sqrt(i + 0.5);
      this.st[i] = REST; this.x[i] = Math.cos(a) * r; this.z[i] = Math.sin(a) * r; this.y[i] = 0; this.size[i] = 0.9; this.t[i] = 0;
    }
    this.recount();
  }

  /** Damages the DNA of a share of the living cells; returns how many were hit. */
  damage(share: number): number {
    let n = 0;
    for (let i = 0; i < this.max; i++) {
      const s = this.st[i]!;
      if ((s === REST || s === CYCLE) && !this.dmg[i] && this.rng.chance(share)) { this.dmg[i] = 1; n++; }
    }
    // Always hit at least one cell so the button visibly does something.
    if (n === 0) for (let i = 0; i < this.max && n === 0; i++) if ((this.st[i] === REST || this.st[i] === CYCLE) && !this.dmg[i]) { this.dmg[i] = 1; n++; }
    return n;
  }

  /** World position of a cell waiting at a checkpoint (for a label). False if there is none. */
  pausedPoint(out: THREE.Vector3): boolean {
    for (let i = 0; i < this.max; i++) if (this.st[i] === PAUSED) { this.group.localToWorld(out.set(this.x[i]!, this.y[i]! + R, this.z[i]!)); return true; }
    return false;
  }

  private recount(): void {
    let alive = 0, damaged = 0, paused = 0;
    for (let i = 0; i < this.max; i++) {
      const s = this.st[i]!;
      if (s === FREE || s === DYING) continue;
      alive++; if (this.dmg[i]) damaged++; if (s === PAUSED) paused++;
    }
    this.alive = alive; this.damaged = damaged; this.paused = paused;
  }

  private freeSlot(): number { for (let i = 0; i < this.max; i++) if (this.st[i] === FREE) return i; return -1; }

  private pause(i: number, dieChance: number): void {
    this.st[i] = PAUSED; this.t[i] = this.rng.range(1.6, 2.8); this.fate[i] = this.rng.chance(dieChance) ? 1 : 0;
  }

  private die(i: number): void {
    this.st[i] = DYING; this.t[i] = 0; this.lost++;
    const actor = this.actors.find((a) => a.slot < 0);
    if (actor) { actor.slot = i; actor.cell.state.apoptosis = 0; actor.cell.group.visible = true; }
    this.onApoptosis?.();
  }

  update(dt: number, time: number): void {
    const { st, dmg, x, y, z, t, size, rng, max } = this;
    const runaway = this.accel && this.brakesLost;
    this.recount();
    const alive = this.alive;

    for (let i = 0; i < max; i++) {
      const s = st[i]!;
      if (s === FREE) continue;
      if (s === DYING) {
        t[i] = t[i]! + dt / 1.8;
        if (t[i]! >= 1) { st[i] = FREE; dmg[i] = 0; for (const a of this.actors) if (a.slot === i) { a.slot = -1; a.cell.group.visible = false; } }
        continue;
      }
      // Wear and tear: any cell can pick up DNA damage.
      if (!dmg[i] && rng.chance(0.02 * dt)) dmg[i] = 1;
      if (s === PAUSED) {
        t[i] = t[i]! - dt;
        if (t[i]! <= 0) { if (this.fate[i]) this.die(i); else { dmg[i] = 0; st[i] = REST; size[i] = 0.9; } }
        continue;
      }
      // Checkpoint: with working brakes a damaged cell is stopped, then repaired or removed.
      if (dmg[i] && !this.brakesLost) { this.pause(i, 0.4); continue; }
      if (s === REST) {
        size[i] = lerp(size[i]!, 0.9, clamp01(dt * 2));
        const signalled = this.accel || (alive < CAPACITY && this.crowd[i]! < 5);
        if (signalled && rng.chance((this.accel ? 0.8 : 0.45) * dt)) {
          if (this.accel && !this.brakesLost) {
            // Oncogene stress: abnormal growth signalling is itself detected, and working brakes answer it.
            const catchChance = alive > 44 ? 0.85 : alive < 26 ? 0.3 : 0.6;
            if (rng.chance(catchChance)) { this.pause(i, 0.8); continue; }
          }
          st[i] = CYCLE; t[i] = 0;
        }
      } else {
        t[i] = t[i]! + dt / (this.accel ? 2.0 : 2.8);
        size[i] = 0.9 + 0.32 * clamp01(t[i]!);
        if (t[i]! >= 1) {
          const j = this.freeSlot();
          st[i] = REST; size[i] = 0.8;
          if (j >= 0) {
            const a = rng.range(0, Math.PI * 2), o = R * 0.45;
            st[j] = REST; size[j] = 0.8; t[j] = 0; dmg[j] = dmg[i]!;
            x[j] = x[i]! + Math.cos(a) * o; z[j] = z[i]! + Math.sin(a) * o; y[j] = y[i]! + (runaway ? rng.range(0, 0.3) : 0);
            x[i] = x[i]! - Math.cos(a) * o; z[i] = z[i]! - Math.sin(a) * o;
            // Copying three billion base pairs is never perfect.
            if (rng.chance(0.08)) dmg[j] = 1;
            this.onDivide?.();
          }
        }
      }
    }

    // Soft contacts: cells push each other apart; a normal colony stays one layer thick, a runaway one piles up.
    const k = Math.min(1, dt * 16);
    this.crowd.fill(0);
    for (let i = 0; i < max; i++) {
      if (st[i] === FREE) continue;
      const ri = size[i]! * R;
      for (let j = i + 1; j < max; j++) {
        if (st[j] === FREE) continue;
        const dx = x[j]! - x[i]!, dy = y[j]! - y[i]!, dz = z[j]! - z[i]!;
        if (dx > 2 || dx < -2 || dz > 2 || dz < -2) continue;
        const d2 = dx * dx + dy * dy + dz * dz, want = (ri + size[j]! * R) * 1.02;
        if (d2 < 1.7) { if (this.crowd[i]! < 250) this.crowd[i]!++; if (this.crowd[j]! < 250) this.crowd[j]!++; }
        if (d2 >= want * want) continue;
        const d = Math.sqrt(d2) || 0.001, push = (want - d) * 0.5 * k / d;
        x[i] = x[i]! - dx * push; z[i] = z[i]! - dz * push; x[j] = x[j]! + dx * push; z[j] = z[j]! + dz * push;
        if (runaway) { const lift = (dy >= 0 ? 1 : -1) * (want - d) * 0.25 * k; y[j] = y[j]! + lift; y[i] = y[i]! - lift; }
      }
    }
    for (let i = 0; i < max; i++) {
      if (st[i] === FREE) continue;
      const pull = 1 - 0.045 * dt;
      x[i] = x[i]! * pull; z[i] = z[i]! * pull;
      const r = Math.hypot(x[i]!, z[i]!);
      if (r > DISH) { x[i] = x[i]! * DISH / r; z[i] = z[i]! * DISH / r; }
      y[i] = runaway ? Math.max(0, y[i]! - 0.25 * dt) : y[i]! * Math.exp(-5 * dt);
    }

    // Draw.
    const sw = this.swarm;
    for (let i = 0; i < max; i++) {
      const s = st[i]!;
      if (s === FREE) { sw.setTint(i, C_NORMAL, 0); continue; }
      _p.set(x[i]!, y[i]!, z[i]!);
      const acted = this.actors.some((a) => a.slot === i);
      if (s === DYING) {
        const q = clamp01(t[i]!);
        sw.setTransform(i, _p, size[i]! * (1 - 0.45 * q));
        sw.setTint(i, _c.copy(dmg[i] ? C_DAMAGED : C_NORMAL).lerp(C_DEAD, clamp01(q * 2)), acted ? 0 : 1 - q);
        continue;
      }
      const breathe = s === CYCLE ? 1 + 0.03 * Math.sin(time * 7 + i) : 1;
      sw.setTransform(i, _p, size[i]! * breathe);
      if (s === PAUSED) _c.copy(C_PAUSED).multiplyScalar(0.85 + 0.15 * Math.sin(time * 5 + i));
      else if (dmg[i]) _c.copy(C_DAMAGED);
      else if (s === CYCLE) _c.copy(C_NORMAL).lerp(C_CYCLE, clamp01(t[i]!));
      else _c.copy(C_NORMAL);
      sw.setTint(i, _c, 1);
    }
    sw.commit();
    for (const a of this.actors) {
      if (a.slot < 0) continue;
      const i = a.slot;
      a.cell.group.position.set(x[i]!, y[i]!, z[i]!);
      a.cell.state.apoptosis = clamp01(t[i]!);
      a.cell.update(dt, time);
    }
    this.recount();
  }

  dispose(): void {
    this.swarm.dispose();
    for (const a of this.actors) a.cell.dispose();
    this.group.removeFromParent();
  }
}
