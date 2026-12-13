import { CARDS, card } from './cards.ts';
import type { CardId, Choir } from './types.ts';
import { DECK_SIZE } from './types.ts';

const expand = (list: Record<CardId, number>): CardId[] => Object.entries(list).flatMap(([id, n]) => Array<CardId>(n).fill(id));

export interface DeckDef {
  id: string;
  name: string;
  choir: Choir;
  blurb: string;
  cards: CardId[];
}

/** The four foundry decks every ringer owns from the first night. */
export const STARTER_DECKS: DeckDef[] = [
  {
    id: 'ember', name: 'Foundry Fire', choir: 'ember',
    blurb: 'Crack whatever your rival hangs before the Hand can reach it.',
    cards: expand({ cinder: 2, ashen: 2, forge: 2, slag: 2, bellows: 1, kiln: 1, hammerfall: 2, tin: 2, bronze: 2 }),
  },
  {
    id: 'lumen', name: 'Glasslight', choir: 'lumen',
    blurb: 'Bright, breakable bells that answer each other across the Dial.',
    cards: expand({ wren: 2, mirror: 2, prism: 1, votive: 2, hush: 1, halo: 2, refract: 1, bronze: 2, tin: 1, handbell: 2 }),
  },
  {
    id: 'ballast', name: 'Deep Keel', choir: 'ballast',
    blurb: 'Heavy iron that outlasts the night, and fog for everything else.',
    cards: expand({ anchor: 2, mooring: 2, rustwarden: 2, drag: 1, deadweight: 1, fog: 2, quench: 1, damp: 1, bronze: 2, bourdon: 1, tin: 1 }),
  },
  {
    id: 'quick', name: 'Loose Hours', choir: 'quick',
    blurb: 'Push the Hand, pull the Hand, and never be where it expects.',
    cards: expand({ quickchime: 2, pendulum: 1, skipjack: 2, slipgear: 2, vagrant: 1, twins: 2, rewind: 1, lurch: 2, bronze: 2, scrap: 1 }),
  },
];

export const maxCopies = (id: CardId): number => (card(id).rarity === 'masterwork' ? 1 : 2);

/** `null` if the deck is legal, otherwise what is wrong with it. `owned` limits copies when given. */
export function deckProblem(deck: CardId[], owned?: Record<CardId, number>): string | null {
  if (deck.length !== DECK_SIZE) return `A deck holds exactly ${DECK_SIZE} cards (this has ${deck.length}).`;
  const counts: Record<CardId, number> = {};
  for (const id of deck) {
    const def = CARDS[id];
    if (!def || def.token) return `${id} is not a card you can put in a deck.`;
    counts[id] = (counts[id] ?? 0) + 1;
    if (counts[id] > maxCopies(id)) return `Too many copies of ${def.name}.`;
    if (owned && counts[id] > (owned[id] ?? 0)) return `You do not own enough copies of ${def.name}.`;
  }
  if (!deck.some((id) => CARDS[id].kind === 'bell')) return 'A deck needs at least one bell.';
  return null;
}
