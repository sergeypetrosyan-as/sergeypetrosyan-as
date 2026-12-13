import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS } from '../src/engine/cards.ts';
import { effectiveTone, effectiveWeight, legalTargets, validate } from '../src/engine/engine.ts';
import { hang, pass, scene, stroke } from './helpers.ts';

const T = (id: string): number => CARDS[id].temper;

/* ---------------------------------------------------------------- Unsung */

test("Sexton's Handbell draws two on hang", () => {
  let s = scene({ hands: [['handbell'], []] });
  s = hang(s, 'handbell', 3);
  assert.equal(s.players[0].hand.length, 2);
});

test('Tocsin counts friendly neighbours only', () => {
  const s = scene({ bells: [[4, 'tocsin', 0], [3, 'tin', 0], [5, 'tin', 1]] });
  assert.equal(effectiveTone(s, 4), CARDS.tocsin.tone + 1);
});

test('Twelfth Bell is only loud at XII', () => {
  const s = scene({ bells: [[11, 'twelfth', 0], [5, 'twelfth', 0]] });
  assert.equal(effectiveTone(s, 11), CARDS.twelfth.tone + 3);
  assert.equal(effectiveTone(s, 5), CARDS.twelfth.tone);
});

test('Scrapmetal Chime draws when it falls silent', () => {
  let s = scene({ hands: [[], []], bells: [[0, 'scrap', 0]] });
  s = pass(s);
  assert.equal(s.dial[0], null);
  assert.equal(s.players[0].hand.length, 1);
});

test('Retune takes a weak enemy bell, and it then pulls for you', () => {
  let s = scene({ hands: [['retune'], []], bells: [[0, 'bronze', 1], [5, 'anchor', 1]] });
  assert.deepEqual(legalTargets(s, 0, 'retune'), [0]);
  s = stroke(s, 'retune', 0);
  assert.equal(s.dial[0]!.owner, 0);
  assert.equal(s.sky, 2);
});

test('Sleight of Hours swaps with the next bell clockwise, never a Fixed one', () => {
  let s = scene({ hands: [['sleight'], []], bells: [[2, 'tin', 0], [6, 'bronze', 1], [9, 'anchor', 1]], hand: 2 });
  assert.deepEqual(legalTargets(s, 0, 'sleight'), [2]);
  s = stroke(s, 'sleight', 2);
  assert.equal(s.dial[2]!.card, 'bronze');
  assert.equal(s.dial[6]!.card, 'tin');
});

/* ----------------------------------------------------------------- Ember */

test('Cinder Chime cracks the next enemy bell clockwise, skipping friends', () => {
  let s = scene({ bells: [[0, 'cinder', 0], [1, 'tin', 0], [4, 'bronze', 1]] });
  s = pass(s);
  assert.equal(s.dial[4]!.temper, T('bronze') - 1);
  assert.equal(s.dial[1]!.temper, T('tin'));
  assert.equal(s.stats[0].cracks, 1);
});

test('Ashen Herald cracks enemy neighbours when hung', () => {
  let s = scene({ hands: [['ashen'], []], bells: [[4, 'wren', 1], [6, 'tin', 0]] });
  s = hang(s, 'ashen', 5);
  assert.equal(s.dial[4], null);
  assert.equal(s.dial[6]!.temper, T('tin'));
  assert.equal(s.stats[0].silenced, 1);
});

test('Forge Gong cracks enemy neighbours each strike', () => {
  let s = scene({ bells: [[0, 'forge', 0], [1, 'bronze', 1], [11, 'bronze', 1]] });
  s = pass(s);
  assert.equal(s.dial[1]!.temper, T('bronze') - 1);
  assert.equal(s.dial[11]!.temper, T('bronze') - 1);
});

test('Slagbell cracks both neighbours when it falls silent, even your own', () => {
  let s = scene({ bells: [[0, 'slag', 0], [1, 'bronze', 1], [11, 'bronze', 0]] });
  s = pass(s);
  assert.equal(s.dial[0], null);
  assert.equal(s.dial[1]!.temper, T('bronze') - 1);
  assert.equal(s.dial[11]!.temper, T('bronze') - 1);
});

