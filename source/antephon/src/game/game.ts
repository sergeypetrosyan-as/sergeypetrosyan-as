import * as THREE from 'three';
import { audio, theme } from '../audio/engine';
import type { Voice } from '../audio/engine';
import { Input } from '../core/input';
import { fresh, forget, recall, store } from '../core/save';
import type { Checkpoint, Save } from '../core/save';
import { settings } from '../core/settings';
import { brine, Dust } from '../render/extras';
import { makeNoise, U } from '../render/materials';
import { Pipeline } from '../render/renderer';
import { UI } from '../ui/ui';
import { dress } from '../world/dress';
import { LIGHTS, sp, zoneAt } from '../world/layout';
import type { Zone } from '../world/layout';
import type { V3 } from '../world/sdf';
import { World } from '../world/world';
import { Chapters } from './chapters';
import { Level } from './level';
import { Congregation, Later, Precentor } from './others';
import { Player } from './player';
import { Scenes } from './scenes';
import { Script } from './script';
import { SoundField } from './soundfield';
import type { Make } from './soundfield';
import { DEATHS, ledgerPages, PAPERS, T } from './story';
import { Toll } from './toll';

export type Mode = 'boot' | 'title' | 'play' | 'pause' | 'read' | 'dead' | 'toll' | 'end';
const GRID: [number, number][] = [-46, -60, -74].flatMap((z) => [-14, 0, 14].map((x) => [x, z] as [number, number]));

