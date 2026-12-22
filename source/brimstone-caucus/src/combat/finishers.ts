import * as THREE from 'three';
import { easeIn, easeOut, rnd, smooth } from '../core/util.ts';
import type { Pose } from '../fighters/pose.ts';
import type { FighterId } from '../fighters/types.ts';
import type { Fighter } from './fighter.ts';
import type { World } from './types.ts';

export interface Cinematic { update(dt: number): boolean; dispose(): void }

interface Cue { at: number; fn: () => void; done: boolean }
interface Track { from: number; to: number; fn: (k: number, t: number) => void }

/** A small timeline: one-shot cues and continuous tracks over seconds, plus owned props. */
class Cine implements Cinematic {
  t = 0;
  private cues: Cue[] = [];
  private tracks: Track[] = [];
  private props: THREE.Object3D[] = [];
  /** Axis frame: origin at the loser, `fwd` points at the winner. */
  readonly fwd = new THREE.Vector3();
  readonly side = new THREE.Vector3();
  constructor(readonly w: World, readonly a: Fighter, readonly b: Fighter, private length: number, private onTitle: () => void) {
    this.fwd.set(a.pos.x - b.pos.x, 0, a.pos.z - b.pos.z);
    if (this.fwd.lengthSq() < 0.01) this.fwd.set(0, 0, 1);
    this.fwd.normalize(); this.side.set(this.fwd.z, 0, -this.fwd.x);
    // Bring the loser away from the wall and stand the winner a fixed distance off.
    const r = Math.hypot(b.pos.x, b.pos.z), max = w.arena.radius - 3;
    if (r > max) { b.pos.x *= max / r; b.pos.z *= max / r; }
    a.pos.copy(b.pos).addScaledVector(this.fwd, 2.1);
    a.facing = Math.atan2(-this.fwd.x, -this.fwd.z); b.facing = Math.atan2(this.fwd.x, this.fwd.z);
    for (const f of [a, b]) { f.set('script'); f.height = 0; f.kvx = f.kvz = 0; f.rig.root.visible = true; }
    b.poseTo(b.anims.react.dazed, 6); b.rig.setFace('ko'); a.rig.setFace('smug');
    w.renderer.barsTarget = 1; w.renderer.dof = true;
    w.audio.sfx('finisherStart'); w.audio.duck(0.6, 2.5); w.renderer.flash(0x000000, 0.9);
  }
  /** A point in the axis frame: `f` toward the winner, `s` sideways, `y` up, relative to the loser. */
  P(f: number, s: number, y: number): THREE.Vector3 { return new THREE.Vector3().copy(this.b.pos).addScaledVector(this.fwd, f).addScaledVector(this.side, s).setY(y); }
  cue(at: number, fn: () => void): void { this.cues.push({ at, fn, done: false }); }
  track(from: number, to: number, fn: (k: number, t: number) => void): void { this.tracks.push({ from, to, fn }); }
  add<T extends THREE.Object3D>(o: T): T { this.w.stage.add(o); this.props.push(o); return o; }
  cut(at: number, pos: THREE.Vector3, look: THREE.Vector3, fov = 34, drift?: THREE.Vector3): void {
    this.cue(at, () => { this.w.cam.shot(pos, look, fov, true); if (drift) this.w.cam.shot(pos.clone().add(drift), look, fov, false, 0.5); });
  }
  orbit(at: number, center: THREE.Vector3, radius: number, height: number, speed = 0.25, fov = 34): void {
    this.cue(at, () => this.w.cam.orbitShot(center, radius, height, Math.atan2(this.side.x + this.fwd.x * 0.6, this.side.z + this.fwd.z * 0.6), speed, fov));
  }
  pose(at: number, f: Fighter, p: Pose, rate = 8): void { this.cue(at, () => f.poseTo(p, rate)); }
  title(at: number): void {
    this.cue(at, () => { this.onTitle(); this.w.audio.sfx('finisherHit'); this.w.cam.shake(0.5); this.a.rig.setFace('smug'); });
  }
  update(dt: number): boolean {
    const t0 = this.t; this.t += dt;
    for (const c of this.cues) if (!c.done && this.t >= c.at) { c.done = true; c.fn(); }
    for (const tr of this.tracks) if (this.t >= tr.from && t0 <= tr.to) tr.fn(Math.min(1, Math.max(0, (this.t - tr.from) / (tr.to - tr.from))), this.t);
    this.a.syncRig(); this.b.syncRig();
    this.w.renderer.focusDistance = this.w.cam.distanceTo(this.b.center(new THREE.Vector3()));
    return this.t < this.length;
  }
  dispose(): void {
    for (const p of this.props) { p.removeFromParent(); p.traverse((c) => { const m = c as THREE.Mesh; if (m.isMesh || (c as THREE.Line).isLine) { m.geometry.dispose(); const mat = m.material; (Array.isArray(mat) ? mat : [mat]).forEach((x) => x.dispose()); } }); }
    this.w.renderer.desatTarget = 0;
  }
}

