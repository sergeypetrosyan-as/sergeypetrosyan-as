import * as THREE from 'three';
import type { Sim } from '../sim/sim.ts';
import { springness, tideRate } from '../sim/tide.ts';
import { buildArchitecture } from './architecture.ts';
import type { Built } from './architecture.ts';
import { Collision } from './collision.ts';
import { Dynamic } from './dynamic.ts';
import { HeightField } from './heightfield.ts';
import { Materials } from './materials.ts';
import { Sky } from './sky.ts';
import { buildTerrain, tideUniforms } from './terrain.ts';
import { Vegetation } from './vegetation.ts';
import { buildWater, waterUniforms } from './water.ts';

/** How fast exposed mud dries behind an ebbing tide, metres of elevation per game hour. */
const DRY_RATE = 0.55;

/**
 * The physical Shelf: terrain, sea, sky, buildings, plants and props, plus the collision world.
 * Built once; the simulation only tells it what time it is and how high the sea stands.
 */
export class World {
  readonly field: HeightField;
  readonly col: Collision;
  readonly mats: Materials;
  readonly built: Built;
  readonly sky: Sky;
  readonly water: THREE.Mesh;
  readonly terrain: THREE.Mesh;
  private veg: Vegetation;
  private dyn: Dynamic;
  private scene: THREE.Scene;
  private wetLine = 0;
  private lastT = -1;
  private time = 0;

  constructor(scene: THREE.Scene, elevOf: (site: string) => number | undefined, vegetation: number, progress: (p: number, label: string) => void) {
    this.scene = scene;
    progress(0.1, 'Sounding the flats');
    this.field = new HeightField();
    this.col = new Collision(this.field);
    this.mats = new Materials();
    progress(0.3, 'Raising the Low Rows');
    this.built = buildArchitecture(this.mats, this.col, this.field, elevOf);
    scene.add(this.built.group);
    progress(0.55, 'Letting the sea in');
    this.terrain = buildTerrain(this.field);
    this.water = buildWater(this.field);
    scene.add(this.terrain, this.water);
    this.sky = new Sky(scene);
    progress(0.7, 'Sowing reed and kelp');
    this.veg = new Vegetation(this.field, this.col, vegetation);
    scene.add(this.veg.group);
    this.dyn = new Dynamic(this.built, this.mats, this.field);
    scene.add(this.dyn.group);
  }

  /** Rebuild ground cover at a different density (quality setting changed). */
  setVegetation(amount: number): void {
    this.scene.remove(this.veg.group);
    this.veg.group.traverse((o) => {
      if (o instanceof THREE.InstancedMesh) o.dispose();
    });
    this.veg = new Vegetation(this.field, this.col, amount);
    this.scene.add(this.veg.group);
  }

  setShadows(on: boolean, size: number): void {
    this.sky.sun.castShadow = on;
    if (this.sky.sun.shadow.mapSize.x !== size) {
      this.sky.sun.shadow.mapSize.set(size, size);
      this.sky.sun.shadow.map?.dispose();
      this.sky.sun.shadow.map = null;
    }
  }

  /** Reset the wet line after loading or starting a game. */
  settle(sim: Sim): void {
    this.wetLine = sim.level();
    this.lastT = sim.s.t;
  }

  get night(): number {
    return this.sky.night;
  }

  update(dt: number, sim: Sim, focus: THREE.Vector3, renderer: THREE.WebGLRenderer): void {
    this.time += dt;
    const s = sim.s;
    const sea = sim.level();
    if (this.lastT < 0) this.settle(sim);
    const dh = Math.max(0, s.t - this.lastT);
    this.lastT = s.t;
    this.wetLine = Math.max(sea, this.wetLine - DRY_RATE * dh * (1 - 0.7 * s.weather.rain));
    tideUniforms.uSea.value = sea;
    tideUniforms.uWet.value = this.wetLine + s.weather.rain * 60 * (s.weather.rain > 0.5 ? 1 : 0);
    tideUniforms.uTime.value = this.time;
    waterUniforms.uWind.value = s.weather.wind;
    waterUniforms.uFlow.value = Math.max(-1, Math.min(1, tideRate(s.t, sim.mods) / 2));
    waterUniforms.uRain.value = s.weather.rain;
    this.water.position.y = sea;
    this.sky.update(dt, this.time, sim.hod, springness(s.t), s.weather, focus, renderer);
    this.mats.setNight(this.sky.night);
    this.veg.update(focus);
    this.dyn.update(dt, this.time, s.t, sea, s.weather.wind, this.sky.night);
  }
}
