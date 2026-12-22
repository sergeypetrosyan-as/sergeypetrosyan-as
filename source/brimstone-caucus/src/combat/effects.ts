import * as THREE from 'three';
import { rnd } from '../core/util.ts';
import type { EffectId, Move } from '../fighters/roster.ts';
import { BODY_RADIUS, registerEffects } from './fighter.ts';
import type { Fighter } from './fighter.ts';
import type { Entity, HitSpec, World } from './types.ts';

const UP = new THREE.Vector3(0, 1, 0);
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();
const hot = (color: number, k = 2.5): THREE.MeshBasicMaterial => { const m = new THREE.MeshBasicMaterial({ color }); m.color.multiplyScalar(k); return m; };
const spec = (damage: number, o: Partial<HitSpec> = {}): HitSpec => ({ damage, hitstun: 22, blockstun: 14, push: 1.6, projectile: true, ...o });

/** Runs `fn` every tick for `total` ticks. */
class Timer implements Entity {
  private f = 0;
  constructor(private total: number, private fn: (w: World, f: number) => void, private end?: (w: World) => void) {}
  update(w: World): boolean { this.fn(w, this.f); if (++this.f >= this.total) { this.end?.(w); return false; } return true; }
  dispose(): void { /* nothing owned */ }
}

interface ShotOptions {
  spec: HitSpec; radius: number; life: number;
  gravity?: number; homing?: number; spin?: THREE.Vector3;
  trail?: (w: World, p: THREE.Vector3, f: number) => void;
  end?: (w: World, p: THREE.Vector3, hit: boolean) => void;
  /** Ignore direct hits; only `end` matters (lobbed explosives). */
  inert?: boolean;
}

class Shot implements Entity {
  private f = 0;
  constructor(w: World, private owner: Fighter, private mesh: THREE.Object3D, private pos: THREE.Vector3, private vel: THREE.Vector3, private o: ShotOptions) {
    mesh.position.copy(pos); w.stage.add(mesh);
  }
  update(w: World): boolean {
    const o = this.o, opp = w.other(this.owner);
    this.f++;
    if (o.homing) {
      opp.center(v1).sub(this.pos).normalize();
      const sp = this.vel.length();
      this.vel.normalize().lerp(v1, o.homing).normalize().multiplyScalar(sp);
    }
    if (o.gravity) this.vel.y -= o.gravity / 60;
    this.pos.addScaledVector(this.vel, 1 / 60);
    this.mesh.position.copy(this.pos);
    if (o.spin) { this.mesh.rotation.x += o.spin.x; this.mesh.rotation.y += o.spin.y; this.mesh.rotation.z += o.spin.z; }
    else if (this.vel.lengthSq() > 0.01) this.mesh.lookAt(v1.copy(this.pos).add(this.vel));
    o.trail?.(w, this.pos, this.f);
    let done = this.f >= o.life, hit = false;
    if (!o.inert) {
      opp.center(v1);
      if (Math.hypot(v1.x - this.pos.x, v1.z - this.pos.z) < o.radius + BODY_RADIUS && Math.abs(v1.y - this.pos.y) < 1.25) {
        const r = w.hit(this.owner, opp, o.spec, this.pos);
        if (r !== 'miss') { done = true; hit = true; }
      }
    }
    if (o.gravity && this.pos.y <= 0.05) { this.pos.y = 0.05; done = true; }
    if (Math.hypot(this.pos.x, this.pos.z) > w.arena.radius + 4) done = true;
    if (done) o.end?.(w, this.pos, hit);
    return !done;
  }
  dispose(): void {
    this.mesh.removeFromParent();
    this.mesh.traverse((c) => { const m = c as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
  }
}

/** Hits the opponent if they stand within `radius` of `center`. */
function blast(w: World, owner: Fighter, center: THREE.Vector3, radius: number, s: HitSpec, maxHeight = 3): boolean {
  const opp = w.other(owner);
  if (Math.hypot(opp.pos.x - center.x, opp.pos.z - center.z) > radius + BODY_RADIUS || opp.height > maxHeight) return false;
  return w.hit(owner, opp, s, opp.center(v3)) !== 'miss';
}

const muzzle = (owner: Fighter, out: THREE.Vector3, forward = 0.5, y = 1.25): THREE.Vector3 => owner.dir(out).multiplyScalar(forward).add(owner.pos).setY(y * owner.rig.scale);

// ───────────────────────── individual effects ─────────────────────────

function wave(w: World, owner: Fighter, angle = 0, dmg = 72, big = false): Entity {
  const g = new THREE.Group();
  const crest = new THREE.Mesh(new THREE.TorusGeometry(big ? 0.9 : 0.6, 0.09, 6, 16, Math.PI), hot(0xffc860, 2.2));
  crest.rotation.set(0, Math.PI / 2, 0);
  g.add(crest);
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5 + rnd(0.4), 4), new THREE.MeshStandardMaterial({ color: 0x3a2c22, roughness: 1 })); s.position.set(rnd(-0.5, 0.5), 0.2, rnd(-0.3, 0.1)); s.rotation.z = rnd(-0.4, 0.4); g.add(s); }
  const dir = owner.dir(new THREE.Vector3()).applyAxisAngle(UP, angle);
  const pos = owner.pos.clone().addScaledVector(dir, 0.9).setY(0.05);
  w.cam.shake(0.4); w.vfx.ring(pos, 0xffc860, 2, 0.4);
  return new Shot(w, owner, g, pos, dir.multiplyScalar(10), { spec: spec(dmg, { hitstun: 24, push: 2.4, color: 0xffc860, heavy: big, knockdown: big }), radius: big ? 0.9 : 0.6, life: 54,
    trail: (ww, p, f) => { if (f % 2 === 0) ww.vfx.dust(p, 0.5); ww.vfx.burst(p, { count: 2, color: 0xffb040, speed: 2, size: 0.14, life: 0.4, gravity: -2 }); } });
}

