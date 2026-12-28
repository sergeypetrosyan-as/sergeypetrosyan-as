import * as THREE from 'three';
import { audio } from '../audio/engine';
import type { Voice } from '../audio/engine';
import { settings } from '../core/settings';
import { makeMaterial } from '../render/materials';
import { tollBell, tollClapper, tollFore, tollHand, tollUpper } from '../render/sculpt';
import type { V3 } from '../world/sdf';
import type { Game } from './game';
import { RETURN } from './soundfield';
import type { Noise } from './soundfield';
import { T } from './story';

const UP = 1.12, FO = 1.4, UPV = new THREE.Vector3(0, 1, 0);
interface Foot { rest: THREE.Vector3; at: THREE.Vector3; from: THREE.Vector3; to: THREE.Vector3; t: number; upper: THREE.Mesh; fore: THREE.Mesh; hand: THREE.Mesh; sx: number; sz: number }
export type TollState = 'gone' | 'patrol' | 'wonder' | 'listen' | 'search' | 'hunt' | 'script';

/** A ribcage grown into a bell, walking mouth-down on four human arms. */
export class Toll {
  readonly group = new THREE.Group(); readonly pos = new THREE.Vector3(); yaw = 0; mouth = 0.95; private mouthWant = 0.95; state: TollState = 'gone'; private feet: Foot[] = []; private bell = new THREE.Group(); private clapper: THREE.Mesh; mat = makeMaterial('body', { dynamic: true }); private vel = new THREE.Vector3();
  private path: [number, number][] = []; private goal: [number, number] | null = null; private repath = 0; private timer = 0; private searchN = 0; private heardAt = -99; private heardPos: V3 = [0, 0, 0]; private lastKind = 'live'; private lastBorn = 0; private creak = 3; private swing = new THREE.Vector2(); private swingV = new THREE.Vector2(); private voice: Voice | null = null; private speed = 0; private stuck = 0; nodes: [number, number][] = []; private lightT = 0; private lightC = new THREE.Color(); private prev: [number, number] | null = null; private foundNothing = false; home = '';
  /** Driven by the player in the epilogue. */
  drive: { x: number; z: number } | null = null;

