/**
 * The ringer's save: collection, decks, filings, rank, achievements, records.
 * Everything here is pure data in, data out; `store.ts` does the persistence.
 * Filings only ever buy cards and dial finishes, and every card is also
 * reachable by play alone, so nothing here can be paid past.
 */
import type { Level } from '../ai/ai.ts';
import { CARDS, COLLECTIBLE } from '../engine/cards.ts';
import { STARTER_DECKS, deckProblem, maxCopies } from '../engine/decks.ts';
import type { CardId, Choir, EndReason, PlayerStats } from '../engine/types.ts';
import { NIGHTS } from './campaign.ts';

export type Mode = 'vigil' | 'open' | 'daily' | 'hotseat' | 'tutorial';

export interface SavedDeck {
  id: string;
  name: string;
  cards: CardId[];
}

export interface Settings {
  master: number;
  music: number;
  sfx: number;
  speed: 'calm' | 'brisk' | 'swift';
  reduceMotion: boolean;
  hints: boolean;
}

export interface Records {
  played: number;
  won: number;
  lost: number;
  drawn: number;
  daybreaks: number;
  bestStrike: number;
  pulled: number;
  silenced: number;
  streak: number;
  bestStreak: number;
  byLevel: Record<Level, { played: number; won: number }>;
  choirWins: Partial<Record<Choir, number>>;
}

export interface Save {
  v: 1;
  filings: number;
  xp: number;
  owned: Record<CardId, number>;
  decks: SavedDeck[];
  activeDeck: string;
  /** Nights of the Vigil cleared, in order. */
  vigil: number;
  records: Records;
  achievements: Record<string, true>;
  daily: Record<string, { won: boolean; sky: number }>;
  dailyStreak: number;
  lastDailyWin: string | null;
  finishes: string[];
  finish: string;
  tutorialDone: boolean;
  settings: Settings;
}

export const COST: Record<string, number> = { common: 30, uncommon: 60, masterwork: 140 };
export const castCost = (id: CardId): number => COST[CARDS[id].rarity];

export interface Finish {
  id: string;
  name: string;
  cost: number;
  note: string;
}
export const FINISHES: Finish[] = [
  { id: 'brass', name: 'Foundry Brass', cost: 0, note: 'The Dial as it was cast.' },
  { id: 'verdigris', name: 'Verdigris', cost: 150, note: 'Nine centuries of weather.' },
  { id: 'bone', name: 'Bone & Ink', cost: 150, note: 'The almanac-maker’s copy.' },
  { id: 'obsidian', name: 'Obsidian', cost: 300, note: 'Cut from the night itself.' },
];

export const RANKS: { name: string; xp: number }[] = [
  { name: 'Rope Novice', xp: 0 },
  { name: 'Ringer', xp: 120 },
  { name: 'Change Ringer', xp: 300 },
  { name: 'Tollkeeper', xp: 600 },
  { name: 'Hourwright', xp: 1000 },
  { name: 'Dial Warden', xp: 1600 },
  { name: 'Keeper of the Hinge', xp: 2500 },
];

export function rankOf(xp: number): { index: number; name: string; next: number | null; floor: number } {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
  return { index: i, name: RANKS[i].name, next: RANKS[i + 1]?.xp ?? null, floor: RANKS[i].xp };
}

export function starterCollection(): Record<CardId, number> {
  const owned: Record<CardId, number> = {};
  for (const d of STARTER_DECKS) {
    const counts: Record<CardId, number> = {};
    for (const id of d.cards) counts[id] = (counts[id] ?? 0) + 1;
    for (const [id, n] of Object.entries(counts)) owned[id] = Math.max(owned[id] ?? 0, n);
  }
  return owned;
}

