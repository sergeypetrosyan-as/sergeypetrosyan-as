import * as THREE from 'three';
import { createArena } from '../arenas/index.ts';
import type { Arena, ArenaId } from '../arenas/types.ts';
import type { AudioEngine } from '../audio/types.ts';
import { ROSTER } from '../fighters/roster.ts';
import type { FighterId } from '../fighters/types.ts';
import { CameraRig } from '../render/camera.ts';
import type { Renderer } from '../render/renderer.ts';
import { Vfx } from '../render/vfx.ts';
import { Ai } from './ai.ts';
import type { AiLevel } from './ai.ts';
import './effects.ts';
import { BODY_RADIUS, Fighter } from './fighter.ts';
import type { FightStats } from './fighter.ts';
import { createFinisher } from './finishers.ts';
import type { Cinematic } from './finishers.ts';
import { NO_INTENT } from './types.ts';
import type { Entity, HitResult, HitSpec, Intent, World } from './types.ts';

export type Mode = 'arcade' | 'versus' | 'vsai' | 'training';
export type DummyMode = 'stand' | 'block' | 'cpu';

export interface MatchConfig {
  p1: FighterId; p2: FighterId; arena: ArenaId; mode: Mode;
  p2Human: boolean; aiLevel: AiLevel;
  /** Rounds needed to win. */
  rounds: number;
  /** Seconds per round; 0 = no clock. */
  timer: number;
}

export interface MatchResult {
  winner: 0 | 1;
  rounds: [number, number];
  stats: [FightStats, FightStats];
  seconds: number;
  perfect: boolean;
  finisher: boolean;
  hpLeft: number;
}

export type Phase = 'intro' | 'ready' | 'fight' | 'ko' | 'finishWindow' | 'finisher' | 'roundEnd' | 'victory' | 'done';

/** What the HUD needs to hear about; everything else it polls. */
export interface MatchEvents {
  announce(key: string, params?: Record<string, string | number>, hold?: number): void;
  introCard(player: 0 | 1 | null): void;
  callout(player: 0 | 1, key: 'counter' | 'parry' | 'armor'): void;
  combo(player: 0 | 1, hits: number, damage: number): void;
  ultimate(player: 0 | 1): void;
  finisherTitle(id: FighterId): void;
  end(result: MatchResult): void;
}

/** Screen-space input from a human: x right, y into the screen. */
export interface PadState { x: number; y: number; block: boolean; press: Intent['press'] }
export type PadReader = (player: 0 | 1) => PadState;

const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();

export class Match implements World {
  readonly fighters: [Fighter, Fighter];
  readonly vfx = new Vfx();
  readonly arena: Arena;
  readonly cam: CameraRig;
  readonly stage = new THREE.Group();
  tick = 0;
  phase: Phase = 'intro';
  phaseTick = 0;
  round = 1;
  wins: [number, number] = [0, 0];
  /** Seconds left on the round clock. */
  clock: number;
  paused = false;
  dummy: DummyMode = 'stand';
  /** Index of the fighter who may perform a finisher right now, or -1. */
  finishBy = -1;
  private entities: Entity[] = [];
  private acc = 0;
  private stop = 0;
  private freeze = 0;
  private freezeOn: Fighter | null = null;
  private timeScale = 1;
  private slowLeft = 0;
  private ai: [Ai | null, Ai | null];
  private comboDmg: [number, number] = [0, 0];
  private cine: Cinematic | null = null;
  private seconds = 0;
  private perfect = false;
  private usedFinisher = false;
  private roundWinner: 0 | 1 = 0;
  private regen = 0;
  private time = 0;
  private introStep = -1;

