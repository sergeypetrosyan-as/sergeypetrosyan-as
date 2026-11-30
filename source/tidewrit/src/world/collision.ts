import type { Surface } from '../game/api.ts';
import type { HeightField } from './heightfield.ts';

/**
 * Physics the game actually needs: where is the ground (terrain, decks, ramps, galleries),
 * and which walls stop a walking body. Everything is an oriented rectangle in the XZ plane
 * with a vertical extent, bucketed into a coarse grid.
 */

export interface Walkable {
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  cos: number;
  sin: number;
  /** Height at the −z local edge and at the +z local edge (equal for a flat deck, different for a ramp). */
  y0: number;
  y1: number;
  surface: Surface;
  indoor: boolean;
}

export interface Blocker {
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  cos: number;
  sin: number;
  y0: number;
  y1: number;
}

export interface GroundHit {
  y: number;
  surface: Surface;
  indoor: boolean;
  onDeck: boolean;
}

const CELL = 24;
const STEP_UP = 0.75;
const key = (i: number, j: number): number => (i + 512) * 2048 + (j + 512);

export class Collision {
  private walkGrid = new Map<number, Walkable[]>();
  private blockGrid = new Map<number, Blocker[]>();
  readonly walkables: Walkable[] = [];
  readonly blockers: Blocker[] = [];
  private hit: GroundHit = { y: 0, surface: 'mud', indoor: false, onDeck: false };
  field: HeightField;

  constructor(field: HeightField) {
    this.field = field;
  }

  private bucket<T extends { cx: number; cz: number; hx: number; hz: number }>(grid: Map<number, T[]>, item: T): void {
    const r = Math.hypot(item.hx, item.hz);
    for (let i = Math.floor((item.cx - r) / CELL); i <= Math.floor((item.cx + r) / CELL); i++) {
      for (let j = Math.floor((item.cz - r) / CELL); j <= Math.floor((item.cz + r) / CELL); j++) {
        const k = key(i, j);
        let list = grid.get(k);
        if (!list) grid.set(k, (list = []));
        list.push(item);
      }
    }
  }

  addWalkable(w: Walkable): void {
    this.walkables.push(w);
    this.bucket(this.walkGrid, w);
  }
  addBlocker(b: Blocker): void {
    this.blockers.push(b);
    this.bucket(this.blockGrid, b);
  }

  /** Natural surface type of bare terrain, by elevation. */
  terrainSurface(y: number): Surface {
    return y < 1.9 ? 'mud' : y < 3.3 ? 'sand' : 'grass';
  }

  /**
   * The ground under a body standing at (x, z) whose feet are at `y`: the highest surface it could
   * step onto. A deck above head height is a roof, not a floor. The returned object is reused.
   */
  ground(x: number, z: number, y: number): GroundHit {
    const hit = this.hit;
    hit.y = this.field.at(x, z);
    hit.surface = this.terrainSurface(hit.y);
    hit.indoor = false;
    hit.onDeck = false;
    const list = this.walkGrid.get(key(Math.floor(x / CELL), Math.floor(z / CELL)));
    if (list) {
      for (const w of list) {
        const dx = x - w.cx;
        const dz = z - w.cz;
        const lx = dx * w.cos - dz * w.sin;
        const lz = dx * w.sin + dz * w.cos;
        if (Math.abs(lx) > w.hx || Math.abs(lz) > w.hz) continue;
        const wy = w.y0 + (w.y1 - w.y0) * ((lz + w.hz) / (2 * w.hz));
        if (wy <= y + STEP_UP && wy > hit.y) {
          hit.y = wy;
          hit.surface = w.surface;
          hit.indoor = w.indoor;
          hit.onDeck = true;
        }
      }
    }
    return hit;
  }

  /** Push a circle of `radius` out of every wall that overlaps the body's height. Mutates `pos`. */
  resolve(pos: { x: number; z: number }, y: number, radius: number): boolean {
    let touched = false;
    const list = this.blockGrid.get(key(Math.floor(pos.x / CELL), Math.floor(pos.z / CELL)));
    if (!list) return false;
    for (const b of list) {
      if (y + 1.6 < b.y0 || y + 0.35 > b.y1) continue;
      const dx = pos.x - b.cx;
      const dz = pos.z - b.cz;
      const lx = dx * b.cos - dz * b.sin;
      const lz = dx * b.sin + dz * b.cos;
      const qx = Math.max(-b.hx, Math.min(b.hx, lx));
      const qz = Math.max(-b.hz, Math.min(b.hz, lz));
      let nx = lx - qx;
      let nz = lz - qz;
      const d2 = nx * nx + nz * nz;
      if (d2 >= radius * radius) continue;
      let push: number;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        push = radius - d;
        nx /= d;
        nz /= d;
      } else {
        // Centre is inside the box: leave through the nearest face.
        const ex = b.hx - Math.abs(lx);
        const ez = b.hz - Math.abs(lz);
        if (ex < ez) {
          nx = Math.sign(lx) || 1;
          nz = 0;
          push = ex + radius;
        } else {
          nx = 0;
          nz = Math.sign(lz) || 1;
          push = ez + radius;
        }
      }
      pos.x += (nx * b.cos + nz * b.sin) * push;
      pos.z += (-nx * b.sin + nz * b.cos) * push;
      touched = true;
    }
    return touched;
  }
}