export function defaultSave(): Save {
  return {
    v: 1,
    filings: 60,
    xp: 0,
    owned: starterCollection(),
    decks: [],
    activeDeck: 'ember',
    vigil: 0,
    records: {
      played: 0, won: 0, lost: 0, drawn: 0, daybreaks: 0, bestStrike: 0, pulled: 0, silenced: 0, streak: 0, bestStreak: 0,
      byLevel: { easy: { played: 0, won: 0 }, medium: { played: 0, won: 0 }, hard: { played: 0, won: 0 } },
      choirWins: {},
    },
    achievements: {},
    daily: {},
    dailyStreak: 0,
    lastDailyWin: null,
    finishes: ['brass'],
    finish: 'brass',
    tutorialDone: false,
    settings: { master: 0.8, music: 0.6, sfx: 0.9, speed: 'brisk', reduceMotion: false, hints: true },
  };
}

/** Accepts anything that came out of storage and returns a usable save. */
export function reviveSave(raw: unknown): Save {
  const base = defaultSave();
  if (!raw || typeof raw !== 'object' || (raw as Save).v !== 1) return base;
  const r = raw as Partial<Save>;
  const save: Save = {
    ...base,
    ...r,
    records: { ...base.records, ...r.records, byLevel: { ...base.records.byLevel, ...r.records?.byLevel } },
    settings: { ...base.settings, ...r.settings },
    owned: { ...base.owned },
  };
  for (const [id, n] of Object.entries(r.owned ?? {})) {
    if (CARDS[id] && !CARDS[id].token) save.owned[id] = Math.max(save.owned[id] ?? 0, Math.min(maxCopies(id), Math.floor(Number(n)) || 0));
  }
  save.filings = Math.max(0, Math.floor(Number(save.filings)) || 0);
  save.xp = Math.max(0, Math.floor(Number(save.xp)) || 0);
  save.vigil = Math.max(0, Math.min(NIGHTS.length, Math.floor(Number(save.vigil)) || 0));
  save.decks = (Array.isArray(r.decks) ? r.decks : []).filter((d) => d && Array.isArray(d.cards) && deckProblem(d.cards, save.owned) === null).slice(0, 8);
  if (!allDecks(save).some((d) => d.id === save.activeDeck)) save.activeDeck = 'ember';
  if (!FINISHES.some((f) => f.id === save.finish) || !save.finishes.includes(save.finish)) save.finish = 'brass';
  return save;
}

export const allDecks = (save: Save): SavedDeck[] => [...STARTER_DECKS.map((d) => ({ id: d.id, name: d.name, cards: d.cards })), ...save.decks];
export const activeDeck = (save: Save): SavedDeck => allDecks(save).find((d) => d.id === save.activeDeck) ?? allDecks(save)[0];

/** The choir most of a deck belongs to (Unsung only if nothing else is there). */
export function deckChoir(cards: CardId[]): Choir {
  const n: Partial<Record<Choir, number>> = {};
  for (const id of cards) {
    const c = CARDS[id].choir;
    if (c !== 'unsung') n[c] = (n[c] ?? 0) + 1;
  }
  const top = (Object.entries(n) as [Choir, number][]).sort((a, b) => b[1] - a[1])[0];
  return top ? top[0] : 'unsung';
}

/* ---------------------------------------------------------------- economy */

export function castCard(save: Save, id: CardId): Save | string {
  const def = CARDS[id];
  if (!def || def.token) return 'That is not a card.';
  const have = save.owned[id] ?? 0;
  if (have >= maxCopies(id)) return 'You already own every copy you can use.';
  const cost = castCost(id);
  if (save.filings < cost) return `You need ${cost - save.filings} more filings.`;
  return { ...save, filings: save.filings - cost, owned: { ...save.owned, [id]: have + 1 } };
}

export function buyFinish(save: Save, id: string): Save | string {
  const f = FINISHES.find((x) => x.id === id);
  if (!f) return 'No such finish.';
  if (save.finishes.includes(id)) return { ...save, finish: id };
  if (save.filings < f.cost) return `You need ${f.cost - save.filings} more filings.`;
  return { ...save, filings: save.filings - f.cost, finishes: [...save.finishes, id], finish: id };
}

