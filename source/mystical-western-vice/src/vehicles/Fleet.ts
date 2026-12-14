import * as THREE from 'three';
import type { Enemy } from '../enemies/Enemy';
import type { Ctx } from '../game/Context';
import { PALETTE, PLAYER, VEHICLE } from '../game/GameConfig';
import { line } from '../npc/Lines';
import { t } from '../i18n';
import { RAIL, VEHICLE_SPAWNS } from '../world/WorldMap';
import type { TrafficInfo } from './TrafficSystem';
import { Vehicle, type DriveInput, type VehicleUpgrades } from './Vehicle';

export interface FleetEvents {
  onRoadkill(enemy: Enemy): void;
  onEnter(v: Vehicle): void;
  onExit(v: Vehicle): void;
}

const NAMES: Record<string, string> = { sports: 'SOLARA GT', muscle: 'DIABLO 440', sedan: 'CALDERA', taxi: 'VICE CAB', pickup: 'MESA HAULER', buggy: 'DUST DEVIL', cruiser: 'MARSHAL INTERCEPTOR' };
const MAX_STRAYS = 5;
const _p = { x: 0, z: 0 };
const _q = { x: 0, z: 0 };
const _v = new THREE.Vector3();
const _col = new THREE.Color();
const _info: TrafficInfo = { x: 0, z: 0, heading: 0, kind: 'sedan', color: 0, speed: 0 };

/**
 * Every drivable car: the fixed spawns around the map plus anything pulled out
 * of traffic. Handles getting in and out, car-to-everything collisions,
 * damage → smoke → fire → wreck, and the dust, sparks and noise that go with
 * driving. Abandoned strays and old wrecks are tidied up out of sight.
 */
export class Fleet {
  readonly group = new THREE.Group();
  readonly vehicles: Vehicle[] = [];
  current: Vehicle | null = null;
  private fxTimer = 0;

  constructor(private readonly c: Ctx, private readonly events: FleetEvents) {
    for (const s of VEHICLE_SPAWNS) this.add(new Vehicle(s.kind, s.x, s.z, s.yaw, s.color, s.accent, s.name));
  }

  private add(v: Vehicle): void {
    this.vehicles.push(v);
    this.group.add(v.model.group);
    v.setUpgrades(this.upgrades());
  }

  private upgrades(): VehicleUpgrades {
    const f = this.c.progress.flags;
    return { engine: f.has('up_engine'), armor: f.has('up_armor'), tyres: f.has('up_tyres') };
  }

  applyUpgrades(): void {
    const u = this.upgrades();
    for (const v of this.vehicles) v.setUpgrades(u);
  }

  /** Nearest drivable car whose hull is within `reach` of a point. */
  nearest(x: number, z: number, reach: number = VEHICLE.enterDistance): Vehicle | null {
    let best: Vehicle | null = null;
    let bestD = reach;
    for (const v of this.vehicles) {
      if (!v.drivable) continue;
      for (let i = 0; i < v.hullCount; i++) {
        v.hullPoint(i, _p);
        const d = Math.hypot(_p.x - x, _p.z - z) - v.hullRadius;
        if (d < bestD) { bestD = d; best = v; }
      }
    }
    return best;
  }

  /** A slow traffic car close enough to pull the driver out of, as an index or -1. */
  jackable(x: number, z: number): number {
    return this.c.traffic.nearest(x, z, VEHICLE.enterDistance, 5);
  }

  /** Gets in the nearest car (stealing from traffic if need be) or out of the current one. */
  toggle(): boolean {
    const c = this.c;
    if (!c.player.alive) return false;
    if (this.current) return this.exit(false);
    const p = c.player.position;
    let v = this.nearest(p.x, p.z);
    if (!v) {
      const i = this.jackable(p.x, p.z);
      if (i < 0) return false;
      v = this.hijack(i);
    }
    this.enter(v);
    return true;
  }

  private hijack(index: number): Vehicle {
    const c = this.c;
    const t = c.traffic.info(index, _info);
    c.traffic.remove(index);
    const v = new Vehicle(t.kind, t.x, t.z, t.heading, t.color, PALETTE.tan, NAMES[t.kind], false);
    v.velocity.set(Math.sin(t.heading) * t.speed, Math.cos(t.heading) * t.speed);
    this.add(v);
    // The driver is thrown out on the left and runs for it.
    const lx = t.x + Math.cos(t.heading) * 2.2, lz = t.z - Math.sin(t.heading) * 2.2;
    const driver = c.npcs.spawnFleeing(lx, lz, t.x, t.z);
    if (driver) c.hud.bark(driver.headWorld(_v), line('carjack'), true);
    c.crime(1, t.x, t.z);
    c.progress.addHonor(-2);
    c.progress.count('carsStolen');
    return v;
  }