  constructor(private g: Game) {
    const bell = new THREE.Mesh(tollBell(), this.mat); this.clapper = new THREE.Mesh(tollClapper(), this.mat); this.clapper.position.y = 1.0; this.bell.add(bell, this.clapper); this.group.add(this.bell);
    const u = tollUpper(UP), f = tollFore(FO), h = tollHand();
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) { const m = (q: THREE.BufferGeometry) => { const o = new THREE.Mesh(q, this.mat); o.castShadow = true; o.receiveShadow = true; this.group.add(o); return o; }; const ft: Foot = { rest: new THREE.Vector3(sx * 0.66, 0, sz * 0.7), at: new THREE.Vector3(), from: new THREE.Vector3(), to: new THREE.Vector3(), t: 1, upper: m(u), fore: m(f), hand: m(h), sx, sz }; if (sx < 0) ft.hand.scale.x = -1; this.feet.push(ft); }
    bell.castShadow = this.clapper.castShadow = true; bell.receiveShadow = true; this.group.traverse((o) => { o.frustumCulled = false; }); this.group.visible = false; g.pipe.scene.add(this.group); g.sound.on((n) => this.hear(n));
  }
  get active() { return this.state !== 'gone'; }
  dist() { return Math.hypot(this.pos.x - this.g.player.pos.x, this.pos.z - this.g.player.pos.z); }
  place(x: number, z: number, yaw: number, state: TollState, y = 0) {
    this.pos.set(x, this.g.world.floor(x, y + 1.2, z), z); this.yaw = yaw; this.state = state; this.group.visible = state !== 'gone'; this.path = []; this.goal = null; this.timer = 0; this.vel.set(0, 0, 0); this.mouth = this.mouthWant = 0.95; this.heardAt = -99; this.speed = 0; this.drive = null;
    for (const f of this.feet) { this.restOf(f, f.at); f.to.copy(f.at); f.t = 1; } if (state === 'gone') { this.voice?.stop(1); this.voice = null; }
  }
  remove() { this.place(0, 0, 0, 'gone'); }
  private restOf(f: Foot, out: THREE.Vector3, lead = 0) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw), wide = 1 + (0.95 - this.mouth) * 0.55; out.set(this.pos.x + (f.rest.x * c + f.rest.z * s) * wide + this.vel.x * lead, 0, this.pos.z + (-f.rest.x * s + f.rest.z * c) * wide + this.vel.z * lead); this.g.world.collide(out.setY(this.pos.y), 0.1); out.y = this.g.world.floor(out.x, this.pos.y + 0.9, out.z); return out; }

  // ------------------------------------------------------------ senses
  private hear(n: Noise) {
    if (!this.active || this.state === 'script' || n.kind === 'world' || n.kind === 'ante' || n.loud < 0.6 || this.drive) return;
    const g = this.g, m = settings.mercy === 'merciful' ? 0.7 : settings.mercy === 'strict' ? 1.25 : 1; const dx = n.pos[0] - this.pos.x, dz = n.pos[2] - this.pos.z, d = Math.hypot(dx, dz, (n.pos[1] - this.pos.y) * 1.5);
    let reach = n.loud * m * (this.state === 'listen' ? 1.5 : 1) * (1 - g.sound.mask * 0.92); if (d > 2 && !g.world.los([this.pos.x, this.pos.y + 1.4, this.pos.z], [n.pos[0], n.pos[1] + 0.4, n.pos[2]])) reach *= 0.82; if (d > reach) return;
    // It has been sent after returns before. It counts.
    let at: V3 = n.pos; const learned = g.save.fooled >= 3;
    if (n.kind === 'return' && learned) { const p = g.whereAfter(n.born, 7.5); if (p) { at = p; g.once('learned', () => g.after(2.5, () => g.think(T.tollLearn, 6))); } }
    const now = g.sound.time, again = now - this.heardAt < 5 && Math.hypot(at[0] - this.heardPos[0], at[2] - this.heardPos[2]) < 9; this.heardPos = at; this.heardAt = now; this.lastKind = n.kind; this.lastBorn = n.born; this.foundNothing = false;
    if (this.state === 'hunt') { this.go(at[0], at[2]); this.timer = 0; return; }
    const urgent = d < reach * 0.42 && d < 7;
    if ((again && d < 14) || urgent) this.hunt(at); else if (this.state !== 'wonder') { this.state = 'wonder'; this.timer = -0.55; audio.play('toll_creak', { pos: this.mid, gain: 0.7, ref: 4 }); this.swingV.x += 1.2; this.go(at[0], at[2]); } else this.go(at[0], at[2]);
  }
  private hunt(at: V3) { if (this.state !== 'hunt') { audio.play('toll_hunt', { pos: this.mid, gain: 1, ref: 6, wet: 1 }); this.swingV.set(3, 2); } this.state = 'hunt'; this.timer = 0; this.go(at[0], at[2]); }
  /** Something unpaid has told it exactly where to come. */
  summon(at: V3) { this.heardPos = at; this.heardAt = this.g.sound.time; this.lastKind = 'live'; this.hunt(at); }
  get mid(): V3 { return [this.pos.x, this.pos.y + this.mouth + 0.5, this.pos.z]; }
  private go(x: number, z: number) { this.goal = [x, z]; this.repath = 0; }

  // ------------------------------------------------------------ mind
  private think(dt: number) {
    const g = this.g, p = g.player, d = this.dist(); this.timer += dt; let sp = 0; const arrived = () => !this.goal || Math.hypot(this.goal[0] - this.pos.x, this.goal[1] - this.pos.z) < 0.9 || (this.path.length === 0 && this.repath > 0 && this.timer > 1); const level = Math.abs(p.pos.y - this.pos.y) < 1.6;
    // Close enough to hear her breathe, or to touch her.
    if (g.mode === 'play' && !g.cine && level && d < 4 && g.world.occlusion([this.pos.x, this.pos.y + 1.2, this.pos.z], p.head) < 0.5) {
      const br = p.breathLoud() * (this.state === 'listen' ? 1.35 : 1) * (settings.mercy === 'merciful' ? 0.75 : 1), booth = p.breathLoud() === 0;
      if (d < (booth ? 0.75 : 0.98) || (this.state === 'hunt' && d < 1.45 && !booth)) { g.die('toll'); return; }
      if (d < br + 0.6 && !booth && this.state !== 'hunt') this.hunt([p.pos.x, p.pos.y, p.pos.z]); else if (this.state === 'hunt' && d < br + 0.9) this.go(p.pos.x, p.pos.z);
    }
    switch (this.state) {
      case 'patrol':
        sp = 1.2; this.mouthWant = 0.95;
        if (arrived()) { if (this.goal && Math.random() < 0.4 && this.timer > 3) { this.listen(); break; } this.go(...this.nextNode()); this.timer = 0; } break;
      case 'wonder': sp = this.timer < 0 ? 0 : 2.05; this.mouthWant = 1.02; if (this.timer > 0 && arrived()) this.listen(); if (this.timer > 16) this.listen(); break;
      case 'listen':
        this.mouthWant = 0.16; if (this.timer > 3.6) { this.mouthWant = 0.95; if (this.searchN > 0) { this.state = 'search'; const a = Math.random() * 6.28, r = 2.5 + Math.random() * 3.5; this.go(this.heardPos[0] + Math.cos(a) * r, this.heardPos[2] + Math.sin(a) * r); this.timer = 0; } else { if (this.foundNothing && this.lastKind === 'return') { g.save.fooled++; g.once('fooled', () => g.think(T.tollRule, 5)); } this.state = 'patrol'; this.goal = null; this.timer = 0; } } break;
      case 'search': sp = 1.35; if (arrived() || this.timer > 6) { this.searchN--; if (this.searchN <= 0) { this.foundNothing = true; } this.listen(true); } break;
      case 'hunt': sp = 3.75; this.mouthWant = 0.78; if (arrived()) this.listen(); if (this.timer > 9) this.listen(); break;
      default: return;
    }
    this.move(sp, dt);
  }
  private listen(keep = false) { if (!keep) { this.searchN = 2; this.foundNothing = false; } this.state = 'listen'; this.timer = 0; this.goal = null; this.path = []; audio.play('toll_listen', { pos: this.mid, gain: 0.8, ref: 4 }); }
  private nextNode(): [number, number] {
    const p = this.g.player.pos, ok = this.nodes.filter((n) => { const d = Math.hypot(n[0] - this.pos.x, n[1] - this.pos.z); return d > 3 && d < 17 && n !== this.prev; }); if (!ok.length) return [this.pos.x, this.pos.z];
    // Now and then the route happens to pass near her. Never straight to her.
    let pick = ok[(Math.random() * ok.length) | 0]!; if (Math.random() < 0.42) pick = ok.reduce((a, b) => (Math.abs(Math.hypot(b[0] - p.x, b[1] - p.z) - 9) < Math.abs(Math.hypot(a[0] - p.x, a[1] - p.z) - 9) ? b : a)); this.prev = pick; return pick;
  }

  // ------------------------------------------------------------ body
  private move(sp: number, dt: number) {
    if (this.goal) { this.repath -= dt; if (this.repath <= 0) { this.repath = this.state === 'hunt' ? 0.45 : 1.1; const r = this.g.world.path(this.pos.x, this.pos.z, this.goal[0], this.goal[1], 0.5); this.path = r.pts; if (this.path.length > 1) this.path.shift(); if (!r.reached && r.pts.length) this.goal = r.pts[r.pts.length - 1]!; } }
    let tx = 0, tz = 0; while (this.path.length && Math.hypot(this.path[0]![0] - this.pos.x, this.path[0]![1] - this.pos.z) < 0.55) this.path.shift();
    if (this.path.length && sp > 0) { const q = this.path[Math.min(1, this.path.length - 1)]!; tx = q[0] - this.pos.x; tz = q[1] - this.pos.z; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; }
    this.step(tx, tz, sp, dt); if (sp > 0 && this.path.length && Math.hypot(this.vel.x, this.vel.z) < 0.15) { this.stuck += dt; if (this.stuck > 2.5) { this.stuck = 0; this.path = []; this.goal = null; } } else this.stuck = 0;
  }
  private step(tx: number, tz: number, sp: number, dt: number) {
    this.speed += (sp - this.speed) * Math.min(1, dt * 2.6); if (tx || tz) { const want = Math.atan2(-tx, -tz), dy = Math.atan2(Math.sin(want - this.yaw), Math.cos(want - this.yaw)); this.yaw += Math.max(-dt * 2.8, Math.min(dt * 2.8, dy)); const k = Math.max(0.15, Math.cos(dy)); this.vel.x += (tx * this.speed * k - this.vel.x) * Math.min(1, dt * 5); this.vel.z += (tz * this.speed * k - this.vel.z) * Math.min(1, dt * 5); } else this.vel.multiplyScalar(Math.exp(-dt * 6));
    const ox = this.pos.x, oz = this.pos.z; this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt; this.g.world.collide(this.pos, 0.38); const fy = this.g.world.floor(this.pos.x, this.pos.y + 1, this.pos.z); this.pos.y += (fy - this.pos.y) * Math.min(1, dt * 8); if (dt > 0) { this.vel.x = (this.pos.x - ox) / dt; this.vel.z = (this.pos.z - oz) / dt; }
  }
  /** Scripted walk, straight, ignoring everyone. */
  stroll(x: number, z: number, sp: number, dt: number): boolean { const dx = x - this.pos.x, dz = z - this.pos.z, d = Math.hypot(dx, dz); this.step(dx / (d || 1), dz / (d || 1), d > 0.4 ? sp : 0, dt); return d < 0.6; }

  update(dt: number) {
    if (!this.active) return; const g = this.g; if (this.drive) this.step(this.drive.x, this.drive.z, Math.hypot(this.drive.x, this.drive.z) > 0.1 ? 2.3 : 0, dt); else if (g.mode === 'play' && !g.cine) this.think(dt); if (!this.active) return;
    this.mouth += (this.mouthWant - this.mouth) * Math.min(1, dt * (this.state === 'listen' ? 2 : 4)); this.pose(dt);
    this.creak -= dt * (0.4 + this.speed * 0.5); if (this.creak < 0) { this.creak = 2 + Math.random() * 3.5; audio.play('toll_creak', { pos: this.mid, gain: 0.34, rate: 0.75 + Math.random() * 0.5, ref: 3.4, variants: 1 }); }
    this.lightT -= dt; if (this.lightT < 0) { this.lightT = 0.12; g.world.lightAt(this.pos.x, this.pos.y + 1.4, this.pos.z, this.lightC); } this.mat.u.uDyn.value.lerp(this.lightC, Math.min(1, dt * 6));
  }
  setMouth(v: number) { this.mouthWant = v; }
  pose(dt: number) {
    const g = this.g, moving = this.feet.filter((f) => f.t < 1).length, v = Math.hypot(this.vel.x, this.vel.z), tmp = new THREE.Vector3();
    const dur = 0.36 - Math.min(0.2, v * 0.045);
    this.feet.forEach((f, i) => {
      if (f.t >= 1) {
        this.restOf(f, tmp, 0.16 + 0.05 * v); const off = f.at.distanceTo(tmp), pair = this.feet[3 - i]!, others = this.feet.some((q, j) => q !== f && q !== pair && q.t < 0.75 && j !== i);
        if (off > 0.3 + v * 0.085 && !others && moving < 3) { f.t = 0; f.from.copy(f.at); f.to.copy(tmp); } }
      if (f.t < 1) {
        f.t = Math.min(1, f.t + dt / dur); const e = f.t * f.t * (3 - 2 * f.t); f.at.lerpVectors(f.from, f.to, e); f.at.y += Math.sin(f.t * Math.PI) * (0.2 + v * 0.05);
        if (f.t >= 1) { audio.play('toll_step', { pos: [f.at.x, f.at.y, f.at.z], gain: 0.34 + v * 0.13, variants: 4, ref: 3.4, rate: 0.85 + Math.random() * 0.2 }); g.sound.wave([f.at.x, f.at.y + 0.04, f.at.z], 2.2 + v * 0.7, 'body', 3); if (v > 2.5 && this.dist() < 7) g.player.shake(0.09); }
      }
    });
    const ax = -this.vel.x * 0.05, az = -this.vel.z * 0.05; this.swingV.x += (-(this.swing.x - ax * 3) * 16 - this.swingV.x * 0.9) * dt; this.swingV.y += (-(this.swing.y - az * 3) * 16 - this.swingV.y * 0.9) * dt; this.swing.addScaledVector(this.swingV, dt); this.swing.clampLength(0, 0.42);
    let avgY = 0; for (const f of this.feet) avgY += f.at.y / 4; const bob = Math.sin(g.time * 1.7) * 0.012 + moving * 0.012; this.bell.position.set(this.pos.x, avgY + this.mouth + bob, this.pos.z); this.bell.rotation.set(Math.sin(g.time * 0.9) * 0.02 - v * 0.03, this.yaw, Math.sin(g.time * 1.3) * 0.02, 'YXZ');
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw); this.clapper.rotation.set(this.swing.y * c + this.swing.x * s, Math.sin(g.time * 0.4) * 0.5, -(this.swing.x * c - this.swing.y * s)); this.bell.updateMatrixWorld(true);
    for (const f of this.feet) {
      const sh = new THREE.Vector3(f.sx * 0.36, 1.1, f.sz * 0.3).applyMatrix4(this.bell.matrixWorld), wr = f.at.clone(); wr.y += 0.075; const dir = wr.clone().sub(sh); let D = dir.length(); const mx = UP + FO - 0.02; if (D > mx) { dir.multiplyScalar(mx / D); wr.copy(sh).add(dir); D = mx; } dir.normalize();
      const a = Math.acos(Math.max(-1, Math.min(1, (UP * UP + D * D - FO * FO) / (2 * UP * D)))); const pole = new THREE.Vector3((f.sx * c + f.sz * 0.75 * s) * 0.75, 0.95, (-f.sx * s + f.sz * 0.75 * c) * 0.75); pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      const el = sh.clone().addScaledVector(dir, Math.cos(a) * UP).addScaledVector(pole, Math.sin(a) * UP); aim(f.upper, sh, el); aim(f.fore, el, wr); f.hand.position.copy(wr); f.hand.quaternion.setFromAxisAngle(UPV, this.yaw + (f.sz > 0 ? Math.PI * 0.82 * f.sx * -1 : -0.35 * f.sx)); if (f.t < 1) f.hand.rotateX(-Math.sin(f.t * Math.PI) * 0.8);
    }
  }
  ring(gain = 1) { audio.play('toll_ring', { pos: this.mid, gain, ref: 8, wet: 1.2 }); this.g.sound.wave(this.mid, 26, 'body', 30, 1.4); this.swingV.set(5, 3); }
  /** Seconds of warning the salt has already given: used by tests and the closing scene. */
  get reactionTo() { return { kind: this.lastKind, born: this.lastBorn, delay: RETURN }; }
}
const DOWN = new THREE.Vector3(0, -1, 0);
function aim(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) { m.position.copy(a); m.quaternion.setFromUnitVectors(DOWN, b.clone().sub(a).normalize()); }
