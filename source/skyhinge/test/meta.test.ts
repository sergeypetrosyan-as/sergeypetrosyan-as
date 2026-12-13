import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COLLECTIBLE } from '../src/engine/cards.ts';
import { STARTER_DECKS, deckProblem } from '../src/engine/decks.ts';
import { createMatch } from '../src/engine/engine.ts';
import { NIGHTS, dailyFor, nightConfig } from '../src/meta/campaign.ts';
import {
  type MatchSummary, buyFinish, castCard, castCost, defaultSave, deckChoir, rankOf, reviveSave, saveDeck, settleMatch,
} from '../src/meta/progression.ts';

const stats = { pulled: 14, strikes: 8, cracks: 2, silenced: 1, bestStrike: 4, hung: 9, strokes: 1, echoes: 0 };
const win = (over: Partial<MatchSummary> = {}): MatchSummary => ({
  mode: 'open', level: 'medium', outcome: 'win', reason: 'reckoning', sky: 3, worstSky: -2, stats, deck: STARTER_DECKS[0].cards, ...over,
});

test('every Vigil night has a legal deck and a config the engine accepts', () => {
  assert.equal(NIGHTS.length, 8);
  for (const n of NIGHTS) {
    assert.equal(deckProblem(n.deck), null, n.rival);
    const s = createMatch(nightConfig(n, STARTER_DECKS[0].cards, 5));
    assert.equal(s.sky, n.startSky ?? 0);
    assert.equal(s.dial.filter(Boolean).length, n.presets?.length ?? 0);
  }
});

test('the Daily Toll is the same for everyone on a day and differs between days', () => {
  const a = dailyFor(new Date(2026, 11, 12));
  const b = dailyFor(new Date(2026, 11, 12));
  const c = dailyFor(new Date(2026, 11, 13));
  assert.deepEqual(a, b);
  assert.notEqual(a.seed, c.seed);
  assert.equal(deckProblem(a.playerDeck), null);
  assert.equal(deckProblem(a.rivalDeck), null);
  assert.notEqual(a.playerChoir, a.rivalChoir);
  assert.equal(deckChoir(a.playerDeck), a.playerChoir);
});

test('a new ringer owns all four foundry decks', () => {
  const s = defaultSave();
  for (const d of STARTER_DECKS) assert.equal(deckProblem(d.cards, s.owned), null);
});

test('casting spends filings, respects copy limits and never goes negative', () => {
  let s = defaultSave();
  s.filings = castCost('pyre');
  const r = castCard(s, 'pyre');
  assert.ok(typeof r !== 'string');
  s = r as typeof s;
  assert.equal(s.filings, 0);
  assert.equal(s.owned.pyre, 1);
  assert.equal(typeof castCard(s, 'pyre'), 'string', 'masterworks are one copy');
  assert.equal(typeof castCard(s, 'retune'), 'string', 'cannot afford');
  assert.equal(typeof castCard(s, 'twin'), 'string', 'tokens cannot be cast');
});

test('wins pay more than losses, harder rivals pay more, conceding pays nothing', () => {
  const base = defaultSave();
  const w = settleMatch(base, win()).rewards.filings;
  const hard = settleMatch(base, win({ level: 'hard' })).rewards.filings;
  const loss = settleMatch(base, win({ outcome: 'loss', sky: -4 })).rewards.filings;
  const conceded = settleMatch(base, win({ outcome: 'conceded', sky: -4 })).rewards.filings;
  assert.ok(hard > w && w > loss && loss > 0);
  assert.equal(conceded, 0);
  assert.equal(settleMatch(base, win({ mode: 'hotseat' })).rewards.filings, 0);
});

test('a Vigil night pays its prize once and only in order', () => {
  let s = defaultSave();
  const first = settleMatch(s, win({ mode: 'vigil', night: 0, level: 'easy' }));
  assert.equal(first.save.vigil, 1);
  assert.equal(first.rewards.card, NIGHTS[0].reward.card);
  s = first.save;
  const again = settleMatch(s, win({ mode: 'vigil', night: 0, level: 'easy' }));
  assert.equal(again.save.vigil, 1);
  assert.equal(again.rewards.card, null);
  assert.ok(again.rewards.filings < first.rewards.filings);
  const skip = settleMatch(s, win({ mode: 'vigil', night: 5, level: 'hard' }));
  assert.equal(skip.save.vigil, 1, 'a later night cannot be claimed early');
});

