import * as THREE from 'three';
import type { VehicleKind } from '../game/Types';
import { DESERT_LOOP } from '../world/WorldMap';
import { buildCarModel, type CarModel } from './CarModel';

/** Rounded-rectangle lane. `dir` = 1 runs +z along the east side; -1 runs the other way. */
export class Loop {
  readonly perimeter: number;
  private readonly straightZ: number;
  private readonly straightX: number;
  private readonly arc: number;

  constructor(private readonly cx: number, private readonly cz: number, private readonly hx: number, private readonly hz: number, private readonly radius: number, readonly dir: 1 | -1) {
    this.straightZ = (hz - radius) * 2;
    this.straightX = (hx - radius) * 2;
    this.arc = (Math.PI / 2) * radius;
    this.perimeter = 2 * (this.straightZ + this.straightX) + 4 * this.arc;
  }

  /** Writes position + heading at distance s along the lane. */
  sample(s: number, out: { x: number; z: number; heading: number }): void {
    const r = this.radius;
    let d = ((s % this.perimeter) + this.perimeter) % this.perimeter;
    if (this.dir < 0) d = this.perimeter - d;
    let x = 0, z = 0, heading = 0;
    for (let side = 0; side < 4; side++) {
      const straight = side % 2 === 0 ? this.straightZ : this.straightX;
      const theta0 = side * (Math.PI / 2);
      if (d < straight) {
        // Each straight starts where the previous corner ended and runs along its tangent.
        const prev = theta0 - Math.PI / 2;
        const c = this.corner((side + 3) % 4);
        const sx = c.x + Math.cos(prev + Math.PI / 2) * r, sz = c.z + Math.sin(prev + Math.PI / 2) * r;
        x = sx - Math.sin(theta0) * d;
        z = sz + Math.cos(theta0) * d;
        heading = -theta0;
        break;
      }
      d -= straight;
      if (d < this.arc) {
        const theta = theta0 + d / r;
        const c = this.corner(side);
        x = c.x + Math.cos(theta) * r;
        z = c.z + Math.sin(theta) * r;
        heading = -theta;
        break;
      }
      d -= this.arc;
    }
    out.x = this.cx + x;
    out.z = this.cz + z;
    out.heading = heading + (this.dir < 0 ? Math.PI : 0);
  }

  /** Distance along the lane of the point nearest to (x, z). */
  locate(x: number, z: number): number {
    const probe = { x: 0, z: 0, heading: 0 };
    let best = 0, bestD = Infinity;
    for (let i = 0; i < 400; i++) {
      const s = (i / 400) * this.perimeter;
      this.sample(s, probe);
      const d = Math.hypot(probe.x - x, probe.z - z);
      if (d < bestD) { bestD = d; best = s; }
    }
    return best;
  }

  private readonly cornerOut = { x: 0, z: 0 };

  /** Centre of corner k (0 = +x+z, then counter-clockwise seen with +z down). */
  private corner(k: number): { x: number; z: number } {
    const sx = k === 0 || k === 3 ? 1 : -1;
    const sz = k === 0 || k === 1 ? 1 : -1;
    this.cornerOut.x = sx * (this.hx - this.radius);
    this.cornerOut.z = sz * (this.hz - this.radius);
    return this.cornerOut;
  }
}

interface TrafficCar {
  model: CarModel;
  kind: VehicleKind;
  color: number;
  /** Distance along the loop. */
  s: number;
  speed: number;
  cruise: number;
  loop: Loop;
  desert: boolean;
  stunned: number;
  panic: number;
  x: number;
  z: number;
  heading: number;
  honk: number;
  /** In the world right now (false while waiting to respawn or culled by quality). */
  active: boolean;
  enabled: boolean;
  respawn: number;
}

export interface TrafficInfo {
  x: number;
  z: number;
  heading: number;
  kind: VehicleKind;
  color: number;
  speed: number;
}

const CITY_KINDS: VehicleKind[] = ['taxi', 'sedan', 'sedan', 'muscle', 'taxi', 'sedan', 'pickup', 'sedan'];
const DESERT_KINDS: VehicleKind[] = ['pickup', 'sedan', 'pickup', 'muscle', 'buggy'];
const COLORS = [0xaf7d7e, 0x72151d, 0xe6dfd8, 0x2d0a0d, 0x8f6263, 0x480e13, 0x150607, 0xd3b9b7];
const _p = { x: 0, z: 0, heading: 0 };

