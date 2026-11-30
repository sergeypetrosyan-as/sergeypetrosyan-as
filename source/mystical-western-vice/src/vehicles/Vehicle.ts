import * as THREE from 'three';
import { VEHICLE, VEHICLE_SPECS, type VehicleSpec } from '../game/GameConfig';
import type { SurfaceKind, VehicleKind } from '../game/Types';
import type { ShotTarget } from '../player/PlayerCombat';
import type { CollisionWorld, PushResult } from '../world/CollisionWorld';
import { surfaceAt } from '../world/WorldMap';
import { buildCarModel, type CarModel } from './CarModel';

export interface DriveInput {
  throttle: number; // -1 (brake / reverse) .. 1
  steer: number; // -1 (right) .. 1 (left)
  handbrake: boolean;
}

export interface ImpactEvent {
  speed: number;
  x: number;
  z: number;
  nx: number;
  nz: number;
}

export interface VehicleUpgrades {
  engine: boolean;
  armor: boolean;
  tyres: boolean;
}

const _push: PushResult = { hit: false, nx: 0, nz: 0 };
const _p = { x: 0, z: 0 };
const NO_UPGRADES: VehicleUpgrades = { engine: false, armor: false, tyres: false };

/**
 * Arcade car with per-model handling. Velocity is split into forward/lateral
 * components each step; lateral velocity is bled off by tyre grip, which
 * depends on the surface, the weather and the handbrake. Hits add spin, damage
 * builds to smoke, fire and finally a wreck. The hull is a row of circles.
 */
export class Vehicle implements ShotTarget {
  readonly model: CarModel;
  readonly spec: VehicleSpec;
  readonly position = new THREE.Vector3();
  heading = 0;
  readonly velocity = new THREE.Vector2(); // world x/z
  steer = 0;
  occupied = false;
  /** Signed forward speed (m/s). */
  forwardSpeed = 0;
  lateralSpeed = 0;
  braking = false;
  /** Rear wheels spinning faster than the car moves (hard launch). */
  wheelspin = false;
  health: number;
  maxHealth: number;
  wrecked = false;
  /** Seconds until a burning car blows; negative when not on fire. */
  fuse = -1;
  surface: SurfaceKind = 'asphalt';
  lightsOn = false;
  upgrades: VehicleUpgrades = NO_UPGRADES;
  /** Seconds since the player last sat in it (for clean-up of abandoned cars). */
  idleTime = 0;
  color: number;
  private yawVel = 0;
  private wheelSpin = 0;
  private pitch = 0;
  private roll = 0;
  private bump = 0;
  /** Bullet damage queued by `applyHit`, applied by the fleet on its next tick. */
  pendingDamage = 0;
  /** Seconds since it became a wreck. */
  wreckTime = 0;
  readonly spawn: { x: number; z: number; heading: number };

  constructor(readonly kind: VehicleKind, x: number, z: number, heading: number, color: number, accent: number, readonly name: string, readonly persistent = true) {
    this.spec = VEHICLE_SPECS[kind];
    this.model = buildCarModel(kind, color, accent, kind === 'sports', true);
    this.color = color;
    this.maxHealth = this.health = this.spec.health;
    this.position.set(x, 0, z);
    this.heading = heading;
    this.spawn = { x, z, heading };
    this.sync(0);
  }

  get speedKmh(): number {
    return Math.abs(this.forwardSpeed) * 3.6;
  }

  get hullCount(): number {
    return this.model.hull.offsets.length;
  }

  get hullRadius(): number {
    return this.model.hull.radius;
  }

  get healthFrac(): number {
    return Math.max(0, this.health / this.maxHealth);
  }

  get drivable(): boolean {
    return !this.wrecked;
  }

  /** World-space centres of the hull collision circles. */
  hullPoint(i: number, out: { x: number; z: number }): void {
    const o = this.model.hull.offsets[i];
    out.x = this.position.x + Math.sin(this.heading) * o;
    out.z = this.position.z + Math.cos(this.heading) * o;
  }