export class Game {
  readonly pipe: Pipeline; readonly world = new World(); readonly input: Input; readonly ui: UI; readonly sound = new SoundField(); readonly script = new Script();
  player!: Player; level!: Level; toll!: Toll; flock!: Congregation; precentor!: Precentor; later!: Later; chapters!: Chapters; scenes!: Scenes; dustFx!: Dust; private pool!: ReturnType<typeof brine>;
  mode: Mode = 'boot'; cine = false; time = 0; save: Save = fresh(); private seen = new Set<string>(); private later_: { t: number; f: () => void }[] = []; private log: { t: number; p: V3 }[] = []; private logT = 0;
  zone: Zone = zoneAt(0, 0); private fogT = 0; private fogW = new Map<number, number>(); private ambT = 6; private hushT = 0; private echoT = 20; private air: Voice | null = null; dim = 1; private farCull = 0; private heartT = 0; private noPause = 0;
  god = false;

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement) {
    this.pipe = new Pipeline(canvas); U.uNoise.value = makeNoise(); this.input = new Input(canvas); this.ui = new UI(uiRoot, this.input);
    this.ui.on = {
      play: (c) => this.begin(c), resume: () => this.resume(), quit: () => this.toTitle(), again: () => this.respawn(), closeRead: () => this.closeRead(), hasSave: () => !!recall(), papers: () => this.save.papers, openPaper: (id) => { const p = PAPERS.find((q) => q.id === id)!; this.readBack = 'pause'; this.mode = 'read'; this.ui.read(p.title, p.body); }, changed: (k) => this.applySetting(k),
    };
    this.input.onEscape = () => this.escape(); this.input.onLock = (on) => { if (on || this.testing || (this.mode !== 'play' && this.mode !== 'toll') || this.time <= this.noPause) return; this.lostAt = performance.now(); if (!this.trySkip()) this.pause(); };
    window.addEventListener('resize', () => this.pipe.resize(innerWidth, innerHeight)); document.addEventListener('visibilitychange', () => { if (document.hidden && (this.mode === 'play' || this.mode === 'toll') && !this.testing) this.pause(); });
    this.pipe.resize(innerWidth, innerHeight); audio.occluded = this.world.occlusion; this.sound.on((n) => { if (settings.captions && n.kind !== 'world' && n.loud > 1 && this.mode === 'play') this.captionOf(n.what, n.kind, n.pos); });
  }
  testing = false;

  async load(progress: (k: number) => void) {
    await Promise.all([document.fonts.load('30px "IM Fell English"'), document.fonts.load('italic 30px "IM Fell English"'), document.fonts.load('30px "IM Fell English SC"')]).catch(() => undefined);
    await this.world.build((k) => progress(k * 0.6)); this.pipe.scene.add(this.world.group); await dress(this.world, (k) => progress(0.6 + k * 0.2)); this.world.finish(); progress(0.82); const breathe = () => new Promise((r) => setTimeout(r, 0)); await breathe();
    this.pipe.setQuality(settings.quality); this.pipe.autoScale = settings.auto; this.player = new Player(this); this.level = new Level(this); progress(0.86); await breathe();
    this.toll = new Toll(this); progress(0.9); await breathe(); this.flock = new Congregation(this); progress(0.94); await breathe(); this.precentor = new Precentor(this); this.later = new Later(this); this.dustFx = new Dust(this.pipe.scene);
    this.pool = brine(settings.quality === 'high' ? 768 : 448); this.pool.setQuality(settings.quality !== 'low'); this.pipe.scene.add(this.pool.mesh); this.chapters = new Chapters(this); this.scenes = new Scenes(this);
    for (const k of ['fov', 'gamma', 'balanced', 'volume'] as const) this.applySetting(k); progress(0.97); await breathe(); this.toTitle(); this.pipe.gl.compile(this.pipe.scene, this.pipe.camera); progress(1);
  }
  private applySetting(k: string) {
    if (k === 'quality') { this.pipe.setQuality(settings.quality); this.pool?.setQuality(settings.quality !== 'low'); if (this.player) { const s = this.player.lamp.shadow; s.mapSize.setScalar(this.pipe.shadowSize); s.map?.dispose(); s.map = null; } }
    if (k === 'auto') { this.pipe.autoScale = settings.auto; if (!settings.auto) this.pipe.setQuality(settings.quality); } if (k === 'fov') { this.pipe.camera.fov = settings.fov; this.pipe.camera.updateProjectionMatrix(); } if (k === 'gamma') this.pipe.look.uGamma.value = settings.gamma; if (k === 'volume') audio.setVolume(settings.volume); if (k === 'balanced' && this.zone.id !== 'dead') audio.setDeaf(settings.balanced ? 0 : 1);
  }

  // ------------------------------------------------------------ helpers the rest of the game speaks in
  think(t: string, sec?: number) { if (this.mode === 'play' || this.mode === 'toll' || this.cine) this.ui.think(t, sec); }
  once(k: string, f: () => void) { if (this.seen.has(k)) return; this.seen.add(k); f(); }
  after(sec: number, f: () => void) { this.later_.push({ t: sec, f }); }
  dust(p: V3, n: number) { this.dustFx.puff(p, n); }
  knocked(p: V3, coal: boolean) { this.dust(p, 7); this.chapters.knocked(p, coal); }
  organ() { this.chapters.organ(); }
  whereAfter(born: number, dt: number): V3 | null { let best: V3 | null = null, bd = 1.2; for (const l of this.log) { const d = Math.abs(l.t - (born + dt)); if (d < bd) { bd = d; best = l.p; } } return best; }
  makeSound(m: Make) { this.sound.emit(m); }

  // ------------------------------------------------------------ flow
  toTitle() { this.script.cancel(); this.clearWorld(); this.mode = 'title'; this.cine = true; this.input.enabled = false; this.input.unlock(); this.ui.quiet(); this.ui.card(null); this.ui.title(); this.scenes.title(); audio.duck(1); }
  toTitleQuiet() { this.clearWorld(); this.ui.hideAll(); }
  private clearWorld() {
    this.later_.length = 0; this.sound.forgetAll(); this.toll.remove(); this.precentor.hide(); this.later.hide(); this.flock.reset(false); this.chapters.reset(); this.log.length = 0; this.dim = 1; U.uBleach.value = 0; this.scenes.cage.visible = false; this.scenes.hideHands = false; this.sound.dead = false; this.ui.owed(null);
    const l = this.pipe.look; l.uFade.value = 0; l.uFadeC.value.setRGB(0, 0, 0); l.uHush.value = l.uWarp.value = l.uSalt.value = l.uBars.value = 0; l.uDof.value.set(4, 0); l.uSat.value = 1; this.pipe.exposureBias = 1; this.player.frozen = false; this.player.lampK = 1; this.player.lampOn = true; this.pipe.camera.fov = settings.fov; this.pipe.camera.updateProjectionMatrix(); audio.setDeaf(settings.balanced ? 0 : 1, 0.1); audio.setHush(0);
  }
  private begin(cont: boolean) {
    audio.start(); this.input.lock(); const s = cont ? recall() : null; if (!s) forget(); this.save = s ?? fresh(); this.seen.clear(); this.ui.hideAll(); this.script.cancel();
    audio.warm([['step_salt', 4], ['step_felt', 4], ['knock', 3], ['door', 1], ['toll_step', 4], ['toll_creak', 1], ['toll_listen', 1], ['toll_hunt', 1], ['horn_hear', 1], ['drip', 3], ['tick', 3], ['groan', 1], ['air', 1]]);
    if (s) this.spawn(); else void this.scenes.opening();
  }
  /** Everything the salt needs to put you back where it kept you. */
  spawn() {
    this.clearWorld(); const s = this.save, f = s.flags; if (!f.n1) { delete f.stopW; delete f.stopE; delete f.stopD; } this.level.apply();
    const at: Record<Checkpoint, [number, number, number, number?]> = { landing: [0, 1.5, 0], words: [0, -43.6, 0], reed: [18.4, -67, Math.PI / 2], nave: [0, -81.2, 0], office: [29.6, -107.6, -Math.PI / 2], turning: [26.6, -66, Math.PI], coil1: [sp(0.455).x, sp(0.455).z, sp(0.455).yaw, sp(0.455).y], coil2: [sp(0.99).x, sp(0.99).z, sp(0.99).yaw, sp(0.99).y], dead: [51.6, -62.4, -2.2, -6] };
    const [x, z, yaw, y] = at[s.cp]; this.player.teleport(x, z, yaw, y); this.mode = 'play'; this.cine = false; this.input.clear(); this.input.enabled = true; this.ui.hideAll(); this.ui.dot(true); this.ui.card(null); this.noPause = this.time + 1.2; this.chapters.enter(s.cp);
    this.pipe.look.uFade.value = 1; void this.script.run(async () => { await this.script.wait(1.6, (k) => (this.pipe.look.uFade.value = 1 - k)); });
  }
  checkpoint(cp: Checkpoint) { this.save.cp = cp; this.persist(); this.ui.saved(); }
  persist() { this.save.stats.returns = this.sound.returned; store(this.save); }
  pause() { if (this.mode !== 'play' && this.mode !== 'toll') return; this.wasToll = this.mode === 'toll'; this.mode = 'pause'; this.input.enabled = false; this.input.unlock(); audio.suspend(true); this.ui.quiet(); this.ui.pause(); }
  private wasToll = false; private readBack: 'play' | 'pause' = 'play'; private onRead: (() => void) | null = null;
  private resume() { this.mode = this.wasToll ? 'toll' : 'play'; this.ui.hideAll(); this.input.clear(); this.input.enabled = true; this.noPause = this.time + 0.6; audio.suspend(false); this.input.lock(); }
  /** The browser spends Esc on letting go of the mouse, so that and the key itself mean the same thing. */
  private lostAt = -1e9; private freeT = 0;
  private trySkip() { if (!this.cine || !this.script.running || this.scenes.finaleOn || this.mode === 'title') return false; this.script.skip(); return true; }
  private escape() { if (performance.now() - this.lostAt < 200 || this.ui.escape()) return; if (this.mode === 'read') this.closeRead(); else if (this.mode === 'pause') this.resume(); else if ((this.mode === 'play' || this.mode === 'toll') && !this.trySkip()) this.pause(); }
  read(id: string) { const p = PAPERS.find((q) => q.id === id)!; if (!this.save.papers.includes(id)) this.save.papers.push(id); this.openPage(p.title, p.body); }
  readLedger() { const s = this.save; const l = ledgerPages({ ...s.stats, returns: this.sound.returned, secrets: ['s1', 's2', 's3'].filter((k) => s.flags[k]).length }); this.openPage(l.title, l.body, () => this.chapters.ledgerRead()); }
  private openPage(t: string, b: string[], then: (() => void) | null = null) { audio.play('page', { inner: true, gain: 0.7 }); this.mode = 'read'; this.readBack = 'play'; this.onRead = then; this.input.enabled = false; this.noPause = this.time + 9999; this.input.unlock(); this.ui.quiet(); this.ui.read(t, b); }
  private closeRead() { if (this.mode !== 'read') return; audio.play('page', { inner: true, gain: 0.5 }); if (this.readBack === 'pause') { this.mode = 'pause'; this.ui.papers(); return; } this.mode = 'play'; this.ui.hideAll(); this.ui.dot(true); this.input.clear(); this.input.enabled = true; this.noPause = this.time + 0.6; this.input.lock(); const f = this.onRead; this.onRead = null; f?.(); }

  die(kind: 'toll' | 'pew' | 'precentor') {
    if (this.mode !== 'play' || this.cine || this.god) return; const p = this.player.pos, s = recall() ?? this.save; s.stats = { ...this.save.stats, deaths: this.save.stats.deaths + 1, returns: this.sound.returned }; s.fooled = this.save.fooled; s.papers = this.save.papers; s.niches = this.save.niches; s.echoes = [...this.save.echoes, { x: p.x, y: p.y + 1, z: p.z, kind }].slice(-4); if (s.trail.length < this.save.trail.length) s.trail = this.save.trail; store(s); this.save = s;
    void this.scenes.death(kind).then((ok) => { if (!ok) return; this.mode = 'dead'; this.input.enabled = false; this.input.unlock(); this.ui.quiet(); const d = DEATHS[kind]!, n = s.stats.deaths; this.ui.death(d.lines, d.under, `Entered: one breath, interrupted. ${n === 1 ? 'The first.' : `The ${ordinal(n)}.`} The place will keep it.`); });
  }
  private respawn() { this.input.lock(); this.save = recall() ?? this.save; this.spawn(); }

  // ------------------------------------------------------------ frame
  frame(dt: number) {
    dt = Math.min(dt, 0.05); const live = this.mode !== 'pause' && this.mode !== 'read' && this.mode !== 'boot' && this.mode !== 'dead';
    if (live) this.update(dt); this.input.flush(); if (live || this.time < 1) { this.render(dt); } else if (this.mode === 'read') this.render(0);
  }
  update(dt: number) {
    this.time += dt; U.uTime.value = this.time; this.save.stats.time += this.mode === 'play' ? dt : 0;
    for (const l of [...this.later_]) { l.t -= dt; if (l.t <= 0) { this.later_.splice(this.later_.indexOf(l), 1); l.f(); } }
    this.script.update(dt); this.sound.update(dt); this.player.update(dt); this.level.update(dt); this.toll.update(dt); if (this.mode === 'play' || this.mode === 'title') this.flock.update(dt); this.precentor.update(dt); this.later.update(dt); this.dustFx.update(dt);
    if (this.mode === 'play' && !this.cine) { this.logT -= dt; if (this.logT < 0) { this.logT = 0.25; const p = this.player.pos; this.log.push({ t: this.sound.time, p: [p.x, p.y, p.z] }); if (this.log.length > 160) this.log.shift(); } this.chapters.update(dt); this.interact(dt); this.fear(dt); } else { this.ui.prompt(null); if (this.mode !== 'toll') this.ui.dot(false); }
    if ((this.mode === 'play' && !this.cine) || this.mode === 'toll') { this.freeT = this.input.locked ? 0 : this.freeT + dt; if (this.freeT > 1.4 && !this.testing) { this.freeT = -3; this.ui.hintRaw('Click to look around'); } }
    this.atmosphere(dt); const c = this.pipe.camera, e = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion); audio.listen([c.position.x, c.position.y, c.position.z], [e.x, e.y, e.z], dt);
  }
  private interact(dt: number) {
    if (this.input.pressed('journal')) { this.pause(); this.ui.papers(); return; }
    const u = this.level.focus(), p = this.player; this.ui.dot(true); if (!u || p.covered) { this.ui.prompt(null); p.hold = 0; for (const q of this.level.uses) if (q.prog) q.prog = Math.max(0, q.prog - dt * 0.5); return; }
    this.ui.prompt(u.label, u.prog ?? 0); if (!u.hold) { if (this.input.pressed('use')) { this.ui.prompt(null); u.act(); } return; }
    if (this.input.down('use')) { if (!u.prog) this.once('stop', () => this.think(T.stop, 3)); u.prog = (u.prog ?? 0) + dt / u.hold; p.hold = 1; if (u.prog >= 1) { u.prog = 0; p.hold = 0; u.act(); } } else { p.hold = 0; u.prog = Math.max(0, (u.prog ?? 0) - dt * 0.35); }
  }
  /** Her body notices before she does. */
  private fear(dt: number) {
    let k = 0; if (this.toll.active && this.toll.state !== 'script') { const d = this.toll.dist(); k = Math.max(0, 1 - d / 11) * (this.toll.state === 'hunt' ? 1 : 0.7); } k = Math.max(k, Math.min(1, this.flock.hush / 5) * 0.8, this.precentor.active ? this.precentor.compel : 0); this.heartT -= dt * (0.75 + k * 1.1); if (this.heartT < 0) { this.heartT = 1; if (k > 0.12 || this.player.covered || this.zone.id === 'dead') audio.play('heart', { inner: true, gain: 0.1 + k * 0.42 + (this.player.covered ? 0.28 : 0) + (this.zone.id === 'dead' ? 0.16 : 0), rate: 0.95 + k * 0.25 }); }
    const l = this.pipe.look; l.uWarp.value += (Math.pow(this.precentor.compel, 1.5) - l.uWarp.value) * Math.min(1, dt * 4); l.uSat.value += (1 - k * 0.35 - l.uSat.value) * Math.min(1, dt * 2);
  }
  private atmosphere(dt: number) {
    const cam = this.pipe.camera.position, z = zoneAt(cam.x, cam.z), look = this.pipe.look; if (z !== this.zone) { this.zone = z; } audio.setRoom(z.id, z.wet, z.decay); look.uHush.value = this.player.covering * (this.mode === 'play' ? 1 : 0);
    const k = Math.min(1, dt * 1.3), F = this.pipe.fog; F.uDensity.value += (z.fog - F.uDensity.value) * k; F.uTint.value.lerp(_c.setRGB(...z.tint), k); U.uAmb.value.lerp(_c.setRGB(z.tint[0] * 0.085 * z.ambient, z.tint[1] * 0.085 * z.ambient, z.tint[2] * 0.12 * z.ambient), k); U.uBake.value += (this.dim * (0.96 + 0.04 * Math.sin(this.time * 9.3) * Math.sin(this.time * 4.1)) - U.uBake.value) * Math.min(1, dt * 5);
    // Volumetric light: the lamp, and the five lanterns that matter from here.
    this.fogT -= dt; if (this.fogT < 0) { this.fogT = 0.16; const c: V3 = [cam.x, cam.y, cam.z], s = LIGHTS.map((l, i) => ({ i, l, d: Math.hypot(l.p[0] - cam.x, l.p[1] - cam.y, l.p[2] - cam.z) })).filter((q) => q.d < 34 && q.l.kind !== 'none').map((q) => ({ ...q, s: q.l.i / (1.5 + q.d) })).sort((a, b) => b.s - a.s).slice(0, 14).filter((q) => q.d < 1.5 || this.world.los(c, q.l.p)).slice(0, 5); this.fogPick = s.map((q) => q.i); }
    for (const i of this.fogPick) if (!this.fogW.has(i)) this.fogW.set(i, 0); for (const [i, w] of this.fogW) { const n = w + ((this.fogPick.includes(i) ? 1 : 0) - w) * Math.min(1, dt * 5); if (n < 0.01 && !this.fogPick.includes(i)) this.fogW.delete(i); else this.fogW.set(i, n); }
    const top = [...this.fogW.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5); for (let q = 0; q < 6; q++) { const L = F.uL.value[q]!, C = F.uC.value[q]!; if (q === 0) { const lk = U.uLamp.value; L.set(lk.x, lk.y, lk.z, lk.w > 0.01 ? 1 : 0); C.set(1, 0.6, 0.32).multiplyScalar(lk.w * 0.75); continue; } const t = top[q - 1]; if (!t) { L.w = 0; continue; } const l = LIGHTS[t[0]]!; L.set(l.p[0], l.p[1], l.p[2], 1); C.set(...l.c).multiplyScalar(l.i * t[1] * U.uBake.value * 0.62); }
    this.farCull -= dt; if (this.farCull < 0) { this.farCull = 0.25; this.world.cull(this.pipe.camera.position, z.id === 'nave' || this.mode === 'title' ? 46 : z.id === 'landing' && cam.y > 3 ? 40 : 34); } this.pool.mesh.visible = cam.z < -77 && cam.x < 24;
    // The house makes its own sounds, and sometimes stops.
    if (this.mode === 'boot' || !audio.running) return; if (!this.air) this.air = audio.play('air', { loop: true, gain: 0.32, wet: 0, inner: false }); const deadAir = z.id === 'dead'; this.hushT -= dt; this.air.setGain(deadAir || this.hushT > 0 ? 0 : 1, deadAir ? 0.8 : 1.6); if (deadAir || this.mode === 'end' || this.mode === 'dead') return;
    this.ambT -= dt; if (this.ambT < 0) { this.ambT = 5 + Math.random() * 11; if (Math.random() < 0.13) { this.hushT = 9 + Math.random() * 6; this.ambT = this.hushT + 1; return; } const a = Math.random() * 6.28, r = 7 + Math.random() * 13, p: V3 = [cam.x + Math.cos(a) * r, cam.y + 1, cam.z + Math.sin(a) * r], q = Math.random(); if (q < 0.4) audio.play('drip', { pos: p, gain: 0.35, variants: 3, wet: 1.3 }); else if (q < 0.66) audio.play('tick', { pos: p, gain: 0.32, variants: 3, wet: 1 }); else if (q < 0.82) audio.play('groan', { pos: p, gain: 0.7, wet: 1, ref: 5 }); else if (q < 0.92 || this.mode === 'title') { const g = 0.24; for (const t of [0, 0.42, 0.84, 1.9, 2.95, 3.37]) audio.play('knock', { pos: p, gain: g, delay: t, lowpass: 700, wet: 1.4, variants: 3 }); } else { const y = this.player.yaw + Math.PI / 2; audio.play('whisper', { pos: [cam.x - Math.sin(y) * 0.7, cam.y, cam.z - Math.cos(y) * 0.7], gain: 0.7, variants: 6, wet: 0.2 }); } }
    if (this.mode === 'play' && this.save.echoes.length) { this.echoT -= dt; if (this.echoT < 0) { this.echoT = 26 + Math.random() * 14; const e = this.save.echoes.filter((q) => Math.hypot(q.x - cam.x, q.z - cam.z) < 30); const q = e[(Math.random() * e.length) | 0]; if (q) this.sound.emit({ what: 'death', snd: 'bell_over', pos: [q.x, q.y, q.z], loud: 17, gain: 0.7 }, 'echo'); } }
  }
  private fogPick: number[] = [];
  render(dt: number) { this.pipe.hands.visible = this.mode !== 'title' && !this.scenes.hideHands && this.mode !== 'toll'; this.pipe.render(dt); }
  private captionOf(what: string, kind: string, p: V3) { const c = this.pipe.camera, dx = p[0] - c.position.x, dz = p[2] - c.position.z, d = Math.hypot(dx, dz); if (kind === 'live' && what === 'step') return; const s = Math.cos(this.player.yaw) * dx - Math.sin(this.player.yaw) * dz, side = d < 1.5 ? 'here' : Math.abs(s) < d * 0.35 ? (-Math.sin(this.player.yaw) * dx - Math.cos(this.player.yaw) * dz > 0 ? 'ahead' : 'behind') : s < 0 ? 'left' : 'right'; const n = { step: 'footstep', knock: 'knock', fall: 'salt falling', voice: 'voice', later: 'footstep', stop: 'reed', death: 'a bell coming down', organ: 'organ' }[what] ?? what; this.ui.caption(`${n}, ${{ live: 'yours', return: 'returned', ante: 'owed', echo: 'kept', world: '' }[kind]}, ${side}`); }
  get grid() { return GRID; }
  themes = theme;
}
const _c = new THREE.Color();
const ordinal = (n: number) => { const w = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth']; return w[n] ?? `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`; };