  enter(v: Vehicle): void {
    const c = this.c;
    this.current = v;
    v.occupied = true;
    c.player.inVehicle = true;
    c.player.crouching = false;
    c.player.character.root.visible = false;
    c.combat.weapon.cancelReload();
    c.cam.setMode('vehicle', 0.55);
    c.audio.carDoor();
    c.audio.carStart(v.kind);
    this.events.onEnter(v);
  }

  /** @param force bail out regardless of speed (the car is about to blow) */
  exit(force: boolean): boolean {
    const c = this.c;
    const v = this.current;
    if (!v) return false;
    if (!force && Math.abs(v.forwardSpeed) > VEHICLE.exitSpeed) return false;
    const h = v.heading;
    const rx = Math.cos(h), rz = -Math.sin(h), fx = Math.sin(h), fz = Math.cos(h);
    const side = Math.sign(v.model.seat.x) || 1;
    const spots: Array<[number, number]> = [[rx * 2 * side, rz * 2 * side], [-rx * 2 * side, -rz * 2 * side], [-fx * 3.6, -fz * 3.6], [fx * 3.6, fz * 3.6]];
    for (const [ox, oz] of spots) {
      _v.set(v.position.x + ox, 0, v.position.z + oz);
      _p.x = _v.x; _p.z = _v.z;
      c.collision.resolveCircle(_p, PLAYER.radius, PLAYER.stepHeight, PLAYER.height, { hit: false, nx: 0, nz: 0 });
      if (!force && Math.hypot(_p.x - _v.x, _p.z - _v.z) > 0.05) continue;
      v.occupied = false;
      this.current = null;
      c.player.inVehicle = false;
      c.player.position.set(_p.x, 0, _p.z);
      c.player.velocity.set(force ? v.velocity.x * 0.4 : 0, 0, force ? v.velocity.y * 0.4 : 0);
      c.player.facing = h;
      c.player.character.root.visible = true;
      c.player.sync();
      c.cam.setMode('foot', 0.5);
      c.audio.carDoor();
      c.audio.setEngine(false, 0, 0, 0);
      this.events.onExit(v);
      return true;
    }
    return false;
  }

  update(dt: number, drive: DriveInput | null, wet: number, night: number): void {
    const c = this.c;
    const pv = this.current;
    for (const v of this.vehicles) {
      const impact = v.update(dt, v === pv ? drive : null, c.collision, wet);
      if (impact) this.onImpact(v, impact.speed, impact.x, impact.z, impact.nx, impact.nz);
      v.lightsOn = v.occupied && night > 0.4;
      if (v.pendingDamage > 0) {
        v.hit(v.pendingDamage);
        v.pendingDamage = 0;
      }
      if (v.fuse >= 0) {
        v.fuse -= dt;
        if (v.fuse <= 0) this.explode(v);
      }
    }
    if (pv) c.player.position.set(pv.position.x, 0, pv.position.z);
    this.collide();
    this.fxTimer -= dt;
    if (this.fxTimer <= 0) {
      this.fxTimer = 0.05;
      this.effects();
      this.tidy();
    }
  }

  private onImpact(v: Vehicle, speed: number, x: number, z: number, nx: number, nz: number): void {
    const c = this.c;
    const d = Math.hypot(x - c.camera.position.x, z - c.camera.position.z);
    if (d < 60) {
      c.particles.sparks(x - nx, 0.6, z - nz, nx, 0.2, nz, Math.min(24, Math.round(speed * 1.5)), _col.set(PALETTE.tan));
      c.audio.crash(speed * Math.max(0.2, 1 - d / 60));
    }
    if (v === this.current) c.cam.addTrauma(Math.min(0.6, speed * 0.03));
    if (v.hit(Math.max(0, speed - 6) * 2.8) && v === this.current) c.hud.toast(t('toasts.onFire'), 'warn');
  }

  private explode(v: Vehicle): void {
    const c = this.c;
    const inside = v === this.current;
    if (inside) this.exit(true);
    v.destroy();
    c.explosives.detonate(v.position.x, 0.8, v.position.z, 8.5, 130, inside || v.idleTime < 20);
    c.progress.count('carsWrecked');
  }

