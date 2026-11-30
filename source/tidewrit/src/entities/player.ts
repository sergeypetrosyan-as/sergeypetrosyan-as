import * as THREE from 'three';
import { clamp, lerp } from '../core/util.ts';
import type { Surface } from '../game/api.ts';
import type { Input } from '../game/input.ts';
import type { World } from '../world/world.ts';
import type { Materials } from '../world/materials.ts';
import { Humanoid } from './humanoid.ts';

const WALK = 4.3;
const RUN = 7.2;
const SWIM = 2.1;
const GRAVITY = 19;
const SWIM_DEPTH = 1.3;

/**
 * The mudskate: a one-person sail-sled with a broad runner. It planes on water and on wet mud,
 * and is a dead weight anywhere the sea never reaches.
 */
export class Skimmer {
  readonly root = new THREE.Group();
  pos = new THREE.Vector3();
  rot = 0;
  speed = 0;
  private sail: THREE.Mesh;
  private roll = 0;

  constructor(mats: Materials) {
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      this.root.add(m);
      return m;
    };
    const hull = new THREE.BoxGeometry(1.0, 0.14, 3.6);
    const pa = hull.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pa.count; i++) {
      const z = pa.getZ(i);
      // Taper and lift the bow.
      if (z > 0.9) {
        pa.setX(i, pa.getX(i) * (1 - (z - 0.9) * 0.48));
        pa.setY(i, pa.getY(i) + (z - 0.9) * 0.22);
      }
    }
    hull.computeVertexNormals();
    add(hull, mats.map.deck, 0, 0.1, 0);
    add(new THREE.BoxGeometry(0.16, 0.1, 3.0), mats.map.tar, -1.25, 0.05, -0.2);
    add(new THREE.BoxGeometry(1.3, 0.07, 0.12), mats.map.tar, -0.65, 0.16, 0.6);
    add(new THREE.BoxGeometry(1.3, 0.07, 0.12), mats.map.tar, -0.65, 0.16, -0.9);
    add(new THREE.CylinderGeometry(0.045, 0.06, 3.8, 6), mats.map.tar, 0, 2.05, 0.5);
    add(new THREE.BoxGeometry(0.05, 0.05, 2.2), mats.map.tar, 0, 0.75, -0.55);
    const sailGeo = new THREE.BufferGeometry();
    sailGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 3.0, 0, 0, 0, -2.1], 3));
    sailGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, 1, 0], 2));
    sailGeo.computeVertexNormals();
    this.sail = add(sailGeo, mats.map.cloth, 0, 0.8, 0.5);
    add(new THREE.BoxGeometry(0.16, 0.22, 0.16), mats.map.lamp, 0, 0.42, 1.5);
    add(new THREE.BoxGeometry(0.5, 0.3, 0.6), mats.map.sack, 0, 0.3, -1.3);
  }

  place(x: number, z: number, rot: number, world: World, sea: number): void {
    this.pos.set(x, Math.max(world.field.at(x, z), sea) + 0.2, z);
    this.rot = rot;
    this.speed = 0;
    this.sync(0, 0);
  }

  /** Drive with the given throttle / steer inputs. Returns the surface it is running on. */
  drive(dt: number, throttle: number, steer: number, world: World, sea: number, wind: number): Surface {
    const f = world.field;
    const g = f.at(this.pos.x, this.pos.z);
    const afloat = sea > g + 0.12;
    const slick = afloat || g < 2.3;
    const max = afloat ? 15 + wind * 4 : slick ? 10.5 : 1.4;
    const accel = slick ? 5.2 : 2;
    if (throttle > 0) this.speed += accel * throttle * dt;
    else if (throttle < 0) this.speed -= 7 * dt;
    const drag = (slick ? 0.35 : 3.2) + (this.speed > max ? 4 : 0);
    this.speed = Math.max(0, this.speed - this.speed * drag * dt);
    this.rot -= steer * dt * (0.55 + 1.1 * Math.min(1, this.speed / 5));
    const fx = Math.sin(this.rot);
    const fz = Math.cos(this.rot);
    const nx = this.pos.x + fx * this.speed * dt;
    const nz = this.pos.z + fz * this.speed * dt;
    // Refuse banks and anything standing in the way.
    const ahead = Math.max(f.at(nx + fx * 1.6, nz + fz * 1.6), sea);
    const here = Math.max(g, sea);
    const trial = { x: nx, z: nz };
    const blocked = world.col.resolve(trial, here, 1.1);
    if (ahead - here > 0.9 || Math.abs(nx) > 850 || Math.abs(nz) > 850) this.speed *= 0.2;
    else {
      this.pos.x = trial.x;
      this.pos.z = trial.z;
      if (blocked) this.speed *= 0.5;
    }
    this.sync(dt, steer);
    return afloat ? 'water' : 'mud';
  }

  /** Settle on whatever is under it: afloat on the flood, aground at the ebb. */
  rest(dt: number, world: World, sea: number): void {
    this.speed = 0;
    void dt;
    const g = world.field.at(this.pos.x, this.pos.z);
    this.pos.y = Math.max(g, sea) + 0.16;
    this.root.position.copy(this.pos);
    this.root.rotation.set(0, this.rot, sea > g + 0.1 ? Math.sin(performance.now() * 0.0012) * 0.04 : 0.12);
  }

  private sync(dt: number, steer: number): void {
    this.roll = lerp(this.roll, steer * Math.min(1, this.speed / 8) * 0.32, Math.min(1, dt * 5));
    this.root.position.copy(this.pos);
    this.root.rotation.set(0, this.rot, this.roll, 'YXZ');
    this.sail.rotation.y = lerp(this.sail.rotation.y, -steer * 0.5 + Math.sin(performance.now() * 0.002) * 0.05, Math.min(1, dt * 3));
  }

  /** Called by the owner after `drive` so the hull rides the surface. */
  ride(world: World, sea: number, time: number): void {
    const g = world.field.at(this.pos.x, this.pos.z);
    const afloat = sea > g + 0.12;
    this.pos.y = Math.max(g, sea) + 0.18 + (afloat ? Math.sin(time * 6 + this.pos.x * 0.3) * 0.03 * Math.min(1, this.speed / 6) : 0);
    this.root.position.y = this.pos.y;
  }
}

