import { canvasFont, clockOf, num, t as tr } from '../i18n.ts';
import { CAUSEWAY_ELEV } from '../sim/data.ts';
import type { Sim } from '../sim/sim.ts';
import { nextExtremes, tideLevel } from '../sim/tide.ts';

/** Canvas drawing for the almanac: sparklines, stat charts and the tide curve. */

export const INK = '#221c16';
export const INK_SOFT = 'rgba(34,28,22,0.45)';
export const RULE = 'rgba(34,28,22,0.16)';
export const GLASS = '#17694f';
export const RUST = '#9c3620';
export const SEA = 'rgba(31,125,98,0.20)';

export function mkCanvas(w: number, h: number, cls = ''): HTMLCanvasElement {
  const c = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(w * dpr);
  c.height = Math.round(h * dpr);
  c.style.width = w + 'px';
  c.style.height = h + 'px';
  c.className = cls;
  c.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return c;
}

export function sparkline(values: number[], w = 84, h = 22, color = INK): HTMLCanvasElement {
  const c = mkCanvas(w, h, 'spark');
  const g = c.getContext('2d');
  if (!g || values.length < 2) return c;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const rng = hi - lo || 1;
  g.strokeStyle = color;
  g.lineWidth = 1.2;
  g.beginPath();
  values.forEach((v, i) => {
    const x = 1 + ((w - 2) * i) / (values.length - 1);
    const y = h - 2 - ((h - 4) * (v - lo)) / rng;
    if (i) g.lineTo(x, y);
    else g.moveTo(x, y);
  });
  g.stroke();
  const last = values[values.length - 1];
  g.fillStyle = last >= values[0] ? RUST : GLASS;
  g.beginPath();
  g.arc(w - 1.5, h - 2 - ((h - 4) * (last - lo)) / rng, 1.8, 0, 7);
  g.fill();
  return c;
}

export interface ChartOpts {
  title: string;
  color?: string;
  fmt?: (v: number) => string;
  zero?: boolean;
}

/** A small titled line chart over daily values. */
export function lineChart(values: number[], w: number, h: number, opts: ChartOpts): HTMLElement {
  const wrap = document.createElement('figure');
  wrap.className = 'chart';
  const cap = document.createElement('figcaption');
  const fmt = opts.fmt ?? ((v: number) => num(v, 2));
  cap.innerHTML = '';
  const t = document.createElement('span');
  t.textContent = opts.title;
  const v = document.createElement('span');
  v.className = 'num';
  v.textContent = values.length ? fmt(values[values.length - 1]) : '—';
  cap.append(t, v);
  const c = mkCanvas(w, h);
  wrap.append(cap, c);
  const g = c.getContext('2d');
  if (!g) return wrap;
  // Charts are drawn left-to-right in every language (time runs rightwards).
  g.direction = 'ltr';
  g.strokeStyle = RULE;
  g.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = Math.round(4 + ((h - 8) * i) / 3) + 0.5;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    g.stroke();
  }
  if (values.length < 2) {
    g.fillStyle = INK_SOFT;
    g.font = canvasFont('11px "DM Mono", monospace');
    g.fillText(tr('charts.firstFigures'), 6, h / 2 + 4);
    return wrap;
  }
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (opts.zero) lo = Math.min(0, lo);
  if (hi - lo < 1e-6) {
    hi += 0.5;
    lo -= 0.5;
  }
  const px = (i: number): number => 2 + ((w - 4) * i) / (values.length - 1);
  const py = (val: number): number => h - 4 - ((h - 8) * (val - lo)) / (hi - lo);
  g.strokeStyle = opts.color ?? INK;
  g.lineWidth = 1.6;
  g.lineJoin = 'round';
  g.beginPath();
  values.forEach((val, i) => (i ? g.lineTo(px(i), py(val)) : g.moveTo(px(i), py(val))));
  g.stroke();
  g.fillStyle = INK_SOFT;
  g.font = canvasFont('10px "DM Mono", monospace');
  g.fillText(fmt(hi), 3, 12);
  g.fillText(fmt(lo), 3, h - 5);
  return wrap;
}

export interface TideChartOpts {
  hours?: number;
  /** Elevation of the ground under the player, drawn as a reference line. */
  ground?: number;
}

