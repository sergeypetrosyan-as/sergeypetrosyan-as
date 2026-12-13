import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STARTER_DECKS, deckProblem } from '../src/engine/decks.ts';
import {
  IllegalAction, applyAction, createMatch, effectiveTone, effectiveWeight, legalActions, legalHours, ticksLeft, validate,
} from '../src/engine/engine.ts';
import { CARDS, COLLECTIBLE } from '../src/engine/cards.ts';
import { HAND_LIMIT } from '../src/engine/types.ts';
import { act, hang, pass, scene } from './helpers.ts';

const ember = STARTER_DECKS[0].cards;
const lumen = STARTER_DECKS[1].cards;

test('setup: second player holds the extra card, the Hand starts on XII', () => {
  const s = createMatch({ seed: 1, decks: [ember, lumen], first: 1 });
  assert.equal(s.hand, 11);
  assert.equal(s.players[1].hand.length, 4);
  assert.equal(s.players[0].hand.length, 5);
  assert.equal(s.omens.length, 2);
  assert.equal(ticksLeft(s), 36);
});

test('determinism: same seed and actions give the same night', () => {
  const run = (): string => {
    let s = createMatch({ seed: 99, decks: [ember, lumen] });
    for (let i = 0; i < 30 && s.winner === null; i++) {
      const a = legalActions(s);
      s = act(s, a[(i * 7) % a.length]);
    }
    return JSON.stringify(s);
  };
  assert.equal(run(), run());
});

test('applyAction never mutates the state it was given', () => {
  const s = createMatch({ seed: 5, decks: [ember, lumen] });
  const before = JSON.stringify(s);
  applyAction(s, legalActions(s)[0], true);
  assert.equal(JSON.stringify(s), before);
});

test('weight: a bell must hang at least its Weight ahead of the Hand', () => {
  const s = scene({ hands: [['bourdon', 'tin'], []], hand: 2 });
  assert.deepEqual(legalHours(s, 0, 'bourdon'), [7, 8, 9, 10, 11, 0, 1]);
  assert.equal(legalHours(s, 0, 'tin').length, 11);
  assert.match(validate(s, { type: 'hang', card: 0, hour: 4 })!, /at least 5 hours/);
  assert.throws(() => act(s, { type: 'hang', card: 0, hour: 4 }), IllegalAction);
});

test('invalid actions are refused', () => {
  const s = scene({ hands: [['tin', 'hammerfall'], []], bells: [[3, 'tin', 1]], hand: 0 });
  assert.ok(validate(s, { type: 'hang', card: 0, hour: 3 }), 'occupied hour');
  assert.ok(validate(s, { type: 'hang', card: 0, hour: 0 }), 'hour under the Hand');
  assert.ok(validate(s, { type: 'hang', card: 0, hour: 12 }), 'no such hour');
  assert.ok(validate(s, { type: 'hang', card: 5, hour: 4 }), 'no such card');
  assert.ok(validate(s, { type: 'hang', card: 1, hour: 4 }), 'stroke hung as a bell');
  assert.ok(validate(s, { type: 'stroke', card: 0, target: 3 }), 'bell played as a stroke');
  assert.ok(validate(s, { type: 'stroke', card: 1, target: 5 }), 'stroke at an empty hour');
  assert.ok(validate(s, { type: 'stroke', card: 1, target: null }), 'stroke with no target');
  assert.ok(validate(s, { type: 'recast', cards: [] }), 'empty recast');
  assert.ok(validate(s, { type: 'recast', cards: [0, 0] }), 'duplicate recast');
  assert.equal(validate(s, { type: 'stroke', card: 1, target: 3 }), null);
});

test('strike: pulls the Sky by Tone and costs one Temper', () => {
  let s = scene({ bells: [[0, 'bronze', 0], [1, 'bronze', 1]] });
  s = pass(s);
  assert.equal(s.sky, 2);
  assert.equal(s.dial[0]!.temper, 1);
  s = pass(s);
  assert.equal(s.sky, 0);
  assert.equal(s.stats[0].pulled, 2);
  assert.equal(s.stats[1].pulled, 2);
});

test('silence: a spent bell leaves the dial and returns to its discard', () => {
  let s = scene({ bells: [[0, 'wren', 0]] });
  s = pass(s);
  assert.equal(s.dial[0], null);
  assert.deepEqual(s.players[0].discard, ['wren']);
});

test('turns alternate and the new player draws, up to the hand limit', () => {
  let s = scene({ hands: [['tin'], Array(HAND_LIMIT).fill('tin')] });
  s = pass(s);
  assert.equal(s.active, 1);
  assert.equal(s.players[1].hand.length, HAND_LIMIT);
  s = pass(s);
  assert.equal(s.active, 0);
  assert.equal(s.players[0].hand.length, 2);
});

test('an empty deck is recast from the discard pile', () => {
  let s = scene({ hands: [[], []] });
  s.players[1].deck = [];
  s.players[1].discard = ['bronze', 'wren'];
  s = pass(s);
  assert.equal(s.players[1].hand.length, 1);
  assert.equal(s.players[1].deck.length, 1);
  assert.equal(s.players[1].discard.length, 0);
});

test('recast swaps cards for new ones', () => {
  let s = scene({ hands: [['bourdon', 'kiln', 'tin'], []] });
  s = act(s, { type: 'recast', cards: [0, 1] });
  assert.equal(s.players[0].hand.length, 3);
  assert.deepEqual(s.players[0].discard, ['bourdon', 'kiln']);
});