  /** Car vs traffic, other cars, the train, enemies and pedestrians; parked cars push people out. */
  private collide(): void {
    const c = this.c;
    const pv = this.current;
    for (const v of this.vehicles) {
      const moving = v.velocity.lengthSq() > 0.4;
      // The freight wins every argument.
      if (c.train.active && Math.abs(v.position.x - RAIL.x) < 6) {
        for (let i = 0; i < v.hullCount; i++) {
          v.hullPoint(i, _p);
          if (!c.train.hits(_p.x, _p.z, v.hullRadius)) continue;
          const side = Math.sign(v.position.x - RAIL.x) || 1;
          v.position.x = RAIL.x + side * (1.65 + v.hullRadius + 0.05) - (_p.x - v.position.x);
          v.impulse(side * 13, c.train.velocityZ * 0.5, side * 3);
          if (v.hit(55) && v === pv) c.hud.toast(t('toasts.onFire'), 'warn');
          if (v === pv) { c.cam.addTrauma(0.8); c.audio.crash(30); }
          break;
        }
      }
      if (!moving) continue;
      c.traffic.forEachHull((tx, tz, tr, idx) => {
        for (let i = 0; i < v.hullCount; i++) {
          v.hullPoint(i, _p);
          const dx = _p.x - tx, dz = _p.z - tz;
          const d = Math.hypot(dx, dz), min = tr + v.hullRadius;
          if (d >= min || d < 1e-4) continue;
          const nx = dx / d, nz = dz / d;
          v.position.x += nx * (min - d);
          v.position.z += nz * (min - d);
          const imp = v.bounce(nx, nz, _p.x, _p.z);
          if (imp) {
            this.onImpact(v, imp.speed, imp.x, imp.z, nx, nz);
            c.traffic.knock(idx, imp.speed);
            if (v === pv && imp.speed > 9) c.crime(0.5, tx, tz);
          }
        }
      });
      for (const o of this.vehicles) {
        if (o === v) continue;
        for (let i = 0; i < v.hullCount; i++) {
          v.hullPoint(i, _p);
          for (let j = 0; j < o.hullCount; j++) {
            o.hullPoint(j, _q);
            const dx = _p.x - _q.x, dz = _p.z - _q.z;
            const d = Math.hypot(dx, dz), min = v.hullRadius + o.hullRadius;
            if (d >= min || d < 1e-4) continue;
            const nx = dx / d, nz = dz / d;
            const share = o.wrecked ? 1 : o.spec.mass / (v.spec.mass + o.spec.mass);
            v.position.x += nx * (min - d) * share;
            v.position.z += nz * (min - d) * share;
            o.position.x -= nx * (min - d) * (1 - share);
            o.position.z -= nz * (min - d) * (1 - share);
            const imp = v.bounce(nx, nz, _p.x, _p.z);
            if (imp) {
              this.onImpact(v, imp.speed, imp.x, imp.z, nx, nz);
              o.impulse(-nx * imp.speed * 0.7 * v.spec.mass, -nz * imp.speed * 0.7 * v.spec.mass, (Math.random() - 0.5) * imp.speed * 0.15);
              o.hit(Math.max(0, imp.speed - 6) * 2);
            }
          }
        }
      }
    }

    if (pv) {
      const speed = pv.velocity.length();
      for (const e of c.hostiles.pool) {
        if (!e.alive) continue;
        for (let i = 0; i < pv.hullCount; i++) {
          pv.hullPoint(i, _p);
          const dx = e.position.x - _p.x, dz = e.position.z - _p.z;
          const d = Math.hypot(dx, dz), min = pv.hullRadius + e.def.radius;
          if (d >= min) continue;
          if (speed > 6 && e.def.health < 300) {
            e.velocity.set(pv.velocity.x * 0.6 + (dx / (d || 1)) * 4, 0, pv.velocity.y * 0.6 + (dz / (d || 1)) * 4);
            e.kill(pv.velocity.x, pv.velocity.y);
            this.events.onRoadkill(e);
            pv.velocity.multiplyScalar(0.93);
          } else if (d > 1e-4) {
            e.position.x += (dx / d) * (min - d);
            e.position.z += (dz / d) * (min - d);
          }
          break;
        }
      }
      for (const n of c.npcs.targets) {
        if (!n.alive || n.cast) continue;
        for (let i = 0; i < pv.hullCount; i++) {
          pv.hullPoint(i, _p);
          const dx = n.position.x - _p.x, dz = n.position.z - _p.z;
          const d = Math.hypot(dx, dz), min = pv.hullRadius + 0.36;
          if (d >= min) continue;
          if (speed > 5) {
            c.npcs.struck(n, pv.velocity.x, pv.velocity.y, true);
            pv.velocity.multiplyScalar(0.95);
            c.audio.melee();
          } else if (d > 1e-4) {
            n.position.x += (dx / d) * (min - d);
            n.position.z += (dz / d) * (min - d);
          }
          break;
        }
      }
    }

    // Parked cars and traffic are solid to people on foot.
    const pushOut = (pos: THREE.Vector3, r: number) => {
      for (const v of this.vehicles) {
        if (v === pv || Math.abs(v.position.x - pos.x) > 5 || Math.abs(v.position.z - pos.z) > 5) continue;
        for (let i = 0; i < v.hullCount; i++) {
          v.hullPoint(i, _p);
          const dx = pos.x - _p.x, dz = pos.z - _p.z;
          const d = Math.hypot(dx, dz), min = r + v.hullRadius;
          if (d < min && d > 1e-4 && pos.y < 1.3) { pos.x += (dx / d) * (min - d); pos.z += (dz / d) * (min - d); }
        }
      }
    };
    if (!pv) {
      const pos = c.player.position;
      pushOut(pos, PLAYER.radius);
      c.traffic.forEachHull((tx, tz, tr) => {
        const dx = pos.x - tx, dz = pos.z - tz;
        const d = Math.hypot(dx, dz), min = tr + PLAYER.radius;
        if (d < min && d > 1e-4) { pos.x += (dx / d) * (min - d); pos.z += (dz / d) * (min - d); }
      });
    }
    for (const e of c.hostiles.pool) if (e.alive) pushOut(e.position, e.def.radius);
  }

