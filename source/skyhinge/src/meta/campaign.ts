/** The Long Vigil: eight nights, eight rivals, each with a deck and a house rule. */
import type { Level } from '../ai/ai.ts';
import { COLLECTIBLE } from '../engine/cards.ts';
import { STARTER_DECKS, maxCopies } from '../engine/decks.ts';
import { RANDOM_OMENS } from '../engine/omens.ts';
import { Rng, hashString } from '../engine/rng.ts';
import type { CardId, Choir, MatchConfig, OmenId, Preset } from '../engine/types.ts';
import { DECK_SIZE } from '../engine/types.ts';

const expand = (list: Record<CardId, number>): CardId[] => Object.entries(list).flatMap(([id, n]) => Array<CardId>(n).fill(id));

export interface Night {
  id: string;
  rival: string;
  title: string;
  choir: Choir;
  level: Level;
  intro: string;
  /** Shown before the night: what is different about this one. */
  rule: string;
  deck: CardId[];
  omens?: OmenId[];
  startSky?: number;
  presets?: Preset[];
  reward: { filings: number; card?: CardId };
}

export const NIGHTS: Night[] = [
  {
    id: 'tamsin', rival: 'Brother Tamsin', title: 'The Novice at the Rope', choir: 'unsung', level: 'easy',
    intro: 'He was handed a tin bell and a rope this morning. He is very sorry about all of this.',
    rule: 'Still Air all night. No omens.',
    deck: expand({ tin: 2, bronze: 2, bourdon: 1, handbell: 2, tocsin: 2, twelfth: 1, scrap: 2, cinder: 2, wren: 2 }),
    omens: ['still', 'still', 'still'],
    reward: { filings: 60, card: 'tocsin' },
  },
  {
    id: 'odile', rival: 'Odile Varr', title: 'Glasswright of the Lantern Row', choir: 'lumen', level: 'easy',
    intro: 'Her bells last one note each. She has never needed a second.',
    rule: 'Thin Air on the first revolution: even hours ring louder.',
    deck: STARTER_DECKS[1].cards,
    omens: ['thinair', 'still', 'longshadow'],
    reward: { filings: 70, card: 'afterimage' },
  },
  {
    id: 'osk', rival: 'Ferryman Osk', title: 'Who Has All Night', choir: 'ballast', level: 'medium',
    intro: 'He does not hurry. In thirty years the river has never once been late.',
    rule: 'Osk begins with an Anchor Bell already hanging at VI.',
    deck: STARTER_DECKS[2].cards,
    presets: [{ hour: 5, card: 'anchor', owner: 1 }],
    reward: { filings: 80, card: 'twelfth' },
  },
  {
    id: 'pell', rival: 'Pell & Pell', title: 'The Mercury Twins', choir: 'quick', level: 'medium',
    intro: 'One of them is always just arriving. The other has always just left.',
    rule: 'Tailwind all night: every Weight is 1 lighter.',
    deck: STARTER_DECKS[3].cards,
    omens: ['tailwind', 'tailwind', 'tailwind'],
    reward: { filings: 90, card: 'second' },
  },
  {
    id: 'cindra', rival: 'Mother Cindra', title: 'Mistress of the Emberfoundry', choir: 'ember', level: 'medium',
    intro: 'She has cracked more bells than she has cast, and she has cast thousands.',
    rule: 'Brittle Hour all night: every Crack bites 1 deeper.',
    deck: expand({ cinder: 2, ashen: 2, forge: 2, slag: 2, bellows: 1, kiln: 1, pyre: 1, hammerfall: 2, second: 1, bronze: 2 }),
    omens: ['brittle', 'brittle', 'brittle'],
    reward: { filings: 100, card: 'sleight' },
  },
  {
    id: 'sen', rival: 'Archivist Sen', title: 'Keeper of Covered Things', choir: 'lumen', level: 'hard',
    intro: 'Everything on her side of the Dial is under a cloth. Some of it is even dangerous.',
    rule: 'Sen begins with two veiled bells already hanging.',
    deck: expand({ wren: 2, mirror: 2, prism: 2, votive: 2, hush: 2, halo: 1, daystar: 1, refract: 1, afterimage: 1, damp: 2 }),
    presets: [{ hour: 3, card: 'votive', owner: 1 }, { hour: 9, card: 'hush', owner: 1 }],
    reward: { filings: 120, card: 'prism' },
  },
  {
    id: 'harbour', rival: 'The Harbour Chapter', title: 'Nine Voices, One Vote', choir: 'ballast', level: 'hard',
    intro: 'They voted on whether to let you ring tonight. It was not close.',
    rule: 'The Sky starts 3 toward Dusk.',
    deck: expand({ anchor: 2, mooring: 2, rustwarden: 2, deadweight: 2, fog: 2, keel: 1, quench: 2, damp: 1, bourdon: 2 }),
    startSky: -3,
    reward: { filings: 140, card: 'deadweight' },
  },
  {
    id: 'warden', rival: 'The Nightwarden', title: 'Who Stopped the Sky', choir: 'quick', level: 'hard',
    intro: 'The dusk has lasted nine hundred years because one ringer never misses. Tonight you find out who.',
    rule: 'The Sky starts 2 toward Dusk, and a Keelstone already hangs at XII.',
    deck: expand({ pendulum: 2, vagrant: 2, skipjack: 1, escapement: 1, rewind: 1, lurch: 1, kiln: 1, forge: 1, hammerfall: 2, mooring: 2, bourdon: 1, retune: 1 }),
    startSky: -2,
    presets: [{ hour: 11, card: 'keel', owner: 1 }],
    reward: { filings: 250, card: 'retune' },
  },
];