/** The centre line of the desert circuit, for scripted vehicles. */
export function desertCircuit(dir: 1 | -1): Loop {
  return new Loop(DESERT_LOOP.cx, DESERT_LOOP.cz, DESERT_LOOP.hx, DESERT_LOOP.hz, DESERT_LOOP.radius, dir);
}

/**
 * Background traffic: cars cruise the city ring road and the desert loop in
 * both directions. They brake for anything ahead, honk, bolt when shots are
 * fired, switch their lights on at night, and can be pulled out of the stream
 * (carjacked) — a replacement joins the loop later, out of sight.
 */
export class TrafficSystem {
  readonly group = new THREE.Group();
  private readonly cars: TrafficCar[] = [];
  private readonly loops = {
    city: [new Loop(0, 0, 101.75, 101.75, 9, 1), new Loop(0, 0, 98.25, 98.25, 6, -1)],
    desert: [
      new Loop(DESERT_LOOP.cx, DESERT_LOOP.cz, DESERT_LOOP.hx + 1.75, DESERT_LOOP.hz + 1.75, DESERT_LOOP.radius + 1.75, 1),
      new Loop(DESERT_LOOP.cx, DESERT_LOOP.cz, DESERT_LOOP.hx - 1.75, DESERT_LOOP.hz - 1.75, DESERT_LOOP.radius - 1.75, -1),
    ],
  };

  constructor(cityCount: number, desertCount: number) {
    const add = (i: number, n: number, desert: boolean) => {
      const loop = (desert ? this.loops.desert : this.loops.city)[i % 2];
      const kind = (desert ? DESERT_KINDS : CITY_KINDS)[i % (desert ? DESERT_KINDS.length : CITY_KINDS.length)];
      const color = COLORS[(i * 3 + (desert ? 2 : 0)) % COLORS.length];
      const model = buildCarModel(kind, color, 0xd3b9b7, false, false);
      model.driver.visible = true;
      this.group.add(model.group);
      const cruise = desert ? 15 + Math.random() * 5 : 9 + Math.random() * 4;
      this.cars.push({
        model, kind, color, s: (i / n) * loop.perimeter + Math.random() * 20, speed: cruise, cruise, loop, desert,
        stunned: 0, panic: 0, x: 0, z: 0, heading: 0, honk: 0, active: true, enabled: true, respawn: 0,
      });
    };
    for (let i = 0; i < cityCount; i++) add(i, cityCount, false);
    for (let i = 0; i < desertCount; i++) add(i, desertCount, true);
    this.update(0, [], 1e6, 1e6, 0);
  }

  /** Obstacles: anything the cars should stop for. */
  update(dt: number, obstacles: ReadonlyArray<{ x: number; z: number }>, playerX: number, playerZ: number, night: number): void {
    const lights = night > 0.45;
    for (const car of this.cars) {
      if (!car.enabled) continue;
      if (!car.active) {
        car.respawn -= dt;
        if (car.respawn <= 0) this.tryRespawn(car, playerX, playerZ);
        continue;
      }
      car.honk = Math.max(0, car.honk - dt);
      car.panic = Math.max(0, car.panic - dt);
      if (car.stunned > 0) {
        car.stunned -= dt;
        car.speed = 0;
      } else {
        const fx = Math.sin(car.heading), fz = Math.cos(car.heading);
        const look = 7 + car.speed * 0.35;
        let blocked = false;
        for (const o of obstacles) {
          const dx = o.x - car.x, dz = o.z - car.z;
          const ahead = dx * fx + dz * fz;
          if (ahead > 0 && ahead < look && Math.abs(dx * fz - dz * fx) < 2.2) { blocked = true; break; }
        }
        if (!blocked) {
          for (const other of this.cars) {
            if (other === car || !other.active) continue;
            const dx = other.x - car.x, dz = other.z - car.z;
            const ahead = dx * fx + dz * fz;
            if (ahead > 0 && ahead < look && Math.abs(dx * fz - dz * fx) < 1.6) { blocked = true; break; }
          }
        }
        const target = blocked ? 0 : car.cruise * (car.panic > 0 ? 1.7 : 1);
        car.speed += (target - car.speed) * Math.min(1, dt * (blocked ? 5 : 1.2));
        if (blocked && car.honk <= 0) car.honk = -1; // signal: wants to honk
      }
      car.s += car.speed * dt;
      car.loop.sample(car.s, _p);
      car.x = _p.x;
      car.z = _p.z;
      car.heading = _p.heading;
      const m = car.model;
      m.group.visible = Math.abs(car.x - playerX) < 210 && Math.abs(car.z - playerZ) < 210;
      m.group.position.set(car.x, 0, car.z);
      m.group.rotation.y = car.heading;
      const spin = (car.speed / m.wheelRadius) * dt;
      for (const w of m.wheels) w.rotation.x += spin;
      const tail = car.speed < 1 ? 2.6 : lights ? 1.2 : 0.5;
      m.tailMat.color.setRGB(tail, 0, tail * 0.02);
      const head = lights ? 2 : 0.5;
      m.headMat.color.setRGB(head, head * 0.97, head * 0.92);
      m.beams.visible = lights;
    }
  }

