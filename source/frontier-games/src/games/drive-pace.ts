import { h } from '../core/dom';
import { makeRng } from '../core/rng';
import type { Ctx, I18nParams, Instance } from '../core/types';

/** Cattle Drive Pace: ten days, three paces. Reach the market mile mark with at least 70 head. */
type Ground = 'river' | 'dry' | 'pass';
type Wx = 'fair' | 'heat' | 'storm';
interface Leg { g: Ground; w: Wx }
interface S { miles: number; head: number; str: number; water: number }
const DAYS = 10, KEEP = 70, SEE = 3;
const PACE = ['walk', 'trot', 'push']; // keys of pace.*
const MI = [8, 12, 16], STR = [10, -6, -18], WAT = [6, 10, 15];
const GL: Record<Ground, string> = { river: '≈', dry: '▒', pass: '▲' }; // glyph; the word is ground.<id>
const WL: Record<Wx, string> = { fair: '☼', heat: '☀', storm: 'ϟ' }; // glyph; the word is weather.<id>
/** Day events, by key of note.*: what a pace would cost on top of the plain numbers. */
type Note = 'stampede' | 'tired' | 'collapse' | 'thirst';

/** One day's rules. Pure, so the preview, the bot and the generator agree. */
function step(s: S, l: Leg, p: number): S & { notes: Note[] } {
  let mi = MI[p], st = STR[p], wu = WAT[p], head = s.head;
  const notes: Note[] = [];
  if (l.g === 'pass') mi *= 0.6;
  if (l.g === 'dry') wu *= 1.4;
  if (l.w === 'storm') mi *= 0.75;
  if (l.w === 'heat') { wu *= 1.5; st -= 4; }
  if (l.w === 'storm' && p === 2) { head -= 8; notes.push('stampede'); }
  let str = Math.max(0, Math.min(100, s.str + st + (l.g === 'river' ? 5 : 0)));
  if (str < 25) { mi *= 0.7; head -= 3; notes.push('tired'); }
  if (str === 0) { head -= 6; notes.push('collapse'); }
  let water = s.water - Math.round(wu);
  if (l.g === 'river') water = Math.min(100, water + 40);
  if (water < 0) { water = 0; head -= 10; notes.push('thirst'); }
  return { miles: s.miles + Math.round(mi), head: Math.max(0, head), str, water, notes };
}
const START: S = { miles: 0, head: 100, str: 80, water: 70 };
function sim(legs: Leg[], seq: number[]): S { let s = START; seq.forEach((p, i) => { s = step(s, legs[i], p); }); return s; }
function best(legs: Leg[]): { miles: number; seq: number[] } {
  let b = { miles: -1, seq: [] as number[] };
  const rec = (i: number, s: S, seq: number[]): void => {
    if (s.head < KEEP) return;
    if (i === DAYS) { if (s.miles > b.miles) b = { miles: s.miles, seq: seq.slice() }; return; }
    for (let p = 0; p < 3; p++) { seq.push(p); rec(i + 1, step(s, legs[i], p), seq); seq.pop(); }
  };
  rec(0, START, []); return b;
}

