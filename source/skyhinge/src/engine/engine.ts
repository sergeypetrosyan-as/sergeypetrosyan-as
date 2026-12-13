/**
 * SKYHINGE rules engine.
 *
 * `applyAction(state, action)` is the only way a match moves forward. It is
 * pure (the input state is never mutated) and deterministic (all randomness
 * comes from `state.rng`), so a match can be replayed from its config and its
 * action list, simulated by the AI, or run on a server unchanged.
 */
import { CARDS, card, hasKeyword } from './cards.ts';
import { RANDOM_OMENS } from './omens.ts';
import { nextRandom } from './rng.ts';
import type {
  Action, Bell, CardDef, CardId, Frame, Fx, GameEvent, GameState, MatchConfig, OmenId, PlayerId, PlayerState, PlayerStats,
} from './types.ts';
import { HAND_LIMIT, HOURS, MIDNIGHT, ahead, opposite, other } from './types.ts';

export const DEFAULT_REVOLUTIONS = 3;
export const DEFAULT_SKY_LIMIT = 12;
export const MAX_TEMPER = 6;
export const MAX_RECAST = 3;

export class IllegalAction extends Error {}

/* ------------------------------------------------------------------ setup */

const emptyStats = (): PlayerStats => ({ pulled: 0, strikes: 0, cracks: 0, silenced: 0, bestStrike: 0, hung: 0, strokes: 0, echoes: 0 });