/** The tide for the coming days: curve, high/low labels, reference elevations. */
export function tideChart(sim: Sim, w: number, h: number, opts: TideChartOpts = {}): HTMLCanvasElement {
  const c = mkCanvas(w, h, 'tide-chart');
  const g = c.getContext('2d');
  if (!g) return c;
  const span = opts.hours ?? 72;
  const t0 = sim.s.t;
  const mods = sim.mods;
  const lo = -5.6;
  const hi = 6;
  const padL = 34;
  const padB = 18;
  const px = (t: number): number => padL + ((w - padL - 4) * (t - t0)) / span;
  const py = (lvl: number): number => 6 + ((h - padB - 10) * (hi - lvl)) / (hi - lo);

  g.font = canvasFont('10px "DM Mono", monospace');
  g.direction = 'ltr';
  g.textBaseline = 'middle';
  // Metre rules.
  for (let m = -4; m <= 4; m += 2) {
    g.strokeStyle = m === 0 ? INK_SOFT : RULE;
    g.lineWidth = 1;
    const y = Math.round(py(m)) + 0.5;
    g.beginPath();
    g.moveTo(padL, y);
    g.lineTo(w - 4, y);
    g.stroke();
    g.fillStyle = INK_SOFT;
    g.fillText((m > 0 ? '+' : m < 0 ? '−' : ' ') + tr('charts.metresShort', { n: num(Math.abs(m)) }), 2, y);
  }
  // Midnights.
  for (let d = Math.ceil(t0 / 24) * 24; d < t0 + span; d += 24) {
    const x = Math.round(px(d)) + 0.5;
    g.strokeStyle = RULE;
    g.setLineDash([2, 3]);
    g.beginPath();
    g.moveTo(x, 4);
    g.lineTo(x, h - padB);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = INK_SOFT;
    g.fillText(tr('charts.day', { day: Math.floor(d / 24) + 1 }), x + 4, h - 8);
  }
  // Reference elevations.
  const refs: [number, string, string][] = [
    [CAUSEWAY_ELEV, tr('charts.causeway'), INK_SOFT],
    [3.6, tr('charts.lowRowsSills'), RUST],
  ];
  if (opts.ground !== undefined && opts.ground > lo && opts.ground < hi) refs.push([opts.ground, tr('charts.whereYouStand'), '#8a6c33']);
  for (const [elev, label, color] of refs) {
    const y = Math.round(py(elev)) + 0.5;
    g.strokeStyle = color;
    g.setLineDash([5, 4]);
    g.beginPath();
    g.moveTo(padL, y);
    g.lineTo(w - 4, y);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = color;
    g.textAlign = 'right';
    g.fillText(label, w - 6, y - 7);
    g.textAlign = 'left';
  }
  // The sea.
  g.beginPath();
  g.moveTo(px(t0), py(lo));
  for (let i = 0; i <= 240; i++) {
    const t = t0 + (span * i) / 240;
    g.lineTo(px(t), py(tideLevel(t, mods)));
  }
  g.lineTo(px(t0 + span), py(lo));
  g.closePath();
  g.fillStyle = SEA;
  g.fill();
  g.beginPath();
  for (let i = 0; i <= 240; i++) {
    const t = t0 + (span * i) / 240;
    const y = py(tideLevel(t, mods));
    if (i) g.lineTo(px(t), y);
    else g.moveTo(px(t), y);
  }
  g.strokeStyle = GLASS;
  g.lineWidth = 1.8;
  g.stroke();
  // High and low waters.
  g.textAlign = 'center';
  for (const e of nextExtremes(t0, mods, 14)) {
    if (e.t > t0 + span - 1) break;
    const x = px(e.t);
    const y = py(e.level);
    g.fillStyle = INK;
    g.beginPath();
    g.arc(x, y, 2.4, 0, 7);
    g.fill();
    g.fillText(clockOf(e.t), x, y + (e.high ? -9 : 10));
  }
  g.textAlign = 'left';
  // Now.
  g.fillStyle = RUST;
  g.beginPath();
  g.arc(px(t0) + 1, py(tideLevel(t0, mods)), 3.5, 0, 7);
  g.fill();
  return c;
}
