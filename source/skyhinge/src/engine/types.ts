/**
 * SKYHINGE rules engine — shared types.
 *
 * Nothing in `src/engine` or `src/ai` touches the DOM. The whole match is a
 * plain serialisable `GameState`; the UI, the AI and a future network layer
 * all drive it through `applyAction`.
 */

export type PlayerId = 0 | 1;
export type Choir = 'ember' | 'lumen' | 'ballast' | 'quick' | 'unsung';
export type Rarity = 'common' | 'uncommon' | 'masterwork';
export type CardKind = 'bell' | 'stroke';
export type TargetKind = 'none' | 'anyBell' | 'ownBell' | 'enemyBell';
export type Keyword = 'veil' | 'fixed' | 'ageless';
export type Emblem =
  | 'plain' | 'flame' | 'spark' | 'hammer' | 'bellows' | 'maw' | 'pyre' | 'ash'
  | 'wing' | 'mirror' | 'prism' | 'veil' | 'lantern' | 'halo' | 'star' | 'swap' | 'ghost'
  | 'anchor' | 'knot' | 'shield' | 'chain' | 'weight' | 'fog' | 'keel' | 'drop' | 'cloth'
  | 'bolt' | 'pendulum' | 'leap' | 'gear' | 'boot' | 'twins' | 'escapement' | 'rewind' | 'lurch'
  | 'hand' | 'crown' | 'alarm' | 'moon' | 'scrap' | 'fork' | 'cups';

export type CardId = string;
export type OmenId =
  | 'still' | 'tailwind' | 'hoarfrost' | 'thinair' | 'brittle' | 'longshadow' | 'heavydew' | 'emberwind';

/** A bell hanging on the dial. */
export interface Bell {
  uid: number;
  card: CardId;
  owner: PlayerId;
  /** Whose discard it returns to. `null` for tokens, which simply vanish. */
  origin: PlayerId | null;
  temper: number;
  /** Permanent Tone adjustment from effects. */
  toneMod: number;
  veiled: boolean;
  muffled: boolean;
}

export interface PlayerState {
  deck: CardId[];
  hand: CardId[];
  discard: CardId[];
}

export interface PlayerStats {
  pulled: number;
  strikes: number;
  cracks: number;
  silenced: number;
  bestStrike: number;
  hung: number;
  strokes: number;
  echoes: number;
}

export type Winner = PlayerId | 'draw' | null;
export type EndReason = 'daybreak' | 'nightfall' | 'reckoning' | null;

export interface GameState {
  /** Twelve hours. Index 0 is hour I, index 11 is hour XII (Midnight). */
  dial: (Bell | null)[];
  /** Index of the hour the Hand points at. */
  hand: number;
  /** Positive favours player 0 (Dawn), negative player 1 (Dusk). */
  sky: number;
  skyLimit: number;
  active: PlayerId;
  turn: number;
  /** Midnights tolled so far. */
  revolution: number;
  revolutions: number;
  omen: OmenId;
  /** Omens still to come, one per later revolution. */
  omens: OmenId[];
  players: [PlayerState, PlayerState];
  stats: [PlayerStats, PlayerStats];
  rng: number;
  nextUid: number;
  stall: boolean;
  winner: Winner;
  reason: EndReason;
}

export type Action =
  | { type: 'hang'; card: number; hour: number }
  | { type: 'stroke'; card: number; target: number | null }
  | { type: 'recast'; cards: number[] }
  | { type: 'pass' };

export type GameEvent =
  | { t: 'turn'; player: PlayerId }
  | { t: 'draw'; player: PlayerId; n: number }
  | { t: 'hang'; player: PlayerId; hour: number; uid: number; card: CardId }
  | { t: 'stroke'; player: PlayerId; card: CardId; target: number | null }
  | { t: 'recast'; player: PlayerId; n: number }
  | { t: 'pass'; player: PlayerId }
  | { t: 'hand'; from: number; to: number; mode: 'tick' | 'skip' | 'recoil' | 'sweep' }
  | { t: 'stall' }
  | { t: 'strike'; hour: number; uid: number; owner: PlayerId; tone: number; echo: boolean; card: CardId }
  | { t: 'pull'; player: PlayerId; n: number; sky: number }
  | { t: 'muffled'; hour: number }
  | { t: 'reveal'; hour: number; card: CardId }
  | { t: 'crack'; hour: number; n: number }
  | { t: 'mend'; hour: number; n: number }
  | { t: 'muffle'; hour: number }
  | { t: 'silence'; hour: number; uid: number; card: CardId; owner: PlayerId }
  | { t: 'move'; from: number; to: number }
  | { t: 'swap'; a: number; b: number }
  | { t: 'convert'; hour: number; owner: PlayerId }
  | { t: 'recall'; hour: number; owner: PlayerId }
  | { t: 'midnight'; revolution: number }
  | { t: 'omen'; omen: OmenId }
  | { t: 'end'; winner: Winner; reason: EndReason };

