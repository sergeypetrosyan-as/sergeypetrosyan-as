import * as THREE from 'three';
import { audio } from '../audio/engine';
import { settings } from '../core/settings';
import { Kit, M } from '../render/kit';
import { makeMaterial, U } from '../render/materials';
import { fist } from '../render/sculpt';
import type { V3 } from '../world/sdf';
import { FALL, inBooth, surfaceAt } from '../world/layout';
import type { Game } from './game';

const EYE = 1.6, LOW = 0.95;
export class Player {
  readonly pos = new THREE.Vector3(0, 0, 0); yaw = 0; pitch = 0; eye = EYE; vel = new THREE.Vector3();
  covering = 0; crouch = false; lampOn = true; knockT = 9; private struck = true; private stride = 0; private bobT = 0; private still = 0;
  /** Set by the Precentor: a hand on the back of the neck. */
  pull = { yaw: 0, k: 0, walk: 0 };
  frozen = false; hold = 0;
  readonly lamp = new THREE.SpotLight(0xffcf9e, 0, 26, 0.92, 1, 1.5); readonly fill = new THREE.PointLight(0xffa066, 0, 5, 1.8);
  private hands: THREE.Group; private left = new THREE.Group(); private right = new THREE.Group(); private cupL: THREE.Mesh; private cupR: THREE.Mesh; private mat = makeMaterial('prop', { dynamic: true }); private hl = new THREE.PointLight(0xffd0a0, 1, 3, 1.4); private flame: THREE.Mesh;
  private flick = 1; private swayX = 0; private swayY = 0; private trauma = 0; lampK = 1;

