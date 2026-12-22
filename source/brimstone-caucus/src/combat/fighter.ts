import * as THREE from 'three';
import { angleDelta, clamp, smooth } from '../core/util.ts';
import { buildAnimSet } from '../fighters/anims.ts';
import type { AnimSet } from '../fighters/anims.ts';
import { JOINTS, POSE_SIZE, POS_AT, TILT_AT, mix } from '../fighters/pose.ts';
import type { JointName, Pose } from '../fighters/pose.ts';
import { Rig } from '../fighters/rig.ts';
import type { FighterDef, Move, Slot } from '../fighters/roster.ts';
import type { Action, Intent, World } from './types.ts';

export type State = 'idle' | 'walk' | 'dash' | 'attack' | 'block' | 'blockstun' | 'hitstun' | 'air' | 'down' | 'rise'
  | 'grabbing' | 'grabbed' | 'stunned' | 'dazed' | 'ko' | 'intro' | 'victory' | 'script';

const at = (j: JointName): number => JOINTS.indexOf(j) * 3;
const HPL = at('hpL'), HPR = at('hpR'), KNL = at('knL'), KNR = at('knR'), CHEST = at('chest'), SHL = at('shL'), SHR = at('shR'), HEAD = at('head');
const GRAVITY = 24;
export const BODY_RADIUS = 0.4;
const tmp = new THREE.Vector3();

export interface FightStats { damage: number; hits: number; attempts: number; maxCombo: number; parries: number; blocks: number; specials: number }

export class Fighter {
  readonly rig: Rig;
  readonly anims: AnimSet;
  readonly pos = new THREE.Vector3();
  facing = 0;
  height = 0; vy = 0;
  kvx = 0; kvz = 0;
  hp: number; meter = 0;
  state: State = 'idle';
  frame = 0;
  /** Duration of timed states (stuns, dash, knockdown). */
  dur = 0;
  slot: Slot | null = null;
  move: Move | null = null;
  connected = false;
  blockAge = 99;
  invuln = 0;
  /** Hits taken since last recovering (damage scaling) and airborne hits (juggle decay). */
  comboTaken = 0; juggle = 0;
  /** Consecutive hits this fighter has landed. */
  combo = 0; comboTimer = 0;
  hitHigh = false;
  /** Set when this fighter lost the deciding round and should stagger instead of dropping. */
  dazePending = false;
  grabVictim: Fighter | null = null;
  stats: FightStats = { damage: 0, hits: 0, attempts: 0, maxCombo: 0, parries: 0, blocks: 0, specials: 0 };
  /** Free-meter and other training toggles. */
  infiniteMeter = false;
  private buffer: { action: Action; ttl: number } | null = null;
  private dashCd = 0;
  private dashX = 0; private dashZ = 0; private dashKind: 'dashF' | 'dashB' | 'dashS' = 'dashF';
  private walkPhase = 0; private walkAmt = 0;
  private spawned = false;
  private quirkAt = 4; private quirkK = 0;
  private out: Pose = new Float32Array(POSE_SIZE);
  private scratch: Pose = new Float32Array(POSE_SIZE);
  private sway = Math.random() * 10;

  constructor(readonly def: FighterDef, readonly index: 0 | 1) {
    this.rig = new Rig(def.look);
    this.anims = buildAnimSet(def.id, def.stance);
    this.hp = def.hp;
    this.rig.snap(this.anims.stance);
  }

  get maxHp(): number { return this.def.hp; }
  get actionable(): boolean { return this.state === 'idle' || this.state === 'walk' || this.state === 'block'; }
  get grounded(): boolean { return this.height <= 0 && this.state !== 'air'; }
  get attacking(): boolean { return this.state === 'attack' && !!this.move && this.frame < this.move.startup + this.move.active; }
  get armored(): boolean { return this.attacking && !!this.move?.armor; }
  /** True while a strike cannot touch this fighter at all. */
  get untouchable(): boolean { return this.invuln > 0 || this.state === 'down' || this.state === 'rise' || this.state === 'ko' || this.state === 'script' || this.state === 'intro' || this.state === 'victory' || this.state === 'grabbed'; }
  dir(out: THREE.Vector3): THREE.Vector3 { return out.set(Math.sin(this.facing), 0, Math.cos(this.facing)); }

