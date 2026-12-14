import * as THREE from 'three';
import { PALETTE } from './GameConfig';
import { additive, createGlowTexture } from '../world/Materials';

export type PickupKind = 'health' | 'ammo' | 'armor' | 'boost' | 'cash';

interface Pickup {
  kind: PickupKind;
  group: THREE.Group;
  icon: THREE.Mesh;
  ring: THREE.Mesh;
  life: number;
  active: boolean;
  phase: number;
  value: number;
}

const COLORS: Record<PickupKind, number> = {
  health: PALETTE.blush,
  ammo: PALETTE.bone,
  armor: PALETTE.tan,
  boost: PALETTE.rose,
  cash: PALETTE.collectible,
};

/** Kill-feed line for each pickup (translation keys). */
export const PICKUP_LABEL: Record<PickupKind, string> = {
  health: 'pickups.health',
  ammo: 'pickups.ammo',
  armor: 'pickups.armor',
  boost: 'pickups.boost',
  cash: 'pickups.cash',
};

/** Floating, spinning drops with a ground glow. Pooled; despawn after 20 s. */
export class Pickups {
  readonly group = new THREE.Group();
  private readonly items: Pickup[] = [];

  constructor() {
    const glow = createGlowTexture(64);
    const geos: Record<PickupKind, THREE.BufferGeometry> = {
      health: mergeCross(),
      ammo: new THREE.BoxGeometry(0.3, 0.42, 0.18),
      armor: new THREE.OctahedronGeometry(0.28, 0),
      boost: new THREE.TetrahedronGeometry(0.32, 0),
      cash: starGeometry(), // a stamped five-point star
    };
    const ringGeo = new THREE.PlaneGeometry(1.6, 1.6).rotateX(-Math.PI / 2);
    for (let i = 0; i < 16; i++) {
      const kind: PickupKind = 'cash';
      const group = new THREE.Group();
      const icon = new THREE.Mesh(geos[kind], new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
      const ring = new THREE.Mesh(ringGeo, additive(0xffffff, glow, 0.8));
      ring.position.y = 0.04;
      group.add(icon, ring);
      group.visible = false;
      this.group.add(group);
      this.items.push({ kind, group, icon, ring, life: 0, active: false, phase: Math.random() * 6, value: 0 });
    }
    this.geos = geos;
  }

  private readonly geos: Record<PickupKind, THREE.BufferGeometry>;

  /** Amount carried by the pickup most recently collected (cash drops). */
  lastValue = 0;

  spawn(kind: PickupKind, x: number, z: number, value = 0): void {
    const p = this.items.find((it) => !it.active) ?? this.items.reduce((a, b) => (a.life < b.life ? a : b));
    p.kind = kind;
    p.value = value;
    p.icon.geometry = this.geos[kind];
    const c = new THREE.Color(COLORS[kind]);
    (p.icon.material as THREE.MeshBasicMaterial).color.copy(c).multiplyScalar(1.7);
    (p.ring.material as THREE.MeshBasicMaterial).color.set(PALETTE.collectible); // every drop sits in a rose halo
    p.group.position.set(x, 0, z);
    p.life = 30;
    p.active = true;
    p.group.visible = true;
  }

  /** Animates and returns the kind collected this frame (one per frame at most). */
  update(dt: number, time: number, px: number, pz: number, canCollect: boolean, collectRadius: number): PickupKind | null {
    let collected: PickupKind | null = null;
    for (const p of this.items) {
      if (!p.active) continue;
      p.life -= dt;
      p.icon.position.y = 0.85 + Math.sin(time * 2.4 + p.phase) * 0.12;
      p.icon.rotation.y += dt * 2.2;
      const blink = p.life < 4 ? (Math.sin(time * 14) > 0 ? 1 : 0.2) : 1;
      (p.ring.material as THREE.MeshBasicMaterial).opacity = 0.75 * blink;
      p.icon.visible = blink > 0.5 || p.life >= 4;
      if (p.life <= 0) {
        p.active = false;
        p.group.visible = false;
        continue;
      }
      if (canCollect && !collected) {
        const dx = p.group.position.x - px, dz = p.group.position.z - pz;
        if (dx * dx + dz * dz < collectRadius * collectRadius) {
          collected = p.kind;
          this.lastValue = p.value;
          p.active = false;
          p.group.visible = false;
        }
      }
    }
    return collected;
  }

  forEachActive(fn: (x: number, z: number, kind: PickupKind) => void): void {
    for (const p of this.items) if (p.active) fn(p.group.position.x, p.group.position.z, p.kind);
  }

  clear(): void {
    for (const p of this.items) { p.active = false; p.group.visible = false; }
  }
}

function mergeCross(): THREE.BufferGeometry {
  const a = new THREE.BoxGeometry(0.42, 0.13, 0.13);
  const b = new THREE.BoxGeometry(0.13, 0.42, 0.13);
  const pos = [...(a.toNonIndexed().attributes.position.array as Float32Array), ...(b.toNonIndexed().attributes.position.array as Float32Array)];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/** Five-point stamped star, extruded thin (the collectible motif of 19_mystical-western). */
function starGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.3 : 0.13;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) shape.moveTo(Math.cos(a) * r, -Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, -Math.sin(a) * r);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 }).translate(0, 0, -0.03);
}
