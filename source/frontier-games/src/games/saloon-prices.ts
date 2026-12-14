import { h } from '../core/dom';
import { makeRng, rint } from '../core/rng';
import type { Ctx, Instance } from '../core/types';
import { formatCurrency } from '../../../../i18n/src';

/** Saloon Prices: thirty nights. Read tonight's crowd forecast, set one price, and learn the demand curve from your ledger. */
const NIGHTS = 30, COST = 20, RENT = 100, STOCK = 40, BASE = 64, PMIN = 20, PMAX = 140;
// name/note: translation keys, n: crowd multiplier, m: the price at which nobody buys
const EVENTS = [
  { name: 'events.quiet.name', note: 'events.quiet.note', n: 1, m: 120 },
  { name: 'events.payday.name', note: 'events.payday.note', n: 1.1, m: 150 },
  { name: 'events.rain.name', note: 'events.rain.note', n: 0.6, m: 120 },
  { name: 'events.cattleDrive.name', note: 'events.cattleDrive.note', n: 1.5, m: 120 },
  { name: 'events.rivalSale.name', note: 'events.rivalSale.note', n: 1, m: 90 },
];
/** Cents as dollars in the active language's number format ("$0.60", "0,60 $"…); `sign` adds + to gains. */
const money = (c: number, sign = false): string => formatCurrency(c / 100, 'USD', { currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: sign && c >= 0 ? 'always' : 'auto' });
type Ev = (typeof EVENTS)[number];
const demand = (e: Ev, p: number): number => Math.max(0, Math.min(STOCK, BASE * e.n * (1 - p / e.m)));
const bestPrice = (e: Ev): number => { let b = PMIN; for (let p = PMIN; p <= PMAX; p += 5) if ((p - COST) * Math.round(demand(e, p)) > (b - COST) * Math.round(demand(e, b))) b = p; return b; };

