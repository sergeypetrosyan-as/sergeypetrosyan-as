import assert from 'node:assert/strict';
import { test } from 'node:test';
import { beliefPool, chooseAction, determinize, evaluate, type Level } from '../src/ai/ai.ts';
import { CARDS } from '../src/engine/cards.ts';
import { STARTER_DECKS } from '../src/engine/decks.ts';
import { createMatch, validate } from '../src/engine/engine.ts';
import { Rng } from '../src/engine/rng.ts';
import { playMatch } from './balance.ts';
import { act, scene } from './helpers.ts';

test('every level only ever chooses legal actions and finishes the night', () => {
  for (const level of ['easy', 'medium', 'hard'] as Level[]) {
    let s = createMatch({ seed: 11, decks: [STARTER_DECKS[0].cards, STARTER_DECKS[3].cards] });
    const rng = new Rng(3);
    let n = 0;
    while (s.winner === null && n++ < 300) {
      const a = chooseAction(s, level, rng);
      assert.equal(validate(s, a), null);
      s = act(s, a);
    }
    assert.notEqual(s.winner, null);
  }
});

test('the AI takes a win that is on the table', () => {
  // Hand on XII, sky at +10 of 12: hanging the Wren on I wins next tick.
  const s = scene({ hands: [['wren', 'bourdon', 'tin'], []], sky: 10 });
  for (const level of ['medium', 'hard'] as Level[]) {
    const a = chooseAction(s, level, new Rng(1));
    assert.deepEqual(a, { type: 'hang', card: 0, hour: 0 });
  }
});

test('the AI answers a lethal threat when it can', () => {
  // Dusk's Bourdon strikes next tick for the win; Dawn holds Hammerfall.
  const s = scene({ hands: [['tin', 'hammerfall'], []], bells: [[0, 'bourdon', 1]], sky: -9 });
  for (const level of ['medium', 'hard'] as Level[]) {
    const a = chooseAction(s, level, new Rng(2));
    assert.deepEqual(a, { type: 'stroke', card: 1, target: 0 });
  }
});

test('the AI sees a synergy: a bell goes beside the Bellows, not far from it', () => {
  const s = scene({ hands: [['bronze'], []], bells: [[3, 'bellows', 0]], hand: 0 });
  const a = chooseAction(s, 'medium', new Rng(4));
  assert.equal(a.type, 'hang');
  assert.ok(a.type === 'hang' && (a.hour === 2 || a.hour === 4));
});

test('determinize hides what the AI cannot see', () => {
  const s = scene({ hands: [['tin'], ['pyre', 'keel', 'daystar']], bells: [[4, 'daystar', 1], [5, 'bronze', 1]] });
  s.players[1].discard = ['cinder'];
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    const d = determinize(s, 0, new Rng(i));
    assert.equal(d.players[1].hand.length, 3);
    assert.equal(d.players[0].hand[0], 'tin');
    assert.equal(d.dial[5]!.card, 'bronze');
    assert.ok(CARDS[d.dial[4]!.card].keywords!.includes('veil'));
    seen.add(d.dial[4]!.card);
    for (const c of d.players[1].hand) assert.ok(['ember', 'unsung'].includes(CARDS[c].choir), 'belief follows the choirs shown');
  }
  assert.ok(seen.size > 1, 'the veiled bell is a guess, not a peek');
  assert.ok(beliefPool(s, 0).includes('cinder'));
});

test('evaluate is symmetric and prefers a better sky', () => {
  const a = scene({ bells: [[2, 'bronze', 0]] });
  assert.equal(evaluate(a, 0), -evaluate(a, 1));
  const b = scene({ bells: [[2, 'bronze', 0], [3, 'tin', 0]] });
  assert.ok(evaluate(b, 0) > evaluate(a, 0));
});

test('difficulty is real: the stronger level wins clearly more often', () => {
  let hardWins = 0;
  let medWins = 0;
  const N = 24;
  for (let i = 0; i < N; i++) {
    const d = STARTER_DECKS[i % 4].cards;
    const seat = (i % 2) as 0 | 1;
    const h = playMatch(900 + i * 31, [d, d], seat === 0 ? ['hard', 'easy'] : ['easy', 'hard'], ((i >> 1) % 2) as 0 | 1);
    if (h.winner === seat) hardWins++;
    const m = playMatch(700 + i * 37, [d, d], seat === 0 ? ['medium', 'easy'] : ['easy', 'medium'], ((i >> 1) % 2) as 0 | 1);
    if (m.winner === seat) medWins++;
  }
  assert.ok(hardWins / N >= 0.65, `Warden beat Novice only ${hardWins}/${N}`);
  assert.ok(medWins / N >= 0.6, `Ringer beat Novice only ${medWins}/${N}`);
});
