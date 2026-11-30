import * as THREE from 'three';
import { nightUniform } from './Uniforms';
import { buildTrain, type TrainModel } from './TrainModel';
import { RAIL } from './WorldMap';
import type { RailCrossing } from './WorldLayout';

const SPEED = 24;
const HALF_WIDTH = 1.65;
const WARN_DISTANCE = 190;

/**
 * The freight that crosses the basin every few minutes. It never stops:
 * crossings flash and ring ahead of it, traffic waits, and anything left on
 * the rails is hit.
 */
export class Train {
  readonly group: THREE.Group;
  private readonly model: TrainModel;
  active = false;
  /** +1 runs toward +z (southbound), -1 northbound. */
  dir: 1 | -1 = 1;
  private centre = 0;
  private wait = 50;
  private hornDue = false;

  constructor(private readonly crossings: readonly RailCrossing[]) {
    this.model = buildTrain(8);
    this.group = this.model.group;
    this.group.visible = false;
    this.group.position.x = RAIL.x;
  }

  get velocityZ(): number {
    return this.active ? SPEED * this.dir : 0;
  }

  get headZ(): number {
    return this.centre + (this.dir * this.model.length) / 2;
  }

  get tailZ(): number {
    return this.centre - (this.dir * this.model.length) / 2;
  }

  /** Sends the next train now (missions, tests). */
  dispatch(dir: 1 | -1 = this.dir === 1 ? -1 : 1): void {
    this.dir = dir;
    this.centre = dir > 0 ? RAIL.minZ - this.model.length / 2 - 30 : RAIL.maxZ + this.model.length / 2 + 30;
    this.group.rotation.y = dir > 0 ? 0 : Math.PI;
    this.group.visible = true;
    this.active = true;
    this.hornDue = true;
  }

  /** True when the body of the train overlaps a circle at (x, z). */
  hits(x: number, z: number, radius: number): boolean {
    if (!this.active || Math.abs(x - RAIL.x) > HALF_WIDTH + radius) return false;
    const lo = Math.min(this.headZ, this.tailZ) - radius, hi = Math.max(this.headZ, this.tailZ) + radius;
    return z > lo && z < hi;
  }

  /** A crossing is closed from shortly before the locomotive arrives until the last car clears it. */
  crossingClosed(z: number): boolean {
    if (!this.active) return false;
    const ahead = (z - this.headZ) * this.dir;
    const behind = (z - this.tailZ) * this.dir;
    return ahead < WARN_DISTANCE && behind > -6;
  }

  /** Distance from a point to the nearest part of the train, or Infinity when none is running. */
  distanceTo(x: number, z: number): number {
    if (!this.active) return Infinity;
    const lo = Math.min(this.headZ, this.tailZ), hi = Math.max(this.headZ, this.tailZ);
    const dz = z < lo ? lo - z : z > hi ? z - hi : 0;
    return Math.hypot(x - RAIL.x, dz);
  }

  /** Returns true once per pass when the horn should sound (as it nears the listener). */
  update(dt: number, time: number, listenerX: number, listenerZ: number): boolean {
    let horn = false;
    if (this.active) {
      this.centre += SPEED * this.dir * dt;
      this.group.position.z = this.centre;
      if (this.hornDue && Math.abs(this.headZ - listenerZ) < 170 && Math.abs(listenerX - RAIL.x) < 220) {
        this.hornDue = false;
        horn = true;
      }
      const gone = this.dir > 0 ? this.tailZ > RAIL.maxZ + 30 : this.tailZ < RAIL.minZ - 30;
      if (gone) {
        this.active = false;
        this.group.visible = false;
        this.wait = 140 + Math.random() * 80;
      }
      const lamp = 1.2 + nightUniform.value * 2.4;
      this.model.headlight.color.setRGB(lamp, lamp * 0.92, lamp * 0.8);
    } else {
      this.wait -= dt;
      if (this.wait <= 0) this.dispatch();
    }
    const phase = Math.sin(time * 7) > 0;
    for (const c of this.crossings) {
      const on = this.crossingClosed(c.z);
      c.lamps[0].color.setRGB(on && phase ? 3 : 0.12, 0, 0);
      c.lamps[1].color.setRGB(on && !phase ? 3 : 0.12, 0, 0);
    }
    return horn;
  }

  reset(): void {
    this.active = false;
    this.group.visible = false;
    this.wait = 50;
  }
}
