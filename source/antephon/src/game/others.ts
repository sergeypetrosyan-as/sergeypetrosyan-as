import * as THREE from 'three';
import { audio } from '../audio/engine';
import type { Voice } from '../audio/engine';
import { settings } from '../core/settings';
import { Kit, M } from '../render/kit';
import { makeMaterial } from '../render/materials';
import { congregant, maud, precentorRobe, throat } from '../render/sculpt';
import type { Pose } from '../render/sculpt';
import type { V3 } from '../world/sdf';
import type { Collider } from '../world/world';
import type { Game } from './game';
import { T } from './story';

// ================================================================ The Congregation
interface Member { m: THREE.Mesh; home: V3; hy: number; x: number; z: number; yaw: number; pose: Pose; mat: ReturnType<typeof makeMaterial>; col: Collider; wait: number; quiet: number; path: [number, number][]; far: number; lit: number; awake: boolean }
/** They keep still for sound, and come forward in silence, and they do not mind being watched. */
export class Congregation {
  list: Member[] = []; private geo: Record<Pose, THREE.BufferGeometry>; private lastLoud = 0; active = false; moved = 0; hush = 0;
  constructor(private g: Game) {
    this.geo = { kneel: congregant('kneel'), ears: congregant('ears'), reach: congregant('reach'), bow: congregant('bow') };
    const at: [number, number, Pose][] = [];
    for (let r = 0; r < 4; r++) for (const s of [-1, 1]) for (const q of [-1.3, 0.1, 1.4]) if ((r * 3 + s + Math.round(q)) % 4 !== 0) at.push([s * 5.4 + q, -82.55 - r * 2.05, (['kneel', 'bow', 'ears'] as const)[(r + Math.round(q) + 4) % 3]!]);
    for (const [x, z, p] of [[-11.8, -92, 'kneel'], [-12.6, -96.5, 'bow'], [-8, -104.5, 'ears'], [-11.6, -112.5, 'kneel'], [11.7, -87, 'bow'], [12.4, -92.6, 'kneel'], [10.8, -103.5, 'ears'], [8.2, -112.6, 'kneel'], [-5.5, -115.6, 'bow'], [5.8, -115.2, 'ears']] as const) at.push([x, z, p]);
    for (const [x, z, pose] of at) { const mat = makeMaterial('body', { dynamic: true }), m = new THREE.Mesh(this.geo[pose], mat); m.castShadow = m.receiveShadow = true; g.pipe.scene.add(m); const hy = Math.atan2(-(0 - x) * 0.3, -(-117 - z)) + Math.sin(x * 5 + z) * 0.12; this.list.push({ m, home: [x, 0, z], hy, x, z, yaw: hy, pose, mat, col: g.world.addCircle(x, z, 0.27), wait: 0, quiet: 0, path: [], far: 0, lit: 0, awake: false }); }
    g.sound.on((n) => { if (n.loud >= 3 && n.kind !== 'ante' && n.pos[2] < -78 && n.pos[0] < 17) this.lastLoud = Math.max(this.lastLoud, g.sound.time + Math.min(2.6, 1.25 + n.loud * 0.055)); }); this.reset(false);
  }
  reset(active: boolean) { this.active = active; this.moved = 0; this.lastLoud = this.g.sound.time + 4; for (const c of this.list) { [c.x, , c.z] = c.home; c.yaw = c.hy; c.wait = 0; c.path = []; c.awake = false; c.lit = 0; this.put(c); } }
  private put(c: Member) { const y = this.g.world.floor(c.x, 1.3, c.z); c.m.position.set(c.x, y, c.z); c.m.rotation.y = c.yaw; c.col.x = c.x; c.col.z = c.z; c.m.geometry = this.geo[c.pose]; }
  update(dt: number) {
    const g = this.g, p = g.player.pos, near = p.z < -70 && p.x < 26; for (const c of this.list) c.m.visible = near; if (!near) return;
    const t = g.sound.time; this.hush = this.active && g.mode === 'play' && !g.cine && g.level.inNave() ? Math.max(0, t - this.lastLoud) : 0; const sp = settings.mercy === 'merciful' ? 0.7 : 1;
    for (const c of this.list) {
      c.lit -= dt; if (c.lit < 0) { c.lit = 1.5 + Math.random(); g.world.lightAt(c.x, 1.2, c.z, c.mat.u.uDyn.value); }
      if (this.hush <= 0) { c.wait = 0.5 + Math.random() * 0.5; continue; }
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz); if (d < 0.86) { g.die('pew'); return; }
      const reach = 6 + this.hush * 3.4; if (d > reach && !c.awake) continue; c.wait -= dt; if (c.wait > 0) continue;
      // One grinding step at a time, and a different attitude after each.
      if (!c.awake) { c.awake = true; g.once('naveMove', () => g.think(T.naveMove, 5)); } c.wait = Math.max(0.3, 0.72 - this.hush * 0.05) / sp; c.far++; this.moved++;
      if (c.far % 4 === 1 || !c.path.length) c.path = g.world.path(c.x, c.z, p.x, p.z, 0.3).pts.slice(1); let q = c.path[0]; while (q && Math.hypot(q[0] - c.x, q[1] - c.z) < 0.5) { c.path.shift(); q = c.path[0]; } const tx = d < 2 || !q ? p.x : q[0], tz = d < 2 || !q ? p.z : q[1];
      const l = Math.hypot(tx - c.x, tz - c.z) || 1, st = Math.min(0.5, d - 0.78); const nx = c.x + ((tx - c.x) / l) * st, nz = c.z + ((tz - c.z) / l) * st; if (!this.list.some((o) => o !== c && Math.hypot(o.x - nx, o.z - nz) < 0.52 && Math.hypot(o.x - nx, o.z - nz) < Math.hypot(o.x - c.x, o.z - c.z))) { c.x = nx; c.z = nz; } c.yaw = Math.atan2(-dx, -dz) + (Math.random() - 0.5) * 0.2; c.pose = d < 4.5 ? 'reach' : (['ears', 'bow', 'reach'] as const)[(Math.random() * 3) | 0]!; this.put(c);
      audio.play('grind', { pos: [c.x, 0.3, c.z], gain: 0.5, variants: 4, rate: 0.8 + Math.random() * 0.4, ref: 3 }); g.sound.wave([c.x, 0.05, c.z], 1.8, 'body', 2);
    }
  }
}