export function saveDeck(save: Save, deck: SavedDeck): Save | string {
  const problem = deckProblem(deck.cards, save.owned);
  if (problem) return problem;
  if (STARTER_DECKS.some((d) => d.id === deck.id)) return 'Foundry decks cannot be overwritten.';
  const name = deck.name.trim().slice(0, 24) || 'Unnamed deck';
  const decks = save.decks.filter((d) => d.id !== deck.id);
  if (decks.length >= 8) return 'You can keep eight decks of your own.';
  return { ...save, decks: [...decks, { ...deck, name }], activeDeck: deck.id };
}

export function deleteDeck(save: Save, id: string): Save {
  const decks = save.decks.filter((d) => d.id !== id);
  return { ...save, decks, activeDeck: save.activeDeck === id ? 'ember' : save.activeDeck };
}

/* ----------------------------------------------------------- achievements */

export interface Achievement {
  id: string;
  name: string;
  text: string;
}
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', name: 'First Light', text: 'Win a night.' },
  { id: 'daybreak', name: 'Daybreak', text: 'Win by pulling the Sky all the way to Dawn.' },
  { id: 'hair', name: 'By a Hair', text: 'Win at the Reckoning with the Sky just 1 on your side.' },
  { id: 'dark', name: 'Out of the Dark', text: 'Win a night after the Sky stood 8 or more against you.' },
  { id: 'breaker', name: 'Bellbreaker', text: 'Silence 5 rival bells in one night.' },
  { id: 'loud', name: 'Heard in the Next City', text: 'Pull 6 or more with a single strike.' },
  { id: 'echo', name: 'Answering Voices', text: 'Cause 4 Echoes in one night.' },
  { id: 'quiet', name: 'Bells Only', text: 'Win a night without playing a stroke.' },
  { id: 'foundries', name: 'Four Foundries', text: 'Win with a deck of each choir.' },
  { id: 'warden', name: 'Unmissable', text: 'Beat a Warden-level rival.' },
  { id: 'vigil', name: 'The Long Vigil', text: 'Clear all eight nights of the Vigil.' },
  { id: 'daily3', name: 'Three Tolls', text: 'Win the Daily Toll three days running.' },
  { id: 'collector', name: 'Full Peal', text: 'Own every card.' },
];

/* ---------------------------------------------------------------- results */

export interface MatchSummary {
  mode: Mode;
  level: Level;
  outcome: 'win' | 'loss' | 'draw' | 'conceded';
  reason: EndReason;
  /** Final Sky from the player's side: positive is good. */
  sky: number;
  /** The worst the Sky ever stood for the player. */
  worstSky: number;
  stats: PlayerStats;
  deck: CardId[];
  /** Vigil: index of the night played. */
  night?: number;
  dailyKey?: string;
}

export interface Rewards {
  filings: number;
  xp: number;
  card: CardId | null;
  achievements: Achievement[];
  rankUp: string | null;
  notes: string[];
}

const LEVEL_MULT: Record<Level, number> = { easy: 1, medium: 1.5, hard: 2 };
const previousDay = (key: string): string => {
  const [y, m, d] = key.split('-').map(Number);
  const t = new Date(y, m - 1, d - 1);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
};