test('Bellows Votary lifts friendly neighbours only', () => {
  const s = scene({ bells: [[4, 'bellows', 0], [3, 'tin', 0], [5, 'tin', 1], [7, 'tin', 0]] });
  assert.equal(effectiveTone(s, 3), 2);
  assert.equal(effectiveTone(s, 5), 1);
  assert.equal(effectiveTone(s, 7), 1);
});

test('Kiln Maw cracks the enemy bell opposite when hung', () => {
  let s = scene({ hands: [['kiln'], []], bells: [[11, 'anchor', 1]] });
  s = hang(s, 'kiln', 5);
  assert.equal(s.dial[11]!.temper, T('anchor') - 2);
});

test('Pyre Carillon cracks every enemy bell and no friendly one', () => {
  let s = scene({ bells: [[0, 'pyre', 0], [3, 'bronze', 1], [8, 'wren', 1], [5, 'tin', 0]] });
  s = pass(s);
  assert.equal(s.dial[3]!.temper, T('bronze') - 1);
  assert.equal(s.dial[8], null);
  assert.equal(s.dial[5]!.temper, T('tin'));
});

test('Hammerfall cracks 2 and reveals a veiled bell', () => {
  let s = scene({ hands: [['hammerfall'], []], bells: [[6, 'hush', 1]] });
  assert.equal(s.dial[6]!.veiled, true);
  s = stroke(s, 'hammerfall', 6);
  assert.equal(s.dial[6], null);
  let k = scene({ hands: [['hammerfall'], []], bells: [[6, 'anchor', 1]] });
  k = stroke(k, 'hammerfall', 6);
  assert.equal(k.dial[6]!.temper, T('anchor') - 2);
});

test('Second Strike makes your bell strike at once', () => {
  let s = scene({ hands: [['second'], []], bells: [[6, 'bronze', 0]] });
  assert.ok(validate(scene({ hands: [['second'], []], bells: [[6, 'bronze', 1]] }), { type: 'stroke', card: 0, target: 6 }));
  s = stroke(s, 'second', 6);
  assert.equal(s.sky, 2);
  assert.equal(s.dial[6]!.temper, T('bronze') - 1);
  assert.equal(s.stats[0].echoes, 1);
});

/* ----------------------------------------------------------------- Lumen */

test('Mirror Bell echoes your bell opposite; echoes never chain', () => {
  let s = scene({ bells: [[0, 'mirror', 0], [6, 'mirror', 0]] });
  s = pass(s);
  // Mirror at I strikes, Mirror at VII echoes once, and does not echo back.
  assert.equal(s.sky, CARDS.mirror.tone * 2);
  assert.equal(s.dial[0]!.temper, T('mirror') - 1);
  assert.equal(s.dial[6]!.temper, T('mirror') - 1);
  let e = scene({ bells: [[0, 'mirror', 0], [6, 'bronze', 1]] });
  e = pass(e);
  assert.equal(e.dial[6]!.temper, T('bronze'));
});

test('Prism Spire needs the hour opposite empty', () => {
  const s = scene({ bells: [[2, 'prism', 0]] });
  assert.equal(effectiveTone(s, 2), CARDS.prism.tone + 2);
  const b = scene({ bells: [[2, 'prism', 0], [8, 'tin', 1]] });
  assert.equal(effectiveTone(b, 8 - 6), CARDS.prism.tone);
});

test('Veil: hung face down, revealed by its first strike', () => {
  let s = scene({ hands: [['votive'], []] });
  s = hang(s, 'votive', 1);
  assert.equal(s.dial[1]!.veiled, true);
  s = pass(s);
  assert.equal(s.dial[1], null);
  assert.equal(s.sky, CARDS.votive.tone);
});