/** Ione Vask: walks, runs, wades, swims, drowns, and sails a mudskate. */
export class Player {
  readonly figure: Humanoid;
  readonly skimmer: Skimmer;
  pos = new THREE.Vector3();
  heading = 0;
  vy = 0;
  speed = 0;
  grounded = true;
  swimming = false;
  mounted = false;
  /** Strength left for swimming, 0..1. At zero the sea takes you. */
  breath = 1;
  /** Water depth at the feet. */
  depth = 0;
  ground = 0;
  surface: Surface = 'wood';
  indoor = false;
  hasSkimmer = false;
  onStep: (surface: Surface) => void = () => {};
  onSplash: () => void = () => {};
  private stepAcc = 0;
  private trial = { x: 0, z: 0 };

  constructor(mats: Materials) {
    this.figure = new Humanoid({ coat: 0x7a2e1e, trim: 0x7dbfa4, skin: 0xd9ac8a, hair: 0x2a1c14, legs: 0x2a2622, headwear: 'none', height: 1.0, build: 1.0, satchel: true });
    this.skimmer = new Skimmer(mats);
  }

  teleport(x: number, z: number, world: World, y?: number): void {
    const g = world.col.ground(x, z, y ?? 60);
    this.pos.set(x, y ?? g.y, z);
    this.vy = 0;
    this.swimming = false;
    this.figure.root.position.copy(this.pos);
  }

