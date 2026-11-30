import * as THREE from 'three';
import { bottleGeometry, glassMaterial, shardGeometry, shardMaterial, tumbleweedGeometry, tumbleweedMaterial } from '../effects/PropModels';
import type { ShotTarget } from '../player/PlayerCombat';
import type { CollisionWorld } from './CollisionWorld';
import { windUniform } from './Uniforms';
import { ANCHORS, GALLERY, SHARDS, inCity, roadAt } from './WorldMap';

/** Ray vs sphere; returns distance or -1. */
function raySphere(cx: number, cy: number, cz: number, r: number, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number): number {
  const hx = ox - cx, hy = oy - cy, hz = oz - cz;
  const b = hx * dx + hy * dy + hz * dz;
  const disc = b * b - (hx * hx + hy * hy + hz * hz - r * r);
  if (disc < 0) return -1;
  const t = -b - Math.sqrt(disc);
  return t > 0 && t < maxDist ? t : -1;
}

class Bottle implements ShotTarget {
  standing = false;
  constructor(readonly mesh: THREE.Mesh, private readonly onBreak: (b: Bottle) => void) {}

  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number {
    if (!this.standing) return -1;
    const p = this.mesh.position;
    out.head = false;
    return raySphere(p.x, p.y + 0.15, p.z, 0.17, ox, oy, oz, dx, dy, dz, maxDist);
  }

  applyHit(): void {
    if (!this.standing) return;
    this.standing = false;
    this.mesh.visible = false;
    this.onBreak(this);
  }
}

/** Something that blows up when shot enough: a red barrel or a fuel pump. */
class Volatile implements ShotTarget {
  health = 30;
  /** Day on which it comes back, or -1 while intact. */
  spentDay = -1;
  constructor(readonly x: number, readonly z: number, readonly mesh: THREE.Mesh | null, private readonly onBlow: (v: Volatile) => void) {}

  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number {
    if (this.spentDay >= 0) return -1;
    out.head = false;
    return raySphere(this.x, 0.7, this.z, 0.62, ox, oy, oz, dx, dy, dz, maxDist);
  }

  applyHit(damage: number): void {
    if (this.spentDay >= 0) return;
    this.health -= damage;
    if (this.health <= 0) this.onBlow(this);
  }
}

interface Weed {
  mesh: THREE.Mesh;
  active: boolean;
  vy: number;
  speed: number;
}

export interface PropEvents {
  onBottle(x: number, y: number, z: number): void;
  onBlast(x: number, z: number, big: boolean): void;
  onShard(index: number, x: number, z: number): void;
}

const BARRELS: Array<[number, number]> = [[-294, -207], [-310.5, -200.5], [-247, 168], [-268.5, 170], [-256, 163.5], [-282, -193]];

/**
 * Small dynamic set dressing with gameplay attached: shooting-gallery bottles,
 * explosive barrels and fuel pumps, moon shards to find, and tumbleweeds that
 * roll with the wind.
 */
export class Props {
  readonly group = new THREE.Group();
  /** Everything here that bullets can hit. */
  readonly targets: ShotTarget[] = [];
  private readonly bottles: Bottle[] = [];
  private readonly volatiles: Volatile[] = [];
  private readonly shards: THREE.Mesh[] = [];
  private readonly weeds: Weed[] = [];
  private weedTimer = 3;