  constructor(readonly cfg: MatchConfig, readonly renderer: Renderer, readonly audio: AudioEngine, private pads: PadReader, private events: MatchEvents) {
    this.arena = createArena(cfg.arena);
    this.cam = new CameraRig(renderer.camera);
    this.fighters = [new Fighter(ROSTER[cfg.p1], 0), new Fighter(ROSTER[cfg.p2], 1)];
    this.ai = [null, cfg.p2Human ? null : new Ai(cfg.aiLevel)];
    this.clock = cfg.timer;
    const s = renderer.scene;
    s.add(this.arena.group, this.stage, this.vfx.group);
    for (const f of this.fighters) s.add(f.rig.root);
    s.background = this.arena.background; s.fog = this.arena.fog;
    renderer.applyLook(this.arena.look);
    renderer.gl.localClippingEnabled = true;
    audio.music(cfg.arena);
    this.place();
    if (cfg.mode === 'training') { this.phase = 'fight'; this.fighters.forEach((f) => { f.infiniteMeter = true; }); this.cam.fight(this.fighters[0].pos, this.fighters[1].pos, 0, 0); }
    else this.enter('intro');
  }

  other(f: Fighter): Fighter { return this.fighters[f.index === 0 ? 1 : 0]; }
  pan(x: number): number { tmpA.set(x, 1, 0).project(this.renderer.camera); return Math.max(-0.8, Math.min(0.8, tmpA.x)); }
  spawn(e: Entity): void { this.entities.push(e); }
  hitstop(frames: number): void { this.stop = Math.max(this.stop, frames); }
  slowmo(scale: number, seconds: number): void { this.timeScale = scale; this.slowLeft = seconds; this.audio.sfx('slowmoIn'); this.audio.timeScale(Math.max(0.5, scale)); }

  superFlash(f: Fighter): void {
    this.freeze = 46; this.freezeOn = f;
    this.events.ultimate(f.index);
    this.audio.sfx('ultimateStart'); this.audio.duck(0.5, 1.2);
    this.renderer.flash(f.def.color, 0.35); this.renderer.barsTarget = 1;
    f.dir(tmpA);
    const side = tmpB.set(tmpA.z, 0, -tmpA.x);
    const head = f.center(tmpC).add(new THREE.Vector3(0, 0.55 * f.rig.scale, 0));
    this.cam.shot(head.clone().addScaledVector(tmpA, 1.9).addScaledVector(side, 0.7).setY(head.y - 0.1), head, 30, true);
    this.cam.shot(head.clone().addScaledVector(tmpA, 1.5).addScaledVector(side, 0.5).setY(head.y - 0.05), head, 30, false, 2);
  }

  private place(): void {
    this.fighters[0].reset(-1.7, 0, Math.PI / 2);
    this.fighters[1].reset(1.7, 0, -Math.PI / 2);
    for (const e of this.entities) e.dispose();
    this.entities.length = 0;
    this.cine?.dispose(); this.cine = null;
    this.finishBy = -1; this.clock = this.cfg.timer; this.comboDmg = [0, 0];
  }

  private enter(p: Phase): void {
    this.phase = p; this.phaseTick = 0;
    const [a, b] = this.fighters, r = this.renderer;
    switch (p) {
      case 'intro': a.set('intro'); b.set('intro'); r.barsTarget = 1; r.dof = true; this.introStep = -1; break;
      case 'ready':
        a.set('idle'); b.set('idle'); r.barsTarget = 0; r.dof = false; this.events.introCard(null);
        this.events.announce('announce.round', { n: this.round }, 1.1); this.audio.sfx('roundBell');
        break;
      case 'fight': this.events.announce('announce.fight', undefined, 0.8); this.audio.sfx('fightGong'); break;
      case 'finishWindow': this.events.announce('announce.finish', undefined, 1.6); this.audio.sfx('stinger'); this.audio.duck(0.5, 3); break;
      case 'victory': {
        const w = this.fighters[this.roundWinner];
        w.set('victory'); r.barsTarget = 1; r.dof = true;
        this.cam.orbitShot(w.center(tmpA).clone().add(new THREE.Vector3(0, 0.25, 0)), 3.3, 0.15, w.facing + 0.5, 0.3, 32);
        this.events.announce('announce.wins', { name: w.def.id }, 3.2);
        this.audio.music('victory'); this.audio.sfx('voiceLaugh', { pitch: w.def.voice });
        break;
      }
      default: break;
    }
  }