function coin(w: World, owner: Fighter, angle: number, from?: THREE.Vector3, vel?: THREE.Vector3, dmg = 28): Entity {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 12), new THREE.MeshStandardMaterial({ color: 0xffd24a, metalness: 1, roughness: 0.2, emissive: 0xffa010, emissiveIntensity: 1.6 }));
  const dir = owner.dir(new THREE.Vector3()).applyAxisAngle(UP, angle);
  const pos = from ?? muzzle(owner, new THREE.Vector3(), 0.7, 1.3);
  return new Shot(w, owner, m, pos, vel ?? dir.multiplyScalar(15), { spec: spec(dmg, { hitstun: 16, push: 0.8, color: 0xffd24a, sfx: 'coin' }), radius: 0.22, life: 50, gravity: vel ? 14 : 0,
    spin: new THREE.Vector3(0.5, 0.2, 0.3), trail: (ww, p, f) => { if (f % 2 === 0) ww.vfx.burst(p, { count: 1, color: 0xffe080, speed: 0.4, size: 0.1, life: 0.3 }); },
    end: (ww, p) => ww.vfx.burst(p, { count: 8, color: 0xffd24a, speed: 3, size: 0.09, life: 0.5, gravity: 9 }) });
}

function cone(_w: World, owner: Fighter, range: number, dmg: number, pulses = 1): Entity {
  const dir = owner.dir(new THREE.Vector3());
  return new Timer(pulses * 12, (ww, f) => {
    if (f % 12 !== 0) return;
    ww.audio.sfx('shout', { pan: ww.pan(owner.pos.x), pitch: owner.def.voice });
    ww.cam.shake(0.45);
    for (let i = 1; i <= 5; i++) { muzzle(owner, v1, 0.5 + i * range * 0.17, 1.35); ww.vfx.ring(v1, 0xfff1c0, 0.35 + i * 0.28 * (range / 3.2), 0.28 + i * 0.05, true); }
    muzzle(owner, v1, 0.6, 1.4);
    ww.vfx.burst(v1, { count: 40, color: 0xfff6d8, color2: 0xffc870, speed: 13, size: 0.12, life: 0.4, dir, focus: 0.8, drag: 2 });
    const opp = ww.other(owner);
    const dx = opp.pos.x - owner.pos.x, dz = opp.pos.z - owner.pos.z, d = Math.hypot(dx, dz);
    if (d < range && (dx * dir.x + dz * dir.z) / Math.max(0.01, d) > 0.72) ww.hit(owner, opp, spec(dmg, { push: 5, hitstun: 26, heavy: true, color: 0xfff1c0 }), opp.center(v2));
  });
}