export function nightConfig(night: Night, playerDeck: CardId[], seed: number): MatchConfig {
  return {
    seed,
    decks: [playerDeck, night.deck],
    omens: night.omens,
    startSky: night.startSky,
    presets: night.presets,
  };
}

/* ------------------------------------------------------------ Daily Toll */

export const dateKey = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** A legal random deck built around one choir, from the whole collection. */
export function draftDeck(choir: Choir, rng: Rng): CardId[] {
  const home = COLLECTIBLE.filter((c) => c.choir === choir).map((c) => c.id);
  const rest = COLLECTIBLE.filter((c) => c.choir === 'unsung' && c.rarity !== 'masterwork').map((c) => c.id);
  const deck: CardId[] = [];
  const count = (id: CardId): number => deck.filter((x) => x === id).length;
  const fill = (pool: CardId[], n: number): void => {
    let guard = 0;
    while (deck.length < n && guard++ < 500) {
      const id = rng.pick(pool);
      if (count(id) < maxCopies(id)) deck.push(id);
    }
  };
  fill(home, 11);
  fill(rest, DECK_SIZE);
  return deck;
}

export interface Daily {
  key: string;
  seed: number;
  playerChoir: Choir;
  rivalChoir: Choir;
  playerDeck: CardId[];
  rivalDeck: CardId[];
  omens: OmenId[];
  level: Level;
}

/** Everyone gets the same borrowed deck, rival and omens on the same day. */
export function dailyFor(date: Date): Daily {
  const key = dateKey(date);
  const seed = hashString('skyhinge-daily-' + key);
  const rng = new Rng(seed);
  const choirs: Choir[] = ['ember', 'lumen', 'ballast', 'quick'];
  const playerChoir = rng.pick(choirs);
  const rivalChoir = rng.pick(choirs.filter((c) => c !== playerChoir));
  return {
    key,
    seed,
    playerChoir,
    rivalChoir,
    playerDeck: draftDeck(playerChoir, rng),
    rivalDeck: draftDeck(rivalChoir, rng),
    omens: rng.shuffle([...RANDOM_OMENS]).slice(0, 3),
    level: 'medium',
  };
}