  /** Skips the fighter introductions. */
  skip(): void { if (this.phase === 'intro') this.enter('ready'); }

  private intentFor(i: 0 | 1): Intent {
    const f = this.fighters[i], ai = this.ai[i];
    const fighting = this.phase === 'fight' || this.phase === 'finishWindow';
    if (ai) {
      if (this.cfg.mode === 'training') {
        if (this.dummy === 'stand') return NO_INTENT;
        if (this.dummy === 'block') return { x: 0, z: 0, block: true, press: [] };
      }
      return ai.think(f, this.other(f), fighting);
    }
    if (!fighting) return NO_INTENT;
    const pad = this.pads(i), yaw = this.cam.yawAngle;
    // Camera sits at +yaw from the look point: right = (cos, -sin), into-screen = (-sin, -cos).
    const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    return { x: rx * pad.x + fx * pad.y, z: rz * pad.x + fz * pad.y, block: pad.block, press: pad.press };
  }

  // ───────────────────────── hit resolution ─────────────────────────

  hit(att: Fighter, def: Fighter, s: HitSpec, at?: THREE.Vector3): HitResult {
    if (def.untouchable || (this.phase !== 'fight' && this.phase !== 'finishWindow')) return 'miss';
    let nx = def.pos.x - att.pos.x, nz = def.pos.z - att.pos.z;
    const d = Math.hypot(nx, nz) || 1; nx /= d; nz /= d;
    const impact = at ? tmpA.copy(at) : def.center(tmpA).addScaledVector(tmpB.set(nx, 0, nz), -0.3);
    if (!at) impact.y += def.hitHigh ? -0.15 : 0.3;
    const pan = this.pan(def.pos.x), color = s.color ?? att.def.color;

    if (s.grab) {
      if (!def.grounded || def.state === 'hitstun' || def.state === 'dazed' || def.state === 'air') return 'miss';
      def.set('grabbed'); def.kvx = def.kvz = 0;
      this.audio.sfx('grab', { pan }); this.hitstop(4);
      return 'hit';
    }

    def.dir(tmpB);
    const facing = tmpB.x * -nx + tmpB.z * -nz > 0.1;
    if ((def.state === 'block' || def.state === 'blockstun') && facing && !s.unblockable) {
      if (def.state === 'block' && def.blockAge <= 7) {
        def.stats.parries++; def.gainMeter(14); def.rig.flash(0xffffff, 0.8);
        this.audio.sfx('parry', { pan }); this.vfx.ring(impact, 0xffffff, 1.6, 0.3, true); this.vfx.hit(impact, 0.5, 0xffffff);
        this.events.callout(def.index, 'parry'); this.hitstop(9); this.cam.punch(0.6);
        if (!s.projectile) { att.set('stunned', 44); att.kvx = -nx * 3; att.kvz = -nz * 3; }
        def.set('idle');
        return 'parry';
      }
      const chip = Math.min(def.hp - 1, s.damage * 0.1);
      if (this.cfg.mode !== 'training' || chip > 0) def.hp -= Math.max(0, chip);
      def.set('blockstun', s.blockstun); def.blockAge = 99;
      def.kvx = nx * s.push * 3.4; def.kvz = nz * s.push * 3.4;
      if (!s.projectile) { att.kvx -= nx * s.push * 1.2; att.kvz -= nz * s.push * 1.2; }
      def.stats.blocks++; def.gainMeter(3); att.gainMeter(2);
      this.audio.sfx('hitBlock', { pan, gain: s.heavy ? 1 : 0.7 });
      this.vfx.burst(impact, { count: 10, color: 0xbfd0e0, speed: 4, size: 0.08, life: 0.25, gravity: 6 });
      this.hitstop(s.heavy ? 5 : 3); this.cam.shake(s.heavy ? 0.3 : 0.12);
      return 'block';
    }

    const counter = def.attacking;
    if (def.comboTaken === 0) this.comboDmg[att.index] = 0;
    const scale = Math.max(0.3, 1 - 0.1 * def.comboTaken);
    let dmg = s.damage * att.def.power * scale * (counter ? 1.2 : 1);
    const armored = def.armored && !s.unblockable;
    if (armored) dmg *= 0.6;
    const wasDazed = def.state === 'dazed';
    def.hp = Math.max(0, def.hp - dmg);
    if (this.cfg.mode === 'training' && def.hp <= 0) def.hp = 1;
    att.stats.damage += dmg; att.stats.hits++;
    if (att.gainMeter(dmg * 0.12) || def.gainMeter(dmg * 0.08)) this.audio.sfx('meterFull');
    this.comboDmg[att.index] += dmg;
    this.regen = 0;

    const power = Math.min(1, dmg / 130 + (s.heavy ? 0.35 : 0.1));
    this.audio.sfx(s.heavy ? 'hitHeavy' : 'hitLight', { pan });
    if (s.sfx) this.audio.sfx(s.sfx, { pan, gain: 0.8 });
    if (Math.random() < (s.heavy ? 0.8 : 0.35)) this.audio.sfx('voiceHurt', { pan, pitch: def.def.voice, gain: 0.7 });
    this.vfx.hit(impact, power, color, tmpB.set(nx, 0.3, nz).normalize());
    def.rig.flash(0xffffff, s.heavy ? 1 : 0.6);
    this.cam.shake(s.heavy ? 0.7 : 0.28); this.cam.punch(s.heavy ? 0.8 : 0.3);
    this.hitstop((s.heavy ? 9 : 5) + (counter ? 3 : 0));
    if (s.heavy) this.arena.impact(def.pos, power);
    if (counter) this.events.callout(att.index, 'counter');

    const lethal = def.hp <= 0;
    if (lethal) {
      const decides = this.wins[att.index] + 1 >= this.cfg.rounds;
      this.roundWinner = att.index;
      if (decides && !wasDazed && def.grounded && this.phase === 'fight') {
        def.set('dazed'); def.kvx = nx * 1.5; def.kvz = nz * 1.5;
        this.finishBy = att.index; this.enter('finishWindow');
      } else this.knockOut(def, nx, nz, Math.max(s.launch ?? 0, 5.6), s.push);
    } else if (armored) {
      this.events.callout(def.index, 'armor');
    } else {
      const launch = s.launch ?? (s.knockdown ? 3.4 : 0);
      def.takeHit(s.hitstun, nx * s.push * 4.6, nz * s.push * 4.6, launch, !def.hitHigh);
      const hits = def.comboTaken;
      att.stats.maxCombo = Math.max(att.stats.maxCombo, hits);
      if (hits >= 2) this.events.combo(att.index, hits, Math.round(this.comboDmg[att.index]));
    }
    return 'hit';
  }