  /**
   * @param camYaw camera yaw (0 looks north, toward −z)
   * @param flow signed tidal stream −1..1 (positive = flooding, pushing landward)
   */
  update(dt: number, input: Input, camYaw: number, world: World, sea: number, flow: number, wind: number, time: number): void {
    if (this.mounted) {
      const surf = this.skimmer.drive(dt, input.axis('KeyS', 'KeyW') || input.axis('ArrowDown', 'ArrowUp'), input.axis('KeyA', 'KeyD') || input.axis('ArrowLeft', 'ArrowRight'), world, sea, wind);
      this.skimmer.ride(world, sea, time);
      this.pos.copy(this.skimmer.pos);
      this.heading = this.skimmer.rot;
      this.speed = this.skimmer.speed;
      this.surface = surf;
      this.ground = world.field.at(this.pos.x, this.pos.z);
      this.depth = 0;
      this.swimming = false;
      this.indoor = false;
      this.breath = Math.min(1, this.breath + dt * 0.1);
      this.figure.root.position.set(this.pos.x, this.pos.y + 0.12, this.pos.z);
      this.figure.root.rotation.y = this.heading;
      this.figure.animate(dt, this.speed, 'ride');
      return;
    }
    if (this.hasSkimmer) this.skimmer.rest(dt, world, sea);

    const mx = input.axis('KeyA', 'KeyD') || input.axis('ArrowLeft', 'ArrowRight');
    const mz = input.axis('KeyS', 'KeyW') || input.axis('ArrowDown', 'ArrowUp');
    const fx = -Math.sin(camYaw);
    const fz = -Math.cos(camYaw);
    let dx = fx * mz + Math.cos(camYaw) * mx;
    let dz = fz * mz - Math.sin(camYaw) * mx;
    const len = Math.hypot(dx, dz);
    const moving = len > 0.01;
    if (moving) {
      dx /= len;
      dz /= len;
    }
    const col = world.col;
    const hit = col.ground(this.pos.x, this.pos.z, this.pos.y);
    this.depth = Math.max(0, sea - hit.y);
    this.swimming = this.depth > SWIM_DEPTH && this.pos.y <= sea - SWIM_DEPTH + 0.5;
    const run = input.held('ShiftLeft') || input.held('ShiftRight');
    let target = moving ? (this.swimming ? SWIM : (run ? RUN : WALK) * (1 - Math.min(0.62, this.depth * 0.5))) : 0;
    if (hit.surface === 'mud' && !this.swimming) target *= 0.9;
    this.speed = lerp(this.speed, target, Math.min(1, dt * (moving ? 9 : 12)));
    let vx = dx * this.speed;
    let vz = dz * this.speed;
    if (this.swimming) {
      // The tidal stream carries a swimmer: seaward on the ebb, shoreward on the flood.
      vz -= flow * 1.5;
      this.breath = Math.max(0, this.breath - dt / 48);
    } else this.breath = Math.min(1, this.breath + dt / 14);

    const t = this.trial;
    t.x = clamp(this.pos.x + vx * dt, -845, 845);
    t.z = clamp(this.pos.z + vz * dt, -845, 845);
    // Bare ground steeper than a scramble stops you; decks and ramps never do.
    const next = col.ground(t.x, t.z, this.pos.y);
    const rise = next.y - Math.max(this.pos.y, hit.y);
    const step = Math.hypot(t.x - this.pos.x, t.z - this.pos.z);
    if (!next.onDeck && step > 1e-4 && rise / step > 1.15 && !this.swimming) {
      t.x = this.pos.x;
      t.z = this.pos.z;
      this.speed *= 0.5;
    }
    col.resolve(t, this.pos.y, 0.36);
    this.pos.x = t.x;
    this.pos.z = t.z;

    const g = col.ground(this.pos.x, this.pos.z, this.pos.y);
    this.ground = g.y;
    this.surface = this.depth > 0.12 ? 'water' : g.surface;
    this.indoor = g.indoor;
    const floatY = sea - SWIM_DEPTH;
    if (this.swimming || (this.depth > SWIM_DEPTH && this.pos.y < floatY + 0.3)) {
      this.pos.y = lerp(this.pos.y, Math.max(g.y, floatY), Math.min(1, dt * 5));
      this.vy = 0;
      this.grounded = false;
    } else {
      if (this.grounded && input.pressed('Space') && this.depth < 0.6) {
        this.vy = 5.4;
        this.grounded = false;
      }
      this.vy -= GRAVITY * dt;
      this.pos.y += this.vy * dt;
      if (this.pos.y <= g.y) {
        if (this.vy < -7 && this.depth > 0.4) this.onSplash();
        this.pos.y = g.y;
        this.vy = 0;
        this.grounded = true;
      } else if (this.pos.y - g.y < 0.3 && this.vy <= 0 && this.grounded) {
        // Stick to slopes and ramps on the way down.
        this.pos.y = g.y;
        this.vy = 0;
      } else this.grounded = false;
    }

    if (moving) {
      const want = Math.atan2(dx, dz);
      let d = want - this.heading;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      this.heading += d * Math.min(1, dt * 12);
    }
    if (this.grounded && this.speed > 0.6) {
      this.stepAcc += this.speed * dt;
      if (this.stepAcc > (run ? 1.9 : 1.35)) {
        this.stepAcc = 0;
        this.onStep(this.surface);
      }
    }
    const f = this.figure;
    f.root.position.copy(this.pos);
    if (this.swimming) f.root.position.y = sea - 0.75;
    f.root.rotation.y = this.heading;
    f.animate(dt, this.speed, this.swimming ? 'swim' : this.speed > 0.2 ? 'walk' : 'idle', this.depth);
  }
}