  reset(x: number, z: number, facing: number): void {
    this.pos.set(x, 0, z); this.facing = facing; this.height = 0; this.vy = 0; this.kvx = this.kvz = 0;
    this.hp = this.def.hp; this.set('idle'); this.comboTaken = this.juggle = this.combo = 0; this.invuln = 0;
    this.dazePending = false; this.grabVictim = null; this.buffer = null; this.move = null; this.slot = null;
    this.rig.grounded = true; this.rig.lift = 0; this.rig.root.visible = true; this.rig.setFace('neutral'); this.rig.override(null); this.rig.clip(null);
    this.rig.setWeaponVisible(true);
    this.syncRig(); this.rig.snap(this.anims.stance);
  }

  set(s: State, dur = 0): void { this.state = s; this.frame = 0; this.dur = dur; if (s !== 'attack') { this.move = null; this.slot = null; } }

  gainMeter(v: number): boolean {
    const before = this.meter;
    this.meter = clamp(this.meter + v, 0, 100);
    return before < 100 && this.meter >= 100;
  }

  startMove(slot: Slot, world: World, custom?: Move): boolean {
    const m = custom ?? this.def.moves[slot];
    const cost = m.cost ?? 0;
    if (cost > 0 && !this.infiniteMeter) { if (this.meter < cost) return false; this.meter -= cost; }
    this.set('attack'); this.slot = slot; this.move = m; this.connected = false; this.spawned = false;
    this.stats.attempts++;
    if (slot === 'SP1' || slot === 'SP2' || slot === 'ULT') this.stats.specials++;
    if (slot === 'ULT') world.superFlash(this);
    else if (m.heavy && Math.random() < 0.6) world.audio.sfx('voiceGrunt', { pitch: this.def.voice, pan: world.pan(this.pos.x), gain: 0.7 });
    return true;
  }

  /** Maps a button to the move slot it means right now. */
  private resolve(action: Action, toward: number): Slot | null {
    switch (action) {
      case 'light': return this.state === 'attack' && this.slot === 'L1' ? 'L2' : this.state === 'attack' && this.slot === 'L2' ? 'L3' : 'L1';
      case 'heavy': return toward > 0.5 ? 'FH' : toward < -0.5 ? 'BH' : 'H';
      case 'special': return toward > 0.5 && (this.meter >= 25 || this.infiniteMeter) ? 'SP2' : 'SP1';
      case 'grab': return 'GRAB';
      case 'ult': return this.meter >= 100 || this.infiniteMeter ? 'ULT' : null;
      case 'dodge': return null;
    }
  }