function pillar(w: World, owner: Fighter): Entity {
  const at = w.other(owner).pos.clone();
  const col = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 14, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  col.position.copy(at).setY(7); w.stage.add(col);
  return new Timer(52, (ww, f) => {
    if (f < 22) { if (f % 5 === 0) ww.vfx.ring(at, 0xfff1c0, 1.3, 0.25); ww.vfx.burst(v1.copy(at).setY(0.1), { count: 2, color: 0xfff1c0, speed: 1, size: 0.12, life: 0.6, gravity: -6, radius: 1 }); return; }
    if (f === 22) {
      ww.audio.sfx('bell', { pan: ww.pan(at.x) }); ww.cam.shake(0.6); ww.vfx.light(v1.copy(at).setY(1.5), 0xfff1c0, 40, 0.5);
      blast(ww, owner, at, 1.15, spec(96, { launch: 8.2, heavy: true, color: 0xfff1c0, projectile: false }), 6);
    }
    const k = (f - 22) / 30;
    (col.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.7; col.scale.set(1.15 - k * 0.6, 1, 1.15 - k * 0.6);
    ww.vfx.burst(v1.copy(at).setY(rnd(0, 4)), { count: 3, color: 0xfff6d8, speed: 2, size: 0.16, life: 0.5, gravity: -8, radius: 0.8 });
  }, () => { col.removeFromParent(); col.geometry.dispose(); (col.material as THREE.Material).dispose(); });
}

function ribbon(w: World, owner: Fighter): Entity {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.3, 1, 8), new THREE.MeshStandardMaterial({ color: 0xf1ede7, side: THREE.DoubleSide, roughness: 0.9, emissive: 0x6a4a8a, emissiveIntensity: 0.5 }));
  m.geometry.rotateX(Math.PI / 2);
  const dir = owner.dir(new THREE.Vector3());
  return new Shot(w, owner, m, muzzle(owner, new THREE.Vector3(), 0.8, 1.25), dir.multiplyScalar(17), { spec: spec(46, { hitstun: 46, push: 0.2, color: 0xc9a0ff, sfx: 'paper' }), radius: 0.3, life: 40,
    trail: (ww, p, f) => { m.rotation.z = Math.sin(f * 0.6) * 0.5; if (f % 2 === 0) ww.vfx.burst(p, { count: 1, color: 0xf1ede7, speed: 0.6, size: 0.2, life: 0.5, additive: false }); },
    end: (ww, p, hit) => { if (hit) for (let i = 0; i < 3; i++) ww.vfx.ring(v1.copy(p).setY(0.5 + i * 0.5), 0xc9a0ff, 0.7, 0.5); } });
}

const STAB: Move = { anim: 'thrust', startup: 9, active: 4, recovery: 22, damage: 92, range: 1.7, arc: 0.6, hitstun: 28, blockstun: 16, push: 2, hand: 'tip', heavy: true, sfx: 'whooshHeavy', cancel: ['ULT'] };

function teleport(w: World, owner: Fighter): Entity {
  const puff = (p: THREE.Vector3): void => { w.vfx.burst(v1.copy(p).setY(1.1), { count: 30, color: 0x1a1216, color2: 0x4a3a52, speed: 2.5, size: 0.7, life: 0.6, additive: false, radius: 0.4 }); w.vfx.burst(v1, { count: 16, color: owner.def.color, speed: 4, size: 0.12, life: 0.4 }); };
  puff(owner.pos);
  owner.rig.root.visible = false; owner.invuln = 14;
  return new Timer(9, (ww, f) => {
    if (f !== 8) return;
    const opp = ww.other(owner);
    opp.dir(v2);
    owner.pos.set(opp.pos.x - v2.x * 1.25, 0, opp.pos.z - v2.z * 1.25);
    const r = Math.hypot(owner.pos.x, owner.pos.z), lim = ww.arena.radius;
    if (r > lim) { owner.pos.x *= lim / r; owner.pos.z *= lim / r; }
    owner.facing = Math.atan2(opp.pos.x - owner.pos.x, opp.pos.z - owner.pos.z);
    owner.rig.root.visible = true; puff(owner.pos);
    ww.audio.sfx('dash', { pan: ww.pan(owner.pos.x) });
    owner.startMove('SP2', ww, STAB);
  });
}