  private knockOut(def: Fighter, nx: number, nz: number, launch: number, push: number): void {
    def.takeHit(60, nx * Math.max(1.2, push) * 4, nz * Math.max(1.2, push) * 4, launch, true);
    this.finishBy = -1;
    this.audio.sfx('ko'); this.audio.sfx('voiceDeath', { pitch: def.def.voice });
    this.slowmo(0.22, 1.5); this.renderer.flash(0xffffff, 0.45); this.cam.shake(1);
    this.enter('ko');
    this.events.announce('announce.ko', undefined, 1.8);
  }

  // ───────────────────────── simulation ─────────────────────────

  private step(): void {
    this.tick++; this.phaseTick++;
    const [a, b] = this.fighters;
    switch (this.phase) {
      case 'intro': {
        const step = Math.floor(this.phaseTick / 165);
        if (step > 1) { this.enter('ready'); break; }
        if (step !== this.introStep) {
          this.introStep = step;
          const f = this.fighters[step as 0 | 1];
          this.events.introCard(step as 0 | 1);
          const c = f.center(tmpA).clone().add(new THREE.Vector3(0, 0.3 * f.rig.scale, 0));
          this.cam.orbitShot(c, 2.9, 0.1, f.facing + (step ? 0.9 : -0.9), step ? -0.28 : 0.28, 30);
          this.audio.sfx('stinger', { gain: 0.7 }); this.audio.sfx('voiceGrunt', { pitch: f.def.voice, gain: 0.6 });
        }
        break;
      }
      case 'ready': if (this.phaseTick > 80) this.enter('fight'); break;
      case 'ko': {
        const loser = this.fighters[this.roundWinner === 0 ? 1 : 0];
        if (this.phaseTick > 130 && (loser.state === 'ko' || this.phaseTick > 260)) this.endRound();
        break;
      }
      case 'finishWindow': {
        const loser = this.fighters[this.finishBy === 0 ? 1 : 0];
        if (this.phaseTick > 290 && loser.state === 'dazed') { loser.dir(tmpA); this.knockOut(loser, -tmpA.x, -tmpA.z, 2.5, 0.6); }
        break;
      }
      case 'roundEnd': if (this.phaseTick > 150) { this.round++; this.place(); this.enter('ready'); } break;
      case 'victory': if (this.phaseTick > 300) this.finish(); break;
      default: break;
    }
    const fighting = this.phase === 'fight' || this.phase === 'finishWindow';
    const ia = this.intentFor(0), ib = this.intentFor(1);
    // The deciding input: a finisher instead of one more punch.
    if (this.phase === 'finishWindow' && this.finishBy >= 0) {
      const w = this.fighters[this.finishBy as 0 | 1], l = this.other(w), it = this.finishBy === 0 ? ia : ib;
      if (l.state === 'dazed' && w.actionable && it.press.some((p) => p === 'ult' || p === 'special') && w.pos.distanceTo(l.pos) < 3.2) { this.startFinisher(w, l); return; }
    }
    a.step(ia, this); b.step(ib, this);
    this.separate(a, b);
    for (let i = this.entities.length - 1; i >= 0; i--) {
      if (!this.entities[i]!.update(this)) { this.entities[i]!.dispose(); this.entities.splice(i, 1); }
    }
    if (this.phase === 'fight') {
      this.seconds += 1 / 60;
      if (this.cfg.timer > 0) { this.clock -= 1 / 60; if (this.clock <= 0) this.timeUp(); }
      if (this.cfg.mode === 'training' && ++this.regen > 110) for (const f of this.fighters) if (f.comboTaken === 0) f.hp = Math.min(f.maxHp, f.hp + f.maxHp * 0.04);
    }
    if (!fighting && this.phase !== 'ko') { a.kvx = a.kvz = b.kvx = b.kvz = 0; }
  }

