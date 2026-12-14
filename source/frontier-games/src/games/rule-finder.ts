import { h } from '../core/dom';
import { makeRng, shuffle } from '../core/rng';
import type { Ctx, I18nParams, Instance } from '../core/types';

/** Rule Finder: test cards against a secret rule (8 tests), then name the rule. Two wrong guesses are forgiven. */
interface Card { r: number; s: number }
const SUITS = ['♠', '♥', '♦', '♣'], SNAME = ['spades', 'hearts', 'diamonds', 'clubs']; // SNAME: keys of suits.*
const RED = (s: number) => s === 1 || s === 2;
const PRIME = [2, 3, 5, 7];
/** `id` is the key of the rule's name under rules.* (translated only when shown). */
const RULES: { id: string; ok: (c: Card) => boolean }[] = [
  { id: 'redSuits', ok: (c) => RED(c.s) },
  { id: 'blackSuits', ok: (c) => !RED(c.s) },
  { id: 'evenRanks', ok: (c) => c.r % 2 === 0 },
  { id: 'oddRanks', ok: (c) => c.r % 2 === 1 },
  { id: 'rank6Up', ok: (c) => c.r >= 6 },
  { id: 'rank5Down', ok: (c) => c.r <= 5 },
  { id: 'heartsSpades', ok: (c) => c.s <= 1 },
  { id: 'diamondsClubs', ok: (c) => c.s >= 2 },
  { id: 'primeRanks', ok: (c) => PRIME.includes(c.r) },
  { id: 'redEven', ok: (c) => RED(c.s) && c.r % 2 === 0 },
  { id: 'black8Up', ok: (c) => !RED(c.s) || c.r >= 8 },
  { id: 'rank3To8', ok: (c) => c.r >= 3 && c.r <= 8 },
];
const TESTS = 8, LIVES = 3;

/** Params whose values are read at paint time, so a translated name inside a sentence stays live. */
function live(p: Record<string, () => string | number>): I18nParams {
  const o = {} as I18nParams;
  for (const k of Object.keys(p)) Object.defineProperty(o, k, { get: p[k], enumerable: true });
  return o;
}