function ravenMesh(): THREE.Group {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0x08060a, roughness: 0.5 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), mat); body.scale.set(0.7, 0.7, 1.7); g.add(body);
  for (const s of [1, -1]) { const wing = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 3), mat); wing.scale.z = 0.15; wing.rotation.z = s * 1.57; wing.position.x = s * 0.3; wing.name = 'wing'; g.add(wing); }
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), hot(0xff1020, 4)); eye.position.set(0, 0.05, 0.2); g.add(eye);
  return g;
}

function raven(w: World, owner: Fighter, from?: THREE.Vector3, dmg = 60): Entity {
  const m = ravenMesh();
  const pos = from ?? muzzle(owner, new THREE.Vector3(), 0.6, 1.6);
  const vel = w.other(owner).center(new THREE.Vector3()).sub(pos).normalize().multiplyScalar(10.5);
  if (!from) vel.y += 2.5;
  return new Shot(w, owner, m, pos, vel, { spec: spec(dmg, { hitstun: 24, color: 0xff3848, sfx: 'caw' }), radius: 0.3, life: 110, homing: 0.07,
    trail: (ww, p, f) => { m.children.forEach((c) => { if (c.name === 'wing') c.rotation.y = Math.sin(f * 0.8) * 0.7 * Math.sign(c.position.x); }); if (f % 3 === 0) ww.vfx.burst(p, { count: 1, color: 0x0a0808, speed: 0.5, size: 0.22, life: 0.6, additive: false, gravity: 2 }); },
    end: (ww, p) => ww.vfx.burst(p, { count: 16, color: 0x0a0808, speed: 3, size: 0.25, life: 0.8, additive: false, gravity: 3 }) });
}

function dynamite(w: World, owner: Fighter, offset = 0, flight = 0.72, dmg = 105): Entity {
  const g = new THREE.Group(), red = new THREE.MeshStandardMaterial({ color: 0xb01420, roughness: 0.7 });
  for (const x of [-0.05, 0, 0.05]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 8), red); s.position.x = x; g.add(s); }
  const opp = w.other(owner);
  const from = muzzle(owner, new THREE.Vector3(), 0.5, 1.7);
  const to = opp.pos.clone().add(owner.dir(v1).multiplyScalar(offset));
  const d = to.clone().sub(from); d.y = 0;
  const dist = Math.min(8, Math.max(1.5, d.length()));
  d.normalize();
  const g0 = 20, vel = d.multiplyScalar(dist / flight); vel.y = (g0 * flight) / 2 - from.y / flight;
  return new Shot(w, owner, g, from, vel, { spec: spec(0), radius: 0.2, life: 120, gravity: g0, inert: true, spin: new THREE.Vector3(0.3, 0, 0.2),
    trail: (ww, p) => ww.vfx.burst(p, { count: 2, color: 0xffe080, color2: 0xff6020, speed: 1.5, size: 0.1, life: 0.3, gravity: 4 }),
    end: (ww, p) => {
      ww.audio.sfx('explosion', { pan: ww.pan(p.x) }); ww.cam.shake(0.9); ww.renderer.flash(0xffa040, 0.25);
      v2.copy(p).setY(0.5);
      ww.vfx.burst(v2, { count: 70, color: 0xffe9a0, color2: 0xff4a10, speed: 11, size: 0.3, life: 0.7, drag: 3, gravity: -2 });
      ww.vfx.burst(v2, { count: 30, color: 0x2a2220, speed: 4, size: 1.1, life: 1.4, additive: false, drag: 2, gravity: -1.5 });
      ww.vfx.ring(p, 0xff8030, 3.2, 0.45); ww.vfx.light(v2, 0xff8030, 60, 0.4); ww.arena.impact(p, 1);
      blast(ww, owner, p, 1.9, spec(dmg, { launch: 6.6, heavy: true, push: 3, color: 0xff8030 }));
    } });
}

function strike(w: World, owner: Fighter, at: THREE.Vector3, dmg: number, launch = 0): void {
  v1.copy(at).setY(11); v2.copy(at).setY(0);
  for (let i = 0; i < 3; i++) w.vfx.beam(v1, v2, 0xa8e4ff, 0.22, 0.5);
  w.vfx.ring(at, 0x7fd8ff, 2, 0.35); w.vfx.light(v3.copy(at).setY(1), 0x9fdcff, 70, 0.3);
  w.audio.sfx('thunder', { pan: w.pan(at.x) }); w.cam.shake(0.7); w.renderer.flash(0xbfe8ff, 0.18); w.arena.impact(at, 0.8);
  blast(w, owner, at, 1.3, spec(dmg, { heavy: true, color: 0x9fdcff, launch: launch || undefined, hitstun: 26 }), 8);
}