  constructor(world: CollisionWorld, private readonly events: PropEvents) {
    for (const x of GALLERY.xs) {
      const mesh = new THREE.Mesh(bottleGeometry(), glassMaterial());
      mesh.position.set(x, GALLERY.y, GALLERY.z);
      mesh.visible = false;
      this.group.add(mesh);
      const b = new Bottle(mesh, (bt) => this.events.onBottle(bt.mesh.position.x, bt.mesh.position.y + 0.15, bt.mesh.position.z));
      this.bottles.push(b);
      this.targets.push(b);
    }

    const barrelGeo = new THREE.CylinderGeometry(0.4, 0.4, 1.1, 12).translate(0, 0.55, 0);
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0xab0b1a, roughness: 0.55, metalness: 0.35 });
    const blow = (v: Volatile) => {
      if (v.mesh) {
        v.mesh.scale.set(1.1, 0.35, 1.1);
        (v.mesh.material as THREE.MeshStandardMaterial).color.set(0x0c0505);
      }
      v.spentDay = 0;
      this.events.onBlast(v.x, v.z, v.mesh === null);
    };
    for (const [x, z] of BARRELS) {
      const mesh = new THREE.Mesh(barrelGeo, barrelMat.clone());
      mesh.position.set(x, 0, z);
      mesh.castShadow = true;
      this.group.add(mesh);
      world.addCentered(x, z, 0.8, 0.8, 1.1);
      this.volatiles.push(new Volatile(x, z, mesh, blow));
    }
    for (const a of [ANCHORS.gasPumpA, ANCHORS.gasPumpB]) {
      const v = new Volatile(a.x, a.z, null, blow);
      v.health = 90;
      this.volatiles.push(v);
    }
    this.targets.push(...this.volatiles);

    SHARDS.forEach((s) => {
      const mesh = new THREE.Mesh(shardGeometry(), shardMaterial());
      mesh.position.set(s.x, 1, s.z);
      mesh.visible = false;
      this.group.add(mesh);
      this.shards.push(mesh);
    });

    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(tumbleweedGeometry(), tumbleweedMaterial());
      mesh.visible = false;
      this.group.add(mesh);
      this.weeds.push({ mesh, active: false, vy: 0, speed: 1 });
    }
  }

  /** Stands the gallery bottles back up. */
  setGallery(on: boolean): void {
    for (const b of this.bottles) {
      b.standing = on;
      b.mesh.visible = on;
    }
  }

  get bottlesStanding(): number {
    let n = 0;
    for (const b of this.bottles) if (b.standing) n++;
    return n;
  }

  /** @param collected indices of shards already found */
  update(dt: number, time: number, px: number, pz: number, canCollect: boolean, collected: ReadonlySet<number>, day: number): void {
    for (let i = 0; i < this.shards.length; i++) {
      const m = this.shards[i];
      if (collected.has(i)) { m.visible = false; continue; }
      const d = Math.hypot(m.position.x - px, m.position.z - pz);
      m.visible = d < 95;
      if (!m.visible) continue;
      m.rotation.y = time * 1.4 + i;
      m.position.y = 1 + Math.sin(time * 1.9 + i * 1.7) * 0.14;
      if (canCollect && d < 1.7) this.events.onShard(i, m.position.x, m.position.z);
    }

    for (const v of this.volatiles) {
      if (v.spentDay === 0) v.spentDay = day + 1;
      else if (v.spentDay > 0 && day >= v.spentDay && Math.hypot(v.x - px, v.z - pz) > 90) {
        v.spentDay = -1;
        v.health = v.mesh ? 30 : 90;
        if (v.mesh) {
          v.mesh.scale.set(1, 1, 1);
          (v.mesh.material as THREE.MeshStandardMaterial).color.set(0xab0b1a);
        }
      }
    }
    this.updateWeeds(dt, px, pz);
  }

  private updateWeeds(dt: number, px: number, pz: number): void {
    const w = windUniform.value;
    const strength = w.y;
    this.weedTimer -= dt;
    if (this.weedTimer <= 0 && strength > 0.18 && !inCity(px, pz)) {
      this.weedTimer = 2.5 + Math.random() * 6 * (1.2 - strength);
      const weed = this.weeds.find((x) => !x.active);
      if (weed) {
        // Start upwind and off to one side so it rolls across the player's view.
        const side = (Math.random() - 0.5) * 50;
        const x = px - w.x * 42 - w.z * side, z = pz - w.z * 42 + w.x * side;
        if (roadAt(x, z) === null || Math.random() < 0.5) {
          weed.mesh.position.set(x, 0.5, z);
          weed.mesh.scale.setScalar(0.7 + Math.random() * 0.7);
          weed.speed = 0.7 + Math.random() * 0.6;
          weed.vy = 0;
          weed.active = true;
          weed.mesh.visible = true;
        }
      }
    }
    for (const weed of this.weeds) {
      if (!weed.active) continue;
      const m = weed.mesh;
      const sp = (2.5 + strength * 9) * weed.speed;
      m.position.x += w.x * sp * dt;
      m.position.z += w.z * sp * dt;
      weed.vy -= 14 * dt;
      m.position.y += weed.vy * dt;
      const rest = 0.5 * m.scale.x;
      if (m.position.y < rest) {
        m.position.y = rest;
        weed.vy = 1.2 + Math.random() * 2.2 * strength;
      }
      m.rotation.x += w.z * sp * dt * 1.6;
      m.rotation.z -= w.x * sp * dt * 1.6;
      if (Math.hypot(m.position.x - px, m.position.z - pz) > 75 || inCity(m.position.x, m.position.z)) {
        weed.active = false;
        m.visible = false;
      }
    }
  }

  reset(): void {
    this.setGallery(false);
    for (const weed of this.weeds) { weed.active = false; weed.mesh.visible = false; }
  }
}