  /** Local point (model space) to world space on the ground plane. */
  localToWorld(local: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 {
    const s = Math.sin(this.heading), c = Math.cos(this.heading);
    return out.set(this.position.x + local.x * c + local.z * s, local.y, this.position.z - local.x * s + local.z * c);
  }

  setUpgrades(u: VehicleUpgrades): void {
    this.upgrades = u;
    const max = this.spec.health * (u.armor ? 1.5 : 1);
    if (max !== this.maxHealth) {
      this.health = this.healthFrac * max;
      this.maxHealth = max;
    }
  }

  setPaint(color: number): void {
    this.color = color;
    this.model.setPaint(color);
  }

  repair(): void {
    this.health = this.maxHealth;
    this.wrecked = false;
    this.fuse = -1;
    this.model.setDamage(0);
  }

  /** Applies damage. Returns true on the hit that sets the car alight. */
  hit(amount: number): boolean {
    if (this.wrecked || amount <= 0) return false;
    const was = this.health;
    this.health = Math.max(0, this.health - amount);
    this.model.setDamage(1 - this.healthFrac);
    if (this.health <= this.maxHealth * 0.12 && this.fuse < 0) {
      this.fuse = was > 0 && this.health === 0 ? 0.6 : 4.5;
      return true;
    }
    return false;
  }

  /** Ray vs the hull, approximated as a row of spheres at door height. */
  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number {
    let best = -1;
    const r = this.hullRadius * 0.95;
    for (let i = 0; i < this.hullCount; i++) {
      this.hullPoint(i, _p);
      const hx = ox - _p.x, hy = oy - 0.8, hz = oz - _p.z;
      const b = hx * dx + hy * dy + hz * dz;
      const disc = b * b - (hx * hx + hy * hy + hz * hz - r * r);
      if (disc < 0) continue;
      const t = -b - Math.sqrt(disc);
      if (t > 0 && t < maxDist && (best < 0 || t < best)) best = t;
    }
    if (best >= 0) out.head = false;
    return best;
  }

  applyHit(damage: number): void {
    this.pendingDamage += damage * 0.3;
  }

  /** Marks the car destroyed (after the fuse runs out). */
  destroy(): void {
    this.wrecked = true;
    this.wreckTime = 0;
    this.health = 0;
    this.fuse = -1;
    this.occupied = false;
    this.lightsOn = false;
    this.velocity.multiplyScalar(0.3);
    this.model.setDamage(1);
    this.model.driver.visible = false;
  }

  /** Shoves the car (explosions, other cars, the train) and adds spin. */
  impulse(dx: number, dz: number, spin: number): void {
    this.velocity.x += dx / this.spec.mass;
    this.velocity.y += dz / this.spec.mass;
    this.yawVel += spin / this.spec.mass;
  }

  update(dt: number, input: DriveInput | null, world: CollisionWorld, wet: number): ImpactEvent | null {
    this.idleTime = this.occupied ? 0 : this.idleTime + dt;
    if (this.wrecked) this.wreckTime += dt;
    const live = input !== null && !this.wrecked;
    const throttle = live ? input.throttle : 0;
    const handbrake = live ? input.handbrake : true;
    const drifting = handbrake && live;
    const spec = this.spec;
    const up = this.upgrades;

    this.surface = surfaceAt(this.position.x, this.position.z);
    const offroad = Math.min(1, spec.offroad + (up.tyres ? 0.2 : 0));
    let gripK = 1, powerK = 1;
    if (this.surface === 'sand') { gripK = 0.3 + 0.55 * offroad; powerK = 0.55 + 0.45 * offroad; }
    else if (this.surface === 'dirt') { gripK = 0.7 + 0.25 * offroad; powerK = 0.8 + 0.2 * offroad; }
    else gripK = 1 - wet * 0.28;
    if (up.tyres) gripK *= 1.12;
    if (up.engine) powerK *= 1.14;
    if (this.healthFrac < 0.35) powerK *= 0.75;
    const maxSpeed = spec.maxSpeed * (0.6 + 0.4 * powerK) * (up.engine ? 1.06 : 1);

    // 1) Steering rotates the body. Yaw rate follows the bicycle model at low
    //    speed but is capped by a lateral-grip budget at high speed.
    const speedNow = this.velocity.x * Math.sin(this.heading) + this.velocity.y * Math.cos(this.heading);
    const speedRatio = Math.min(1, Math.abs(speedNow) / spec.maxSpeed);
    const maxSteer = spec.maxSteer * (1 - 0.45 * speedRatio);
    const target = (live ? input.steer : 0) * maxSteer;
    this.steer += (target - this.steer) * Math.min(1, dt * 7);
    let yawRate = (speedNow / this.model.wheelBase) * Math.tan(this.steer);
    const yawCap = ((drifting ? 46 : 26) * (0.55 + 0.45 * gripK)) / Math.max(4, Math.abs(speedNow));
    yawRate = THREE.MathUtils.clamp(yawRate, -yawCap, yawCap);
    this.heading += (yawRate + this.yawVel) * dt;
    this.yawVel *= Math.exp(-3.2 * dt);

    // 2) Velocity stays in world space; decompose it against the *new* heading
    //    so turning produces lateral slip that tyre grip then bleeds away.
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    const rx = Math.cos(this.heading), rz = -Math.sin(this.heading);
    let vF = this.velocity.x * fx + this.velocity.y * fz;
    let vR = this.velocity.x * rx + this.velocity.y * rz;
    const prevF = vF;

    this.braking = false;
    this.wheelspin = false;
    if (throttle > 0) {
      if (vF < -0.5) { vF = Math.min(0, vF + spec.brake * dt); this.braking = true; }
      else {
        this.wheelspin = vF < 7 && spec.accel * powerK > 15.5 && this.surface !== 'wood';
        vF += spec.accel * powerK * throttle * (this.wheelspin ? 0.8 : 1) * Math.max(0.12, 1 - vF / maxSpeed) * dt;
      }
    } else if (throttle < 0) {
      if (vF > 0.5) { vF = Math.max(0, vF - spec.brake * gripK * dt); this.braking = true; }
      else vF = Math.max(-spec.reverseSpeed, vF - spec.accel * 0.6 * dt);
    } else {
      // Rolling resistance (heavier off the tarmac) brings an idle car to rest.
      const r = VEHICLE.rolling * (this.surface === 'sand' ? 2.2 : 1) * dt;
      vF = Math.abs(vF) <= r ? 0 : vF - Math.sign(vF) * r;
    }
    vF -= vF * Math.abs(vF) * VEHICLE.drag * 0.02 * dt;
    if (vF > maxSpeed) vF -= (vF - maxSpeed) * Math.min(1, dt * 2);
    if (handbrake) {
      vF -= Math.sign(vF) * Math.min(Math.abs(vF), (live ? 7 : 30) * dt);
      this.braking = this.braking || Math.abs(vF) > 0.5;
    }

    const grip = (drifting ? spec.driftGrip : spec.grip) * gripK;
    vR *= Math.exp(-grip * dt);
    this.velocity.set(fx * vF + rx * vR, fz * vF + rz * vR);
    this.forwardSpeed = vF;
    this.lateralSpeed = vR;

    this.position.x += this.velocity.x * dt;
    this.position.z += this.velocity.y * dt;

    const impact = this.collide(world);

    // Visual: wheel spin, body pitch/roll from accelerations, chatter on rough ground.
    this.wheelSpin += ((this.wheelspin ? Math.max(vF, 9) : vF) / this.model.wheelRadius) * dt;
    const accel = (vF - prevF) / Math.max(dt, 1e-4);
    this.pitch += (THREE.MathUtils.clamp(-accel * 0.004, -0.05, 0.05) - this.pitch) * Math.min(1, dt * 6);
    this.roll += (THREE.MathUtils.clamp(yawRate * vF * 0.004, -0.07, 0.07) - this.roll) * Math.min(1, dt * 6);
    const rough = this.surface === 'sand' ? 1 : this.surface === 'dirt' ? 0.5 : 0;
    this.bump += dt * Math.abs(vF) * 1.7;
    this.sync(rough * Math.min(1, Math.abs(vF) / 14));
    return impact;
  }

  private collide(world: CollisionWorld): ImpactEvent | null {
    let impact: ImpactEvent | null = null;
    const radius = this.hullRadius;
    for (let i = 0; i < this.hullCount; i++) {
      this.hullPoint(i, _p);
      const ox = _p.x, oz = _p.z;
      world.resolveCircle(_p, radius, 0.25, 1.3, _push);
      if (!_push.hit) continue;
      this.position.x += _p.x - ox;
      this.position.z += _p.z - oz;
      const hit = this.bounce(_push.nx, _push.nz, ox, oz);
      if (hit) {
        // A hit away from the centre of mass turns the car.
        const o = this.model.hull.offsets[i];
        this.yawVel += THREE.MathUtils.clamp((_push.nx * Math.cos(this.heading) - _push.nz * Math.sin(this.heading)) * o * hit.speed * 0.035, -2.2, 2.2);
        impact = hit;
      }
    }
    return impact;
  }

  /** Removes velocity into a contact normal with a little restitution. */
  bounce(nx: number, nz: number, x: number, z: number): ImpactEvent | null {
    const vn = this.velocity.x * nx + this.velocity.y * nz;
    if (vn >= 0) return null;
    const restitution = 0.25;
    this.velocity.x -= (1 + restitution) * vn * nx;
    this.velocity.y -= (1 + restitution) * vn * nz;
    // Scrub some speed on impact so wall-riding isn't free.
    this.velocity.multiplyScalar(0.88);
    const fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    this.forwardSpeed = this.velocity.x * fx + this.velocity.y * fz;
    return -vn > 3 ? { speed: -vn, x, z, nx, nz } : null;
  }

  private sync(rough: number): void {
    const m = this.model;
    m.group.position.copy(this.position);
    m.group.rotation.y = this.heading;
    m.body.rotation.x = this.pitch + Math.sin(this.bump) * 0.012 * rough;
    m.body.rotation.z = this.roll + Math.sin(this.bump * 1.3 + 1) * 0.016 * rough;
    m.body.position.y = Math.abs(Math.sin(this.bump * 0.9)) * 0.035 * rough;
    for (const w of m.wheels) w.rotation.x = this.wheelSpin;
    for (const p of m.frontPivots) p.rotation.y = this.steer;
    const lit = this.wrecked ? 0 : this.lightsOn ? 1 : 0.35;
    const brake = this.wrecked ? 0.1 : this.braking ? 3.2 : 0.5 + lit * 0.8;
    m.tailMat.color.setRGB(brake, 0.0, 0.02 * brake);
    m.headMat.color.setRGB(2 * lit, 1.95 * lit, 1.85 * lit);
    m.beams.visible = this.lightsOn && !this.wrecked;
    m.driver.visible = this.occupied;
    if (m.underglow) {
      (m.underglow.material as THREE.MeshBasicMaterial).opacity = this.wrecked ? 0 : this.occupied ? 1 : 0.65;
    }
  }

  reset(): void {
    this.position.set(this.spawn.x, 0, this.spawn.z);
    this.heading = this.spawn.heading;
    this.velocity.set(0, 0);
    this.steer = 0;
    this.yawVel = 0;
    this.forwardSpeed = 0;
    this.lateralSpeed = 0;
    this.occupied = false;
    this.lightsOn = false;
    this.idleTime = 0;
    this.pendingDamage = 0;
    this.repair();
    this.sync(0);
  }
}