function bolt(_w: World, owner: Fighter): Entity {
  return new Timer(1, (ww) => {
    const dir = owner.dir(new THREE.Vector3()), opp = ww.other(owner);
    const from = owner.rig.point('tip', new THREE.Vector3());
    const dx = opp.pos.x - owner.pos.x, dz = opp.pos.z - owner.pos.z;
    const along = dx * dir.x + dz * dir.z, side = Math.abs(dx * dir.z - dz * dir.x);
    const onLine = along > 0 && along < 9.5 && side < 0.75 && opp.height < 2.2;
    const to = onLine ? opp.center(new THREE.Vector3()) : from.clone().addScaledVector(dir, 9.5);
    for (let i = 0; i < 3; i++) ww.vfx.beam(from, to, 0xa8e4ff, 0.2, 0.22);
    ww.vfx.light(from, 0x9fdcff, 30, 0.2); ww.cam.shake(0.3);
    if (onLine) ww.hit(owner, opp, spec(82, { hitstun: 28, push: 2.2, heavy: true, color: 0x9fdcff }), to);
  });
}

function overclock(_w: World, owner: Fighter): Entity {
  return new Timer(1, (ww) => {
    owner.center(v1);
    const c = v1.clone();
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; ww.vfx.beam(c, v2.set(c.x + Math.sin(a) * 2.5, rnd(0.2, 2.4), c.z + Math.cos(a) * 2.5), 0xa8e4ff, 0.3, 0.3); }
    ww.vfx.ring(owner.pos, 0x7fd8ff, 2.8, 0.4); ww.vfx.light(c, 0x9fdcff, 60, 0.35); ww.cam.shake(0.6);
    blast(ww, owner, owner.pos, 2.4, spec(92, { launch: 7.4, heavy: true, color: 0x9fdcff, projectile: false }));
  });
}

function wireLine(w: World, color = 0xff3848): THREE.Line {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  const l = new THREE.Line(g, hot(color, 3) as unknown as THREE.LineBasicMaterial); l.frustumCulled = false; w.stage.add(l);
  return l;
}
const setLine = (l: THREE.Line, a: THREE.Vector3, b: THREE.Vector3): void => { const p = l.geometry.attributes.position as THREE.BufferAttribute; p.setXYZ(0, a.x, a.y, a.z); p.setXYZ(1, b.x, b.y, b.z); p.needsUpdate = true; };
const dropLine = (l: THREE.Line): void => { l.removeFromParent(); l.geometry.dispose(); (l.material as THREE.Material).dispose(); };

function pull(w: World, owner: Fighter): Entity {
  const lines = [wireLine(w), wireLine(w)];
  let caught = false;
  return new Timer(26, (ww, f) => {
    const opp = ww.other(owner), dir = owner.dir(v1);
    const a = owner.rig.point('handR', new THREE.Vector3()), b = owner.rig.point('handL', new THREE.Vector3());
    if (f === 0) {
      const dx = opp.pos.x - owner.pos.x, dz = opp.pos.z - owner.pos.z;
      const along = dx * dir.x + dz * dir.z, side = Math.abs(dx * dir.z - dz * dir.x);
      if (along > 0 && along < 7.5 && side < 0.8 && opp.height < 1.5) caught = ww.hit(owner, opp, spec(32, { hitstun: 40, push: 0, color: 0xff3848, sfx: 'strings' }), opp.center(v2)) === 'hit';
    }
    const end = caught ? opp.center(v2) : v2.copy(a).addScaledVector(dir, Math.min(7.5, f * 1.4));
    setLine(lines[0]!, a, end); setLine(lines[1]!, b, v3.copy(end).setY(end.y + 0.3));
    if (caught && f < 16 && opp.state === 'hitstun') {
      const tx = owner.pos.x + dir.x * 1.35, tz = owner.pos.z + dir.z * 1.35;
      opp.pos.x += (tx - opp.pos.x) * 0.25; opp.pos.z += (tz - opp.pos.z) * 0.25; opp.kvx = opp.kvz = 0;
    }
  }, () => lines.forEach(dropLine));
}