test('Hush Lantern muffles enemy neighbours; a muffled bell misses one strike and keeps its Temper', () => {
  let s = scene({ bells: [[0, 'hush', 0], [1, 'bronze', 1]] });
  s = pass(s);
  assert.equal(s.dial[1]!.muffled, true);
  const sky = s.sky;
  s = pass(s);
  assert.equal(s.sky, sky);
  assert.equal(s.dial[1]!.muffled, false);
  assert.equal(s.dial[1]!.temper, T('bronze'));
});

test('Halo Glass mends your bell opposite', () => {
  let s = scene({ bells: [[0, 'halo', 0], [6, 'bronze', 0]] });
  s = pass(s);
  assert.equal(s.dial[6]!.temper, T('bronze') + 1);
});

test('Daystar Lens is brightest from behind', () => {
  const behind = scene({ bells: [[3, 'daystar', 0]], sky: -4 });
  const ahead = scene({ bells: [[3, 'daystar', 0]], sky: 4 });
  assert.equal(effectiveTone(behind, 3), CARDS.daystar.tone + 3);
  assert.equal(effectiveTone(ahead, 3), CARDS.daystar.tone);
  const dusk = scene({ bells: [[3, 'daystar', 1]], sky: 4 });
  assert.equal(effectiveTone(dusk, 3), CARDS.daystar.tone + 3);
});

test('Refract moves a bell across the Dial, or swaps with what is there', () => {
  let s = scene({ hands: [['refract'], []], bells: [[9, 'bronze', 0]], hand: 5 });
  s = stroke(s, 'refract', 9);
  assert.equal(s.dial[3]!.card, 'bronze');
  assert.equal(s.dial[9], null);
  let w = scene({ hands: [['refract'], []], bells: [[9, 'bronze', 0], [3, 'tin', 1]], hand: 5 });
  w = stroke(w, 'refract', 9);
  assert.equal(w.dial[3]!.card, 'bronze');
  assert.equal(w.dial[9]!.card, 'tin');
  const f = scene({ hands: [['refract'], []], bells: [[9, 'anchor', 0]] });
  assert.deepEqual(legalTargets(f, 0, 'refract'), []);
});

test('Afterimage returns a bell to hand and draws', () => {
  let s = scene({ hands: [['afterimage'], []], bells: [[9, 'bronze', 0]], hand: 3 });
  s.dial[9]!.temper = 1;
  s = stroke(s, 'afterimage', 9);
  assert.equal(s.dial[9], null);
  assert.ok(s.players[0].hand.includes('bronze'));
  assert.equal(s.players[0].hand.length, 2);
});

/* --------------------------------------------------------------- Ballast */

test('Fixed bells cannot be moved by anything', () => {
  let s = scene({ hands: [['slipgear'], []], bells: [[5, 'anchor', 1]], hand: 0 });
  s = hang(s, 'slipgear', 3);
  assert.equal(s.dial[5]!.card, 'anchor');
});

test('Rustwarden mends friendly neighbours', () => {
  let s = scene({ bells: [[0, 'rustwarden', 0], [1, 'tin', 0], [11, 'tin', 1]] });
  s = pass(s);
  assert.equal(s.dial[1]!.temper, T('tin') + 1);
  assert.equal(s.dial[11]!.temper, T('tin'));
});

test('Drag Chain stalls the Hand for one turn', () => {
  let s = scene({ hands: [['drag'], []], bells: [[0, 'bourdon', 1]] });
  s = hang(s, 'drag', 3);
  assert.equal(s.hand, 11);
  assert.equal(s.sky, 0);
  assert.equal(s.active, 1);
  s = pass(s);
  assert.equal(s.hand, 0);
  assert.equal(s.sky, -4);
});

test('Deadweight flattens enemy neighbours, never below zero', () => {
  const s = scene({ bells: [[4, 'deadweight', 0], [5, 'bronze', 1], [3, 'bellows', 1], [2, 'tin', 0]] });
  assert.equal(effectiveTone(s, 5), 1);
  assert.equal(effectiveTone(s, 3), 0);
});

