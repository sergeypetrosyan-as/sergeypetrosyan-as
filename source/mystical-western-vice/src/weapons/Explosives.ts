import * as THREE from 'three';
import { dynamiteGeometry, propMaterial } from '../effects/PropModels';
import type { CollisionWorld, RayHit } from '../world/CollisionWorld';

interface Stick {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  fuse: number;
  active: boolean;
  spin: number;
}

export interface Blast {
  x: number;
  y: number;
  z: number;
  radius: number;
  damage: number;
  /** Whether the player caused it (for crime and scoring). */
  byPlayer: boolean;
}

const FUSE = 2.1;
const GRAVITY = 17;
const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };
const _dir = new THREE.Vector3();

/**
 * Thrown dynamite: pooled sticks on a ballistic arc that bounce off walls and
 * skid on the ground until the fuse burns down. Detonations — from sticks or
 * anything else that blows up — are reported through one callback.
 */
export class Explosives {
  readonly group = new THREE.Group();
  private readonly sticks: Stick[] = [];
  private readonly blast: Blast = { x: 0, y: 0, z: 0, radius: 0, damage: 0, byPlayer: false };
  onBlast: (b: Blast) => void = () => undefined;
  /** Called while a stick is in flight, for the fuse sparks. */
  onFuse: (x: number, y: number, z: number) => void = () => undefined;

  constructor(private readonly world: CollisionWorld) {
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(dynamiteGeometry(), propMaterial());
      mesh.visible = false;
      mesh.castShadow = true;
      this.group.add(mesh);
      this.sticks.push({ mesh, vel: new THREE.Vector3(), fuse: 0, active: false, spin: 0 });
    }
  }

  throw(from: THREE.Vector3, dir: THREE.Vector3, carryX: number, carryZ: number): void {
    const s = this.sticks.find((x) => !x.active);
    if (!s) return;
    s.mesh.position.copy(from);
    s.vel.set(dir.x * 15 + carryX * 0.6, dir.y * 15 + 5.5, dir.z * 15 + carryZ * 0.6);
    s.fuse = FUSE;
    s.spin = 9;
    s.active = true;
    s.mesh.visible = true;
  }

  /** Detonates at a point: barrels, burning cars, scripted blasts. */
  detonate(x: number, y: number, z: number, radius: number, damage: number, byPlayer: boolean): void {
    const b = this.blast;
    b.x = x; b.y = y; b.z = z;
    b.radius = radius;
    b.damage = damage;
    b.byPlayer = byPlayer;
    this.onBlast(b);
  }

  update(dt: number): void {
    for (const s of this.sticks) {
      if (!s.active) continue;
      s.fuse -= dt;
      const p = s.mesh.position;
      s.vel.y -= GRAVITY * dt;
      const speed = s.vel.length();
      if (speed > 0.01) {
        _dir.copy(s.vel).divideScalar(speed);
        if (this.world.raycast(p.x, p.y, p.z, _dir.x, _dir.y, _dir.z, speed * dt + 0.12, _hit, false)) {
          // Reflect off whatever it hit, losing most of its energy.
          const vn = s.vel.x * _hit.nx + s.vel.y * _hit.ny + s.vel.z * _hit.nz;
          s.vel.x -= 1.4 * vn * _hit.nx;
          s.vel.y -= 1.4 * vn * _hit.ny;
          s.vel.z -= 1.4 * vn * _hit.nz;
          s.vel.multiplyScalar(_hit.ny > 0.5 ? 0.55 : 0.4);
          s.spin *= 0.5;
        } else {
          p.addScaledVector(s.vel, dt);
        }
      }
      if (p.y < 0.08) {
        p.y = 0.08;
        s.vel.y = Math.abs(s.vel.y) * 0.3;
        s.vel.x *= 0.8;
        s.vel.z *= 0.8;
      }
      s.mesh.rotation.x += s.spin * dt;
      s.mesh.rotation.z += s.spin * 0.6 * dt;
      this.onFuse(p.x, p.y + 0.12, p.z);
      if (s.fuse <= 0) {
        s.active = false;
        s.mesh.visible = false;
        this.detonate(p.x, p.y, p.z, 7.5, 150, true);
      }
    }
  }

  clear(): void {
    for (const s of this.sticks) {
      s.active = false;
      s.mesh.visible = false;
    }
  }
}