  constructor(private g: Game) {
    const s = g.pipe.scene; this.lamp.castShadow = true; this.lamp.shadow.mapSize.setScalar(g.pipe.shadowSize); this.lamp.shadow.camera.near = 0.25; this.lamp.shadow.camera.far = 24; this.lamp.shadow.bias = -0.0012; this.lamp.shadow.normalBias = 0.035; this.lamp.shadow.radius = 3;
    s.add(this.lamp, this.lamp.target, this.fill);
    this.hands = new THREE.Group(); g.pipe.hands.add(this.hands, this.hl, new THREE.AmbientLight(0x4a4444, 0.6));
    const f = fist(), glove = this.mat;
    const L = new THREE.Mesh(f, glove); L.scale.set(-1, 1, 1);
    const k = new Kit(); // a sounder's carbide lamp
    k.ring(0, -0.045, 0, 0.055, 0.004, M.iron, 0, 0); k.lathe([[0.001, 0], [0.05, -0.004], [0.056, -0.02], [0.03, -0.034], [0.028, -0.05], [0.052, -0.062], [0.054, -0.13], [0.05, -0.142], [0.001, -0.144]], M.brass, 0, -0.1, 0, 0, 0, 0, 22);
    k.lathe([[0.012, 0], [0.03, 0.008], [0.056, 0.03], [0.06, 0.036], [0.055, 0.032], [0.02, 0.008]], M.brassBright, 0, -0.192, -0.05, -Math.PI / 2, 0, 0, 24); k.cyl(0.03, -0.09, 0, 0.009, 0.006, 0.03, M.brassBright, 8);
    const lm = new THREE.Mesh(k.build(), glove); this.flame = new THREE.Mesh(new Kit().ball(0, -0.192, -0.066, 0.0075, M.flame, 1.6, 8).build(), glove); this.left.add(L, lm, this.flame); (L as THREE.Object3D).rotation.y = 0.15;
    const h = new Kit(); h.cyl(0.02, 0, 0, 0.0105, 0.013, 0.36, M.oak, 10, 0, Math.PI / 2); h.cyl(0.2, 0, 0, 0.019, 0.019, 0.085, M.iron, 8, Math.PI / 2); h.cyl(0.2, 0, -0.045, 0.024, 0.021, 0.02, M.brassBright, 10, Math.PI / 2); h.cyl(0.2, 0, 0.05, 0.018, 0.004, 0.03, M.iron, 8, Math.PI / 2);
    this.right.add(new THREE.Mesh(f, glove), new THREE.Mesh(h.build(), glove));
    this.cupL = new THREE.Mesh(f, glove); this.cupR = new THREE.Mesh(f, glove); this.cupL.scale.set(-1.5, 1.5, 1.5); this.cupR.scale.setScalar(1.5); this.hands.add(this.left, this.right, this.cupL, this.cupR);
  }
  get forward(): THREE.Vector3 { return new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch)); }
  get head(): V3 { return [this.pos.x, this.pos.y + this.eye, this.pos.z]; }
  get covered() { return this.covering > 0.6; }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  shake(k: number) { this.trauma = Math.min(1, this.trauma + k * Math.min(1, settings.bob)); }
  teleport(x: number, z: number, yaw: number, y?: number) { this.pos.set(x, 0, z); this.pos.y = this.g.world.floor(x, (y ?? 0) + 1.2, z); this.yaw = yaw; this.pitch = 0; this.vel.set(0, 0, 0); this.pull.k = this.pull.walk = 0; this.covering = 0; this.hold = 0; this.eye = EYE; this.crouch = false; }

  update(dt: number) {
    const g = this.g, i = g.input, act = g.mode === 'play' && !this.frozen;
    if (act) { const s = 0.0021 * settings.sens; this.yaw -= i.mx * s; this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - i.my * s * (settings.invert ? -1 : 1))); this.swayX += (i.mx * 0.0004 - this.swayX) * Math.min(1, dt * 9); this.swayY += (i.my * 0.0004 - this.swayY) * Math.min(1, dt * 9); }
    const cover = act && i.down('cover') ? 1 : 0; this.covering += (cover - this.covering) * Math.min(1, dt * 11); audio.setHush(this.covered ? 1 : 0);
    if (this.pull.k > 0.001 && act) { const d = Math.atan2(Math.sin(this.pull.yaw - this.yaw), Math.cos(this.pull.yaw - this.yaw)); this.yaw += d * Math.min(1, dt * this.pull.k * 2.6); this.pitch += (0.04 - this.pitch) * dt * this.pull.k; }
    // Walking
    this.crouch = act && i.down('crouch'); const run = act && i.down('run') && !this.crouch && !cover;
    let ix = 0, iz = 0; if (act) { ix = +i.down('right') - +i.down('left'); iz = +i.down('back') - +i.down('forward'); }
    const l = Math.hypot(ix, iz) || 1; let sp = this.crouch ? 1.25 : run ? 4.3 : 2.3; if (cover) sp *= 0.62; if (this.hold > 0) sp *= 0; const surf = surfaceAt(this.pos.x, this.pos.y, this.pos.z); if (surf === 'brine') sp *= 0.74;
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw); let wx = ((ix * c + iz * s) / l) * sp, wz = ((-ix * s + iz * c) / l) * sp;
    if (this.pull.walk > 0 && act) { const k = this.pull.walk; wx = wx * (1 - k) - Math.sin(this.pull.yaw) * 1.7 * k; wz = wz * (1 - k) - Math.cos(this.pull.yaw) * 1.7 * k; }
    const a = Math.min(1, dt * (sp ? 9 : 12)); this.vel.x += (wx - this.vel.x) * a; this.vel.z += (wz - this.vel.z) * a;
    const ox = this.pos.x, oz = this.pos.z; this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt; if (g.mode === 'play' && !g.cine) g.world.collide(this.pos, 0.27);
    if (g.mode === 'play' && !g.cine) { const fy = g.world.floor(this.pos.x, this.pos.y + 0.9, this.pos.z); this.pos.y += (fy - this.pos.y) * Math.min(1, dt * 14); }
    const moved = Math.hypot(this.pos.x - ox, this.pos.z - oz), v = moved / Math.max(dt, 1e-4);
    this.eye += ((this.crouch ? LOW : EYE) - this.eye) * Math.min(1, dt * 7);
    if (v > 0.35 && act) {
      this.still = 0; this.stride += moved; this.bobT += moved * (this.crouch ? 2.9 : 2.2); const len = this.crouch ? 0.62 : run ? 1.05 : 0.76;
      if (this.stride > len) { this.stride = 0; this.step(run, surf); }
    } else { this.still += dt; this.stride = Math.max(0, this.stride - dt * 0.4); }
    // Hammer
    this.knockT += dt;
    if (act && i.pressed('knock') && this.knockT > 0.34 && !this.covered && this.hold <= 0) { this.knockT = 0; this.struck = false; }
    if (!this.struck && this.knockT > 0.105) { this.struck = true; this.strike(); }
    if (act && i.pressed('lamp')) { this.lampOn = !this.lampOn; audio.play('latch', { gain: 0.35, wet: 0.3, rate: 1.3 }); }
    this.view(dt);
  }
  private step(run: boolean, surf: ReturnType<typeof surfaceAt>) {
    const g = this.g, loud0 = this.crouch ? 1.3 : run ? 15 : 5.5, m = { salt: 1, felt: 0.3, brine: 1.7, dead: 0 }[surf]; let loud = loud0 * m; if (inBooth(this.pos.x, this.pos.z)) loud = 0;
    g.save.stats.steps++; g.sound.emit({ what: 'step', snd: { salt: 'step_salt', felt: 'step_felt', brine: 'step_brine', dead: 'step_dead' }[surf], pos: [this.pos.x, this.pos.y + 0.03, this.pos.z], loud, variants: 4, gain: (this.crouch ? 0.16 : run ? 0.6 : 0.36) * (surf === 'brine' ? 1.2 : 1), wave: loud > 1 ? loud * 0.62 : 0 });
  }
  /** One verb. Sonar, key, lure, shield, payment. */
  private strike() {
    const g = this.g, o = this.head, f = this.forward, d = g.world.cast(o, [f.x, f.y, f.z], 2.1); let p: V3;
    const solid = g.level.solidHit(o, [f.x, f.y, f.z], 2.1), t = Math.min(d, solid);
    if (t < Infinity) p = [o[0] + f.x * (t - 0.05), o[1] + f.y * (t - 0.05), o[2] + f.z * (t - 0.05)]; else p = [this.pos.x + f.x * 0.6, this.pos.y + 0.06, this.pos.z + f.z * 0.6];
    this.shake(0.12); g.save.stats.knocks++; const dead = surfaceAt(this.pos.x, this.pos.y, this.pos.z) === 'dead', coal = dead && Math.hypot(p[0] - FALL[0], p[2] - FALL[2]) < 2.2;
    const hollow = g.level.struckHollow(p); g.sound.emit({ what: 'knock', snd: coal ? 'knock_coal' : hollow ? 'knock_hollow' : 'knock', pos: p, loud: inBooth(this.pos.x, this.pos.z) ? 0 : 23, variants: 3, gain: 0.85 });
    g.knocked(p, coal);
  }
  breathLoud(): number { if (inBooth(this.pos.x, this.pos.z)) return 0; return (this.still > 0.6 ? (this.crouch ? 0.75 : 1.7) : this.crouch ? 1.3 : 2.4) * (surfaceAt(this.pos.x, this.pos.y, this.pos.z) === 'dead' ? 0 : 1); }

  private view(dt: number) {
    const g = this.g, cam = g.pipe.camera, t = g.time, bob = settings.bob * Math.min(1, this.speed / 2.3) * (this.crouch ? 0.6 : 1);
    this.trauma = Math.max(0, this.trauma - dt * 1.5); const tr = this.trauma * this.trauma;
    if (!g.cine) {
      cam.position.set(this.pos.x + Math.cos(this.yaw) * Math.sin(this.bobT) * 0.022 * bob, this.pos.y + this.eye + Math.abs(Math.cos(this.bobT)) * 0.045 * bob + Math.sin(t * 1.15) * 0.006, this.pos.z - Math.sin(this.yaw) * Math.sin(this.bobT) * 0.022 * bob);
      cam.rotation.set(this.pitch + tr * 0.05 * Math.sin(t * 41), this.yaw + tr * 0.05 * Math.sin(t * 37), Math.sin(this.bobT) * 0.004 * bob + tr * 0.06 * Math.sin(t * 33), 'YXZ');
    }
    // Lamp
    this.flick += ((0.86 + 0.2 * Math.sin(t * 11.3) * Math.sin(t * 7.1) + 0.12 * (Math.random() - 0.5)) - this.flick) * Math.min(1, dt * 14);
    const on = (this.lampOn ? 1 : 0) * this.lampK, cv = this.covering, L = on * this.flick, m = cam.matrixWorld; cam.updateMatrixWorld();
    const lp = new THREE.Vector3(-0.3 - cv * 0.1, -0.3 - cv * 0.5, -0.32).applyMatrix4(m); this.lamp.position.copy(lp); this.lamp.target.position.copy(new THREE.Vector3(-0.1, -0.16 - cv * 1.8, -4).applyMatrix4(m)); this.lamp.target.updateMatrixWorld();
    this.lamp.intensity = 17 * L * (1 - cv * 0.55); this.fill.position.copy(lp); this.fill.intensity = 0.8 * L; this.lamp.visible = this.fill.visible = L > 0.01; U.uLamp.value.set(lp.x, lp.y, lp.z, L * 0.55);
    // Hands
    const k = this.knockT < 0.1 ? this.knockT / 0.1 : Math.max(0, 1 - (this.knockT - 0.105) / 0.26), sw = this.knockT < 0.1 ? k * k : k, bx = Math.sin(this.bobT) * 0.011 * bob, by = Math.abs(Math.cos(this.bobT)) * 0.012 * bob, W = Math.min(1, cam.aspect / 1.6);
    this.left.position.set(-0.33 * W - this.swayX - cv * 0.18 + bx, -0.165 + this.swayY - cv * 0.42 - by + Math.sin(t * 1.15) * 0.003 - (1 - this.lampK) * 0.4, -0.62); this.left.rotation.set(0.12 + Math.sin(this.bobT) * 0.05 * bob, 0.12, 0.05 + this.swayX * 3);
    this.right.position.set(0.33 * W - this.swayX - sw * 0.12 + bx + cv * 0.12, -0.275 + this.swayY - cv * 0.36 - by + sw * 0.1 - this.hold * 0.03, -0.5 - sw * 0.17); this.right.rotation.set(-0.2 - sw * 1.0, 0.35 + sw * 0.35, 1.25 - sw * 0.35, 'YXZ');
    for (const [q, sgn] of [[this.cupL, -1], [this.cupR, 1]] as const) { q.visible = cv > 0.02; q.position.set(sgn * (0.42 * W + (1 - cv) * 0.35), -0.05 - (1 - cv) * 0.4, -0.42); q.rotation.set(1.15, sgn * 0.5, sgn * 0.25); }
    this.flame.visible = L > 0.01; this.flame.scale.setScalar(0.8 + this.flick * 0.5); this.hl.position.set(-0.12, 0.1, -0.2); this.hl.intensity = 0.95 * L; g.world.lightAt(cam.position.x, cam.position.y, cam.position.z, this.mat.u.uDyn.value);
  }
}
