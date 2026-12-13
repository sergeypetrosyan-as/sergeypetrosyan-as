/**
 * Opponents. Every level plays by the same rules with the same cards and sees
 * only what a human in its seat would see: its own hand, the dial, both
 * discard piles. Rival hands, deck order and veiled bells are re-dealt from a
 * belief built on what the rival has shown so far (`determinize`). The levels
 * differ in how far they look and how carefully, never in bonuses.
 */
import { CARDS, COLLECTIBLE } from '../engine/cards.ts';
import { applyAction, cloneState, legalActions, project, ticksLeft } from '../engine/engine.ts';
import type { Rng } from '../engine/rng.ts';
import type { Action, CardId, Choir, GameState, PlayerId } from '../engine/types.ts';
import { HOURS, other } from '../engine/types.ts';

export type Level = 'easy' | 'medium' | 'hard';
export const LEVELS: Level[] = ['easy', 'medium', 'hard'];
export const LEVEL_NAMES: Record<Level, string> = { easy: 'Novice', medium: 'Ringer', hard: 'Warden' };

/** Cards the rival might hold, weighted by the choirs they have shown. */
export function beliefPool(s: GameState, me: PlayerId): CardId[] {
  const rival = other(me);
  const shown: CardId[] = [...s.players[rival].discard];
  for (const b of s.dial) if (b && b.origin === rival && !b.veiled) shown.push(b.card);
  const choirs = new Set<Choir>(shown.map((id) => CARDS[id].choir));
  choirs.add('unsung');
  const pool: CardId[] = [];
  for (const c of COLLECTIBLE) {
    if (shown.length && !choirs.has(c.choir)) continue;
    pool.push(c.id);
    if (c.rarity === 'common') pool.push(c.id);
  }
  // Decks run two copies of most cards: something played once is likely held again.
  for (const id of shown) if (!CARDS[id].token) pool.push(id, id);
  return pool;
}

const VEILED: CardId[] = COLLECTIBLE.filter((c) => c.keywords?.includes('veil')).map((c) => c.id);

/** A full state consistent with everything `me` can see, with the unknowns re-dealt. */
export function determinize(s: GameState, me: PlayerId, rng: Rng): GameState {
  const d = cloneState(s);
  const rival = other(me);
  const pool = beliefPool(s, me);
  const r = d.players[rival];
  r.hand = r.hand.map(() => rng.pick(pool));
  r.deck = r.deck.map(() => rng.pick(pool));
  rng.shuffle(d.players[me].deck);
  for (const b of d.dial) {
    if (b && b.veiled && b.owner === rival) {
      b.card = rng.pick(VEILED);
      b.temper = CARDS[b.card].temper;
    }
  }
  return d;
}

const WIN = 1000;

/** How good `s` looks for `me`: let the dial run and see where the Sky ends up. */
export function evaluate(s: GameState, me: PlayerId, horizon = HOURS): number {
  const sign = me === 0 ? 1 : -1;
  if (s.winner !== null) return s.winner === 'draw' ? 0 : s.winner === me ? WIN + sign * s.sky : -WIN + sign * s.sky;
  const left = ticksLeft(s);
  const look = Math.min(left, horizon);
  const f = project(s, look);
  if (f.winner !== null) return (f.winner === 'draw' ? 0 : f.winner === me ? WIN / 2 : -WIN / 2) + sign * f.sky * 2;
  let score = sign * f.sky * 3;
  const passes = Math.ceil((left - look) / HOURS);
  for (const b of f.dial) {
    if (!b) continue;
    const def = CARDS[b.card];
    const worth = (def.tone + b.toneMod + 0.5) * Math.min(b.temper, passes) * 0.8 + b.temper * 0.15;
    score += b.owner === me ? worth : -worth;
  }
  score += (s.players[me].hand.length - s.players[other(me)].hand.length) * 0.5;
  return score;
}

interface Scored {
  action: Action;
  score: number;
}

function scoreAll(s: GameState, me: PlayerId, horizon: number): Scored[] {
  return legalActions(s).map((action) => {
    let score = evaluate(applyAction(s, action).state, me, horizon);
    // Doing nothing is a last resort; trading a dead card for a live one beats it.
    if (action.type === 'pass') score -= 0.6;
    if (action.type === 'recast') score -= 0.3;
    return { action, score };
  });
}

const best = (list: Scored[]): Scored => list.reduce((a, b) => (b.score > a.score ? b : a));

export function chooseAction(state: GameState, level: Level, rng: Rng): Action {
  const me = state.active;
  const view = determinize(state, me, rng);

  if (level === 'easy') {
    // Looks four hours ahead, misjudges freely, and sometimes just hangs something.
    const scored = scoreAll(view, me, 4);
    const plays = scored.filter((x) => x.action.type === 'hang' || x.action.type === 'stroke');
    if (plays.length && rng.next() < 0.3) return rng.pick(plays).action;
    for (const x of scored) x.score += (rng.next() - 0.5) * 7;
    return best(scored).action;
  }

  const scored = scoreAll(view, me, HOURS);
  for (const x of scored) x.score += rng.next() * 0.05;
  if (level === 'medium') return best(scored).action;

  // Warden: for the strongest candidates, deal the rival a few plausible hands
  // and assume the reply that hurts most.
  const candidates = scored.sort((a, b) => b.score - a.score).slice(0, 7);
  const worlds = [view, determinize(state, me, rng), determinize(state, me, rng)];
  let pick = candidates[0];
  let pickScore = -Infinity;
  for (const c of candidates) {
    let total = 0;
    for (const w of worlds) {
      const after = applyAction(w, c.action).state;
      if (after.winner !== null) {
        total += evaluate(after, me);
        continue;
      }
      let worst = Infinity;
      for (const reply of legalActions(after)) {
        const v = evaluate(applyAction(after, reply).state, me);
        if (v < worst) worst = v;
      }
      total += worst;
    }
    const avg = total / worlds.length + (c.score - candidates[0].score) * 0.15;
    if (avg > pickScore) {
      pickScore = avg;
      pick = c;
    }
  }
  return pick.action;
}