  private tryRespawn(car: TrafficCar, px: number, pz: number): void {
    const s = Math.random() * car.loop.perimeter;
    car.loop.sample(s, _p);
    if (Math.hypot(_p.x - px, _p.z - pz) < 95) { car.respawn = 2; return; }
    car.s = s;
    car.speed = car.cruise;
    car.stunned = 0;
    car.active = true;
    car.model.group.visible = true;
    car.model.setDamage(0);
  }

  /** Returns true (once per cooldown) when a blocked car wants to honk, with its position. */
  takeHonk(out: { x: number; z: number }): boolean {
    for (const car of this.cars) {
      if (car.active && car.honk < 0) {
        car.honk = 4;
        out.x = car.x;
        out.z = car.z;
        return true;
      }
    }
    return false;
  }

  /** Visits each car's hull circles (front/centre/back). */
  forEachHull(fn: (x: number, z: number, r: number, index: number) => void): void {
    for (let i = 0; i < this.cars.length; i++) {
      const car = this.cars[i];
      if (!car.active) continue;
      const fx = Math.sin(car.heading), fz = Math.cos(car.heading);
      for (const o of car.model.hull.offsets) fn(car.x + fx * o, car.z + fz * o, car.model.hull.radius, i);
    }
  }

  forEachActive(fn: (x: number, z: number) => void): void {
    for (const car of this.cars) if (car.active) fn(car.x, car.z);
  }

  /** Index of the nearest slow-moving car within `maxDist`, or -1. */
  nearest(x: number, z: number, maxDist: number, maxSpeed: number): number {
    let best = -1, bestD = maxDist;
    for (let i = 0; i < this.cars.length; i++) {
      const car = this.cars[i];
      if (!car.active || car.speed > maxSpeed) continue;
      const d = Math.hypot(car.x - x, car.z - z) - 1.4;
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }

  info(index: number, out: TrafficInfo): TrafficInfo {
    const c = this.cars[index];
    out.x = c.x; out.z = c.z; out.heading = c.heading;
    out.kind = c.kind; out.color = c.color; out.speed = c.speed;
    return out;
  }

  /** Takes a car out of the stream (carjacked or destroyed); it rejoins elsewhere later. */
  remove(index: number): void {
    const c = this.cars[index];
    c.active = false;
    c.respawn = 25;
    c.model.group.visible = false;
  }

  knock(index: number, speed: number): void {
    const c = this.cars[index];
    c.stunned = 3;
    c.model.setDamage(Math.min(0.6, speed * 0.03));
  }

  /** Drivers near gunfire or an explosion floor it. */
  panic(x: number, z: number, radius: number): void {
    for (const c of this.cars) if (c.active && Math.hypot(c.x - x, c.z - z) < radius) c.panic = 7;
  }

  setCounts(city: number, desert: number): void {
    let nc = 0, nd = 0;
    for (const c of this.cars) {
      const on = c.desert ? nd++ < desert : nc++ < city;
      if (on === c.enabled) continue;
      c.enabled = on;
      c.active = on;
      c.model.group.visible = on;
    }
  }
}
