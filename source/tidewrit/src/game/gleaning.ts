import * as THREE from 'three';
import { Rng } from '../core/util.ts';
import { PAN_ELEV } from '../sim/data.ts';
import type { Good } from '../sim/types.ts';
import { PLACES } from '../world/layout.ts';
import type { World } from '../world/world.ts';

export interface GleanNode {
  x: number;
  y: number;
  z: number;
  good: Good;
  left: number;
  max: number;
  mesh: THREE.Object3D;
  /** Salvage is not counted against the Combine's gleaning custom. */
  free: boolean;
}

/**
 * Things the player can take from the ground by hand at low water: salt from the east pans,
 * kelp from the beds, old brineglass from the Drowned Quarter. Each patch refills only after
 * the sea has covered it again, and the Combine's custom caps how much a stranger may take per ebb.
 */
export class Gleaning {
  readonly group = new THREE.Group();
  readonly nodes: GleanNode[] = [];
  /** Sacks still allowed this ebb. */
  left = 10;
  private wasCovered = true;

  constructor(world: World) {
    const rng = new Rng(2024);
    const mats = world.mats.map;
    const add = (x: number, z: number, good: Good, max: number, free: boolean): void => {
      const y = world.field.at(x, z);
      const mesh = new THREE.Group();
      if (good === 'salt') {
        for (let i = 0; i < 4; i++) {
          const c = new THREE.Mesh(new THREE.ConeGeometry(rng.range(0.25, 0.45), rng.range(0.25, 0.5), 7), mats.salt);
          c.position.set(rng.range(-0.6, 0.6), 0.36, rng.range(-0.6, 0.6));
          mesh.add(c);
        }
      } else if (good === 'kelp') {
        for (let i = 0; i < 5; i++) {
          const c = new THREE.Mesh(new THREE.SphereGeometry(rng.range(0.25, 0.4), 6, 4), mats.kelp);
          c.scale.y = 0.35;
          c.position.set(rng.range(-0.7, 0.7), 0.08, rng.range(-0.7, 0.7));
          mesh.add(c);
        }
      } else {
        for (let i = 0; i < 3; i++) {
          const c = new THREE.Mesh(new THREE.TetrahedronGeometry(rng.range(0.12, 0.22)), mats.lamp);
          c.position.set(rng.range(-0.4, 0.4), 0.1, rng.range(-0.4, 0.4));
          c.rotation.set(rng.next() * 3, rng.next() * 3, 0);
          mesh.add(c);
        }
      }
      mesh.position.set(x, y, z);
      mesh.traverse((o) => (o.castShadow = true));
      this.group.add(mesh);
      this.nodes.push({ x, y, z, good, left: max, max, mesh, free });
    };
    // The gleaners' corner: the easternmost pans.
    for (let i = 0; i < 10; i++) add(-356 - (i % 2) * 14 + rng.range(-2, 2), 142 + Math.floor(i / 2) * 22 + rng.range(-3, 3), 'salt', 3, false);
    let placed = 0;
    let guard = 0;
    while (placed < 10 && guard++ < 400) {
      const x = PLACES.kelpField.x + rng.range(-110, 110);
      const z = PLACES.kelpField.z + rng.range(-50, 60);
      const h = world.field.at(x, z);
      if (h > -1.3 || h < -2.5) continue;
      add(x, z, 'kelp', 3, false);
      placed++;
    }
    for (let i = 0; i < 6; i++) add(PLACES.drowned.x + rng.range(-55, 55), PLACES.drowned.z + rng.range(-40, 40), 'glass', 1, true);
  }

  /** Refill covered patches and renew the allowance once per tide. */
  update(sea: number, combineStanding: number): void {
    for (const n of this.nodes) {
      if (sea > n.y + 0.5) n.left = n.max;
      n.mesh.visible = n.left > 0;
    }
    const covered = sea > PAN_ELEV + 0.4;
    if (covered && !this.wasCovered) this.left = combineStanding >= 20 ? 16 : 10;
    this.wasCovered = covered;
  }

  /** The workable patch nearest to a point, if it stands clear of the water. */
  near(p: THREE.Vector3, sea: number, range = 2.4): GleanNode | null {
    let best: GleanNode | null = null;
    let bd = range;
    for (const n of this.nodes) {
      if (n.left <= 0 || sea > n.y + 0.25) continue;
      const d = Math.hypot(n.x - p.x, n.z - p.z);
      if (d < bd) {
        bd = d;
        best = n;
      }
    }
    return best;
  }
}
