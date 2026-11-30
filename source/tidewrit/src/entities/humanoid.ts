import * as THREE from 'three';
import { Rng } from '../core/util.ts';

export type Headwear = 'brim' | 'souwester' | 'tall' | 'cap' | 'scarf' | 'none';

export interface Look {
  coat: number;
  trim: number;
  skin: number;
  hair: number;
  legs: number;
  headwear: Headwear;
  height: number;
  build: number;
  /** Carries a satchel on the hip. */
  satchel?: boolean;
}

const COATS = [0x3b3029, 0x6e2f22, 0x8a6a2a, 0x2f5450, 0x47525c, 0x4c5236, 0x5a3d4a, 0x2c3a4c, 0x7a5a48];
const SKINS = [0xe2b99a, 0xc99874, 0xa5714e, 0x7b4f36, 0xf0cdb2, 0x5c3b28];
const HAIRS = [0x1c1612, 0x3d2b1c, 0x6e4a2a, 0x8f8a82, 0xb0803c, 0x2a2a30];

/** A stable, role-flavoured appearance for a simulated person. */
export function lookFor(seed: number, role: string): Look {
  const rng = new Rng(seed * 7919 + 13);
  const r = role.toLowerCase();
  let headwear: Headwear = rng.pick<Headwear>(['brim', 'cap', 'scarf', 'none']);
  let coat = rng.pick(COATS);
  if (/raker|pan|foreman|boiler/.test(r)) headwear = 'brim';
  if (/netter|skipper|deck|mate|boat/.test(r)) headwear = 'souwester';
  if (/governor|reeve/.test(r)) {
    headwear = 'tall';
    coat = /governor/.test(r) ? 0x1d1f26 : 0x2f3f4c;
  }
  if (/clerk|teller/.test(r)) {
    headwear = 'cap';
    coat = 0x34383f;
  }
  if (/broker|lookout/.test(r)) headwear = 'scarf';
  return { coat, trim: rng.pick([0xb08a3c, 0x7dbfa4, 0xa8452f, 0xd8d2c0]), skin: rng.pick(SKINS), hair: rng.pick(HAIRS), legs: rng.pick([0x2a2622, 0x3a3630, 0x2c3138]), headwear, height: rng.range(0.93, 1.07), build: rng.range(0.9, 1.14) };
}

const GEO = {
  torso: new THREE.CylinderGeometry(0.2, 0.26, 0.62, 10),
  skirt: new THREE.CylinderGeometry(0.27, 0.4, 0.62, 10, 1, true),
  head: new THREE.SphereGeometry(0.155, 14, 10),
  limb: new THREE.CylinderGeometry(0.062, 0.052, 0.62, 7),
  leg: new THREE.CylinderGeometry(0.085, 0.07, 0.78, 7),
  boot: new THREE.BoxGeometry(0.13, 0.12, 0.27),
  hand: new THREE.SphereGeometry(0.058, 7, 6),
  brim: new THREE.CylinderGeometry(0.36, 0.38, 0.03, 16),
  crown: new THREE.CylinderGeometry(0.14, 0.17, 0.14, 12),
  tall: new THREE.CylinderGeometry(0.15, 0.16, 0.3, 12),
  sou: new THREE.ConeGeometry(0.3, 0.2, 12),
  eye: new THREE.SphereGeometry(0.018, 6, 4),
  brow: new THREE.BoxGeometry(0.055, 0.012, 0.012),
  mouth: new THREE.TorusGeometry(0.035, 0.007, 4, 8, Math.PI),
  collar: new THREE.TorusGeometry(0.17, 0.05, 6, 12),
  satchel: new THREE.BoxGeometry(0.1, 0.26, 0.3),
  hair: new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
};
GEO.limb.translate(0, -0.31, 0);
GEO.leg.translate(0, -0.39, 0);

/**
 * A procedural figure: long coat, hat, jointed limbs. Animated by hand (walk, idle, work, wade),
 * with a face that can show how someone is doing.
 */
export class Humanoid {
  readonly root = new THREE.Group();
  private armL = new THREE.Group();
  private armR = new THREE.Group();
  private legL = new THREE.Group();
  private legR = new THREE.Group();
  private body = new THREE.Group();
  private head = new THREE.Group();
  private mouth: THREE.Mesh;
  private brows: THREE.Mesh[] = [];
  private phase = Math.random() * 6;
  private gait = 0;