test('the Daily Toll pays once per day and tracks a streak', () => {
  let s = defaultSave();
  const d1 = settleMatch(s, win({ mode: 'daily', dailyKey: '2026-12-10' }));
  assert.ok(d1.rewards.filings >= 50);
  s = d1.save;
  assert.equal(settleMatch(s, win({ mode: 'daily', dailyKey: '2026-12-10' })).rewards.filings, 0);
  s = settleMatch(s, win({ mode: 'daily', dailyKey: '2026-12-11' })).save;
  const d3 = settleMatch(s, win({ mode: 'daily', dailyKey: '2026-12-12' }));
  assert.equal(d3.save.dailyStreak, 3);
  assert.ok(d3.rewards.achievements.some((a) => a.id === 'daily3'));
  const gap = settleMatch(d3.save, win({ mode: 'daily', dailyKey: '2026-12-20' }));
  assert.equal(gap.save.dailyStreak, 1);
});

test('achievements are granted once', () => {
  const a = settleMatch(defaultSave(), win({ reason: 'daybreak', sky: 12, worstSky: -9, stats: { ...stats, strokes: 0, bestStrike: 6 } }));
  const ids = a.rewards.achievements.map((x) => x.id).sort();
  assert.deepEqual(ids, ['dark', 'daybreak', 'first', 'loud', 'quiet']);
  const b = settleMatch(a.save, win({ reason: 'daybreak', sky: 12 }));
  assert.deepEqual(b.rewards.achievements, []);
});

test('the tutorial pays once and does not touch the record', () => {
  const a = settleMatch(defaultSave(), win({ mode: 'tutorial', level: 'easy' }));
  assert.equal(a.rewards.filings, 40);
  assert.equal(a.save.records.played, 0);
  assert.equal(settleMatch(a.save, win({ mode: 'tutorial', level: 'easy' })).rewards.filings, 0);
});

test('custom decks must be legal and owned', () => {
  const s = defaultSave();
  assert.equal(typeof saveDeck(s, { id: 'c1', name: 'x', cards: Array(16).fill('pyre') }), 'string');
  assert.equal(typeof saveDeck(s, { id: 'ember', name: 'x', cards: STARTER_DECKS[0].cards }), 'string');
  const ok = saveDeck(s, { id: 'c1', name: '  Mine  ', cards: STARTER_DECKS[1].cards });
  assert.ok(typeof ok !== 'string' && ok.decks[0].name === 'Mine' && ok.activeDeck === 'c1');
});

test('finishes and ranks', () => {
  const s = defaultSave();
  assert.equal(typeof buyFinish(s, 'obsidian'), 'string');
  const rich = buyFinish({ ...s, filings: 500 }, 'obsidian');
  assert.ok(typeof rich !== 'string' && rich.finish === 'obsidian' && rich.filings === 200);
  assert.equal(rankOf(0).index, 0);
  assert.equal(rankOf(120).index, 1);
  assert.equal(rankOf(99999).next, null);
});

test('reviveSave survives garbage and clamps tampering', () => {
  assert.deepEqual(reviveSave(null), defaultSave());
  assert.deepEqual(reviveSave('nonsense'), defaultSave());
  const t = reviveSave({ v: 1, filings: -500, owned: { pyre: 99, twin: 2, nope: 4 }, vigil: 40, finish: 'gold', activeDeck: 'zzz', decks: [{ id: 'x', name: 'bad', cards: ['tin'] }] });
  assert.equal(t.filings, 0);
  assert.equal(t.owned.pyre, 1);
  assert.equal(t.owned.twin, undefined);
  assert.equal(t.vigil, 8);
  assert.equal(t.finish, 'brass');
  assert.equal(t.activeDeck, 'ember');
  assert.equal(t.decks.length, 0);
  assert.equal(COLLECTIBLE.length, 45);
});