function proxy(w: World, owner: Fighter): Entity {
  const at = w.other(owner).pos.clone();
  const wood = new THREE.MeshStandardMaterial({ color: 0x2a1810, roughness: 0.8 });
  const hands = [1, -1].map((s) => { const h = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.5, 1.1), wood); h.castShadow = true; h.userData.s = s; w.stage.add(h); return h; });
  const lines = hands.map(() => wireLine(w));
  const side = owner.dir(new THREE.Vector3()).applyAxisAngle(UP, Math.PI / 2);
  return new Timer(50, (ww, f) => {
    const open = f < 24 ? 2.4 : f < 28 ? 2.4 - ((f - 24) / 4) * 2.25 : 0.15 + ((f - 28) / 22) * 1.2;
    const y = f < 24 ? -0.8 + (f / 24) * 1.7 : 0.9 - Math.max(0, f - 34) * 0.12;
    hands.forEach((h, i) => {
      h.position.copy(at).addScaledVector(side, (h.userData.s as number) * open).setY(y);
      h.lookAt(v1.copy(at).setY(y));
      setLine(lines[i]!, h.position, v2.copy(h.position).setY(12));
    });
    if (f < 24 && f % 6 === 0) ww.vfx.ring(at, 0xff3848, 1.4, 0.25);
    if (f === 28) {
      ww.audio.sfx('stamp', { pan: ww.pan(at.x) }); ww.cam.shake(0.7); ww.vfx.hit(v1.copy(at).setY(1.1), 1, 0xff3848);
      blast(ww, owner, at, 1.25, spec(104, { knockdown: true, launch: 4, heavy: true, color: 0xff3848, projectile: false }));
    }
  }, () => { hands.forEach((h) => { h.removeFromParent(); h.geometry.dispose(); }); wood.dispose(); lines.forEach(dropLine); });
}

// ───────────────────────── ultimates ─────────────────────────

function ultCrowe(_w: World, owner: Fighter): Entity {
  return new Timer(66, (ww, f) => {
    const opp = ww.other(owner);
    if (f % 2 === 0) {
      const p = new THREE.Vector3(opp.pos.x + rnd(-1.4, 1.4), 9 + rnd(2), opp.pos.z + rnd(-1.4, 1.4));
      ww.spawn(coin(ww, owner, 0, p, new THREE.Vector3(rnd(-1, 1), -16, rnd(-1, 1)), 0));
    }
    if (f % 10 === 9) {
      ww.audio.sfx('coin', { pan: ww.pan(opp.pos.x) });
      blast(ww, owner, opp.pos.clone(), 1.6, spec(f > 60 ? 90 : 42, { heavy: f > 60, launch: f > 60 ? 6 : undefined, hitstun: 20, color: 0xffd24a, push: 0.2 }), 5);
    }
  });
}

function ultThorne(w: World, owner: Fighter): Entity {
  // Step in, then a flurry the fighter's long active window animates.
  const opp = w.other(owner);
  const d = Math.hypot(opp.pos.x - owner.pos.x, opp.pos.z - owner.pos.z);
  if (d > 1.7 && d < 8) { owner.dir(v1); owner.pos.addScaledVector(v1, d - 1.5); w.vfx.dust(owner.pos, 1); }
  return new Timer(46, (ww, f) => {
    if (f % 5 !== 0) return;
    const o = ww.other(owner), dir = owner.dir(v1);
    const dx = o.pos.x - owner.pos.x, dz = o.pos.z - owner.pos.z, along = dx * dir.x + dz * dir.z;
    ww.audio.sfx('saber', { pan: ww.pan(owner.pos.x), gain: 0.6, pitch: 1.3 });
    owner.rig.point('tip', v2); ww.vfx.burst(v2, { count: 5, color: 0xc9a0ff, speed: 3, size: 0.1, life: 0.25 });
    if (along > 0 && along < 2.5 && Math.abs(dx * dir.z - dz * dir.x) < 0.9) {
      const last = f >= 45;
      ww.hit(owner, o, spec(last ? 80 : 30, { hitstun: 20, push: last ? 5 : 0.15, heavy: last, knockdown: last, color: 0xc9a0ff, projectile: false, unblockable: false }), o.center(v3));
    }
  });
}