export default function drivePace(ctx: Ctx): Instance {
  let rand = makeRng(1), legs: Leg[] = [], goal = 100, day = 0, s: S = START, plan: number[] = [];
  /** Yesterday's report (null before the first day): shown in the status line. */
  let log: { day: number; pace: number; miles: number; notes: Note[] } | null = null;
  const style = h('style', null, `
    .dp{width:100%;max-width:440px;display:flex;flex-direction:column;gap:10px}
    .dp-trail{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
    .dp-d{border:2px solid var(--mw-mesa);border-radius:6px;background:var(--mw-night);padding:3px 2px;text-align:center;font:600 .72rem/1.25 var(--mw-font-slab);color:var(--mw-bone);min-height:54px}
    .dp-d b{display:block;color:var(--mw-ash);font-size:.7rem}
    .dp-d.now{border-color:var(--mw-rose);background:var(--mw-wine)}
    .dp-d.past{opacity:.55}.dp-d.unk{color:var(--mw-ash)}
    .dp-m{display:grid;grid-template-columns:64px 1fr 40px;gap:6px;align-items:center;font:600 .85rem var(--mw-font-slab);color:var(--mw-bone)}
    .dp-m .mw-meter{max-width:none}
    .dp-goal{position:relative}
    .dp-goal i.flag{position:absolute;right:0;top:-3px;bottom:-3px;width:3px;background:var(--mw-red)}
    .dp-p{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
    .dp-btn{min-height:84px;flex-direction:column;gap:4px;padding:6px 4px;font-size:1rem;line-height:1.15;text-align:center}
    .dp-btn small{font:600 .72rem/1.25 var(--mw-font-slab);color:var(--mw-bone)}
    .dp-btn small em{color:var(--mw-rose);font-style:normal}
  `);
  const trail = h('div', { class: 'dp-trail' }), meters = h('div', { class: 'mw-col', style: { width: '100%', alignItems: 'stretch' } }), pace = h('div', { class: 'dp-p' }), say = h('p', { class: 'mw-note', role: 'status' });
  ctx.root.append(style, h('div', { class: 'dp' }, trail, meters, say, pace));

  const sg = (n: number) => (n >= 0 ? `+${n}` : `${n}`);
  /** Translated event notes, each a live text node, separated by spaces. */
  const noteNodes = (notes: Note[]) => notes.flatMap((n, i) => (i ? [' ', ctx.text(`note.${n}`)] : [ctx.text(`note.${n}`)]));
  const meter = (name: Node, v: number, mx: number, flag = false) => h('div', { class: 'dp-m' }, name, h('div', { class: 'mw-meter' + (flag ? ' dp-goal' : '') }, h('i', { style: { width: `${Math.min(100, (v / mx) * 100)}%` } }), flag ? h('i', { class: 'flag' }) : null), h('span', null, Math.round(v)));
  function render(): void {
    trail.replaceChildren(...legs.map((l, i) => h('div', { class: 'dp-d' + (i === day ? ' now' : i < day ? ' past' : i > day + SEE ? ' unk' : '') }, h('b', null, ctx.text('game.day', { day: i + 1 })), i > day + SEE ? '?' : [GL[l.g], ' ', ctx.text(`ground.${l.g}`), h('br'), WL[l.w], ' ', ctx.text(`weather.${l.w}`)])));
    meters.replaceChildren(meter(ctx.text('meter.miles', { goal }), s.miles, goal, true), meter(ctx.text('meter.herd'), s.head, 100), meter(ctx.text('meter.strength'), s.str, 100), meter(ctx.text('meter.water'), s.water, 100));
    pace.replaceChildren(...PACE.map((n, p) => {
      if (day >= DAYS) return h('span');
      const r = step(s, legs[day], p);
      return h('button', { class: 'mw-btn dp-btn', type: 'button', 'data-pace': p, onclick: () => go(p) }, ctx.text(`pace.${n}`), h('small', null, ctx.text('game.gain', { count: r.miles - s.miles }), h('br'), ctx.text('game.cost', { str: sg(r.str - s.str), water: sg(r.water - s.water) }), r.notes.length ? h('br') : null, r.notes.length ? h('em', null, ...noteNodes(r.notes)) : null));
    }));
    ctx.hud('hud.day', `${Math.min(day + 1, DAYS)}/${DAYS}`); ctx.hud('hud.herd', s.head);
    if (!log) { ctx.bind(say, 'game.intro', { goal, keep: KEEP }); return; }
    const pc = PACE[log.pace], params: I18nParams = { day: log.day, count: log.miles };
    Object.defineProperty(params, 'pace', { get: () => ctx.t(`pace.${pc}`), enumerable: true }); // translated at paint time
    say.replaceChildren(ctx.text('game.log', params), ...(log.notes.length ? [' ', ...noteNodes(log.notes)] : []));
  }
  /** The one player action: set today's pace. */
  function go(p: number): void {
    if (ctx.finished || day >= DAYS) return;
    const r = step(s, legs[day], p); log = { day: day + 1, pace: p, miles: r.miles - s.miles, notes: r.notes };
    s = r; day++; ctx.sfx(r.notes.length ? 'bad' : 'tap'); render();
    if (day >= DAYS) {
      const win = s.miles >= goal && s.head >= KEEP, score = s.miles * 5 + s.head;
      ctx.finish({ result: win ? 'win' : 'lose', score: win ? score : Math.round(score / 2), title: win ? 'game.winTitle' : 'game.loseTitle', detail: s.head < KEEP ? 'game.tooFew' : win ? 'game.winDetail' : 'game.tooSlow', params: s.head < KEEP ? { count: s.head, keep: KEEP } : win ? { miles: s.miles, count: s.head } : { miles: s.miles, count: goal } });
    }
  }
  ctx.keys({ '1': (d) => d && go(0), '2': (d) => d && go(1), '3': (d) => d && go(2) });

  return {
    destroy() {},
    reset(seed) {
      rand = makeRng(seed); day = 0; s = START; log = null;
      for (let t = 0; t < 400; t++) {
        legs = Array.from({ length: DAYS }, () => { const a = rand(), b = rand(); return { g: a < 0.25 ? 'river' : a < 0.65 ? 'dry' : 'pass', w: b < 0.5 ? 'fair' : b < 0.75 ? 'heat' : 'storm' } as Leg; });
        const b = best(legs); goal = Math.floor(b.miles * 0.95); plan = b.seq;
        const fails = [0, 1, 2].every((p) => { const e = sim(legs, Array(DAYS).fill(p)); return e.miles < goal || e.head < KEEP; });
        if (b.miles >= 100 && fails) break;
      }
      render();
    },
    probe: () => ({ day, s }),
    play(kind) { for (let i = 0; i < DAYS && !ctx.finished; i++) go(kind === 'win' ? plan[i] : 2); },
  };
}
