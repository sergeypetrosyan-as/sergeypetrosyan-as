import * as THREE from 'three';
import type { LightSpot } from './WorldLayout';

interface Slot {
  light: THREE.PointLight;
  spot: number;
  next: number;
  fade: number;
}

/**
 * A fixed handful of real point lights shared by every lamp in the world.
 * The light count never changes (so shaders never recompile); slots are
 * re-assigned to the lamps nearest the focus point and cross-faded.
 */
export class LightPool {
  readonly group = new THREE.Group();
  private readonly slots: Slot[] = [];
  private readonly ranked: number[] = [];
  private timer = 0;
  private active = 0;

  constructor(private readonly spots: readonly LightSpot[], capacity: number) {
    for (let i = 0; i < capacity; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 20, 1.6);
      this.group.add(light);
      this.slots.push({ light, spot: -1, next: -1, fade: 0 });
    }
    this.active = capacity;
  }

  /** How many of the pooled lights may be lit (quality setting). */
  setActive(count: number): void {
    this.active = Math.min(this.slots.length, Math.max(0, count));
  }

  update(dt: number, time: number, x: number, z: number, night: number): void {
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = 0.3;
      this.assign(x, z, night);
    }
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      const wantOut = s.next !== s.spot || i >= this.active;
      s.fade = THREE.MathUtils.clamp(s.fade + (wantOut ? -dt : dt) * 3.2, 0, 1);
      if (s.fade === 0 && s.next !== s.spot) {
        s.spot = s.next;
        if (s.spot >= 0) {
          const spot = this.spots[s.spot];
          s.light.position.set(spot.x, spot.y, spot.z);
          s.light.color.set(spot.color);
          s.light.distance = spot.distance;
        }
      }
      if (s.spot < 0) { s.light.intensity = 0; continue; }
      const spot = this.spots[s.spot];
      const flicker = spot.flicker ? 1 - spot.flicker * (0.5 + 0.5 * Math.sin(time * 11 + s.spot) * Math.sin(time * 23.7 + s.spot * 1.7)) : 0.94 + 0.06 * Math.sin(time * 1.7 + s.spot * 2.1);
      s.light.intensity = spot.intensity * s.fade * flicker * (spot.nightOnly ? night : 1);
    }
  }

  private assign(x: number, z: number, night: number): void {
    const ranked = this.ranked;
    ranked.length = 0;
    for (let i = 0; i < this.spots.length; i++) {
      const sp = this.spots[i];
      if (sp.nightOnly && night < 0.08) continue;
      const d = Math.hypot(sp.x - x, sp.z - z);
      if (d < sp.distance + 55) ranked.push(i);
    }
    const score = (i: number) => Math.hypot(this.spots[i].x - x, this.spots[i].z - z) - this.spots[i].distance * 0.5;
    ranked.sort((a, b) => score(a) - score(b));
    ranked.length = Math.min(ranked.length, this.active);
    // Keep slots whose lamp is still wanted; hand the rest to newcomers.
    for (const s of this.slots) {
      const at = ranked.indexOf(s.next);
      if (at >= 0) ranked.splice(at, 1);
      else s.next = -1;
    }
    for (let i = 0; i < this.active && ranked.length; i++) {
      const s = this.slots[i];
      if (s.next < 0) s.next = ranked.shift()!;
    }
  }
}
