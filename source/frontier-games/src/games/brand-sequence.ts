import { h } from '../core/dom';
import { makeRng, pick, rint, shuffle } from '../core/rng';
import type { Ctx, Instance } from '../core/types';

/** Brand Sequence: a row of cattle brands follows a hidden rule. Pick the brand that comes next. Eight rows, three misses allowed. */
const SHAPES = ['★', '◆', '▲', '●', '✚'];
/** Shape ids; the names shown are `game.shape.<id>`. */
const NAMES = ['star', 'diamond', 'triangle', 'circle', 'cross'];
const ROUNDS = 8, LIVES = 3;
interface Item { s: number; n: number }
/** `rule` is an id; the explanation shown is `game.rule.<id>`. */
interface Puzzle { seq: Item[]; shown: number; rule: string }
type Rng = () => number;
const it = (s: number, n = 1): Item => ({ s, n });

const RULES: ((r: Rng) => Puzzle)[] = [
  (r) => { const sh = shuffle(r, [0, 1, 2, 3, 4]).slice(0, 2); return { seq: Array.from({ length: 7 }, (_, i) => it(sh[i % 2])), shown: 6, rule: 'alternate' }; },
  (r) => { const sh = shuffle(r, [0, 1, 2, 3, 4]).slice(0, 3); return { seq: Array.from({ length: 7 }, (_, i) => it(sh[i % 3])), shown: 6, rule: 'cycle' }; },
  (r) => { const s = rint(r, 0, 4), up = r() < 0.5; return { seq: Array.from({ length: 6 }, (_, i) => it(s, up ? i + 1 : 6 - i)), shown: 5, rule: up ? 'moreDots' : 'fewerDots' }; },
  (r) => { const st = rint(r, 0, 4); return { seq: Array.from({ length: 7 }, (_, i) => it((st + i) % 5, 1 + (i % 2))), shown: 6, rule: 'stepShape' }; },
  (r) => { const sh = shuffle(r, [0, 1, 2, 3, 4]).slice(0, 2); return { seq: Array.from({ length: 7 }, (_, i) => it(sh[i % 2], 1 + Math.floor(i / 2))), shown: 6, rule: 'growPairs' }; },
  (r) => { const sh = shuffle(r, [0, 1, 2, 3, 4]).slice(0, 4); const m = [0, 1, 2, 3, 2, 1, 0]; return { seq: m.map((k) => it(sh[k])), shown: 6, rule: 'mirror' }; },
  (r) => { const sh = shuffle(r, [0, 1, 2, 3, 4]).slice(0, 3), st = rint(r, 0, 4); return { seq: Array.from({ length: 8 }, (_, i) => (i % 2 ? it(st, 1 + (i - 1) / 2) : it(sh[(i / 2) % 3]))), shown: 7, rule: 'woven' }; },
  (r) => { const st = rint(r, 0, 4); return { seq: Array.from({ length: 7 }, (_, i) => it((st + 2 * i) % 5, 1 + (i % 3))), shown: 6, rule: 'skipShape' }; },
];