// ================================================================ The Precentor
/** He needs someone else to say his word. */
export class Precentor {
  readonly group = new THREE.Group(); mat = makeMaterial('body', { dynamic: true, side: THREE.DoubleSide }); pos = new THREE.Vector3(); active = false; compel = 0; private throats: THREE.Mesh[] = []; private song: Voice | null = null; private hum: Voice | null = null; private home: V3 = [0, 0, 0]; private daze = 0; private lit = 0; private path: [number, number][] = []; private re = 0; vanish = 0; show = false;
  constructor(private g: Game) {
    const r = new THREE.Mesh(precentorRobe(), this.mat); this.group.add(r); const t = throat(); [[0, 1.02, 0, 0], [-0.1, 0.72, 0.18, 0.02], [0.1, 0.8, -0.17, -0.03], [-0.05, 0.9, 0.12, -0.12], [0.07, 0.6, -0.2, 0.12], [-0.17, 0.54, 0.4, 0.05], [0.17, 0.58, -0.42, -0.04], [0.02, 0.5, 0.02, -0.34], [0, 0.74, -0.04, 0.2]].forEach(([x, s, rz, rx], i) => { const m = new THREE.Mesh(t, this.mat); m.position.set(x!, 1.86, (i % 3) * 0.05 - 0.05); m.scale.set(0.9, s!, 0.9); m.userData = { rx, rz, i }; this.throats.push(m); this.group.add(m); });
    this.group.traverse((o) => { o.castShadow = true; o.frustumCulled = false; }); this.group.visible = false; g.pipe.scene.add(this.group);
  }
  appear(at: V3, sing: boolean) { this.home = at; this.pos.set(...at); this.pos.y = this.g.world.floor(at[0], at[1] + 1.2, at[2]); this.group.visible = true; this.show = true; this.active = sing; this.daze = sing ? 1.5 : 0; this.compel = 0; this.vanish = 0; this.lit = 0; this.path = []; }
  hide() { this.active = this.show = false; this.group.visible = false; this.compel = 0; this.song?.stop(0.4); this.hum?.stop(0.4); this.song = this.hum = null; this.g.player.pull.k = this.g.player.pull.walk = 0; }
  /** A debt paid is one fewer mouth for him. */
  recoil() { if (!this.active) return; this.daze = 6; this.compel = Math.max(0, this.compel - 0.5); audio.play('gasp', { pos: this.mouth, gain: 0.9, rate: 0.5, wet: 1.2 }); this.pos.set(...this.home); this.pos.y = this.g.world.floor(this.home[0], this.home[1] + 1.2, this.home[2]); this.path = []; }
  get mouth(): V3 { return [this.pos.x, this.pos.y + 2.4, this.pos.z]; }
  update(dt: number) {
    if (!this.show) return; const g = this.g, p = g.player, dx = p.pos.x - this.pos.x, dz = p.pos.z - this.pos.z, d = Math.hypot(dx, dz), t = g.time; this.group.position.copy(this.pos); this.group.position.y += 0.06 + Math.sin(t * 0.8) * 0.05; const want = Math.atan2(-dx, -dz); this.group.rotation.y += Math.atan2(Math.sin(want - this.group.rotation.y), Math.cos(want - this.group.rotation.y)) * Math.min(1, dt * 2);
    const singing = this.active && this.daze <= 0; for (const m of this.throats) { const u = m.userData as { rx: number; rz: number; i: number }, k = singing ? 1 : 0.35; m.rotation.set(u.rx + Math.sin(t * (1.1 + u.i * 0.13) + u.i) * 0.09 * k - 0.05, Math.sin(t * 0.6 + u.i * 2) * 0.4, u.rz + Math.cos(t * (0.9 + u.i * 0.17) + u.i * 3) * 0.08 * k); m.scale.y += ((singing ? 1 + 0.05 * Math.sin(t * 9 + u.i) : 0.92) * [1.02, 0.72, 0.8, 0.9, 0.6, 0.54, 0.58, 0.5, 0.74][u.i]! - m.scale.y) * Math.min(1, dt * 6); }
    this.lit -= dt; if (this.lit < 0) { this.lit = 0.2; g.world.lightAt(this.pos.x, this.pos.y + 1.5, this.pos.z, this.mat.u.uDyn.value); this.mat.u.uDyn.value.addScalar(0.02); }
    if (!this.active) { if (this.compel > 0) this.compel = Math.max(0, this.compel - dt); p.pull.k = p.pull.walk = this.compel; return; }
    if (!this.song) { this.song = audio.play('song', { pos: this.mouth, gain: 1, loop: true, ref: 6, wet: 1 }); this.hum = audio.play('hum', { pos: this.mouth, gain: 0.6, loop: true, ref: 7, wet: 1.2 }); }
    this.daze -= dt; this.song.setPos(this.mouth); this.hum?.setPos(this.mouth); this.song.setGain(singing ? 1 : 0.02, 0.4);
    if (g.mode !== 'play' || g.cine) return; const see = d < 24 && g.world.los(p.head, this.mouth), m = settings.mercy === 'merciful' ? 0.6 : settings.mercy === 'strict' ? 1.3 : 1;
    if (singing) {
      g.once('precentor', () => { g.think(T.precentor, 5); g.ui.hint('hintCover', 7); });
      if (p.covered) {
        // He walks when you are not listening.
        this.compel = Math.max(0, this.compel - dt * 0.65); this.re -= dt; if (this.re <= 0) { this.re = 0.7; this.path = g.world.path(this.pos.x, this.pos.z, p.pos.x, p.pos.z, 0.4).pts.slice(1); } while (this.path.length && Math.hypot(this.path[0]![0] - this.pos.x, this.path[0]![1] - this.pos.z) < 0.4) this.path.shift(); const q = this.path[0]; if (q && d > 1) { const l = Math.hypot(q[0] - this.pos.x, q[1] - this.pos.z) || 1, v = 1.15 * m * dt; this.pos.x += ((q[0] - this.pos.x) / l) * v; this.pos.z += ((q[1] - this.pos.z) / l) * v; this.pos.y = g.world.floor(this.pos.x, this.pos.y + 1.2, this.pos.z); }
      } else this.compel = Math.min(1, Math.max(0, this.compel + dt * m * (see ? 0.075 + 0.2 * Math.max(0, 1 - d / 16) : d < 12 ? 0.02 : -0.12)));
    } else this.compel = Math.max(0, this.compel - dt * 0.35);
    p.pull.yaw = Math.atan2(dx, dz); p.pull.k = p.covered ? 0 : Math.pow(this.compel, 1.4); p.pull.walk = p.covered ? 0 : Math.max(0, (this.compel - 0.55) / 0.45); if (d < 1.35 && Math.abs(p.pos.y - this.pos.y) < 1.5) g.die('precentor');
  }
}

