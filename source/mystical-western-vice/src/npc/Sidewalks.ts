import { CITY } from '../world/WorldMap';

/**
 * The city's pavements as an implicit graph: every block has four corner
 * nodes joined around its perimeter, and matching corners of neighbouring
 * blocks are joined by a crosswalk. Nothing is stored — neighbours are
 * computed from the block grid.
 */
export interface WalkNode {
  bi: number;
  bj: number;
  /** 0 = (-x,-z), 1 = (+x,-z), 2 = (+x,+z), 3 = (-x,+z). */
  corner: number;
}

/** Distance from a block centre to the walking line (clear of lamp posts on the kerb). */
const INSET = CITY.lotHalf + 0.9;
const BLOCKS = CITY.blockCenters;
const SIGN_X = [-1, 1, 1, -1];
const SIGN_Z = [-1, -1, 1, 1];
const MIRROR_X = [1, 0, 3, 2];
const MIRROR_Z = [3, 2, 1, 0];

export function nodePos(n: WalkNode, out: { x: number; z: number }): void {
  out.x = BLOCKS[n.bi] + SIGN_X[n.corner] * INSET;
  out.z = BLOCKS[n.bj] + SIGN_Z[n.corner] * INSET;
}

/**
 * Advances a walker to its next node: usually on around the block in its
 * current sense, sometimes over a crosswalk to the neighbouring block.
 */
export function stepNode(n: WalkNode, sense: 1 | -1): void {
  if (Math.random() < 0.42) {
    const alongX = Math.random() < 0.5;
    const bi = n.bi + (alongX ? SIGN_X[n.corner] : 0);
    const bj = n.bj + (alongX ? 0 : SIGN_Z[n.corner]);
    if (bi >= 0 && bi < BLOCKS.length && bj >= 0 && bj < BLOCKS.length) {
      n.corner = alongX ? MIRROR_X[n.corner] : MIRROR_Z[n.corner];
      n.bi = bi;
      n.bj = bj;
      return;
    }
  }
  n.corner = (n.corner + sense + 4) % 4;
}

const _p = { x: 0, z: 0 };

/** Picks a random node whose distance from (x, z) lies in [minD, maxD]. */
export function randomNodeNear(x: number, z: number, minD: number, maxD: number, out: WalkNode): boolean {
  for (let tries = 0; tries < 14; tries++) {
    out.bi = Math.floor(Math.random() * BLOCKS.length);
    out.bj = Math.floor(Math.random() * BLOCKS.length);
    out.corner = Math.floor(Math.random() * 4);
    nodePos(out, _p);
    const d = Math.hypot(_p.x - x, _p.z - z);
    if (d >= minD && d <= maxD) return true;
  }
  return false;
}
