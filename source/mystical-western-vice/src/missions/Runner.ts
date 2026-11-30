import * as THREE from 'three';
import type { Ctx } from '../game/Context';
import type { ShotTarget } from '../player/PlayerCombat';
import { buildCarModel, type CarModel } from '../vehicles/CarModel';
import { desertCircuit, type Loop } from '../vehicles/TrafficSystem';

const _p = { x: 0, z: 0, heading: 0 };
const _h = { x: 0, z: 0 };
const _col = new THREE.Color();
const _v = new THREE.Vector3();

/**
 * A scripted getaway truck that flees around the desert circuit. It can be
 * rammed or shot to a standstill; it speeds up when the player closes in and
 * eases off when it is far ahead, so the chase stays a chase.
 */
export class Runner implements ShotTarget {
  readonly model: CarModel;
  x = 0;
  z = 0;
  heading = 0;
  health = 260;
  private readonly loop: Loop = desertCircuit(1);
  private s: number;
  private speed = 12;
  private smoke = 0;

  constructor(private readonly c: Ctx, startX: number, startZ: number) {
    this.model = buildCarModel('pickup', 0x480e13, 0xd3b9b7, false, true);
    this.model.driver.visible = true;
    this.s = this.loop.locate(startX, startZ);
    c.scene.add(this.model.group);
    c.extraTargets.push(this);
    this.place();
  }

  get stopped(): boolean {
    return this.health <= 0;
  }

  private place(): void {
    this.loop.sample(this.s, _p);
    this.x = _p.x;
    this.z = _p.z;
    this.heading = _p.heading;
    this.model.group.position.set(this.x, 0, this.z);
    this.model.group.rotation.y = this.heading;
  }

  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number {
    if (this.stopped) return -1;
    let best = -1;
    const r = this.model.hull.radius;
    for (const o of this.model.hull.offsets) {
      const hx = ox - (this.x + Math.sin(this.heading) * o), hy = oy - 0.9, hz = oz - (this.z + Math.cos(this.heading) * o);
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
    this.hurt(damage * 0.55);
  }

  private hurt(amount: number): void {
    if (this.stopped) return;
    this.health -= amount;
    this.model.setDamage(Math.min(1, 1 - this.health / 260));
    if (this.health <= 0) {
      this.model.driver.visible = false;
      this.c.audio.crash(20);
    }
  }

  update(dt: number): void {
    const c = this.c;
    const pd = Math.hypot(c.player.position.x - this.x, c.player.position.z - this.z);
    if (!this.stopped) {
      const want = pd < 28 ? 24 : pd > 110 ? 14 : 20;
      this.speed += (want - this.speed) * Math.min(1, dt * 0.8);
      this.s += this.speed * dt;
      this.place();
      const spin = (this.speed / this.model.wheelRadius) * dt;
      for (const w of this.model.wheels) w.rotation.x += spin;
      this.collideWithPlayerCar();
    }
    this.blockPlayer();
    this.smoke -= dt;
    if (this.health < 130 && this.smoke <= 0 && pd < 90) {
      this.smoke = this.stopped ? 0.12 : 0.2;
      const hood = this.model.hood;
      const s = Math.sin(this.heading), co = Math.cos(this.heading);
      _v.set(this.x + hood.x * co + hood.z * s, hood.y, this.z - hood.x * s + hood.z * co);
      _col.setRGB(0.1, 0.08, 0.08);
      c.particles.puff(_v.x, _v.y, _v.z, (Math.random() - 0.5) * 0.5, 1.6, (Math.random() - 0.5) * 0.5, _col, 0.5, 2, 0.55, 3);
    }
  }

  /** Where the cargo spills: just behind the tailgate. */
  tail(out: { x: number; z: number }): void {
    const back = this.model.hull.offsets[0] - this.model.hull.radius - 1.1;
    out.x = this.x + Math.sin(this.heading) * back;
    out.z = this.z + Math.cos(this.heading) * back;
  }

  /** The truck is solid to the player on foot. */
  private blockPlayer(): void {
    const c = this.c;
    if (c.fleet.current) return;
    const p = c.player.position;
    const r = this.model.hull.radius + 0.42;
    for (const o of this.model.hull.offsets) {
      const dx = p.x - (this.x + Math.sin(this.heading) * o), dz = p.z - (this.z + Math.cos(this.heading) * o);
      const d = Math.hypot(dx, dz);
      if (d < r && d > 1e-4) { p.x += (dx / d) * (r - d); p.z += (dz / d) * (r - d); }
    }
  }

  /** Ramming is the main way to stop it: damage scales with the closing speed. */
  private collideWithPlayerCar(): void {
    const pv = this.c.fleet.current;
    if (!pv) return;
    const r = this.model.hull.radius;
    for (const o of this.model.hull.offsets) {
      const cx = this.x + Math.sin(this.heading) * o, cz = this.z + Math.cos(this.heading) * o;
      for (let i = 0; i < pv.hullCount; i++) {
        pv.hullPoint(i, _h);
        const dx = _h.x - cx, dz = _h.z - cz;
        const d = Math.hypot(dx, dz), min = r + pv.hullRadius;
        if (d >= min || d < 1e-4) continue;
        const nx = dx / d, nz = dz / d;
        pv.position.x += nx * (min - d);
        pv.position.z += nz * (min - d);
        // Closing speed along the contact normal, counting the truck's own motion.
        const rel = -((pv.velocity.x - Math.sin(this.heading) * this.speed) * nx + (pv.velocity.y - Math.cos(this.heading) * this.speed) * nz);
        const imp = pv.bounce(nx, nz, _h.x, _h.z);
        const hit = Math.max(rel, imp?.speed ?? 0);
        if (hit > 2.5) {
          this.hurt(hit * 3.4);
          this.speed *= 0.8;
          pv.hit(hit * 1.2);
          this.c.cam.addTrauma(Math.min(0.5, hit * 0.04));
          this.c.audio.crash(hit);
          this.c.particles.sparks(cx + nx, 0.7, cz + nz, nx, 0.3, nz, 12, _col.setRGB(0.83, 0.72, 0.7));
        }
        return;
      }
    }
  }

  dispose(): void {
    this.c.scene.remove(this.model.group);
    const i = this.c.extraTargets.indexOf(this);
    if (i >= 0) this.c.extraTargets.splice(i, 1);
  }
}