export default function ruleFinder(ctx: Ctx): Instance {
  let rand = makeRng(1);
  let secret = 0, opts: number[] = [], hand: Card[] = [], tested: { c: Card; ok: boolean }[] = [], misses = 0;

  const style = h('style', null, `
    .rf{width:100%;max-width:440px;display:flex;flex-direction:column;gap:10px}
    .rf h3{margin:0;font:700 .85rem var(--mw-font-slab);color:var(--mw-tan);letter-spacing:.05em;text-transform:uppercase}
    .rf-hand{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
    .rf-card{min-height:76px;border-radius:7px;border:2px solid var(--mw-ember);background:var(--mw-bone);color:var(--mw-ink);font:700 1.15rem/1.1 var(--mw-font-slab);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;cursor:pointer}
    .rf-card.red{color:var(--mw-red)}
    .rf-card small{font-size:1.2rem}
    .rf-card:disabled{opacity:.4}
    .rf-tbl{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .rf-col{border:2px solid var(--mw-ember);border-radius:8px;background:var(--mw-night);padding:6px;min-height:84px}
    .rf-col.a{border-color:var(--mw-rose)}.rf-col.r{border-color:var(--mw-red)}
    .rf-col .rf-chips{display:flex;flex-wrap:wrap;gap:3px;margin-top:4px}
    .rf-mini{padding:1px 5px;border-radius:4px;background:var(--mw-bone);color:var(--mw-ink);font:700 .85rem var(--mw-font-slab)}
    .rf-mini.red{color:var(--mw-red)}
    .rf-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px}
    .rf-opt{min-height:46px;font-size:.92rem;padding:0 8px;text-align:center;line-height:1.15}
  `);
  const handEl = h('div', { class: 'rf-hand' });
  const accEl = h('div', { class: 'rf-chips' }), rejEl = h('div', { class: 'rf-chips' });
  const optEl = h('div', { class: 'rf-opts' });
  const say = h('p', { class: 'mw-note', role: 'status' });
  ctx.root.append(style, h('div', { class: 'rf' },
    h('h3', null, ctx.text('game.hand')), handEl,
    h('div', { class: 'rf-tbl' },
      h('div', { class: 'rf-col a' }, h('h3', null, '✓ ', ctx.text('game.accepted')), accEl),
      h('div', { class: 'rf-col r' }, h('h3', null, '✗ ', ctx.text('game.rejected')), rejEl)),
    say, h('h3', null, ctx.text('game.nameRule')), optEl));
  const ruleName = (o: number) => () => ctx.t(`rules.${RULES[o].id}`);
  /** "7 of hearts", read aloud by screen readers. */
  const spoken = (c: Card) => () => ctx.t(`suits.${SNAME[c.s]}`, { rank: c.r });
  /** The status line: one or more live sentences. */
  function setSay(...lines: [string, I18nParams?][]): void { say.replaceChildren(...lines.flatMap(([k, p], i) => (i ? [' ', ctx.text(k, p)] : [ctx.text(k, p)]))); }

  const draw = (): Card => ({ r: 1 + Math.floor(rand() * 10), s: Math.floor(rand() * 4) });
  const mini = (c: Card) => ctx.bindAttr(h('span', { class: 'rf-mini' + (RED(c.s) ? ' red' : '') }, `${c.r}${SUITS[c.s]}`), 'aria-label', `suits.${SNAME[c.s]}`, { rank: c.r });

  function render(): void {
    handEl.replaceChildren(...hand.map((c, i) => ctx.bindAttr(h('button', { class: 'rf-card' + (RED(c.s) ? ' red' : ''), type: 'button', 'data-card': i, disabled: tested.length >= TESTS, onclick: () => test(i) }, String(c.r), h('small', null, SUITS[c.s])), 'aria-label', 'game.offer', live({ card: spoken(c) }))));
    accEl.replaceChildren(...tested.filter((x) => x.ok).map((x) => mini(x.c)));
    rejEl.replaceChildren(...tested.filter((x) => !x.ok).map((x) => mini(x.c)));
    optEl.replaceChildren(...opts.map((o) => h('button', { class: 'mw-btn rf-opt', type: 'button', 'data-rule': o, onclick: () => guess(o) }, ctx.text(`rules.${RULES[o].id}`))));
    ctx.hud('hud.testsLeft', TESTS - tested.length); ctx.hud('hud.guessesLeft', LIVES - misses);
  }
  /** Offer one card to the dealer. */
  function test(i: number): void {
    if (ctx.finished || tested.length >= TESTS || !hand[i]) return;
    const c = hand[i], ok = RULES[secret].ok(c);
    tested.push({ c, ok }); hand[i] = draw(); ctx.sfx(ok ? 'good' : 'bad');
    render();
    const verdict: [string, I18nParams] = [ok ? 'game.isAccepted' : 'game.isRejected', { card: `${c.r}${SUITS[c.s]}` }];
    if (tested.length >= TESTS) setSay(verdict, ['game.noTestsLeft']); else setSay(verdict);
  }
  /** Name the rule. */
  function guess(o: number): void {
    if (ctx.finished) return;
    if (o === secret) {
      const used = tested.length;
      ctx.sfx('win'); ctx.finish({ result: 'win', score: (TESTS - tested.length) * 60 + (LIVES - misses) * 100, title: 'game.winTitle', detail: 'game.winDetail', params: live({ rule: ruleName(secret), count: () => used }) });
      return;
    }
    misses++; opts = opts.filter((x) => x !== o); ctx.sfx('bad'); render();
    if (misses >= LIVES) ctx.finish({ result: 'lose', score: tested.length * 10, title: 'game.loseTitle', detail: 'game.loseDetail', params: live({ rule: ruleName(secret) }) });
    else { const left = LIVES - misses; setSay(['game.wrongGuess', live({ rule: ruleName(o), count: () => left })]); }
  }
  ctx.keys(Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [String(i + 1), (d: boolean) => { if (d) test(i); }])));

  return {
    destroy() {},
    reset(seed) {
      rand = makeRng(seed); secret = Math.floor(rand() * RULES.length);
      opts = shuffle(rand, [secret, ...shuffle(rand, RULES.map((_, i) => i).filter((i) => i !== secret)).slice(0, 7)]);
      hand = Array.from({ length: 6 }, draw); tested = []; misses = 0; render();
      setSay(['game.intro']);
    },
    probe: () => ({ tested: tested.map((x) => `${x.c.r}${x.c.s}${x.ok ? 1 : 0}`), misses }),
    play(kind) {
      test(0); test(1);
      if (kind === 'win') guess(secret);
      else for (const o of opts.slice()) { if (o !== secret && !ctx.finished) guess(o); }
    },
  };
}