  step(intent: Intent, world: World): void {
    const opp = world.other(this);
    this.frame++;
    if (this.invuln > 0) this.invuln--;
    if (this.dashCd > 0) this.dashCd--;
    if (this.comboTimer > 0 && --this.comboTimer === 0) this.combo = 0;
    for (const p of intent.press) this.buffer = { action: p, ttl: 10 };
    if (this.buffer && --this.buffer.ttl < 0) this.buffer = null;

    const dx = opp.pos.x - this.pos.x, dz = opp.pos.z - this.pos.z, dist = Math.hypot(dx, dz) || 0.001;
    const want = Math.atan2(dx, dz);
    const ilen = Math.hypot(intent.x, intent.z);
    const toward = ilen > 0.3 ? (intent.x * dx + intent.z * dz) / (ilen * dist) : 0;

    switch (this.state) {
      case 'idle': case 'walk': case 'block': {
        this.facing += angleDelta(this.facing, want) * 0.3;
        if (this.comboTaken) { this.comboTaken = 0; this.juggle = 0; }
        if (this.buffer) {
          const a = this.buffer.action;
          if (a === 'dodge') { if (this.dashCd <= 0) { this.buffer = null; this.startDash(intent, ilen, dx / dist, dz / dist, world); break; } }
          else {
            const slot = this.resolve(a, toward);
            this.buffer = null;
            if (slot && this.startMove(slot, world)) break;
          }
        }
        if (intent.block) { if (this.state !== 'block') { this.set('block'); this.blockAge = 0; } else this.blockAge++; break; }
        if (this.state === 'block') this.set('idle');
        if (ilen > 0.3) {
          const f = toward > 0.3 ? 1 : toward < -0.3 ? 0.7 : 0.85;
          const sp = (this.def.speed * f) / 60;
          this.pos.x += (intent.x / ilen) * sp; this.pos.z += (intent.z / ilen) * sp;
          this.walkPhase += (toward < -0.3 ? -1 : 1) * 0.19 * (this.def.speed / 2.9);
          if (this.state !== 'walk') this.state = 'walk';
          if (Math.abs(Math.sin(this.walkPhase)) > 0.985 && this.frame % 3 === 0) world.audio.sfx('step', { pan: world.pan(this.pos.x), gain: 0.35 });
        } else if (this.state === 'walk') this.state = 'idle';
        break;
      }
      case 'dash': {
        const k = 1 - this.frame / this.dur;
        this.pos.x += this.dashX * k * 0.2; this.pos.z += this.dashZ * k * 0.2;
        if (this.frame >= this.dur) { this.set('idle'); this.dashCd = 22; }
        break;
      }
      case 'attack': this.stepAttack(world, opp, want, toward, dist); break;
      case 'blockstun': case 'hitstun': case 'stunned':
        if (this.frame >= this.dur) { this.set(intent.block ? 'block' : 'idle'); this.blockAge = 99; }
        break;
      case 'air': {
        this.height += this.vy / 60; this.vy -= GRAVITY / 60;
        if (this.height <= 0 && this.vy < 0) {
          this.height = 0; this.vy = 0; this.kvx *= 0.3; this.kvz *= 0.3;
          world.vfx.dust(this.pos, 1.6); world.audio.sfx('land', { pan: world.pan(this.pos.x) }); world.cam.shake(0.35);
          if (this.hp <= 0) this.set('ko'); else this.set('down', 38);
        }
        break;
      }
      case 'down': if (this.frame >= this.dur) this.set('rise', 22); break;
      case 'rise': if (this.frame >= this.dur) { this.set('idle'); this.invuln = 6; } break;
      case 'grabbing': {
        const v = this.grabVictim;
        if (v && v.state === 'grabbed') {
          this.dir(tmp); v.pos.set(this.pos.x + tmp.x * 0.8, 0, this.pos.z + tmp.z * 0.8); v.facing = this.facing + Math.PI;
          if (this.frame === 22) {
            v.set('hitstun', 1);
            world.hit(this, v, { damage: this.dur, hitstun: 30, blockstun: 0, push: 5, launch: 5.2, knockdown: true, heavy: true, unblockable: true, sfx: 'throw' });
            this.grabVictim = null;
          }
        }
        if (this.frame >= 46) this.set('idle');
        break;
      }
      case 'grabbed': if (this.frame > 70) this.set('idle'); break;
      case 'dazed': case 'ko': case 'intro': case 'victory': case 'script': break;
    }

    // Knock-back velocity with ground friction.
    if (this.kvx || this.kvz) {
      this.pos.x += this.kvx / 60; this.pos.z += this.kvz / 60;
      const fr = this.state === 'air' ? 0.992 : 0.86;
      this.kvx *= fr; this.kvz *= fr;
      if (Math.abs(this.kvx) + Math.abs(this.kvz) < 0.05) this.kvx = this.kvz = 0;
    }
    const r = Math.hypot(this.pos.x, this.pos.z), lim = world.arena.radius;
    if (r > lim) { this.pos.x *= lim / r; this.pos.z *= lim / r; }
  }

  private startDash(intent: Intent, ilen: number, tx: number, tz: number, world: World): void {
    // No direction held: hop back.
    let x = -tx, z = -tz;
    if (ilen > 0.3) { x = intent.x / ilen; z = intent.z / ilen; }
    const f = x * tx + z * tz;
    this.dashKind = f > 0.5 ? 'dashF' : f < -0.5 ? 'dashB' : 'dashS';
    this.dashX = x; this.dashZ = z;
    this.set('dash', 17); this.invuln = 11;
    world.audio.sfx('dash', { pan: world.pan(this.pos.x), gain: 0.6 });
    world.vfx.dust(this.pos, 0.7);
  }