const metal = (color: number, rough = 0.35): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough });
const hot = (color: number, k = 3): THREE.MeshBasicMaterial => { const m = new THREE.MeshBasicMaterial({ color }); m.color.multiplyScalar(k); return m; };
const face = (f: Fighter, y = 1.72): THREE.Vector3 => new THREE.Vector3(f.pos.x, y * f.rig.scale + f.height, f.pos.z);
function line(c: Cine, color = 0xff3848): THREE.Line {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  const l = new THREE.Line(g, hot(color) as unknown as THREE.LineBasicMaterial); l.frustumCulled = false;
  return c.add(l);
}
const setLine = (l: THREE.Line, a: THREE.Vector3, b: THREE.Vector3): void => { const p = l.geometry.attributes.position as THREE.BufferAttribute; p.setXYZ(0, a.x, a.y, a.z); p.setXYZ(1, b.x, b.y, b.z); p.needsUpdate = true; };
const v = new THREE.Vector3(), v2 = new THREE.Vector3();

type Script = (c: Cine) => void;

const SCRIPTS: Record<FighterId, Script> = {
  // Monument: the loser is cast in bronze, saluting the Governor for ever.
  vane: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.75, 0.6, 1.62), face(a, 1.66), 32, c.fwd.clone().multiplyScalar(0.2));
    c.pose(0, a, a.anims.victory, 5);
    c.cut(1.3, c.P(-1.6, 1.1, 0.5), c.P(1.2, 0, 1.2), 40);
    c.pose(1.3, a, a.anims.strikes.slam.w, 10); c.pose(1.7, a, a.anims.strikes.slam.s, 30);
    c.cue(1.85, () => { w.audio.sfx('saber'); w.audio.sfx('stamp'); w.cam.shake(0.9); w.vfx.ring(a.pos, 0xffc860, 5, 0.7); w.vfx.dust(a.pos, 3); });
    c.pose(1.9, b, b.anims.full.kneel, 7);
    const bronze = metal(0x9a6a2e);
    const plinth = c.add(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 1, 8), new THREE.MeshStandardMaterial({ color: 0x4a4038, roughness: 0.9 })));
    plinth.position.copy(b.pos).setY(-0.5); plinth.castShadow = true;
    c.track(1.9, 2.8, () => { w.vfx.burst(v.copy(b.pos).setY(rnd(0, 1.6)), { count: 3, color: 0xffc860, speed: 1.5, size: 0.12, life: 0.6, gravity: -3, radius: 0.5 }); });
    c.cue(2.8, () => { b.rig.override(bronze); b.poseTo(b.anims.full.salute, 9); w.renderer.flash(0xffd890, 0.5); w.audio.sfx('bell'); });
    c.track(2.8, 3.9, (k) => { const e = easeOut(k); plinth.position.y = -0.5 + e; b.height = e; if (k < 1) w.cam.shake(0.15); });
    c.cut(2.8, c.P(-0.6, 2.6, 0.4), c.P(0, 0, 1.7), 36, new THREE.Vector3(0, 0.5, 0));
    c.pose(3.9, a, a.anims.intro, 5);
    c.orbit(4.1, c.P(0.6, 0, 1.6), 4.6, 0.3, 0.22, 36);
    c.title(4.6);
  },
  // Liquidation: one coin flip, one very heavy safe.
  crowe: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.6, 0.7, 1.5), face(a, 1.45), 36);
    c.pose(0, a, a.anims.strikes.uppercut.s, 12);
    const gold = metal(0xffd24a, 0.2); gold.emissive.setHex(0xffa010); gold.emissiveIntensity = 1.5;
    const coin = c.add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.015, 14), gold));
    c.cue(0.15, () => w.audio.sfx('coin'));
    c.track(0.15, 2.9, (k) => { a.rig.point('handR', v); coin.position.set(v.x, v.y + Math.sin(Math.min(1, k * 1.05) * Math.PI) * 2.6, v.z); coin.rotation.x += 0.6; });
    const safe = c.add(new THREE.Group());
    const iron = new THREE.MeshStandardMaterial({ color: 0x23262a, metalness: 0.8, roughness: 0.45 });
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2, 1.5), iron); box.castShadow = true; safe.add(box);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.7, 0.08), metal(0x34383e, 0.4)); door.position.z = 0.78; safe.add(door);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), gold); dial.rotation.x = Math.PI / 2; dial.position.set(0, 0.1, 0.86); safe.add(dial);
    safe.position.copy(b.pos).setY(22); safe.rotation.y = Math.atan2(c.fwd.x, c.fwd.z);
    c.cut(1.3, c.P(1.3, -0.9, 0.35), c.P(0, 0, 2.4), 44);
    c.pose(1.3, b, b.anims.react.hitHigh, 5);
    c.track(1.5, 2.0, (k) => { safe.position.y = 22 - easeIn(k) * 21; });
    c.cue(2.0, () => {
      b.rig.root.visible = false; w.audio.sfx('explosion'); w.audio.sfx('stamp'); w.cam.shake(1.4); w.renderer.flash(0xffe9a0, 0.5); w.arena.impact(b.pos, 1);
      w.vfx.dust(b.pos, 6); w.vfx.ring(b.pos, 0xffd24a, 5, 0.6);
      w.vfx.burst(v.copy(b.pos).setY(0.6), { count: 160, color: 0xffe080, color2: 0xffa010, speed: 9, size: 0.14, life: 1.6, gravity: 12, drag: 0.6, dir: new THREE.Vector3(0, 1, 0), focus: 0.5 });
    });
    c.cut(2.05, c.P(3.6, 2.2, 1.1), c.P(0.4, 0, 1.0), 36);
    c.pose(2.7, a, a.anims.strikes.cross.s, 14);
    c.cue(2.95, () => { coin.visible = false; w.audio.sfx('coin'); w.audio.sfx('voiceLaugh', { pitch: a.def.voice }); a.poseTo(a.anims.victory, 6); });
    c.orbit(3.3, c.P(1.6, 0, 1.4), 4.2, 0.2, 0.2, 36);
    c.title(3.9);
  },
  // Carried by the Base: a crowd of spectral hands bears the loser off into the light.
  rook: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.7, -0.6, 1.5), face(a, 1.55), 34);
    c.pose(0, a, a.anims.strikes.castUp.s, 6);
    c.cue(0.3, () => { w.audio.sfx('shout', { pitch: a.def.voice }); w.audio.sfx('crowd'); });
    const pale = new THREE.MeshBasicMaterial({ color: 0xbfe8d8, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
    const armGeo = new THREE.CylinderGeometry(0.03, 0.06, 1, 6); armGeo.translate(0, 0.5, 0);
    const arms = c.add(new THREE.InstancedMesh(armGeo, pale, 42));
    const seeds = Array.from({ length: 42 }, () => ({ r: rnd(0.25, 1.5), a: rnd(Math.PI * 2), h: rnd(1.1, 1.7), ph: rnd(6) }));
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3();
    c.track(0, 7, (_k, t) => {
      const grow = smooth((t - 1) / 1.2) * (1 - smooth((t - 4.2) / 0.8));
      seeds.forEach((s, i) => {
        e.set(Math.sin(t * 3 + s.ph) * 0.18, 0, Math.cos(t * 2.6 + s.ph) * 0.18); q.setFromEuler(e);
        sc.set(1, Math.max(0.001, grow * (s.h + b.height * 0.75)), 1);
        m4.compose(v.set(b.pos.x + Math.sin(s.a) * s.r, 0, b.pos.z + Math.cos(s.a) * s.r), q, sc);
        arms.setMatrixAt(i, m4);
      });
      arms.instanceMatrix.needsUpdate = true;
    });
    c.cut(1.0, c.P(1.6, 2.8, 0.5), c.P(0, 0, 1.3), 40, new THREE.Vector3(0, 0.8, 0));
    c.pose(1.5, b, b.anims.full.tpose, 5);
    c.cue(2.0, () => { b.poseTo(b.anims.full.down, 4); w.audio.sfx('crowd'); });
    c.track(2.0, 3.0, (k) => { b.height = smooth(k) * 1.3; });
    const beam = c.add(new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 30, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })));
    beam.position.copy(b.pos).setY(15);
    c.cue(3.0, () => { w.audio.sfx('bell'); w.renderer.flash(0xfff1c0, 0.4); });
    c.track(3.0, 4.4, (k) => { (beam.material as THREE.MeshBasicMaterial).opacity = Math.sin(k * Math.PI) * 0.22; b.height = 1.3 + easeIn(k) * 14; w.vfx.burst(v.copy(b.pos).setY(rnd(0, 6)), { count: 3, color: 0xfff6d8, speed: 1.5, size: 0.16, life: 0.7, gravity: -7, radius: 1 }); });
    c.cut(3.0, c.P(-2.4, 1.6, 0.4), c.P(0, 0, 4), 46);
    c.cue(4.4, () => { b.rig.root.visible = false; });
    c.pose(4.3, a, a.anims.victory, 5);
    c.orbit(4.5, face(a, 1.4), 3.4, 0.2, 0.25, 32);
    c.title(5.0);
  },
  // Signed and Sealed: wrapped in treaty paper, stamped flat, filed.
  thorne: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.75, 0.55, 1.62), face(a, 1.64), 32);
    c.pose(0, a, a.anims.quirk, 6); c.pose(0.6, a, a.anims.strikes.snap.s, 20);
    const paper = new THREE.MeshStandardMaterial({ color: 0xf1ede7, roughness: 0.9, side: THREE.DoubleSide });
    const bands = [0, 1, 2, 3, 4].map((i) => { const m = c.add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.36, 20, 1, true), paper)); m.position.copy(b.pos).setY(0.2 + i * 0.37); m.scale.setScalar(0.001); m.castShadow = true; return m; });
    c.cut(0.9, c.P(0.4, 3.0, 1.2), c.P(0, 0, 1.0), 38, c.side.clone().multiplyScalar(-0.6));
    c.pose(0.9, b, b.anims.full.rigid, 8);
    bands.forEach((m, i) => {
      c.cue(0.95 + i * 0.26, () => { w.audio.sfx('paper', { pitch: 0.9 + i * 0.08 }); w.vfx.burst(m.position, { count: 10, color: 0xf1ede7, speed: 2, size: 0.2, life: 0.5, additive: false }); });
      c.track(0.95 + i * 0.26, 1.25 + i * 0.26, (k) => { m.scale.setScalar(Math.max(0.001, easeOut(k))); m.rotation.y = k * 6; });
    });
    const wax = new THREE.MeshStandardMaterial({ color: 0xb0101e, roughness: 0.35 });
    const stamp = c.add(new THREE.Group());
    const head = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 0.5, 28), wax); head.castShadow = true; stamp.add(head);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 2.4, 14), new THREE.MeshStandardMaterial({ color: 0x2a1810, roughness: 0.6 })); handle.position.y = 1.4; stamp.add(handle);
    stamp.position.copy(b.pos).setY(16);
    c.cut(2.4, c.P(1.9, -1.2, 0.3), c.P(0, 0, 2.2), 46);
    c.track(2.5, 2.9, (k) => { stamp.position.y = 16 - easeIn(k) * 15.7; });
    const letter = c.add(new THREE.Group()); letter.visible = false; letter.position.copy(b.pos).setY(0.03); letter.rotation.y = 0.4;
    const env = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.04, 1.0), paper); env.receiveShadow = true; letter.add(env);
    const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 18), wax); seal.position.y = 0.04; letter.add(seal);
    c.cue(2.9, () => {
      b.rig.root.visible = false; bands.forEach((m) => { m.visible = false; }); letter.visible = true;
      w.audio.sfx('stamp'); w.audio.sfx('explosion', { gain: 0.5 }); w.cam.shake(1.3); w.arena.impact(b.pos, 1); w.vfx.dust(b.pos, 5); w.vfx.ring(b.pos, 0xc9a0ff, 4, 0.5);
      w.vfx.burst(v.copy(b.pos).setY(0.4), { count: 60, color: 0xf1ede7, speed: 6, size: 0.22, life: 1.4, additive: false, gravity: 3, drag: 1.5 });
    });
    c.track(3.2, 3.9, (k) => { stamp.position.y = 0.3 + easeIn(k) * 18; });
    c.pose(3.6, a, a.anims.intro, 5);
    c.cut(3.9, c.P(-0.9, 0.5, 0.28), c.P(2.1, 0, 1.2), 34, c.side.clone().multiplyScalar(0.5));
    c.title(4.6);
  },
  // Redacted: struck from the record, line by line.
  ash: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.85, 0.4, 1.66), face(a, 1.68), 30, c.fwd.clone().multiplyScalar(0.15));
    c.pose(0, a, a.anims.intro, 6);
    c.cue(0.4, () => { w.audio.sfx('caw'); w.renderer.desatTarget = 1; });
    const black = new THREE.MeshBasicMaterial({ color: 0x000000 });
    c.cut(1.0, c.P(0.3, 3.1, 1.1), c.P(0, 0, 1.0), 36);
    const bars = [0, 1, 2, 3, 4, 5].map((i) => {
      const m = c.add(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.2, 0.75), black)); m.position.copy(b.pos).setY(1.78 - i * 0.31); m.rotation.y = Math.atan2(c.fwd.x, c.fwd.z); m.visible = false;
      c.cue(1.1 + i * 0.3, () => { m.visible = true; w.audio.sfx('stamp', { pitch: 1.5 + i * 0.1, gain: 0.7 }); w.cam.shake(0.25); });
      c.track(1.1 + i * 0.3, 1.22 + i * 0.3, (k) => { m.scale.x = Math.max(0.01, easeOut(k)); });
      return m;
    });
    c.pose(2.9, a, a.anims.strikes.snap.w, 12); c.pose(3.1, a, a.anims.strikes.snap.s, 30);
    c.cue(3.15, () => {
      bars.forEach((m) => { m.visible = false; }); b.rig.root.visible = false;
      w.audio.sfx('caw'); w.audio.sfx('whooshHeavy'); w.renderer.flash(0x000000, 0.8);
      w.vfx.burst(v.copy(b.pos).setY(1), { count: 90, color: 0x050405, speed: 5, size: 0.3, life: 1.8, additive: false, gravity: 2.5, drag: 1.4, radius: 0.5 });
    });
    c.cue(3.5, () => { w.renderer.desatTarget = 0; a.facing += 0.5; a.poseTo(a.anims.victory, 5); });
    c.cut(3.5, c.P(-0.4, -1.4, 0.9), c.P(2.1, 0, 1.5), 34, c.side.clone().multiplyScalar(0.5));
    c.title(4.3);
  },
  // Short Fuse: she never looks back.
  vega: (c) => {
    const { a, b, w } = c;
    c.cue(0, () => { a.pos.copy(b.pos).addScaledVector(c.fwd, 1.25); });
    c.cut(0, c.P(0.7, 2.4, 1.4), c.P(0.5, 0, 1.25), 34);
    c.pose(0, a, a.anims.strikes.jab.w, 14); c.pose(0.35, a, a.anims.strikes.jab.s, 30);
    const tnt = new THREE.Group(), red = new THREE.MeshStandardMaterial({ color: 0xb01420, roughness: 0.7 });
    for (const x of [-0.06, 0, 0.06]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.34, 8), red); s.position.set(x, 0, 0.17); tnt.add(s); }
    tnt.visible = false; b.rig.anchors.chest.add(tnt);
    c.cue(0.45, () => { tnt.visible = true; w.audio.sfx('hitLight'); w.audio.sfx('fuse'); b.poseTo(b.anims.react.hitHigh, 20); });
    c.cue(1.0, () => { a.facing += Math.PI; w.audio.sfx('fuse'); b.poseTo(b.anims.react.dazed, 5); });
    c.cut(1.0, c.P(5.6, 0.5, 1.25), c.P(1.5, 0, 1.4), 30, c.fwd.clone().multiplyScalar(1.6));
    c.track(1.0, 3.1, (k, t) => {
      a.pos.copy(b.pos).addScaledVector(c.fwd, 1.25 + k * 2.6);
      a.poseTo(Math.floor(t * 3.2) % 2 ? a.anims.full.walkaway : a.anims.full.walkaway2, 9);
      b.rig.point('chest', v); w.vfx.burst(v.addScaledVector(c.fwd, 0.25), { count: 3, color: 0xffe080, color2: 0xff6020, speed: 2, size: 0.09, life: 0.35, gravity: 5 });
    });
    c.cue(2.0, () => w.audio.sfx('fuse'));
    c.cue(3.1, () => {
      tnt.removeFromParent(); w.audio.sfx('explosion'); w.cam.shake(1.5); w.renderer.flash(0xffc060, 0.75); w.arena.impact(b.pos, 1);
      v.copy(b.pos).setY(1);
      w.vfx.burst(v, { count: 200, color: 0xffe9a0, color2: 0xff4a10, speed: 14, size: 0.4, life: 1.0, drag: 2.5, gravity: -2 });
      w.vfx.burst(v, { count: 60, color: 0x2a2220, speed: 5, size: 1.4, life: 2.2, additive: false, drag: 1.6, gravity: -1.5 });
      w.vfx.ring(b.pos, 0xff8030, 7, 0.7); w.vfx.light(v, 0xff8030, 120, 0.8);
      b.rig.grounded = false; b.poseTo(b.anims.full.air, 20); a.poseTo(a.anims.victory, 7);
    });
    c.track(3.1, 4.4, (k) => { b.height = easeOut(k) * 34; b.facing += 0.3; b.pos.addScaledVector(c.fwd, -0.06); });
    c.cue(4.4, () => { b.rig.root.visible = false; w.audio.sfx('coin', { pitch: 1.6 }); w.vfx.light(v.copy(b.pos).setY(30), 0xffffff, 400, 0.5); });
    c.title(4.5);
  },
  // Terms of Service: accepted. The loser is re-issued as a brass automaton.
  coil: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.7, -0.55, 1.52), face(a, 1.55), 34);
    c.pose(0, a, a.anims.quirk, 6); c.pose(0.7, a, a.anims.strikes.castUp.s, 12);
    const brass = metal(0xb9803a, 0.3), glow = hot(0x8fdcff, 4);
    const pylons = [0, 1, 2, 3].map((i) => {
      const g = c.add(new THREE.Group()), ang = (i / 4) * Math.PI * 2 + 0.6;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 2.6, 10), brass); post.position.y = 1.3; post.castShadow = true; g.add(post);
      for (let r = 0; r < 6; r++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 6, 16), brass); t.rotation.x = Math.PI / 2; t.position.y = 1.1 + r * 0.22; g.add(t); }
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), glow); top.position.y = 2.75; g.add(top);
      g.position.set(b.pos.x + Math.sin(ang) * 1.9, -3.2, b.pos.z + Math.cos(ang) * 1.9);
      return g;
    });
    c.cut(1.0, c.P(2.4, 3.0, 0.6), c.P(0, 0, 1.4), 40, new THREE.Vector3(0, 0.6, 0));
    c.cue(1.0, () => { w.audio.sfx('ultimateStart'); w.cam.shake(0.4); });
    c.track(1.0, 1.7, (k) => { pylons.forEach((p) => { p.position.y = -3.2 + easeOut(k) * 3.2; }); w.cam.shake(0.12); });
    const xray = hot(0x9fdcff, 2.5);
    let n = 0;
    c.track(1.8, 3.4, (_k, t) => {
      n++;
      if (n % 3 === 0) { const p = pylons[n % 4]!; v.copy(p.position).setY(2.75); w.vfx.beam(v, b.center(v2), 0xa8e4ff, 0.14, 0.25); }
      if (n % 5 === 0) { b.rig.override(n % 10 === 0 ? xray : null); b.rig.snap(n % 10 === 0 ? b.anims.full.dance : b.anims.full.tpose); w.renderer.flash(0xbfe8ff, 0.12); }
      if (n % 14 === 0) w.audio.sfx('thunder', { gain: 0.7, pitch: 1 + (t - 1.8) * 0.2 });
      w.cam.shake(0.25);
    });
    c.cue(3.4, () => {
      v.copy(b.pos).setY(14); for (let i = 0; i < 4; i++) w.vfx.beam(v, b.center(v2), 0xffffff, 0.4, 0.6);
      w.audio.sfx('thunder'); w.audio.sfx('explosion', { gain: 0.6 }); w.renderer.flash(0xffffff, 0.9); w.cam.shake(1.3); w.arena.impact(b.pos, 1);
      b.rig.override(brass); b.rig.snap(b.anims.full.rigid); w.vfx.ring(b.pos, 0x7fd8ff, 5, 0.6);
      w.vfx.burst(b.center(v2), { count: 120, color: 0xbfe8ff, color2: 0xffc860, speed: 9, size: 0.12, life: 1.2, gravity: 10 });
    });
    c.track(3.6, 4.4, (k) => { pylons.forEach((p) => { p.position.y = -easeIn(k) * 3.4; }); });
    c.pose(4.0, b, b.anims.full.salute, 30); c.cue(4.0, () => w.audio.sfx('stamp', { pitch: 1.8, gain: 0.6 }));
    c.pose(3.9, a, a.anims.victory, 6);
    c.orbit(3.9, c.P(0.8, 0, 1.4), 4.4, 0.25, 0.25, 36);
    c.title(4.7);
  },
  // Puppet Government: dance, bow, and the strings are cut.
  hollis: (c) => {
    const { a, b, w } = c;
    c.cut(0, c.P(0.6, 0.6, 1.75), face(a, 1.8), 34);
    c.pose(0, a, a.anims.intro, 5);
    c.cue(0.3, () => w.audio.sfx('strings'));
    const anchors = ['handL', 'handR', 'footL', 'footR', 'head'] as const;
    const lines = anchors.map(() => line(c));
    let strung = false;
    c.track(0, 9, () => { lines.forEach((l, i) => { l.visible = strung; if (strung) { b.rig.point(anchors[i]!, v); setLine(l, v, v2.set(v.x * 0.9 + b.pos.x * 0.1, 16, v.z * 0.9 + b.pos.z * 0.1)); } }); });
    c.cut(1.0, c.P(3.4, -1.4, 0.9), c.P(0, 0, 1.5), 40, c.side.clone().multiplyScalar(1.2));
    c.cue(1.0, () => { strung = true; b.rig.grounded = false; b.poseTo(b.anims.full.tpose, 12); w.audio.sfx('strings'); });
    c.track(1.0, 1.4, (k) => { b.height = easeOut(k) * 0.45; });
    for (let i = 0; i < 6; i++) c.cue(1.45 + i * 0.36, () => { b.poseTo(i % 2 ? b.anims.full.dance2 : b.anims.full.dance, 16); b.height = 0.45 + (i % 2) * 0.12; w.audio.sfx('strings', { pitch: 1 + (i % 3) * 0.15, gain: 0.6 }); a.poseTo(i % 2 ? a.anims.strikes.pull.w : a.anims.intro, 10); });
    c.cue(3.65, () => { b.poseTo(b.anims.full.limp, 6); b.height = 0.3; });
    c.pose(4.1, a, a.anims.strikes.pull.s, 26);
    const wood = new THREE.MeshStandardMaterial({ color: 0x6a4428, roughness: 0.75 });
    c.cue(4.2, () => {
      strung = false; b.rig.grounded = true; b.height = 0; b.rig.override(wood); b.poseTo(b.anims.full.down, 14);
      w.audio.sfx('strings', { pitch: 0.6 }); w.audio.sfx('stamp'); w.cam.shake(0.8); w.vfx.dust(b.pos, 3);
      w.vfx.burst(b.center(v), { count: 40, color: 0xff3848, speed: 5, size: 0.1, life: 0.8, gravity: 6 });
    });
    c.pose(4.7, a, a.anims.victory, 5);
    c.cut(4.7, c.P(-0.5, 1.9, 1.0), c.P(1.6, 0, 1.3), 38, c.side.clone().multiplyScalar(-0.5));
    c.title(5.2);
  },
};

const LENGTH: Record<FighterId, number> = { vane: 7.4, crowe: 6.6, rook: 7.6, thorne: 7.2, ash: 7, vega: 7.2, coil: 7.4, hollis: 7.8 };

export function createFinisher(w: World, winner: Fighter, loser: Fighter, onTitle: () => void): Cinematic {
  const c = new Cine(w, winner, loser, LENGTH[winner.def.id], onTitle);
  SCRIPTS[winner.def.id](c);
  return c;
}