/** Applies a finished match to the save. Hotseat and conceded nights pay nothing. */
export function settleMatch(save: Save, m: MatchSummary): { save: Save; rewards: Rewards } {
  const next: Save = structuredClone(save);
  const rewards: Rewards = { filings: 0, xp: 0, card: null, achievements: [], rankUp: null, notes: [] };
  if (m.mode === 'hotseat') return { save: next, rewards };
  const won = m.outcome === 'win';
  const r = next.records;

  if (m.mode === 'tutorial') {
    if (!next.tutorialDone) {
      next.tutorialDone = true;
      rewards.filings = 40;
      rewards.notes.push('First lesson finished');
    }
  } else {
    r.played++;
    r.byLevel[m.level].played++;
    if (won) {
      r.won++;
      r.byLevel[m.level].won++;
      r.streak++;
      r.bestStreak = Math.max(r.bestStreak, r.streak);
      if (m.reason === 'daybreak' || m.reason === 'nightfall') r.daybreaks++;
      const choir = deckChoir(m.deck);
      r.choirWins[choir] = (r.choirWins[choir] ?? 0) + 1;
    } else {
      r.streak = 0;
      if (m.outcome === 'draw') r.drawn++;
      else r.lost++;
    }
    r.bestStrike = Math.max(r.bestStrike, m.stats.bestStrike);
    r.pulled += m.stats.pulled;
    r.silenced += m.stats.silenced;

    if (won) rewards.filings = Math.round(30 * LEVEL_MULT[m.level]) + Math.min(12, Math.max(0, m.sky));
    else if (m.outcome === 'draw') rewards.filings = 15;
    else if (m.outcome === 'loss') rewards.filings = 8;

    if (m.mode === 'vigil' && won && m.night !== undefined && m.night === next.vigil && NIGHTS[m.night]) {
      const night = NIGHTS[m.night];
      next.vigil++;
      rewards.filings += night.reward.filings;
      rewards.notes.push(`${night.rival} bested`);
      const c = night.reward.card;
      if (c && (next.owned[c] ?? 0) < maxCopies(c)) {
        next.owned[c] = (next.owned[c] ?? 0) + 1;
        rewards.card = c;
      }
    }
    if (m.mode === 'daily' && m.dailyKey) {
      const prev = next.daily[m.dailyKey];
      if (!prev || (won && !prev.won) || m.sky > prev.sky) next.daily[m.dailyKey] = { won: won || !!prev?.won, sky: Math.max(m.sky, prev?.sky ?? -99) };
      if (won && !prev?.won) {
        rewards.filings += 50;
        rewards.notes.push('Daily Toll answered');
        next.dailyStreak = next.lastDailyWin === previousDay(m.dailyKey) ? next.dailyStreak + 1 : 1;
        next.lastDailyWin = m.dailyKey;
      } else if (prev?.won) {
        // A day's Toll pays once; replays are for the record only.
        rewards.filings = 0;
      }
    }
  }

  rewards.xp = rewards.filings;
  const before = rankOf(next.xp);
  next.filings += rewards.filings;
  next.xp += rewards.xp;
  const after = rankOf(next.xp);
  if (after.index > before.index) rewards.rankUp = after.name;

  const grant = (id: string, cond: boolean): void => {
    if (cond && !next.achievements[id]) {
      next.achievements[id] = true;
      rewards.achievements.push(ACHIEVEMENTS.find((a) => a.id === id)!);
    }
  };
  if (m.mode !== 'tutorial') {
    grant('first', won);
    grant('daybreak', won && m.reason !== 'reckoning');
    grant('hair', won && m.reason === 'reckoning' && m.sky === 1);
    grant('dark', won && m.worstSky <= -8);
    grant('breaker', m.stats.silenced >= 5);
    grant('loud', m.stats.bestStrike >= 6);
    grant('echo', m.stats.echoes >= 4);
    grant('quiet', won && m.stats.strokes === 0);
    grant('foundries', (['ember', 'lumen', 'ballast', 'quick'] as Choir[]).every((c) => (r.choirWins[c] ?? 0) > 0));
    grant('warden', won && m.level === 'hard');
    grant('vigil', next.vigil >= NIGHTS.length);
    grant('daily3', next.dailyStreak >= 3);
  }
  grant('collector', COLLECTIBLE.every((c) => (next.owned[c.id] ?? 0) > 0));
  return { save: next, rewards };
}

export function collectionProgress(save: Save): { owned: number; total: number } {
  return { owned: COLLECTIBLE.filter((c) => (save.owned[c.id] ?? 0) > 0).length, total: COLLECTIBLE.length };
}