// ================================================================ The Later
/** Whoever is a little ahead of you with a lamp. She walks the walk you walked. */
export class Later {
  readonly group = new THREE.Group(); private mat = makeMaterial('body', { dynamic: true }); private lamp = new THREE.PointLight(0xffa860, 0, 9, 1.6); private glow: THREE.Mesh; pos = new THREE.Vector3(); yaw = 0; private lit = 0; private stride = 0; on = false; lampOn = true;
  private trail: number[] = []; private t = 0; playing = false; speed = 1; silent = false; onEnd: (() => void) | null = null;
  constructor(private g: Game) { const m = new THREE.Mesh(maud(), this.mat); m.castShadow = true; this.glow = new THREE.Mesh(new Kit().ball(-0.22, 0.86, -0.36, 0.035, M.flame, 1.2, 10).cyl(-0.22, 0.78, -0.3, 0.05, 0.05, 0.14, M.brass, 10).build(), makeMaterial('prop', { dynamic: true })); this.group.add(m, this.glow, this.lamp); this.lamp.position.set(-0.22, 0.95, -0.5); this.group.visible = false; g.pipe.scene.add(this.group); }
  stand(x: number, z: number, yaw: number) { this.on = true; this.playing = false; this.pos.set(x, this.g.world.floor(x, 1.2, z), z); this.yaw = yaw; this.lampOn = true; this.lit = 0; }
  walk(trail: number[], from = 0, silent = false) { this.trail = trail; this.t = from; this.playing = true; this.on = true; this.lampOn = true; this.silent = silent; }
  hide() { this.on = this.playing = false; this.group.visible = false; this.lamp.intensity = 0; }
  update(dt: number) {
    if (!this.on) return; const g = this.g, n = this.trail.length / 3;
    if (this.playing && n > 1) { this.t += dt * 10 * this.speed; const i = Math.min(n - 1, Math.floor(this.t)), j = Math.min(n - 1, i + 1), k = this.t - i, T3 = this.trail, x = (T3[i * 3]! * (1 - k) + T3[j * 3]! * k) / 100, z = (T3[i * 3 + 1]! * (1 - k) + T3[j * 3 + 1]! * k) / 100; const mv = Math.hypot(x - this.pos.x, z - this.pos.z); if (mv < 1) this.stride += mv; this.pos.set(x, g.world.floor(x, 1.2, z), z); this.yaw = T3[i * 3 + 2]! / 100; if (this.stride > 0.8) { this.stride = 0; if (!this.silent) g.sound.emit({ what: 'later', snd: 'step_salt', pos: [x, this.pos.y, z], loud: 2, gain: 0.3, variants: 4, wave: 2.4, keep: false }, 'echo'); } if (this.t >= n - 1) { this.playing = false; this.onEnd?.(); } }
    this.group.visible = true; this.group.position.copy(this.pos); this.group.position.y += Math.abs(Math.sin((this.stride / 0.8) * Math.PI)) * 0.03; this.group.rotation.set(0, this.yaw, Math.sin((this.stride / 0.8) * Math.PI) * 0.02); const f = this.lampOn ? 0.85 + 0.15 * Math.sin(g.time * 13) * Math.sin(g.time * 7.7) : 0; this.lamp.intensity += (f * 5.5 - this.lamp.intensity) * Math.min(1, dt * 8); this.glow.visible = this.lampOn; this.lit -= dt; if (this.lit < 0) { this.lit = 0.2; g.world.lightAt(this.pos.x, this.pos.y + 1.4, this.pos.z, this.mat.u.uDyn.value); }
  }
}
