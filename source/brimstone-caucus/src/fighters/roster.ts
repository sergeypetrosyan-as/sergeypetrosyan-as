import type { SfxName } from '../audio/types.ts';
import type { StanceId, StrikeAnim } from './anims.ts';
import type { Anchor } from './rig.ts';
import type { FighterId, Look } from './types.ts';

export type Slot = 'L1' | 'L2' | 'L3' | 'H' | 'FH' | 'BH' | 'SP1' | 'SP2' | 'GRAB' | 'ULT';
export type EffectId =
  | 'wave' | 'coins' | 'cone' | 'ribbon' | 'raven' | 'dynamite' | 'bolt' | 'pull' | 'proxy' | 'teleport' | 'overclock' | 'pillar'
  | 'ultVane' | 'ultCrowe' | 'ultRook' | 'ultThorne' | 'ultAsh' | 'ultVega' | 'ultCoil' | 'ultHollis';

/** Frame data at 60 Hz. Distances in metres, measured from the attacker's centre. */
export interface Move {
  anim: StrikeAnim;
  startup: number; active: number; recovery: number;
  damage: number; range: number; arc: number;
  hitstun: number; blockstun: number; push: number;
  hand: Anchor;
  lunge?: number;
  launch?: number;
  knockdown?: boolean;
  unblockable?: boolean;
  armor?: boolean;
  heavy?: boolean;
  grab?: boolean;
  /** Slots this move may cancel into once it has connected. */
  cancel?: readonly Slot[];
  cost?: number;
  /** Spawned on the first active frame. With `melee: false` the move has no body hitbox of its own. */
  effect?: EffectId;
  melee?: boolean;
  sfx?: SfxName;
}

export interface FighterDef {
  id: FighterId;
  look: Look;
  stance: StanceId;
  hp: number;
  /** Walk speed m/s. */
  speed: number;
  power: number;
  /** Voice pitch multiplier. */
  voice: number;
  /** Signature colour for VFX and UI. */
  color: number;
  /** Which stat bars the select screen shows, 1..5. */
  stats: { power: number; speed: number; reach: number; guile: number };
  moves: Record<Slot, Move>;
  /** AI leanings 0..1. */
  ai: { aggression: number; zoning: number; grabs: number };
}

type Opt = Partial<Move>;
const mv = (anim: StrikeAnim, startup: number, active: number, recovery: number, damage: number, range: number, o: Opt = {}): Move =>
  ({ anim, startup, active, recovery, damage, range, arc: 0.55, hitstun: 18, blockstun: 11, push: 0.9, hand: 'handR', ...o });

const light1 = (anim: StrikeAnim, hand: Anchor, o: Opt = {}): Move => mv(anim, 7, 3, 11, 34, 1.35, { hand, cancel: ['L2', 'H', 'SP1', 'GRAB'], sfx: 'whooshLight', ...o });
const light2 = (anim: StrikeAnim, hand: Anchor, o: Opt = {}): Move => mv(anim, 8, 3, 13, 40, 1.45, { hand, cancel: ['L3', 'H', 'BH', 'SP1'], hitstun: 20, sfx: 'whooshLight', lunge: 0.25, ...o });
const light3 = (anim: StrikeAnim, hand: Anchor, o: Opt = {}): Move => mv(anim, 11, 4, 20, 62, 1.55, { hand, cancel: ['SP1', 'SP2', 'ULT'], hitstun: 24, push: 1.8, sfx: 'whooshHeavy', lunge: 0.35, heavy: true, ...o });
const heavy = (anim: StrikeAnim, hand: Anchor, o: Opt = {}): Move => mv(anim, 17, 4, 24, 108, 1.6, { hand, hitstun: 28, blockstun: 18, push: 2.4, heavy: true, cancel: ['SP2', 'ULT'], sfx: 'whooshHeavy', lunge: 0.3, ...o });
const lunge = (anim: StrikeAnim, hand: Anchor, o: Opt = {}): Move => mv(anim, 21, 5, 27, 122, 1.7, { hand, hitstun: 30, blockstun: 20, push: 2.0, heavy: true, knockdown: true, lunge: 1.7, sfx: 'whooshHeavy', ...o });
const launcher = (anim: StrikeAnim, hand: Anchor, o: Opt = {}): Move => mv(anim, 14, 4, 28, 78, 1.45, { hand, hitstun: 30, blockstun: 16, push: 0.4, heavy: true, launch: 7.6, sfx: 'whooshHeavy', lunge: 0.2, ...o });
const grab = (o: Opt = {}): Move => mv('grab', 8, 3, 26, 125, 1.15, { hand: 'handL', grab: true, unblockable: true, arc: 0.45, sfx: 'whooshLight', lunge: 0.35, ...o });
const special = (anim: StrikeAnim, effect: EffectId, startup: number, recovery: number, o: Opt = {}): Move =>
  mv(anim, startup, 3, recovery, 0, 0, { effect, melee: false, hand: 'tip', ...o });