export default function saloonPrices(ctx: Ctx): Instance {
  let rand = makeRng(1), night = 1, savings = 0, goal = 0, price = 60, plan: Ev[] = [];
  let hist: { p: number; q: number }[] = [], last: { night: number; q: number; price: number; profit: number } | null = null;
  const out = h('p', { class: 'mw-note', role: 'status' });
  const chart = h('svg', { viewBox: '0 0 300 130', class: 'sp-chart', role: 'img', }) as unknown as SVGSVGElement;
  ctx.bindAttr(chart, 'aria-label', 'game.chartLabel');
  const ev = h('div', { class: 'sp-ev' }), big = h('div', { class: 'mw-big' });
  const slider = h('input', { type: 'range', min: PMIN, max: PMAX, step: 5, value: price, oninput: (e: Event) => setPrice(+(e.target as HTMLInputElement).value) }) as HTMLInputElement;
  ctx.bindAttr(slider, 'aria-label', 'game.priceLabel');
  const step = (d: number, t: string): HTMLElement => ctx.bindAttr(h('button', { class: 'mw-btn', type: 'button', onclick: () => setPrice(price + d) }, t), 'aria-label', d < 0 ? 'game.lower' : 'game.raise');
  const open = h('button', { class: 'mw-btn primary', type: 'button', 'data-open': '', onclick: () => openNight() }, ctx.text('game.open'));
  const style = h('style', null, `
    .sp{width:100%;max-width:520px;display:flex;flex-direction:column;gap:10px;align-items:center}
    .sp-ev{width:100%;padding:8px 12px;border:2px dashed var(--mw-saddle);border-radius:10px;text-align:center;color:var(--mw-bone)}
    .sp-ev b{display:block;font:700 1.1rem var(--mw-font-slab);color:var(--mw-rose)}
    .sp-chart{width:100%;max-width:420px;border:2px solid var(--mw-saddle);border-radius:10px;background:var(--mw-night)}
    .sp-ax{font:600 9px var(--mw-font-slab);fill:var(--mw-ash)}
    .sp .mw-row .mw-btn{min-width:56px}
    .sp-goal{width:100%;max-width:420px;display:flex;flex-direction:column;gap:4px;align-items:center;font:600 .85rem var(--mw-font-slab);color:var(--mw-ash)}
  `);
  const goalBar = h('i'), goalEl = h('div', { class: 'mw-meter' }, goalBar);
  ctx.root.append(style, h('div', { class: 'sp' }, ev, h('div', { class: 'mw-row' }, step(-5, '-5'), big, step(5, '+5')), slider, open, out, chart, h('div', { class: 'sp-goal' }, h('span', null, ctx.text('game.savingsGoal')), goalEl)));

  function drawChart(): void {
    chart.replaceChildren();
    const X = (p: number): number => 28 + ((p - PMIN) / (PMAX - PMIN)) * 264, Y = (q: number): number => 112 - (q / STOCK) * 96;
    chart.append(h('line', { x1: 28, y1: 112, x2: 292, y2: 112, stroke: 'var(--mw-smoke)' }), h('line', { x1: 28, y1: 12, x2: 28, y2: 112, stroke: 'var(--mw-smoke)' }),
      h('text', { class: 'sp-ax', x: 160, y: 126, 'text-anchor': 'middle' }, ctx.t('game.axisPrice')), h('text', { class: 'sp-ax', x: 26, y: 18, 'text-anchor': 'end' }, '40'), h('text', { class: 'sp-ax', x: 26, y: 112, 'text-anchor': 'end' }, '0'),
      h('text', { class: 'sp-ax', x: 160, y: 10, 'text-anchor': 'middle' }, ctx.t('game.axisSold')));
    hist.forEach((d, i) => chart.append(h('path', { d: `M${X(d.p)} ${Y(d.q) - 5} l5 5 l-5 5 l-5 -5 Z`, fill: i === hist.length - 1 ? 'var(--mw-rose)' : 'var(--mw-tan)', stroke: 'var(--mw-bone)', 'stroke-width': 1 })));
    chart.append(h('line', { x1: X(price), y1: 112, x2: X(price), y2: 104, stroke: 'var(--mw-bone)', 'stroke-width': 3 }));
  }
  function render(): void {
    const e = plan[Math.min(night, NIGHTS) - 1];
    ev.replaceChildren(h('b', null, ctx.t('game.tonight', { event: ctx.t(e.name) })), ctx.t(e.note, { count: STOCK }));
    big.textContent = ctx.t('game.perDrink', { price: money(price) }); slider.value = String(price);
    out.textContent = last
      ? ctx.t('game.report', { night: last.night, count: last.q, price: money(last.price), takings: money(last.q * last.price), cost: money(last.q * COST), rent: money(RENT), profit: money(last.profit, true) })
      : ctx.t('game.intro');
    (goalBar as HTMLElement).style.width = `${Math.max(0, Math.min(100, (savings / goal) * 100))}%`;
    drawChart();
    ctx.hud('hud.night', `${Math.min(night, NIGHTS)}/${NIGHTS}`); ctx.hud('hud.savings', money(savings)); ctx.hud('hud.goal', money(goal));
  }
  function setPrice(p: number): void { if (ctx.finished) return; price = Math.max(PMIN, Math.min(PMAX, Math.round(p / 5) * 5)); render(); }
  /** The one action: open the saloon tonight at the current price. */
  function openNight(): void {
    if (ctx.finished) return;
    const e = plan[night - 1];
    const q = Math.max(0, Math.min(STOCK, Math.round(demand(e, price)) + rint(rand, -3, 3)));
    const profit = q * (price - COST) - RENT;
    savings += profit; hist.push({ p: price, q });
    last = { night, q, price, profit };
    ctx.sfx(profit > 0 ? 'good' : 'bad');
    if (savings >= goal) { night++; render(); ctx.finish({ result: 'win', score: Math.round(savings / 10) + (NIGHTS - night + 1) * 20, title: 'game.winTitle', detail: 'game.winDetail', params: { saved: money(savings), count: night - 1 } }); return; }
    night++;
    if (night > NIGHTS) { render(); ctx.finish({ result: 'lose', score: Math.max(0, Math.round(savings / 20)), title: 'game.loseTitle', detail: 'game.loseDetail', params: { saved: money(savings), goal: money(goal) } }); return; }
    render();
  }

  ctx.onLang(() => { if (plan.length) render(); });

  return {
    destroy() { /* released by the shell */ },
    reset(seed) {
      rand = makeRng(seed); night = 1; savings = 0; price = 60; hist = []; last = null;
      plan = Array.from({ length: NIGHTS }, () => EVENTS[rint(rand, 0, EVENTS.length - 1)]);
      goal = Math.round((plan.reduce((s, e) => { const p = bestPrice(e); return s + (p - COST) * Math.round(demand(e, p)) - RENT; }, 0) * 0.86) / 500) * 500;
      render();
    },
    probe: () => ({ night, savings, price, sold: hist.length }),
    play(kind) {
      while (!ctx.finished) { setPrice(kind === 'win' ? bestPrice(plan[night - 1]) : PMAX); openNight(); }
    },
  };
}
