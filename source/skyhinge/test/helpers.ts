import { CARDS } from '../src/engine/cards.ts';
import { applyAction, createMatch } from '../src/engine/engine.ts';
import type { Action, Bell, CardId, GameState, OmenId, PlayerId } from '../src/engine/types.ts';

export interface Scene {
  /** [hour index, card, owner] */
  bells?: [number, CardId, PlayerId][];
  hands?: [CardId[], CardId[]];
  hand?: number;
  omen?: OmenId;
  active?: PlayerId;
  sky?: number;
}

/** A hand-built position: plain tin decks, no omens, the Hand wherever the test wants it. */
export function scene(sc: Scene = {}): GameState {
  const tin = Array<CardId>(16).fill('tin');
  const s = createMatch({ seed: 7, decks: [tin, tin], first: sc.active ?? 0, omens: ['still', 'still', 'still'] });
  s.omen = sc.omen ?? 'still';
  s.hand = sc.hand ?? 11;
  s.sky = sc.sky ?? 0;
  if (sc.hands) {
    s.players[0].hand = [...sc.hands[0]];
    s.players[1].hand = [...sc.hands[1]];
  }
  for (const [hour, id, owner] of sc.bells ?? []) s.dial[hour] = bell(s, id, owner);
  return s;
}

export function bell(s: GameState, id: CardId, owner: PlayerId): Bell {
  const def = CARDS[id];
  return { uid: s.nextUid++, card: id, owner, origin: owner, temper: def.temper, toneMod: 0, veiled: def.keywords?.includes('veil') ?? false, muffled: false };
}

export const act = (s: GameState, a: Action): GameState => applyAction(s, a).state;
export const pass = (s: GameState): GameState => act(s, { type: 'pass' });
/** Play the first copy of `id` from the active hand. */
export const hang = (s: GameState, id: CardId, hour: number): GameState =>
  act(s, { type: 'hang', card: s.players[s.active].hand.indexOf(id), hour });
export const stroke = (s: GameState, id: CardId, target: number | null = null): GameState =>
  act(s, { type: 'stroke', card: s.players[s.active].hand.indexOf(id), target });