test('daybreak and nightfall end the night at once', () => {
  let s = scene({ bells: [[0, 'bourdon', 0]], sky: 9 });
  s = pass(s);
  assert.equal(s.winner, 0);
  assert.equal(s.reason, 'daybreak');
  assert.equal(s.sky, s.skyLimit);
  assert.deepEqual(legalActions(s), []);
  assert.ok(validate(s, { type: 'pass' }));

  let d = scene({ bells: [[0, 'bourdon', 1]], sky: -10 });
  d = pass(d);
  assert.equal(d.winner, 1);
  assert.equal(d.reason, 'nightfall');
});

test('reckoning: the third Midnight gives the night to whoever holds the Sky', () => {
  let s = scene({ sky: -1, hand: 10 });
  s.revolution = 2;
  s = pass(s);
  assert.equal(s.winner, 1);
  assert.equal(s.reason, 'reckoning');
});

test('reckoning: a level Sky goes to the heavier dial, else a draw', () => {
  let s = scene({ hand: 10, bells: [[3, 'anchor', 0], [4, 'tin', 1]] });
  s.revolution = 2;
  assert.equal(pass(s).winner, 0);
  let d = scene({ hand: 10 });
  d.revolution = 2;
  d = pass(d);
  assert.equal(d.winner, 'draw');
});

test('midnight turns the omen', () => {
  let s = scene({ hand: 10 });
  s.omens = ['brittle', 'tailwind'];
  s = pass(s);
  assert.equal(s.revolution, 1);
  assert.equal(s.omen, 'brittle');
  assert.deepEqual(s.omens, ['tailwind']);
});

test('omens: tailwind and heavy dew move every Weight', () => {
  const s = scene({ omen: 'tailwind' });
  assert.equal(effectiveWeight(s, 0, CARDS.bourdon), 4);
  assert.equal(effectiveWeight(s, 0, CARDS.tin), 1);
  s.omen = 'heavydew';
  assert.equal(effectiveWeight(s, 0, CARDS.bourdon), 6);
});

test('omens: hoarfrost, thin air, long shadow, brittle hour, ember wind', () => {
  let s = scene({ omen: 'hoarfrost', hands: [['tin'], []] });
  s = hang(s, 'tin', 5);
  assert.equal(s.dial[5]!.temper, CARDS.tin.temper + 1);

  const thin = scene({ omen: 'thinair', bells: [[1, 'tin', 0], [2, 'tin', 0]] });
  assert.equal(effectiveTone(thin, 1), 2);
  assert.equal(effectiveTone(thin, 2), 1);

  const shadow = scene({ omen: 'longshadow', bells: [[1, 'tin', 0], [7, 'tin', 1], [2, 'tin', 0], [8, 'tin', 0]] });
  assert.equal(effectiveTone(shadow, 1), 2);
  assert.equal(effectiveTone(shadow, 2), 1);

  let brittle = scene({ omen: 'brittle', hands: [['hammerfall'], []], bells: [[4, 'anchor', 1]] });
  brittle = act(brittle, { type: 'stroke', card: 0, target: 4 });
  assert.equal(brittle.dial[4], null);

  let wind = scene({ omen: 'emberwind', hands: [[], []], bells: [[0, 'wren', 0]] });
  wind = pass(wind);
  assert.equal(wind.players[0].hand.length, 1);
});

test('frames: recording yields ordered events with a state after each', () => {
  const s = scene({ bells: [[0, 'bronze', 0]] });
  const { frames, state } = applyAction(s, { type: 'pass' }, true);
  const kinds = frames.map((f) => f.event.t);
  assert.deepEqual(kinds, ['pass', 'hand', 'strike', 'pull', 'turn', 'draw']);
  assert.equal(frames.at(-1)!.state.sky, state.sky);
  assert.equal(applyAction(s, { type: 'pass' }).frames.length, 0);
});

test('every legal action applies cleanly from many random positions', () => {
  for (let seed = 1; seed <= 25; seed++) {
    let s = createMatch({ seed, decks: [STARTER_DECKS[seed % 4].cards, STARTER_DECKS[(seed + 1) % 4].cards] });
    let n = 0;
    while (s.winner === null && n++ < 200) {
      const actions = legalActions(s);
      for (const a of actions) {
        assert.equal(validate(s, a), null);
        const r = applyAction(s, a).state;
        assert.ok(Math.abs(r.sky) <= r.skyLimit);
        for (const b of r.dial) if (b) assert.ok(b.temper > 0, 'no bell hangs at zero Temper');
        assert.ok(r.players[0].hand.length <= HAND_LIMIT && r.players[1].hand.length <= HAND_LIMIT);
      }
      s = act(s, actions[(seed * 13 + n * 5) % actions.length]);
    }
    assert.notEqual(s.winner, null, 'every night ends');
    // No card is ever created or lost (tokens aside).
    for (const p of [0, 1] as const) {
      const pl = s.players[p];
      const onDial = s.dial.filter((b) => b && b.origin === p).length;
      assert.equal(pl.deck.length + pl.hand.length + pl.discard.length + onDial, 16);
    }
  }
});

test('starter decks are legal and every card is well formed', () => {
  for (const d of STARTER_DECKS) assert.equal(deckProblem(d.cards), null, d.name);
  assert.ok(deckProblem(Array(16).fill('tin')));
  assert.ok(deckProblem(['tin']));
  assert.ok(deckProblem([...Array(15).fill('tin').map((_, i) => COLLECTIBLE[i].id), 'twin']));
  assert.ok(deckProblem(STARTER_DECKS[0].cards, { tin: 2 }), 'ownership is enforced');
  assert.equal(COLLECTIBLE.length, 45);
  for (const c of COLLECTIBLE) {
    assert.ok(c.name && c.lore, c.id);
    if (c.kind === 'bell') assert.ok(c.weight >= 1 && c.weight <= 6 && c.temper >= 1, c.id);
    else assert.ok(c.onStroke && c.target, c.id);
  }
});