const ult = (anim: StrikeAnim, effect: EffectId, o: Opt = {}): Move => mv(anim, 26, 4, 40, 0, 0, { effect, melee: false, cost: 100, hand: 'tip', armor: true, ...o });

export const ROSTER: Record<FighterId, FighterDef> = {
  vane: {
    id: 'vane', stance: 'blade', hp: 1080, speed: 2.7, power: 1.08, voice: 0.72, color: 0xe7c36a,
    stats: { power: 5, speed: 2, reach: 4, guile: 2 }, ai: { aggression: 0.6, zoning: 0.35, grabs: 0.2 },
    look: { scale: 1.05, shoulders: 0.238, chest: 1.1, belly: 0.35, limb: 1.08, age: 0.45, nose: 0.8, jaw: 1.12, brow: 1,
      skin: 0xc9a183, hairColor: 0x8c8c8c, eye: 0x5a6a78, hair: 'slick', beard: 'chops', hat: 'bicorne', coat: 'greatcoat', weapon: 'saber',
      extras: ['epaulettes', 'sash', 'medals', 'gloves', 'collar'],
      colors: { coat: 0x1a2440, shirt: 0x232e52, trousers: 0xcfc8b8, boots: 0x0d0b0a, trim: 0xd9aa3a, accent: 0xb0101e, hat: 0x0e1224 } },
    moves: {
      L1: light1('jab', 'handL'), L2: light2('slash', 'tip', { range: 1.75, damage: 44 }), L3: light3('backslash', 'tip', { range: 1.8 }),
      H: heavy('overhead', 'tip', { range: 1.85, damage: 118, startup: 19 }), FH: lunge('thrust', 'tip', { range: 2.0 }), BH: launcher('uppercut', 'tip', { range: 1.6 }),
      SP1: special('slam', 'wave', 20, 26, { sfx: 'saber' }), SP2: mv('charge', 14, 10, 24, 130, 1.3, { hand: 'chest', lunge: 3.4, armor: true, heavy: true, knockdown: true, cost: 25, hitstun: 30, blockstun: 22, push: 2.6, sfx: 'dash' }),
      GRAB: grab(), ULT: ult('castUp', 'ultVane'),
    },
  },
  crowe: {
    id: 'crowe', stance: 'boxer', hp: 1120, speed: 2.6, power: 1.12, voice: 0.82, color: 0xffcf4a,
    stats: { power: 5, speed: 2, reach: 2, guile: 3 }, ai: { aggression: 0.8, zoning: 0.2, grabs: 0.5 },
    look: { scale: 0.98, shoulders: 0.245, chest: 1.18, belly: 0.9, limb: 1.18, age: 0.2, nose: 1.2, jaw: 1.2, brow: 0.6,
      skin: 0xd9a888, hairColor: 0x1c1410, eye: 0x3a2a1a, hair: 'slick', beard: 'handlebar', hat: 'bowler', coat: 'vest', weapon: 'knuckles',
      extras: ['chain', 'cigar'],
      colors: { coat: 0x8a6a1e, shirt: 0xe8dfcf, trousers: 0x3b2a20, boots: 0x1a100a, trim: 0xf0c040, accent: 0x72151d, hat: 0x17110e } },
    moves: {
      L1: light1('jab', 'handL', { damage: 38 }), L2: light2('cross', 'tip', { damage: 46 }), L3: light3('hook', 'handL', { damage: 70 }),
      H: heavy('overhead', 'tip', { damage: 124 }), FH: lunge('charge', 'chest', { lunge: 2.0, range: 1.3 }), BH: launcher('uppercut', 'tip', { damage: 88 }),
      SP1: special('cast', 'coins', 15, 22, { sfx: 'coin' }), SP2: grab({ startup: 12, lunge: 2.6, damage: 170, cost: 25, sfx: 'dash' }),
      GRAB: grab({ damage: 135 }), ULT: ult('castUp', 'ultCrowe'),
    },
  },
  rook: {
    id: 'rook', stance: 'caster', hp: 960, speed: 2.9, power: 0.98, voice: 1.22, color: 0xfff1c0,
    stats: { power: 3, speed: 3, reach: 4, guile: 3 }, ai: { aggression: 0.5, zoning: 0.55, grabs: 0.2 },
    look: { scale: 0.96, shoulders: 0.198, chest: 0.94, belly: 0.1, limb: 0.9, age: 0.35, nose: 0.5, jaw: 0.9, brow: 0.3,
      skin: 0xb98a6c, hairColor: 0xc8c4bc, eye: 0x7a5a2a, hair: 'bun', beard: 'none', hat: 'preacher', coat: 'robe', weapon: 'megaphone',
      extras: ['stole', 'collar'],
      colors: { coat: 0x4a3a66, shirt: 0x5a4a70, trousers: 0x2a2233, boots: 0x0a0808, trim: 0xc9a44a, accent: 0xf1ede7, hat: 0x121016 } },
    moves: {
      L1: light1('jab', 'handL'), L2: light2('slash', 'tip', { range: 1.6 }), L3: light3('kick', 'footR'),
      H: heavy('overhead', 'tip', { range: 1.75 }), FH: lunge('thrust', 'tip', { range: 1.85, lunge: 1.5 }), BH: launcher('uppercut', 'tip'),
      SP1: special('cast', 'cone', 16, 24, { sfx: 'shout' }), SP2: special('castUp', 'pillar', 15, 30, { cost: 25, sfx: 'bell' }),
      GRAB: grab(), ULT: ult('cast', 'ultRook'),
    },
  },
  thorne: {
    id: 'thorne', stance: 'blade', hp: 940, speed: 3.2, power: 0.94, voice: 0.95, color: 0xc9a0ff,
    stats: { power: 2, speed: 4, reach: 5, guile: 5 }, ai: { aggression: 0.45, zoning: 0.4, grabs: 0.25 },
    look: { scale: 1.03, shoulders: 0.2, chest: 0.9, belly: 0.05, limb: 0.86, age: 0.4, nose: 1.1, jaw: 0.86, brow: 0.5,
      skin: 0xe2c4ae, hairColor: 0x2a2024, eye: 0x4a5a3a, hair: 'slick', beard: 'goatee', hat: 'tophat', coat: 'tailcoat', weapon: 'rapier',
      extras: ['monocle', 'cravat', 'gloves'],
      colors: { coat: 0x3a1830, shirt: 0xe6e0d6, trousers: 0x1c1420, boots: 0x0c0a0c, trim: 0xd8c27a, accent: 0xf1ede7, hat: 0x150f16 } },
    moves: {
      L1: light1('thrust', 'tip', { range: 1.9, startup: 8, damage: 30 }), L2: light2('slash', 'tip', { range: 1.85, damage: 36 }), L3: light3('thrust', 'tip', { range: 2.05, damage: 58 }),
      H: heavy('backslash', 'tip', { range: 1.95, damage: 98 }), FH: lunge('thrust', 'tip', { range: 2.25, lunge: 2.1, damage: 112 }), BH: launcher('kick', 'footR', { damage: 70 }),
      SP1: special('snap', 'ribbon', 17, 24, { sfx: 'paper' }), SP2: special('snap', 'teleport', 10, 16, { cost: 25, sfx: 'dash' }),
      GRAB: grab(), ULT: ult('thrust', 'ultThorne', { active: 48 }),
    },
  },
  ash: {
    id: 'ash', stance: 'blade', hp: 950, speed: 3.3, power: 0.97, voice: 0.6, color: 0xff3848,
    stats: { power: 3, speed: 5, reach: 2, guile: 5 }, ai: { aggression: 0.65, zoning: 0.4, grabs: 0.3 },
    look: { scale: 1.04, shoulders: 0.212, chest: 0.96, belly: 0, limb: 0.92, age: 0.7, nose: 0.9, jaw: 0.9, brow: 0.9,
      skin: 0x8a7a70, hairColor: 0x0c0a0a, eye: 0xff2030, eyeGlow: 0xff1020, hair: 'long', beard: 'none', hat: 'stetson', coat: 'duster', weapon: 'knife',
      extras: ['raven', 'collar', 'gloves', 'shadowface'],
      colors: { coat: 0x544d48, shirt: 0x5a2026, trousers: 0x3a3431, boots: 0x080606, trim: 0x8a8f96, accent: 0x40080c, hat: 0x0b0908 } },
    moves: {
      L1: light1('slash', 'tip', { startup: 6, damage: 30, range: 1.3 }), L2: light2('backslash', 'tip', { startup: 7, damage: 36, range: 1.35 }), L3: light3('sidekick', 'footR', { damage: 58 }),
      H: heavy('thrust', 'tip', { startup: 15, damage: 100, range: 1.55 }), FH: lunge('slash', 'tip', { lunge: 2.3, range: 1.5, damage: 110 }), BH: launcher('uppercut', 'tip', { damage: 72 }),
      SP1: special('cast', 'raven', 16, 22, { sfx: 'caw' }), SP2: special('snap', 'teleport', 9, 14, { cost: 25, sfx: 'dash' }),
      GRAB: grab(), ULT: ult('castUp', 'ultAsh'),
    },
  },
  vega: {
    id: 'vega', stance: 'blade', hp: 990, speed: 3.25, power: 1.02, voice: 1.12, color: 0xff7a2a,
    stats: { power: 4, speed: 4, reach: 3, guile: 3 }, ai: { aggression: 0.85, zoning: 0.3, grabs: 0.25 },
    look: { scale: 0.95, shoulders: 0.2, chest: 0.95, belly: 0.05, limb: 0.94, age: 0.1, nose: 0.6, jaw: 0.92, brow: 0.5,
      skin: 0xa87650, hairColor: 0x120c0a, eye: 0x3a2410, hair: 'braid', beard: 'none', hat: 'bandana', coat: 'poncho', weapon: 'machete',
      extras: ['bandolier'],
      colors: { coat: 0x8a1420, shirt: 0xd8cdb8, trousers: 0x2c2018, boots: 0x3a2414, trim: 0xc8a040, accent: 0xe30016, hat: 0xe30016 } },
    moves: {
      L1: light1('slash', 'tip', { range: 1.5 }), L2: light2('backslash', 'tip', { range: 1.55 }), L3: light3('kick', 'footR', { damage: 64 }),
      H: heavy('overhead', 'tip', { range: 1.7, damage: 112 }), FH: lunge('sidekick', 'footR', { lunge: 2.0 }), BH: launcher('uppercut', 'tip'),
      SP1: special('overhead', 'dynamite', 18, 24, { sfx: 'fuse' }), SP2: mv('slash', 12, 14, 22, 140, 1.5, { hand: 'tip', lunge: 3.6, heavy: true, knockdown: true, cost: 25, hitstun: 30, blockstun: 20, push: 2.2, sfx: 'dash' }),
      GRAB: grab(), ULT: ult('overhead', 'ultVega'),
    },
  },
  coil: {
    id: 'coil', stance: 'boxer', hp: 930, speed: 2.85, power: 1.0, voice: 1.05, color: 0x6fe0ff,
    stats: { power: 4, speed: 3, reach: 5, guile: 4 }, ai: { aggression: 0.35, zoning: 0.8, grabs: 0.15 },
    look: { scale: 0.97, shoulders: 0.205, chest: 0.95, belly: 0.25, limb: 0.9, age: 0.55, nose: 1.0, jaw: 0.88, brow: 0.7,
      skin: 0xd8b8a0, hairColor: 0xe8e6e0, eye: 0x3a8ab0, hair: 'wild', beard: 'mustache', hat: 'goggles', coat: 'duster', weapon: 'gauntlet',
      extras: ['coilpack', 'gloves'],
      colors: { coat: 0xb8b09c, shirt: 0x4a3020, trousers: 0x2a2420, boots: 0x20140e, trim: 0xb9803a, accent: 0x4a3020, hat: 0x20140e } },
    moves: {
      L1: light1('jab', 'handL'), L2: light2('cross', 'tip', { damage: 44 }), L3: light3('kick', 'footR'),
      H: heavy('hook', 'handL', { damage: 100 }), FH: lunge('cross', 'tip', { lunge: 1.6, damage: 115 }), BH: launcher('uppercut', 'tip'),
      SP1: special('cast', 'bolt', 19, 26, { sfx: 'thunder' }), SP2: special('castUp', 'overclock', 14, 30, { cost: 25, sfx: 'thunder' }),
      GRAB: grab(), ULT: ult('castUp', 'ultCoil'),
    },
  },
  hollis: {
    id: 'hollis', stance: 'caster', hp: 1040, speed: 2.75, power: 1.06, voice: 0.88, color: 0xff3848,
    stats: { power: 4, speed: 3, reach: 5, guile: 5 }, ai: { aggression: 0.55, zoning: 0.6, grabs: 0.3 },
    look: { scale: 1.09, shoulders: 0.19, chest: 0.88, belly: 0, limb: 0.8, age: 1, nose: 1.1, jaw: 0.8, brow: 0.8,
      skin: 0xb8b0a4, hairColor: 0xe6e2da, eye: 0xd8f0ff, eyeGlow: 0xa8d8ff, hair: 'long', beard: 'none', hat: 'crown', coat: 'robe', weapon: 'strings',
      extras: ['veil', 'collar'],
      colors: { coat: 0x3a0a10, shirt: 0x1a0c0e, trousers: 0x140809, boots: 0x0a0606, trim: 0x9a7a3a, accent: 0x1a0c0e, hat: 0x9a7a3a } },
    moves: {
      L1: light1('jab', 'handL', { range: 1.5 }), L2: light2('slash', 'handR', { range: 1.6 }), L3: light3('backslash', 'handR', { range: 1.7 }),
      H: heavy('slam', 'handR', { range: 1.7, damage: 112 }), FH: lunge('shove', 'handR', { lunge: 1.5 }), BH: launcher('castUp', 'handR', { range: 1.5 }),
      SP1: special('pull', 'pull', 18, 22, { sfx: 'strings' }), SP2: special('snap', 'proxy', 14, 24, { cost: 25, sfx: 'strings' }),
      GRAB: grab(), ULT: ult('castUp', 'ultHollis'),
    },
  },
};

/** Arcade ladder order: the Kingmaker waits at the top. */
export const LADDER: readonly FighterId[] = ['vega', 'crowe', 'rook', 'coil', 'thorne', 'ash', 'vane', 'hollis'];