function ultHollis(w: World, owner: Fighter): Entity {
  const opp = w.other(owner);
  const lines = [0, 1, 2, 3].map(() => wireLine(w));
  const dist = Math.hypot(opp.pos.x - owner.pos.x, opp.pos.z - owner.pos.z);
  const caught = dist < 9 && !opp.untouchable && opp.state !== 'air';
  if (caught) { opp.set('grabbed'); opp.kvx = opp.kvz = 0; w.audio.sfx('strings', { pan: w.pan(opp.pos.x) }); }
  const slam = (ww: World, dmg: number, last: boolean): void => {
    opp.height = 0; opp.set('hitstun', 1);
    ww.hit(owner, opp, { damage: dmg, hitstun: 20, blockstun: 0, push: 0, unblockable: true, heavy: true, launch: last ? 5 : undefined, color: 0xff3848, sfx: 'stamp' }, opp.center(v3));
    ww.vfx.ring(opp.pos, 0xff3848, 2.6, 0.4); ww.vfx.dust(opp.pos, 3); ww.cam.shake(1); ww.arena.impact(opp.pos, 1);
    if (!last && opp.hp > 0) { opp.set('grabbed'); opp.kvx = opp.kvz = 0; }
  };
  return new Timer(caught ? 92 : 20, (ww, f) => {
    const anchors = ['handL', 'handR', 'footL', 'footR'] as const;
    lines.forEach((l, i) => { opp.rig.point(anchors[i]!, v1); setLine(l, v1, v2.set(v1.x, 13, v1.z)); l.visible = caught; });
    if (!caught) return;
    if (opp.state === 'grabbed') {
      opp.frame = 0;
      const k = f < 38 ? f / 38 : f < 44 ? 1 - (f - 38) / 6 : f < 78 ? (f - 44) / 34 : 1 - (f - 78) / 6;
      opp.height = Math.max(0, k) * 3;
    }
    if (f === 44) slam(ww, 130, false);
    if (f === 84) slam(ww, 160, true);
  }, () => { lines.forEach(dropLine); if (opp.state === 'grabbed') { opp.height = 0; opp.set('idle'); } });
}

export function createEffect(id: EffectId, w: World, owner: Fighter): Entity {
  switch (id) {
    case 'wave': return wave(w, owner);
    case 'coins': return new Timer(1, (ww) => { for (const a of [-0.13, 0, 0.13]) ww.spawn(coin(ww, owner, a)); });
    case 'cone': return cone(w, owner, 3.3, 76);
    case 'pillar': return pillar(w, owner);
    case 'ribbon': return ribbon(w, owner);
    case 'teleport': return teleport(w, owner);
    case 'raven': return raven(w, owner);
    case 'dynamite': return dynamite(w, owner);
    case 'bolt': return bolt(w, owner);
    case 'overclock': return overclock(w, owner);
    case 'pull': return pull(w, owner);
    case 'proxy': return proxy(w, owner);
    case 'ultVane': return new Timer(31, (ww, f) => { if (f % 10 === 0) { ww.audio.sfx('saber', { pan: ww.pan(owner.pos.x) }); for (const a of f === 10 ? [-0.3, 0.3] : [-0.55, 0, 0.55]) ww.spawn(wave(ww, owner, a, 95, true)); } });
    case 'ultCrowe': return ultCrowe(w, owner);
    case 'ultRook': return cone(w, owner, 8.5, 92, 3);
    case 'ultThorne': return ultThorne(w, owner);
    case 'ultAsh': return new Timer(49, (ww, f) => { if (f % 7 === 0) { const o = ww.other(owner); const a = rnd(Math.PI * 2); ww.audio.sfx('caw', { pan: ww.pan(o.pos.x), gain: 0.7 }); ww.spawn(raven(ww, owner, new THREE.Vector3(o.pos.x + Math.sin(a) * 5, 5 + rnd(2), o.pos.z + Math.cos(a) * 5), 46)); } });
    case 'ultVega': return new Timer(31, (ww, f) => { if (f % 10 === 0) ww.spawn(dynamite(ww, owner, (f / 10 - 1.5) * 1.1, 0.6 + f * 0.012, 88)); });
    case 'ultCoil': return new Timer(51, (ww, f) => { if (f % 10 === 0) strike(ww, owner, ww.other(owner).pos.clone(), f === 50 ? 90 : 62, f === 50 ? 7 : 0); });
    case 'ultHollis': return ultHollis(w, owner);
  }
}

registerEffects(createEffect);