  constructor(look: Look) {
    const mat = (c: number, rough = 0.9): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color: c, roughness: rough });
    const coat = mat(look.coat);
    const skin = mat(look.skin, 0.7);
    const dark = mat(0x151210);
    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };
    this.body.position.y = 0.86;
    add(this.body, GEO.torso, coat, 0, 0.36, 0);
    add(this.body, GEO.skirt, coat, 0, -0.2, 0);
    add(this.body, GEO.collar, mat(look.trim), 0, 0.66, 0).rotation.x = Math.PI / 2;
    if (look.satchel) add(this.body, GEO.satchel, mat(0x6b4a2c), 0.3, 0.02, 0.02);
    // Head and face.
    this.head.position.y = 0.84;
    add(this.head, GEO.head, skin);
    if (look.headwear !== 'scarf') add(this.head, GEO.hair, mat(look.hair), 0, 0.01, -0.012);
    for (const side of [-1, 1]) {
      add(this.head, GEO.eye, dark, side * 0.055, 0.02, 0.142);
      this.brows.push(add(this.head, GEO.brow, dark, side * 0.055, 0.058, 0.146));
    }
    this.mouth = add(this.head, GEO.mouth, dark, 0, -0.05, 0.142);
    const hat = mat(look.headwear === 'tall' ? 0x15151a : look.headwear === 'souwester' ? 0xb08a2e : 0x5a4a38);
    if (look.headwear === 'brim') {
      add(this.head, GEO.brim, hat, 0, 0.11, 0);
      add(this.head, GEO.crown, hat, 0, 0.19, 0);
    } else if (look.headwear === 'tall') {
      add(this.head, GEO.brim, hat, 0, 0.12, 0).scale.set(0.62, 1, 0.62);
      add(this.head, GEO.tall, hat, 0, 0.28, 0);
    } else if (look.headwear === 'souwester') {
      add(this.head, GEO.sou, hat, 0, 0.17, -0.03);
    } else if (look.headwear === 'cap') {
      add(this.head, GEO.crown, hat, 0, 0.14, 0);
      add(this.head, GEO.brow, hat, 0, 0.1, 0.17).scale.set(4, 2, 8);
    } else if (look.headwear === 'scarf') {
      add(this.head, GEO.hair, mat(look.trim), 0, 0.012, -0.01).scale.setScalar(1.06);
    }
    this.body.add(this.head);
    // Limbs pivot at shoulder and hip.
    for (const [arm, side] of [[this.armL, -1], [this.armR, 1]] as [THREE.Group, number][]) {
      arm.position.set(side * 0.27, 0.6, 0);
      add(arm, GEO.limb, coat);
      add(arm, GEO.hand, skin, 0, -0.64, 0);
      this.body.add(arm);
    }
    const legMat = mat(look.legs);
    for (const [leg, side] of [[this.legL, -1], [this.legR, 1]] as [THREE.Group, number][]) {
      leg.position.set(side * 0.11, 0.84, 0);
      add(leg, GEO.leg, legMat);
      add(leg, GEO.boot, dark, 0, -0.8, 0.05);
      this.root.add(leg);
    }
    this.root.add(this.body);
    this.root.scale.set(look.build * look.height, look.height, look.build * look.height);
  }

  /** −1 miserable … +1 content. Bends the mouth and the brows. */
  setMood(m: number): void {
    this.mouth.rotation.z = m >= 0 ? Math.PI : 0;
    this.mouth.scale.y = 0.35 + Math.abs(m) * 0.9;
    this.mouth.position.y = m >= 0 ? -0.045 : -0.07;
    this.brows[0].rotation.z = -m * 0.35;
    this.brows[1].rotation.z = m * 0.35;
  }

  /**
   * @param speed horizontal speed in m/s
   * @param mode what the body is doing
   * @param depth how deep the legs stand in water (0 = dry)
   */
  animate(dt: number, speed: number, mode: 'idle' | 'walk' | 'work' | 'swim' | 'ride', depth = 0): void {
    this.phase += dt;
    const p = this.phase;
    const moving = mode === 'walk' && speed > 0.2;
    this.gait += dt * (moving ? 2.2 + speed * 1.55 : 0);
    const g = this.gait;
    const stride = moving ? Math.min(0.85, 0.3 + speed * 0.11) * (1 - Math.min(0.5, depth * 0.4)) : 0;
    const ease = Math.min(1, dt * 10);
    const to = (grp: THREE.Group, x: number, z = 0): void => {
      grp.rotation.x += (x - grp.rotation.x) * ease;
      grp.rotation.z += (z - grp.rotation.z) * ease;
    };
    let bodyY = 0.86;
    let lean = 0;
    if (mode === 'swim') {
      to(this.armL, -2.4 + Math.sin(p * 3) * 0.8, -0.3);
      to(this.armR, -2.4 + Math.sin(p * 3 + Math.PI) * 0.8, 0.3);
      to(this.legL, Math.sin(p * 4) * 0.4);
      to(this.legR, -Math.sin(p * 4) * 0.4);
      lean = 0.9;
    } else if (mode === 'ride') {
      to(this.armL, -1.0, -0.25);
      to(this.armR, -1.0, 0.25);
      to(this.legL, -0.5, -0.12);
      to(this.legR, 0.25, 0.12);
      lean = 0.12;
      bodyY = 0.8;
    } else if (mode === 'work') {
      // Raking: both arms draw back and push, the back bends to it.
      const w = Math.sin(p * 2.3);
      to(this.armL, -0.9 + w * 0.5, -0.12);
      to(this.armR, -1.15 + w * 0.5, 0.12);
      to(this.legL, 0.18);
      to(this.legR, -0.22);
      lean = 0.34 + w * 0.1;
    } else {
      to(this.armL, Math.sin(g + Math.PI) * stride * 0.9 + (moving ? 0 : Math.sin(p * 0.9) * 0.03), -0.06);
      to(this.armR, Math.sin(g) * stride * 0.9 + (moving ? 0 : Math.sin(p * 0.9 + 1) * 0.03), 0.06);
      to(this.legL, Math.sin(g) * stride);
      to(this.legR, Math.sin(g + Math.PI) * stride);
      bodyY += moving ? Math.abs(Math.sin(g)) * 0.035 : Math.sin(p * 1.4) * 0.006;
      lean = moving ? 0.05 + speed * 0.012 : 0;
    }
    this.body.position.y += (bodyY - this.body.position.y) * ease;
    this.body.rotation.x += (lean - this.body.rotation.x) * ease;
    this.head.rotation.x = -this.body.rotation.x * 0.7 + Math.sin(p * 0.5) * 0.03;
    this.head.rotation.y = mode === 'idle' ? Math.sin(p * 0.33) * 0.35 : 0;
  }

  dispose(): void {
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh) (o.material as THREE.Material).dispose();
    });
  }
}