test('Fog Bell muffles the next enemy bell clockwise', () => {
  let s = scene({ bells: [[0, 'fog', 0], [2, 'tin', 0], [5, 'bronze', 1]] });
  s = pass(s);
  assert.equal(s.dial[5]!.muffled, true);
  assert.equal(s.dial[2]!.muffled, false);
});

test('Keelstone strikes without losing Temper, but still cracks', () => {
  let s = scene({ hands: [[], ['hammerfall']], bells: [[0, 'keel', 0]] });
  s = pass(s);
  assert.equal(s.sky, CARDS.keel.tone);
  assert.equal(s.dial[0]!.temper, T('keel'));
  s = stroke(s, 'hammerfall', 0);
  assert.equal(s.dial[0]!.temper, T('keel') - 2);
});

test('Quench adds Temper and Tone', () => {
  let s = scene({ hands: [['quench'], []], bells: [[6, 'tin', 0]] });
  s = stroke(s, 'quench', 6);
  assert.equal(s.dial[6]!.temper, T('tin') + 2);
  assert.equal(effectiveTone(s, 6), CARDS.tin.tone + 1);
});

test('Damp muffles and draws; an already muffled bell is no target', () => {
  let s = scene({ hands: [['damp', 'damp'], []], bells: [[6, 'bronze', 1]] });
  s = stroke(s, 'damp', 6);
  assert.equal(s.dial[6]!.muffled, true);
  assert.equal(s.players[0].hand.length, 2);
  assert.deepEqual(legalTargets(s, 0, 'damp'), []);
});

/* ----------------------------------------------------------------- Quick */

test('Quickchime draws on hang', () => {
  let s = scene({ hands: [['quickchime'], []] });
  s = hang(s, 'quickchime', 4);
  assert.equal(s.players[0].hand.length, 1);
});

test('Pendulum swings the Hand back, so it strikes again next turn', () => {
  let s = scene({ bells: [[1, 'pendulum', 0]], hand: 0 });
  s = pass(s);
  assert.equal(s.hand, 0);
  assert.equal(s.sky, CARDS.pendulum.tone);
  s = pass(s);
  assert.equal(s.sky, CARDS.pendulum.tone * 2);
  assert.equal(s.dial[1], null);
  assert.equal(s.hand, 0);
});

test('The Hand never recoils back past Midnight', () => {
  let s = scene({ bells: [[11, 'pendulum', 0]], hand: 10 });
  s = pass(s);
  assert.equal(s.hand, 11);
  assert.equal(s.revolution, 1);
  let r = scene({ hands: [['rewind'], []], hand: 0 });
  r = stroke(r, 'rewind');
  // Recoils one hour to XII and stops; the tick then carries it to I. Midnight tolls once only.
  assert.equal(r.hand, 0);
  assert.equal(r.revolution, 0);
  assert.ok(validate(scene({ hands: [['rewind'], []], hand: 11 }), { type: 'stroke', card: 0, target: null }));
});

test('Skipjack leaps the next hour: the bell there neither strikes nor wears', () => {
  let s = scene({ bells: [[0, 'skipjack', 0], [1, 'bourdon', 1], [2, 'tin', 0]] });
  s = pass(s);
  assert.equal(s.hand, 1);
  assert.equal(s.sky, CARDS.skipjack.tone);
  assert.equal(s.dial[1]!.temper, T('bourdon'));
  s = pass(s);
  assert.equal(s.hand, 2);
  assert.equal(s.sky, CARDS.skipjack.tone + 1);
});

test('A skip across XII still tolls Midnight', () => {
  let s = scene({ bells: [[10, 'skipjack', 0]], hand: 9 });
  s = pass(s);
  assert.equal(s.hand, 11);
  assert.equal(s.revolution, 1);
});