  /** Smoke from wounded engines, flames on burning ones, dust and tyre smoke under the player's car. */
  private effects(): void {
    const c = this.c;
    const cam = c.camera.position;
    for (const v of this.vehicles) {
      if (Math.abs(v.position.x - cam.x) > 70 || Math.abs(v.position.z - cam.z) > 70) continue;
      const hurt = 1 - v.healthFrac;
      if (hurt > 0.6 || (v.wrecked && v.wreckTime < 45)) {
        v.localToWorld(v.model.hood, _v);
        if (Math.random() < 0.3 + hurt * 0.5) {
          _col.setRGB(0.09, 0.07, 0.07);
          c.particles.puff(_v.x, _v.y + 0.1, _v.z, (Math.random() - 0.5) * 0.4, 1.6 + Math.random(), (Math.random() - 0.5) * 0.4, _col, 0.5, 2.2, 0.55, 3);
        }
        if (v.fuse >= 0 || (v.wrecked && v.wreckTime < 14)) {
          _col.setRGB(1, 0.42, 0.12);
          c.particles.emit(_v.x + (Math.random() - 0.5) * 0.7, _v.y, _v.z + (Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 0.6, 1.6 + Math.random() * 1.6, (Math.random() - 0.5) * 0.6, _col, 0.3, 0.5, -1.5, 1, 1.5);
        }
      }
    }
    const pv = this.current;
    if (!pv) return;
    const speed = Math.abs(pv.forwardSpeed);
    const slip = Math.abs(pv.lateralSpeed);
    const back = pv.model.hull.offsets[0];
    const bx = pv.position.x + Math.sin(pv.heading) * back, bz = pv.position.z + Math.cos(pv.heading) * back;
    if (pv.surface === 'sand' || pv.surface === 'dirt') {
      if (speed > 4 && Math.random() < Math.min(1, speed / 16)) {
        _col.setRGB(0.55, 0.38, 0.32);
        c.particles.dust(bx, 0.15, bz, 1, 1.6, _col, 0.7 + speed * 0.03, pv.surface === 'sand' ? 0.34 : 0.22);
      }
    } else if ((slip > 3.5 || pv.wheelspin) && Math.random() < 0.7) {
      _col.setRGB(0.5, 0.45, 0.44);
      c.particles.puff(bx + (Math.random() - 0.5), 0.2, bz + (Math.random() - 0.5), (Math.random() - 0.5), 0.5, (Math.random() - 0.5), _col, 0.6, 1.1, 0.3, 3);
    }
  }

  /** Removes abandoned stolen cars and respawns old wrecks once the player is far away. */
  private tidy(): void {
    const p = this.c.player.position;
    let strays = 0;
    for (const v of this.vehicles) if (!v.persistent) strays++;
    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];
      // Cars far beyond the haze are not worth drawing.
      v.model.group.visible = v === this.current || Math.hypot(v.position.x - p.x, v.position.z - p.z) < 210;
      if (v === this.current) continue;
      const far = Math.hypot(v.position.x - p.x, v.position.z - p.z) > 95;
      if (!v.persistent) {
        if ((far && v.idleTime > 40) || (strays > MAX_STRAYS && v.idleTime > 15 && far)) {
          this.group.remove(v.model.group);
          this.vehicles.splice(i, 1);
          strays--;
        }
      } else if (v.wrecked && v.wreckTime > 70 && far && Math.hypot(v.spawn.x - p.x, v.spawn.z - p.z) > 95) {
        v.reset();
      }
    }
  }

  reset(): void {
    if (this.current) this.current.occupied = false;
    this.current = null;
    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];
      if (v.persistent) v.reset();
      else {
        this.group.remove(v.model.group);
        this.vehicles.splice(i, 1);
      }
    }
    this.applyUpgrades();
  }
}