  private stepAttack(world: World, opp: Fighter, want: number, toward: number, dist: number): void {
    const m = this.move!, f = this.frame, end = m.startup + m.active;
    if (f < m.startup) this.facing += angleDelta(this.facing, want) * 0.14;
    if (m.lunge && f > m.startup * 0.4 && f <= end) {
      const step = m.lunge / (end - m.startup * 0.4);
      // Do not run through the opponent.
      if (dist > 0.95 || m.effect === 'teleport') { this.dir(tmp); this.pos.x += tmp.x * step; this.pos.z += tmp.z * step; }
    }
    if (f === m.startup) {
      world.audio.sfx(m.sfx ?? 'whooshLight', { pan: world.pan(this.pos.x) });
      if (m.effect && !this.spawned) { this.spawned = true; world.spawn(createEffectFor(m.effect, world, this)); }
    }
    if (m.melee !== false && f >= m.startup && f < end && !this.connected) {
      this.dir(tmp);
      const dx = opp.pos.x - this.pos.x, dz = opp.pos.z - this.pos.z;
      const along = dx * tmp.x + dz * tmp.z, side = Math.abs(dx * tmp.z - dz * tmp.x);
      const reach = m.range + BODY_RADIUS * 0.5;
      if (along > -0.2 && along <= reach && side <= m.arc + BODY_RADIUS * 0.6 && opp.height < 2.3) {
        const res = world.hit(this, opp, m);
        if (res !== 'miss') this.connected = true;
        if (res === 'hit' && m.grab) { this.set('grabbing', m.damage * this.def.power); this.grabVictim = opp; return; }
      }
    }
    // Cancels: only after the move has touched the opponent.
    if (this.connected && this.buffer && f >= m.startup + 1 && f <= end + 9 && m.cancel) {
      const slot = this.resolve(this.buffer.action, toward);
      if (slot && m.cancel.includes(slot)) { this.buffer = null; if (this.startMove(slot, world)) return; }
    }
    if (f >= end + m.recovery) this.set('idle');
  }

  /** Called by the world when a blow lands clean. */
  takeHit(hitstun: number, px: number, pz: number, launch: number, high: boolean): void {
    this.kvx = px; this.kvz = pz; this.hitHigh = high; this.comboTaken++;
    this.grabVictim = null;
    if (launch > 0 || this.state === 'air' || this.height > 0) {
      const decay = Math.max(0.35, 1 - this.juggle * 0.17);
      this.vy = (launch > 0 ? launch : 4.6) * decay; this.juggle++;
      this.height = Math.max(this.height, 0.02);
      this.set('air');
    } else this.set('hitstun', hitstun);
  }

  /** World position of the centre of mass, for effects and camera. */
  center(out: THREE.Vector3): THREE.Vector3 { return out.set(this.pos.x, 1.05 * this.rig.scale + this.height, this.pos.z); }

  syncRig(): void {
    this.rig.root.position.set(this.pos.x, 0, this.pos.z);
    this.rig.root.rotation.y = this.facing;
    this.rig.lift = this.height;
  }