export default function brandSequence(ctx: Ctx): Instance {
  let rand = makeRng(1);
  let round = 1, lives = LIVES, score = 0, correct = 0, opts: Item[] = [], ans = 0, puzzle: Puzzle | undefined;
  /** Feedback on the last answer: a key and the rule id of the row it was about. */
  let last = '', lastRule = '';

  const style = h('style', null, `
    .bs{width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center;gap:14px}
    .bs-seq{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:10px;border:2px solid var(--mw-ember);border-radius:10px;background:var(--mw-umber);width:100%}
    .bs-m{width:46px;height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:2px solid var(--mw-tan);border-radius:8px;background:var(--mw-night);color:var(--mw-bone);font:700 1.5rem/1 var(--mw-font-slab)}
    .bs-m small{font-size:1rem;line-height:.6;letter-spacing:.05em;color:var(--mw-rose);min-height:.6rem}
    .bs-q{border:3px dashed var(--mw-rose);color:var(--mw-rose)}
    .bs-opts{width:100%;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
    .bs-opt{min-height:78px}
    .bs-opt .bs-m{width:100%;height:100%;min-height:70px;border-color:var(--mw-mesa);cursor:pointer}
    .bs-opt:hover .bs-m{border-color:var(--mw-rose)}
    .bs-opt{padding:0;background:none;border:0;cursor:pointer}
    .bs-lives{font:700 1.1rem var(--mw-font-slab);letter-spacing:.2em;color:var(--mw-rose)}
    .bs-last{min-height:3em}
  `);
  const seqEl = h('div', { class: 'bs-seq', role: 'img' }), optsEl = h('div', { class: 'bs-opts' });
  const lifeEl = h('div', { class: 'bs-lives', 'aria-hidden': 'true' }), lastEl = h('p', { class: 'mw-note bs-last', role: 'status' });
  ctx.root.append(style, h('div', { class: 'bs' }, h('p', { class: 'mw-note' }, ctx.text('game.prompt')), seqEl, optsEl, lifeEl, lastEl));

  const mark = (m: Item | null, cls = '') => h('span', { class: `bs-m ${cls}` }, m ? SHAPES[m.s] : '?', h('small', null, m ? '•'.repeat(m.n) : ''));
  const label = (m: Item): string => ctx.t('game.brand', { shape: ctx.t(`game.shape.${NAMES[m.s]}`), count: m.n });
  const same = (a: Item, b: Item): boolean => a.s === b.s && a.n === b.n;

  function render(): void {
    if (!puzzle) return;
    const shown = puzzle.seq.slice(0, puzzle.shown);
    seqEl.setAttribute('aria-label', ctx.t('game.seqAria', { list: shown.map(label).join(', ') }));
    seqEl.replaceChildren(...shown.map((m) => mark(m)), mark(null, 'bs-q'));
    optsEl.replaceChildren(...opts.map((m, i) => h('button', { class: 'bs-opt', type: 'button', 'data-opt': i, 'aria-label': ctx.t('game.chooseAria', { brand: label(m) }), onclick: () => choose(i) }, mark(m))));
    lifeEl.textContent = '★'.repeat(lives) + '☆'.repeat(LIVES - lives);
    lastEl.textContent = last ? ctx.t(last, { rule: ctx.t(`game.rule.${lastRule}`) }) : '';
    ctx.hud('hud.row', `${round}/${ROUNDS}`); ctx.hud('hud.missesLeft', lives); ctx.hud('common:score', score);
  }
  function build(): void {
    const p = puzzle = RULES[round - 1](rand);
    const a = p.seq[p.shown], prev = p.seq[p.shown - 1], first = p.seq[0];
    const pool: Item[] = [prev, first, { s: (a.s + 1) % 5, n: a.n }, { s: a.s, n: Math.min(6, a.n + 1) }, { s: a.s, n: Math.max(1, a.n - 1) }, { s: (a.s + 2) % 5, n: a.n }, { s: (a.s + 3) % 5, n: 1 + (a.n % 3) }];
    const wrong: Item[] = [];
    for (const m of shuffle(rand, pool)) if (!same(m, a) && !wrong.some((w) => same(w, m)) && wrong.length < 3) wrong.push(m);
    for (let s = 0; wrong.length < 3; s++) { const m = { s, n: pick(rand, [1, 2, 3]) }; if (!same(m, a) && !wrong.some((w) => same(w, m))) wrong.push(m); }
    opts = shuffle(rand, [a, ...wrong]); ans = opts.findIndex((m) => same(m, a));
    render();
  }
  /** The one player action: choose the next brand. */
  function choose(i: number): void {
    if (ctx.finished || !opts[i] || !puzzle) return;
    if (i === ans) { score += 100; correct++; last = 'game.right'; lastRule = puzzle.rule; ctx.sfx('good'); }
    else { lives--; last = 'game.wrong'; lastRule = puzzle.rule; ctx.sfx('bad'); }
    if (lives <= 0) { render(); ctx.finish({ result: 'lose', score, title: 'game.loseTitle', detail: 'game.loseDetail', params: { row: round, count: correct } }); return; }
    if (round >= ROUNDS) { render(); ctx.finish({ result: 'win', score, title: 'game.winTitle', detail: 'game.winDetail', params: { right: correct, rows: ROUNDS, count: lives } }); return; }
    round++; build();
  }
  ctx.keys({ '1': (d) => d && choose(0), '2': (d) => d && choose(1), '3': (d) => d && choose(2), '4': (d) => d && choose(3) });
  ctx.onLang(render); // aria-labels and the rule line are composed at render time
  ctx.pad([{ key: '1', label: '1' }, { key: '2', label: '2' }, { key: '3', label: '3' }, { key: '4', label: '4' }]);

  return {
    destroy() {},
    reset(seed) { rand = makeRng(seed); round = 1; lives = LIVES; score = 0; correct = 0; last = ''; build(); },
    probe: () => ({ round, lives, score, correct }),
    play(kind) {
      for (let g = 0; g < 40 && !ctx.finished; g++) choose(kind === 'win' ? ans : (ans + 1) % 4);
    },
  };
}