test('Slipgear pushes the next enemy bell one hour on, if there is room', () => {
  let s = scene({ hands: [['slipgear', 'slipgear'], []], bells: [[5, 'bronze', 1]], hand: 0 });
  s = hang(s, 'slipgear', 3);
  assert.equal(s.dial[5], null);
  assert.equal(s.dial[6]!.card, 'bronze');
  let b = scene({ hands: [['slipgear'], []], bells: [[5, 'bronze', 1], [6, 'tin', 0]], hand: 0 });
  b = hang(b, 'slipgear', 3);
  assert.equal(b.dial[5]!.card, 'bronze');
});

test('Vagrant Bell leaps ahead of the Hand after striking', () => {
  let s = scene({ bells: [[0, 'vagrant', 0], [4, 'tin', 1]] });
  s = pass(s);
  assert.equal(s.dial[0], null);
  // Hand is on I (index 0); four ahead is taken, so it lands five ahead.
  assert.equal(s.dial[5]!.card, 'vagrant');
  assert.equal(s.dial[5]!.temper, T('vagrant') - 1);
});

test('Mercury Twins hang a token opposite that vanishes when spent', () => {
  let s = scene({ hands: [['twins'], []], hand: 0 });
  s = hang(s, 'twins', 2);
  assert.equal(s.dial[8]!.card, 'twin');
  assert.equal(s.dial[8]!.origin, null);
  s.hand = 7;
  s = pass(s);
  assert.equal(s.dial[8], null);
  assert.ok(!s.players[0].discard.includes('twin'));
  let f = scene({ hands: [['twins'], []], bells: [[8, 'tin', 1]], hand: 0 });
  f = hang(f, 'twins', 2);
  assert.equal(f.dial[8]!.card, 'tin');
});

test('Escapement lightens only its owner, and draws on strike', () => {
  let s = scene({ hands: [[], []], bells: [[0, 'escapement', 0]] });
  assert.equal(effectiveWeight(s, 0, CARDS.bourdon), 4);
  assert.equal(effectiveWeight(s, 1, CARDS.bourdon), 5);
  s = pass(s);
  assert.equal(s.players[0].hand.length, 1);
});

test('Rewind makes the last two hours strike again', () => {
  let s = scene({ hands: [['rewind'], []], bells: [[4, 'anchor', 0]], hand: 5 });
  s = stroke(s, 'rewind');
  assert.equal(s.hand, 4);
  assert.equal(s.sky, CARDS.anchor.tone);
});

test('Lurch strikes the next hour now, draws, and the Hand still ticks', () => {
  let s = scene({ hands: [['lurch'], []], bells: [[0, 'bronze', 0], [1, 'tin', 0]] });
  s = stroke(s, 'lurch');
  assert.equal(s.hand, 1);
  assert.equal(s.sky, 3);
  assert.equal(s.players[0].hand.length, 1);
});

/* ---------------------------------------------------------- interactions */

test('A bell silenced mid-strike by its own effect chain is handled once', () => {
  // Slag at I dies on strike and cracks the Forge Gong beside it; nothing is double counted.
  let s = scene({ bells: [[0, 'slag', 0], [1, 'forge', 0]] });
  s = pass(s);
  assert.equal(s.dial[0], null);
  assert.equal(s.dial[1]!.temper, T('forge') - 1);
  assert.equal(s.players[0].discard.filter((c) => c === 'slag').length, 1);
});

test('The night can end in the middle of an effect chain without further changes', () => {
  let s = scene({ bells: [[0, 'mirror', 0], [6, 'bourdon', 0]], sky: 9 });
  s = pass(s);
  assert.equal(s.winner, 0);
  assert.equal(s.active, 0, 'no turn change after the end');
});

test('A stolen bell returns to its first owner when it falls silent', () => {
  let s = scene({ hands: [['retune'], []], bells: [[0, 'wren', 1]] });
  s = stroke(s, 'retune', 0);
  assert.equal(s.sky, CARDS.wren.tone);
  assert.deepEqual(s.players[1].discard, ['wren']);
});