  /** Chooses the pose for the current state and advances the rig. Called every rendered frame. */
  animate(dt: number, time: number): void {
    const A = this.anims, o = this.out;
    let rate = 16;
    if (this.state !== 'script') {
      this.syncRig();
      switch (this.state) {
        case 'idle': case 'walk': {
          o.set(A.stance);
          const breathe = Math.sin(time * 2.1 + this.sway);
          o[CHEST] = o[CHEST]! + breathe * 0.025; o[POS_AT + 1] = o[POS_AT + 1]! + breathe * 0.008;
          o[SHL] = o[SHL]! + breathe * 0.03; o[SHR] = o[SHR]! - breathe * 0.02;
          this.walkAmt += ((this.state === 'walk' ? 1 : 0) - this.walkAmt) * Math.min(1, dt * 10);
          if (this.walkAmt > 0.01) {
            const s = Math.sin(this.walkPhase), c = Math.cos(this.walkPhase), w = this.walkAmt;
            o[HPL] = o[HPL]! + s * 0.34 * w; o[HPR] = o[HPR]! - s * 0.34 * w;
            o[KNL] = o[KNL]! + Math.max(0, c) * 0.42 * w; o[KNR] = o[KNR]! + Math.max(0, -c) * 0.42 * w;
            o[POS_AT + 1] = o[POS_AT + 1]! + Math.abs(c) * 0.02 * w;
          }
          // The idle quirk drifts in once in a while when nothing is happening.
          if (this.state === 'idle') { this.quirkAt -= dt; if (this.quirkAt < -1.6) this.quirkAt = 4 + Math.random() * 4; } else this.quirkAt = Math.max(this.quirkAt, 2.5);
          this.quirkK += ((this.quirkAt < 0 ? 1 : 0) - this.quirkK) * Math.min(1, dt * 4);
          if (this.quirkK > 0.01) mix(o, o, A.quirk, this.quirkK);
          this.rig.setFace('angry');
          break;
        }
        case 'dash': o.set(A.react[this.dashKind]); rate = 26; break;
        case 'attack': rate = this.attackPose(o); break;
        case 'block': o.set(A.react.block); rate = 30; this.rig.setFace('angry'); break;
        case 'blockstun': o.set(A.react.block); o[POS_AT + 2] = o[POS_AT + 2]! - 0.08; o[CHEST] = o[CHEST]! - 0.12; rate = 30; break;
        case 'hitstun': {
          const k = this.frame / Math.max(1, this.dur);
          mix(o, this.hitHigh ? A.react.hitHigh : A.react.hitMid, A.stance, smooth((k - 0.6) / 0.4));
          rate = k < 0.3 ? 40 : 14; this.rig.setFace('hurt');
          break;
        }
        case 'stunned': o.set(A.react.stunned); o[HEAD + 2] = o[HEAD + 2]! + Math.sin(time * 14) * 0.08; rate = 22; this.rig.setFace('hurt'); break;
        case 'grabbed': o.set(A.react.grabbed); rate = 24; this.rig.setFace('hurt'); break;
        case 'grabbing': o.set(this.frame < 20 ? A.strikes.grab.s : this.frame < 30 ? A.strikes.shove.s : A.stance); rate = 26; this.rig.setFace('shout'); break;
        case 'air': o.set(A.full.air); o[TILT_AT] = -1.15 + Math.min(0.5, this.vy * 0.04); rate = 14; this.rig.setFace('hurt'); break;
        case 'down': o.set(A.full.down); rate = 20; this.rig.setFace('hurt'); break;
        case 'ko': o.set(A.full.down); o[SHL + 2] = 1.4; o[SHR + 2] = 1.3; rate = 12; this.rig.setFace('ko'); break;
        case 'rise': {
          const k = this.frame / this.dur;
          if (k < 0.5) mix(o, A.full.down, A.full.rise, smooth(k * 2)); else mix(o, A.full.rise, A.stance, smooth(k * 2 - 1));
          rate = 16; this.rig.setFace('angry');
          break;
        }
        case 'dazed': {
          o.set(A.react.dazed);
          const s = Math.sin(time * 2.3 + this.sway);
          o[CHEST + 2] = o[CHEST + 2]! + s * 0.16; o[POS_AT] = s * 0.07; o[HEAD + 2] = o[HEAD + 2]! + Math.sin(time * 3.1) * 0.15;
          rate = 8; this.rig.setFace('ko');
          break;
        }
        case 'intro': o.set(A.intro); o[CHEST] = o[CHEST]! + Math.sin(time * 2) * 0.02; rate = 6; this.rig.setFace('smug'); break;
        case 'victory': o.set(A.victory); o[CHEST] = o[CHEST]! + Math.sin(time * 2.4) * 0.03; o[POS_AT + 1] = Math.sin(time * 2.4) * 0.008; rate = 7; this.rig.setFace('smug'); break;
      }
      this.rig.setTarget(o, rate);
    }
    this.rig.update(dt);
  }

  private attackPose(o: Pose): number {
    const m = this.move!, A = this.anims, st = A.strikes[m.anim], f = this.frame;
    const end = m.startup + m.active;
    this.rig.setFace(m.heavy || m.effect ? 'shout' : 'angry');
    if (f < m.startup) {
      const k = f / m.startup;
      if (k < 0.55) { mix(o, A.stance, st.w, smooth(k / 0.55)); return 20; }
      const q = (k - 0.55) / 0.45; mix(o, st.w, st.s, q * q); return 34;
    }
    if (f < end) {
      // Long active windows (flurries) alternate between wind-up and strike.
      if (m.active > 16 && Math.floor((f - m.startup) / 4) % 2 === 1) { mix(o, st.s, st.w, 0.55); return 40; }
      o.set(st.s); return 40;
    }
    mix(o, st.s, A.stance, smooth((f - end) / m.recovery));
    return 15;
  }

  /** Eases toward a pose directly (cinematics). */
  poseTo(p: Pose, rate = 8): void { this.rig.setTarget(p, rate); }
  scratchPose(): Pose { return this.scratch; }

  dispose(): void { this.rig.root.removeFromParent(); this.rig.dispose(); }
}

// Late-bound to avoid an import cycle with effects.ts (which needs Fighter).
type EffectFactory = (id: NonNullable<Move['effect']>, world: World, owner: Fighter) => import('./types.ts').Entity;
let createEffectFor: EffectFactory = () => { throw new Error('effects not registered'); };
export function registerEffects(f: EffectFactory): void { createEffectFor = f; }