/** Third-person camera on a boom that shortens rather than pass through ground, decks or walls. */
export class FollowCamera {
  yaw = 0;
  pitch = 0.22;
  private dist = 5.5;
  private target = new THREE.Vector3();
  private eye = new THREE.Vector3();

  snap(pos: THREE.Vector3, yaw: number): void {
    this.yaw = yaw;
    this.target.copy(pos);
    this.target.y += 1.55;
  }

  update(dt: number, cam: THREE.PerspectiveCamera, look: { x: number; y: number }, sens: number, invert: boolean, player: Player, world: World, sea: number): void {
    this.yaw -= look.x * 0.0022 * sens;
    this.pitch = clamp(this.pitch + look.y * 0.0019 * sens * (invert ? -1 : 1), -0.5, 1.25);
    const want = player.indoor ? 3.2 : player.mounted ? 8.5 : 5.6;
    this.target.x = player.pos.x;
    this.target.z = player.pos.z;
    this.target.y = lerp(this.target.y, player.pos.y + (player.swimming ? 0.9 : 1.6), Math.min(1, dt * 10));
    const dirX = Math.sin(this.yaw) * Math.cos(this.pitch);
    const dirY = Math.sin(this.pitch);
    const dirZ = Math.cos(this.yaw) * Math.cos(this.pitch);
    // Walk out along the boom; stop where the ground (or the roof of a gallery) would hide the player.
    let free = want;
    const ceiling = player.indoor ? player.pos.y + 2.05 : Infinity;
    for (let d = 0.6; d <= want; d += 0.4) {
      const x = this.target.x + dirX * d;
      const y = this.target.y + dirY * d;
      const z = this.target.z + dirZ * d;
      const floor = Math.max(world.col.ground(x, z, y + 0.4).y, world.field.at(x, z)) + 0.3;
      if (y < floor || y > ceiling) {
        free = d - 0.4;
        break;
      }
    }
    this.dist = lerp(this.dist, Math.max(0.9, free), Math.min(1, dt * (free < this.dist ? 14 : 3)));
    this.eye.set(this.target.x + dirX * this.dist, this.target.y + dirY * this.dist, this.target.z + dirZ * this.dist);
    // Keep the lens out of the sea unless the player is in it.
    if (!player.swimming && this.eye.y < sea + 0.25) this.eye.y = sea + 0.25;
    cam.position.copy(this.eye);
    cam.lookAt(this.target);
  }
}