function shuffleInState<T>(s: GameState, items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const [v, n] = nextRandom(s.rng);
    s.rng = n;
    const j = Math.floor(v * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function createMatch(config: MatchConfig): GameState {
  const revolutions = config.revolutions ?? DEFAULT_REVOLUTIONS;
  const s: GameState = {
    dial: Array<Bell | null>(HOURS).fill(null),
    hand: MIDNIGHT,
    sky: config.startSky ?? 0,
    skyLimit: config.skyLimit ?? DEFAULT_SKY_LIMIT,
    active: 0,
    turn: 1,
    revolution: 0,
    revolutions,
    omen: 'still',
    omens: [],
    players: [
      { deck: [...config.decks[0]], hand: [], discard: [] },
      { deck: [...config.decks[1]], hand: [], discard: [] },
    ],
    stats: [emptyStats(), emptyStats()],
    rng: config.seed | 0,
    nextUid: 1,
    stall: false,
    winner: null,
    reason: null,
  };
  for (const id of [...config.decks[0], ...config.decks[1]]) card(id);
  shuffleInState(s, s.players[0].deck);
  shuffleInState(s, s.players[1].deck);
  if (config.first === undefined) {
    const [v, n] = nextRandom(s.rng);
    s.rng = n;
    s.active = v < 0.5 ? 0 : 1;
  } else s.active = config.first;

  let omens: OmenId[];
  if (config.omens) omens = [...config.omens];
  else omens = shuffleInState(s, [...RANDOM_OMENS]).slice(0, revolutions);
  while (omens.length < revolutions) omens.push('still');
  s.omen = omens[0];
  s.omens = omens.slice(1, revolutions);

  // The second player holds one more card: the first player's bells strike first.
  for (const p of [0, 1] as PlayerId[]) {
    const n = p === s.active ? 4 : 5;
    for (let i = 0; i < n && s.players[p].deck.length; i++) s.players[p].hand.push(s.players[p].deck.pop()!);
  }
  for (const pre of config.presets ?? []) {
    const def = card(pre.card);
    if (def.kind !== 'bell' || s.dial[pre.hour]) throw new Error(`Bad preset at hour ${pre.hour}`);
    s.dial[pre.hour] = newBell(s, def, pre.owner, null);
  }
  return s;
}

function newBell(s: GameState, def: CardDef, owner: PlayerId, origin: PlayerId | null): Bell {
  return {
    uid: s.nextUid++,
    card: def.id,
    owner,
    origin,
    temper: def.temper,
    toneMod: 0,
    veiled: def.keywords?.includes('veil') ?? false,
    muffled: false,
  };
}

export function cloneState(s: GameState): GameState {
  const cp = (p: PlayerState): PlayerState => ({ deck: p.deck.slice(), hand: p.hand.slice(), discard: p.discard.slice() });
  return {
    ...s,
    dial: s.dial.map((b) => (b ? { ...b } : null)),
    omens: s.omens.slice(),
    players: [cp(s.players[0]), cp(s.players[1])],
    stats: [{ ...s.stats[0] }, { ...s.stats[1] }],
  };
}

/* ---------------------------------------------------------------- queries */

export function effectiveWeight(s: GameState, player: PlayerId, def: CardDef): number {
  let w = def.weight;
  if (s.omen === 'tailwind') w -= 1;
  if (s.omen === 'heavydew') w += 1;
  for (const b of s.dial) {
    const aura = b && CARDS[b.card].weightAura;
    if (aura) w += aura(s, b!, player);
  }
  return Math.max(1, Math.min(HOURS - 1, w));
}

/** The Tone the bell on `hour` would pull with if it struck right now. */
export function effectiveTone(s: GameState, hour: number): number {
  const b = s.dial[hour];
  if (!b) return 0;
  const def = CARDS[b.card];
  let t = def.tone + b.toneMod + (def.toneBonus?.(s, b, hour) ?? 0);
  for (let h = 0; h < HOURS; h++) {
    const o = s.dial[h];
    if (!o || h === hour) continue;
    const aura = CARDS[o.card].aura;
    if (aura) t += aura(s, o, h, b, hour);
  }
  if (s.omen === 'thinair' && (hour + 1) % 2 === 0) t += 1;
  if (s.omen === 'longshadow') {
    const o = s.dial[opposite(hour)];
    if (o && o.owner !== b.owner) t += 1;
  }
  return Math.max(0, t);
}

/** Hours where `player` may hang the bell `id` right now. */
export function legalHours(s: GameState, player: PlayerId, id: CardId): number[] {
  const def = card(id);
  if (def.kind !== 'bell') return [];
  const w = effectiveWeight(s, player, def);
  const out: number[] = [];
  for (let d = w; d < HOURS; d++) {
    const h = (s.hand + d) % HOURS;
    if (!s.dial[h]) out.push(h);
  }
  return out;
}

/** Hours a stroke may target, `[]` if it has no target or cannot be played. */
export function legalTargets(s: GameState, player: PlayerId, id: CardId): number[] {
  const def = card(id);
  if (def.kind !== 'stroke' || !def.target || def.target === 'none') return [];
  if (def.canPlay && !def.canPlay(s, player)) return [];
  const out: number[] = [];
  for (let h = 0; h < HOURS; h++) {
    const b = s.dial[h];
    if (!b) continue;
    if (def.target === 'ownBell' && b.owner !== player) continue;
    if (def.target === 'enemyBell' && b.owner === player) continue;
    if (def.canTarget && !def.canTarget(s, player, b, h)) continue;
    out.push(h);
  }
  return out;
}

export function canPlayStroke(s: GameState, player: PlayerId, id: CardId): boolean {
  const def = card(id);
  if (def.kind !== 'stroke') return false;
  if (def.canPlay && !def.canPlay(s, player)) return false;
  return !def.target || def.target === 'none' || legalTargets(s, player, id).length > 0;
}

/** `null` when the action is legal, otherwise the reason it is not. */
export function validate(s: GameState, a: Action): string | null {
  if (s.winner !== null) return 'The night is over.';
  const p = s.active;
  const hand = s.players[p].hand;
  const inHand = (i: number): boolean => Number.isInteger(i) && i >= 0 && i < hand.length;
  switch (a.type) {
    case 'pass':
      return null;
    case 'recast': {
      if (!Array.isArray(a.cards) || a.cards.length < 1 || a.cards.length > MAX_RECAST) return `Recast 1 to ${MAX_RECAST} cards.`;
      if (new Set(a.cards).size !== a.cards.length || !a.cards.every(inHand)) return 'Those cards are not in your hand.';
      return null;
    }
    case 'hang': {
      if (!inHand(a.card)) return 'That card is not in your hand.';
      const def = card(hand[a.card]);
      if (def.kind !== 'bell') return 'Only bells can be hung.';
      if (!Number.isInteger(a.hour) || a.hour < 0 || a.hour >= HOURS) return 'There is no such hour.';
      if (s.dial[a.hour]) return 'That hour already holds a bell.';
      const d = ahead(s.hand, a.hour);
      if (d === 0) return 'The Hand is on that hour.';
      const w = effectiveWeight(s, p, def);
      if (d < w) return `${def.name} must hang at least ${w} hours ahead of the Hand.`;
      return null;
    }
    case 'stroke': {
      if (!inHand(a.card)) return 'That card is not in your hand.';
      const def = card(hand[a.card]);
      if (def.kind !== 'stroke') return 'That card is a bell: hang it on an hour.';
      if (def.canPlay && !def.canPlay(s, p)) return `${def.name} cannot be played right now.`;
      if (!def.target || def.target === 'none') return a.target === null ? null : `${def.name} takes no target.`;
      if (a.target === null || !legalTargets(s, p, def.id).includes(a.target)) return `${def.name} cannot target that.`;
      return null;
    }
    default:
      return 'Unknown action.';
  }
}

export function legalActions(s: GameState): Action[] {
  if (s.winner !== null) return [];
  const p = s.active;
  const hand = s.players[p].hand;
  const out: Action[] = [];
  const seen = new Set<CardId>();
  hand.forEach((id, i) => {
    if (seen.has(id)) return;
    seen.add(id);
    const def = card(id);
    if (def.kind === 'bell') for (const hour of legalHours(s, p, id)) out.push({ type: 'hang', card: i, hour });
    else if (!def.target || def.target === 'none') {
      if (canPlayStroke(s, p, id)) out.push({ type: 'stroke', card: i, target: null });
    } else for (const target of legalTargets(s, p, id)) out.push({ type: 'stroke', card: i, target });
    out.push({ type: 'recast', cards: [i] });
  });
  out.push({ type: 'pass' });
  return out;
}

/* ---------------------------------------------------------------- the sim */

class Sim implements Fx {
  readonly s: GameState;
  private frames: Frame[] | null;
  private echoing = false;

  constructor(s: GameState, record: boolean) {
    this.s = s;
    this.frames = record ? [] : null;
  }

  result(): Frame[] {
    return this.frames ?? [];
  }

  private emit(event: GameEvent): void {
    if (this.frames) this.frames.push({ event, state: cloneState(this.s) });
  }

  private get over(): boolean {
    return this.s.winner !== null;
  }

  bellAt(hour: number): Bell | null {
    return this.s.dial[hour] ?? null;
  }

  hourOf(bell: Bell): number {
    return this.s.dial.findIndex((b) => b?.uid === bell.uid);
  }

  pull(player: PlayerId, n: number): void {
    const s = this.s;
    if (this.over || n <= 0) return;
    s.sky = Math.max(-s.skyLimit, Math.min(s.skyLimit, s.sky + (player === 0 ? n : -n)));
    s.stats[player].pulled += n;
    this.emit({ t: 'pull', player, n, sky: s.sky });
    if (s.sky >= s.skyLimit) this.end(0, 'daybreak');
    else if (s.sky <= -s.skyLimit) this.end(1, 'nightfall');
  }

  private end(winner: GameState['winner'], reason: GameState['reason']): void {
    this.s.winner = winner;
    this.s.reason = reason;
    this.emit({ t: 'end', winner, reason });
  }

  crack(hour: number, n: number, by: PlayerId): void {
    const b = this.s.dial[hour];
    if (!b || this.over || n <= 0) return;
    const amount = n + (this.s.omen === 'brittle' ? 1 : 0);
    if (b.veiled) {
      b.veiled = false;
      this.emit({ t: 'reveal', hour, card: b.card });
    }
    b.temper -= amount;
    this.s.stats[by].cracks += amount;
    this.emit({ t: 'crack', hour, n: amount });
    if (b.temper <= 0) this.silence(hour, by);
  }

  private silence(hour: number, by: PlayerId | null): void {
    const s = this.s;
    const b = s.dial[hour];
    if (!b) return;
    s.dial[hour] = null;
    if (b.origin !== null) s.players[b.origin].discard.push(b.card);
    if (by !== null && by !== b.owner) s.stats[by].silenced++;
    this.emit({ t: 'silence', hour, uid: b.uid, card: b.card, owner: b.owner });
    CARDS[b.card].onSilence?.(this, b, hour);
    if (s.omen === 'emberwind') this.draw(b.owner, 1);
  }

  mend(hour: number, n: number): void {
    const b = this.s.dial[hour];
    if (!b || this.over) return;
    const gain = Math.min(n, MAX_TEMPER - b.temper);
    if (gain <= 0) return;
    b.temper += gain;
    this.emit({ t: 'mend', hour, n: gain });
  }

  tune(hour: number, n: number): void {
    const b = this.s.dial[hour];
    if (b) b.toneMod += n;
  }

  muffle(hour: number): void {
    const b = this.s.dial[hour];
    if (!b || b.muffled || this.over) return;
    b.muffled = true;
    this.emit({ t: 'muffle', hour });
  }

  draw(player: PlayerId, n: number): void {
    const p = this.s.players[player];
    let drawn = 0;
    for (let i = 0; i < n; i++) {
      if (p.hand.length >= HAND_LIMIT) break;
      if (!p.deck.length) {
        if (!p.discard.length) break;
        p.deck = shuffleInState(this.s, p.discard);
        p.discard = [];
      }
      p.hand.push(p.deck.pop()!);
      drawn++;
    }
    if (drawn) this.emit({ t: 'draw', player, n: drawn });
  }

  /** The Hand swings back, striking nothing. It never swings back past Midnight. */
  recoil(n: number): void {
    const s = this.s;
    for (let i = 0; i < n && !this.over; i++) {
      if (s.hand === MIDNIGHT) return;
      const from = s.hand;
      s.hand = (s.hand + HOURS - 1) % HOURS;
      this.emit({ t: 'hand', from, to: s.hand, mode: 'recoil' });
    }
  }

  /** The Hand leaps forward without striking. Passing XII still tolls Midnight. */
  skip(n: number): void {
    const s = this.s;
    for (let i = 0; i < n && !this.over; i++) {
      const from = s.hand;
      s.hand = (s.hand + 1) % HOURS;
      this.emit({ t: 'hand', from, to: s.hand, mode: 'skip' });
      if (s.hand === MIDNIGHT) this.midnight();
    }
  }

  sweep(): void {
    this.advance('sweep');
  }

  stallHand(): void {
    this.s.stall = true;
  }

  move(from: number, to: number): boolean {
    const s = this.s;
    const b = s.dial[from];
    if (!b || s.dial[to] || from === to || hasKeyword(b, 'fixed')) return false;
    s.dial[to] = b;
    s.dial[from] = null;
    this.emit({ t: 'move', from, to });
    return true;
  }

  swap(a: number, b: number): boolean {
    const s = this.s;
    const x = s.dial[a];
    const y = s.dial[b];
    if (!x || !y || a === b || hasKeyword(x, 'fixed') || hasKeyword(y, 'fixed')) return false;
    s.dial[a] = y;
    s.dial[b] = x;
    this.emit({ t: 'swap', a, b });
    return true;
  }

  /** An Echo is a strike outside the Hand's sweep. An Echo can never cause another. */
  echo(hour: number): void {
    const b = this.s.dial[hour];
    if (this.echoing || !b || this.over) return;
    this.echoing = true;
    this.s.stats[b.owner].echoes++;
    this.strike(hour, true);
    this.echoing = false;
  }

  convert(hour: number, to: PlayerId): void {
    const b = this.s.dial[hour];
    if (!b || b.owner === to) return;
    b.owner = to;
    this.emit({ t: 'convert', hour, owner: to });
  }

  recall(hour: number): void {
    const s = this.s;
    const b = s.dial[hour];
    if (!b) return;
    s.dial[hour] = null;
    if (b.origin !== null) {
      const p = s.players[b.owner];
      if (p.hand.length < HAND_LIMIT) p.hand.push(b.card);
      else p.discard.push(b.card);
    }
    this.emit({ t: 'recall', hour, owner: b.owner });
  }

  hangToken(id: CardId, owner: PlayerId, hour: number): void {
    const s = this.s;
    if (s.dial[hour]) return;
    const b = newBell(s, card(id), owner, null);
    s.dial[hour] = b;
    this.emit({ t: 'hang', player: owner, hour, uid: b.uid, card: id });
  }

  private strike(hour: number, echo: boolean): void {
    const s = this.s;
    const b = s.dial[hour];
    if (!b || this.over) return;
    if (b.muffled) {
      b.muffled = false;
      this.emit({ t: 'muffled', hour });
      return;
    }
    if (b.veiled) {
      b.veiled = false;
      this.emit({ t: 'reveal', hour, card: b.card });
    }
    const def = CARDS[b.card];
    const tone = effectiveTone(s, hour);
    const st = s.stats[b.owner];
    st.strikes++;
    if (tone > st.bestStrike) st.bestStrike = tone;
    this.emit({ t: 'strike', hour, uid: b.uid, owner: b.owner, tone, echo, card: b.card });
    this.pull(b.owner, tone);
    if (this.over) return;
    def.onStrike?.(this, b, hour);
    if (this.over) return;
    const now = this.hourOf(b);
    if (now < 0) return;
    if (!hasKeyword(b, 'ageless')) {
      b.temper -= 1;
      if (b.temper <= 0) {
        this.silence(now, null);
        return;
      }
    }
    def.afterStrike?.(this, b, now);
  }

  private advance(mode: 'tick' | 'sweep'): void {
    const s = this.s;
    if (this.over) return;
    const from = s.hand;
    const arrived = (s.hand + 1) % HOURS;
    s.hand = arrived;
    this.emit({ t: 'hand', from, to: arrived, mode });
    this.strike(arrived, false);
    if (arrived === MIDNIGHT && !this.over) this.midnight();
  }

  private midnight(): void {
    const s = this.s;
    if (this.over) return;
    s.revolution++;
    this.emit({ t: 'midnight', revolution: s.revolution });
    if (s.revolution >= s.revolutions) {
      if (s.sky !== 0) this.end(s.sky > 0 ? 0 : 1, 'reckoning');
      else {
        // A level sky goes to whoever has more metal still hanging.
        const metal = [0, 0];
        for (const b of s.dial) if (b) metal[b.owner] += b.temper;
        this.end(metal[0] === metal[1] ? 'draw' : metal[0] > metal[1] ? 0 : 1, 'reckoning');
      }
      return;
    }
    s.omen = s.omens.shift() ?? 'still';
    this.emit({ t: 'omen', omen: s.omen });
  }

  /** The Hand's regular step at the end of a turn. */
  tick(): void {
    if (this.over) return;
    if (this.s.stall) {
      this.s.stall = false;
      this.emit({ t: 'stall' });
    } else this.advance('tick');
  }

  act(a: Action): void {
    const s = this.s;
    const p = s.active;
    const pl = s.players[p];
    switch (a.type) {
      case 'pass':
        this.emit({ t: 'pass', player: p });
        break;
      case 'recast': {
        const picked = a.cards.map((i) => pl.hand[i]);
        pl.hand = pl.hand.filter((_, i) => !a.cards.includes(i));
        pl.discard.push(...picked);
        this.emit({ t: 'recast', player: p, n: picked.length });
        this.draw(p, picked.length);
        break;
      }
      case 'hang': {
        const def = card(pl.hand[a.card]);
        pl.hand.splice(a.card, 1);
        const b = newBell(s, def, p, p);
        if (s.omen === 'hoarfrost') b.temper += 1;
        s.dial[a.hour] = b;
        s.stats[p].hung++;
        this.emit({ t: 'hang', player: p, hour: a.hour, uid: b.uid, card: def.id });
        def.onHang?.(this, b, a.hour);
        break;
      }
      case 'stroke': {
        const def = card(pl.hand[a.card]);
        pl.hand.splice(a.card, 1);
        pl.discard.push(def.id);
        s.stats[p].strokes++;
        this.emit({ t: 'stroke', player: p, card: def.id, target: a.target });
        def.onStroke?.(this, p, a.target);
        break;
      }
    }
    this.tick();
    if (this.over) return;
    s.active = other(p);
    s.turn++;
    this.emit({ t: 'turn', player: s.active });
    this.draw(s.active, 1);
  }
}

export interface ApplyResult {
  state: GameState;
  /** Every event in order, each with the state right after it. Empty unless `record` was set. */
  frames: Frame[];
}

export function applyAction(state: GameState, action: Action, record = false): ApplyResult {
  const problem = validate(state, action);
  if (problem) throw new IllegalAction(problem);
  const sim = new Sim(cloneState(state), record);
  sim.act(action);
  return { state: sim.s, frames: sim.result() };
}

/**
 * Lets the Hand run `ticks` hours with nobody playing a card. Used by the AI
 * to see what the dial as it stands is going to do.
 */
export function project(state: GameState, ticks: number): GameState {
  const sim = new Sim(cloneState(state), false);
  for (let i = 0; i < ticks && sim.s.winner === null; i++) sim.tick();
  return sim.s;
}

/** Hours until the Hand's regular sweep reaches `hour` (1..12), ignoring effects. */
export const turnsUntil = (s: GameState, hour: number): number => ahead(s.hand, hour) || HOURS;

/** Ticks left before the final Midnight, ignoring effects. */
export function ticksLeft(s: GameState): number {
  return (s.revolutions - s.revolution - 1) * HOURS + (ahead(s.hand, MIDNIGHT) || HOURS);
}