/** An event plus the state right after it — the UI animates from one to the next. */
export interface Frame {
  event: GameEvent;
  state: GameState;
}

/** Operations card effects may perform. Implemented by the engine. */
export interface Fx {
  readonly s: GameState;
  bellAt(hour: number): Bell | null;
  hourOf(bell: Bell): number;
  pull(player: PlayerId, n: number): void;
  crack(hour: number, n: number, by: PlayerId): void;
  mend(hour: number, n: number): void;
  muffle(hour: number): void;
  draw(player: PlayerId, n: number): void;
  recoil(n: number): void;
  skip(n: number): void;
  sweep(): void;
  stallHand(): void;
  move(from: number, to: number): boolean;
  swap(a: number, b: number): boolean;
  echo(hour: number): void;
  convert(hour: number, to: PlayerId): void;
  recall(hour: number): void;
  hangToken(card: CardId, owner: PlayerId, hour: number): void;
  tune(hour: number, n: number): void;
}

export interface CardDef {
  id: CardId;
  name: string;
  choir: Choir;
  kind: CardKind;
  rarity: Rarity;
  /** Bells only: the fewest hours ahead of the Hand it may be hung. */
  weight: number;
  /** Bells only: how far it pulls the Sky when it strikes. */
  tone: number;
  /** Bells only: strikes (and cracks) it can take before falling silent. */
  temper: number;
  text: string;
  lore: string;
  emblem: Emblem;
  keywords?: Keyword[];
  /** Not collectible; only created by other cards. */
  token?: boolean;
  /** Strokes: what must be chosen. */
  target?: TargetKind;
  canTarget?(s: GameState, player: PlayerId, bell: Bell, hour: number): boolean;
  canPlay?(s: GameState, player: PlayerId): boolean;
  onStroke?(fx: Fx, player: PlayerId, target: number | null): void;
  onHang?(fx: Fx, self: Bell, hour: number): void;
  onStrike?(fx: Fx, self: Bell, hour: number): void;
  /** Runs after the strike has cost its Temper, only if the bell still hangs. */
  afterStrike?(fx: Fx, self: Bell, hour: number): void;
  onSilence?(fx: Fx, self: Bell, hour: number): void;
  /** Extra Tone this bell gives itself. */
  toneBonus?(s: GameState, self: Bell, hour: number): number;
  /** Tone this bell adds to (or takes from) another bell. */
  aura?(s: GameState, self: Bell, hour: number, other: Bell, otherHour: number): number;
  /** Change to the Weights of `player`'s cards while this hangs. */
  weightAura?(s: GameState, self: Bell, player: PlayerId): number;
}

export interface Preset {
  hour: number;
  card: CardId;
  owner: PlayerId;
}

export interface MatchConfig {
  seed: number;
  decks: [CardId[], CardId[]];
  first?: PlayerId;
  /** Explicit omen per revolution, or omitted for a seeded random set. */
  omens?: OmenId[];
  startSky?: number;
  presets?: Preset[];
  revolutions?: number;
  skyLimit?: number;
}

export const HOURS = 12;
export const MIDNIGHT = 11;
export const HAND_LIMIT = 6;
export const DECK_SIZE = 16;
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'] as const;

export const other = (p: PlayerId): PlayerId => (p === 0 ? 1 : 0);
export const adjacent = (h: number): [number, number] => [(h + HOURS - 1) % HOURS, (h + 1) % HOURS];
export const opposite = (h: number): number => (h + HOURS / 2) % HOURS;
/** Hours clockwise from `from` to `to` (0..11). */
export const ahead = (from: number, to: number): number => (to - from + HOURS) % HOURS;
