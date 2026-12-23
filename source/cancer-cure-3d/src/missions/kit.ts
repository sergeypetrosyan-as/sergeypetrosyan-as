// Small helpers shared by missions.
import * as THREE from 'three';
import { disposeTree } from '../bio/common.ts';

/** Standard three-point lighting for a micro-scene: cool key, warm rim, soft ambient. Returns the lights so a mission can tint them. */
export function addLabLights(group: THREE.Group, o: { key?: number; rim?: number; ambient?: number; keyColor?: THREE.ColorRepresentation; rimColor?: THREE.ColorRepresentation; ambientColor?: THREE.ColorRepresentation } = {}): { key: THREE.DirectionalLight; rim: THREE.DirectionalLight; hemi: THREE.HemisphereLight } {
  const key = new THREE.DirectionalLight(o.keyColor ?? 0xdff4ff, o.key ?? 2.2); key.position.set(6, 9, 7);
  const rim = new THREE.DirectionalLight(o.rimColor ?? 0xff9a7a, o.rim ?? 1.3); rim.position.set(-7, 3, -8);
  const hemi = new THREE.HemisphereLight(o.ambientColor ?? 0x6fb6d8, 0x1a0e14, o.ambient ?? 0.7);
  group.add(key, rim, hemi);
  return { key, rim, hemi };
}

/** Tracks props (cells, swarms, molecules, environment pieces) so a mission can update and dispose them in one call. */
export class PropBag {
  private items: { update?(dt: number, time: number): void; dispose(): void }[] = [];
  add<T extends { update?(dt: number, time: number): void; dispose(): void }>(p: T): T { this.items.push(p); return p; }
  update(dt: number, time: number): void { for (const p of this.items) p.update?.(dt, time); }
  dispose(root?: THREE.Object3D): void { for (const p of this.items) p.dispose(); this.items.length = 0; if (root) disposeTree(root); }
}

/** A value that eases toward a goal; call step() every frame. */
export class Eased {
  value: number;
  constructor(public goal = 0, private rate = 4) { this.value = goal; }
  step(dt: number): number { this.value += (this.goal - this.value) * (1 - Math.exp(-this.rate * dt)); return this.value; }
}
