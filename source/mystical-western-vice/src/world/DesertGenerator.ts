import * as THREE from 'three';
import type { CollisionWorld } from './CollisionWorld';
import { mulberry32 } from './CityGenerator';
import { buildDustwater } from './desert/Dustwater';
import { buildHomesteads } from './desert/Homesteads';
import { Clearance, type BuildContext } from './desert/Kit';
import { Machines } from './desert/Machines';
import { buildOutskirts } from './desert/Outskirts';
import { buildRoadside } from './desert/Roadside';
import { buildTerrain } from './desert/Terrain';
import { buildWilds } from './desert/Wilds';
import type { WorldLayout } from './WorldLayout';

/**
 * The Red Basin: everything west of Vice City. Settlements and landmarks are
 * built first so they can reserve their ground; buttes, cliffs and scatter
 * then fill what is left. Each location is its own cullable group.
 */
export class DesertGenerator {
  readonly group = new THREE.Group();
  private readonly machines = new Machines();
  private readonly ctx: BuildContext;

  constructor(world: CollisionWorld, layout: WorldLayout) {
    this.ctx = { world, layout, rng: mulberry32(1887), clear: new Clearance() };
  }

  generate(): void {
    const { ctx, group, machines } = this;
    buildOutskirts(ctx, group);
    buildRoadside(ctx, group);
    buildDustwater(ctx, group, machines);
    buildHomesteads(ctx, group, machines);
    buildWilds(ctx, group, machines);
    buildTerrain(ctx, group);
    // Wind-scoured ground where dust devils like to rise.
    for (const [x, z] of [[-315, 62], [-470, -20], [-380, 140], [-230, -150]]) ctx.layout.emitters.push({ kind: 'dust', x, y: 0.2, z, scale: 1.5 });
  }

  /** Animates windmills, pumpjacks and hanging signs. Shader-driven dressing needs no update. */
  update(time: number, dt: number): void {
    this.machines.update(time, dt);
  }
}