  private separate(a: Fighter, b: Fighter): void {
    if (a.state === 'grabbed' || b.state === 'grabbed' || a.state === 'script' || a.height > 0.8 || b.height > 0.8) return;
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz), min = BODY_RADIUS * 2.1;
    if (d >= min) return;
    const nx = d > 0.001 ? dx / d : 1, nz = d > 0.001 ? dz / d : 0, push = (min - d) / 2;
    a.pos.x -= nx * push; a.pos.z -= nz * push; b.pos.x += nx * push; b.pos.z += nz * push;
  }

  private timeUp(): void {
    const [a, b] = this.fighters;
    this.roundWinner = a.hp / a.maxHp >= b.hp / b.maxHp ? 0 : 1;
    this.events.announce('announce.time', undefined, 1.6); this.audio.sfx('roundBell');
    const loser = this.fighters[this.roundWinner === 0 ? 1 : 0];
    loser.set('dazed');
    this.phase = 'ko'; this.phaseTick = 60;
  }

  private endRound(): void {
    const w = this.roundWinner, win = this.fighters[w];
    this.wins[w]++;
    if (win.hp >= win.maxHp) { this.perfect = true; this.events.announce('announce.perfect', undefined, 1.6); }
    if (this.wins[w] >= this.cfg.rounds) this.enter('victory');
    else { win.set('victory'); this.enter('roundEnd'); this.events.announce('announce.roundTo', { name: win.def.id }, 2); }
  }

  private startFinisher(w: Fighter, l: Fighter): void {
    this.usedFinisher = true; this.roundWinner = w.index; this.wins[w.index]++;
    this.timeScale = 1; this.slowLeft = 0; this.audio.timeScale(1);
    for (const e of this.entities) e.dispose();
    this.entities.length = 0;
    this.phase = 'finisher'; this.phaseTick = 0; this.finishBy = -1;
    this.events.announce('announce.finish', undefined, 0);
    this.cine = createFinisher(this, w, l, () => this.events.finisherTitle(w.def.id));
    this.audio.sfx('voiceLaugh', { pitch: w.def.voice, gain: 0.6 });
  }

  private finish(): void {
    if (this.phase === 'done') return;
    this.phase = 'done';
    const w = this.roundWinner, win = this.fighters[w];
    this.events.end({ winner: w, rounds: [this.wins[0], this.wins[1]], stats: [this.fighters[0].stats, this.fighters[1].stats], seconds: this.seconds, perfect: this.perfect, finisher: this.usedFinisher, hpLeft: win.hp / win.maxHp });
  }

  /** Advances the match by a real-time delta and renders nothing itself. */
  update(dt: number): void {
    if (this.paused) return;
    this.time += dt;
    const [a, b] = this.fighters;
    let scale = this.timeScale;
    if (this.slowLeft > 0) { this.slowLeft -= dt; if (this.slowLeft <= 0) { this.timeScale = 1; this.audio.sfx('slowmoOut'); this.audio.timeScale(1); } }

    if (this.phase === 'finisher' && this.cine) {
      if (!this.cine.update(dt)) { this.renderer.barsTarget = 0; this.finish(); }
      scale = 1;
    } else if (this.freeze > 0) {
      // Super flash: the world holds its breath.
      this.freeze -= dt * 60; scale = 0.04;
      if (this.freeze <= 0) { this.renderer.barsTarget = 0; this.freezeOn = null; }
    } else {
      this.acc += dt * 60 * scale;
      let guard = 0;
      while (this.acc >= 1 && guard++ < 5) {
        this.acc -= 1;
        if (this.stop > 0) { this.stop--; continue; }
        this.step();
        if (this.phase === 'finisher' || this.phase === 'done') break;
      }
      if (this.acc > 4) this.acc = 0;
      if (this.stop > 0) scale = 0.02;
    }

    const adt = dt * scale;
    a.animate(adt, this.time); b.animate(adt, this.time);
    const mid = tmpA.set((a.pos.x + b.pos.x) / 2, 1, (a.pos.z + b.pos.z) / 2);
    this.arena.update(dt * Math.max(0.2, scale), this.time, mid);
    this.arena.keyLight.target.position.set(mid.x, 0, mid.z);
    this.vfx.update(dt * Math.max(0.15, scale), this.renderer.camera);
    const cinematic = this.phase === 'intro' || this.phase === 'victory' || this.phase === 'finisher' || this.freeze > 0;
    if (!cinematic) {
      if (this.phase === 'ko') {
        const loser = this.fighters[this.roundWinner === 0 ? 1 : 0];
        this.cam.fight(a.pos, b.pos, a.height, b.height);
        if (this.phaseTick < 90) this.cam.punch(0.25 + (loser.height > 0 ? 0.2 : 0));
      } else this.cam.fight(a.pos, b.pos, a.height, b.height);
      this.renderer.dof = false;
    } else if (this.phase !== 'finisher') {
      const subject = this.freezeOn ?? this.fighters[this.phase === 'victory' ? this.roundWinner : (Math.max(0, this.introStep) as 0 | 1)];
      this.renderer.focusDistance = this.cam.distanceTo(subject.center(tmpB));
      this.renderer.dof = true;
    }
    this.cam.update(dt);
  }

  dispose(): void {
    const s = this.renderer.scene;
    this.cine?.dispose();
    for (const e of this.entities) e.dispose();
    for (const f of this.fighters) f.dispose();
    s.remove(this.arena.group, this.stage, this.vfx.group);
    this.arena.dispose();
    s.fog = null;
    this.renderer.barsTarget = 0; this.renderer.desatTarget = 0; this.renderer.dof = false;
    this.audio.timeScale(1);
  }
}
