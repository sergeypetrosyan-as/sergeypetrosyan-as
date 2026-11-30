import { fmtClock, fmtMoney } from '../core/util.ts';
import type { SfxName } from '../game/api.ts';

/** Tiny DOM toolkit for the interface: element factory, buttons, formatting. */

type Child = Node | string | number | null | undefined | false;
export interface Attrs {
  class?: string;
  text?: string;
  title?: string;
  style?: string;
  [key: string]: unknown;
}

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs?: Attrs | null, ...kids: (Child | Child[])[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = String(v);
      else if (k === 'text') el.textContent = String(v);
      else if (k === 'style') el.style.cssText = String(v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v as EventListener);
      else if (k === 'disabled' || k === 'checked' || k === 'value' || k === 'selected') (el as unknown as Record<string, unknown>)[k] = v;
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const kid of kids.flat()) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : String(kid));
  }
  return el;
}

let playSfx: (name: SfxName) => void = () => {};
export function bindSfx(fn: (name: SfxName) => void): void {
  playSfx = fn;
}
export function sfx(name: SfxName): void {
  try {
    playSfx(name);
  } catch {
    /* audio must never break the interface */
  }
}

export interface BtnOpts {
  cls?: string;
  disabled?: boolean;
  title?: string;
  quiet?: boolean;
}

export function btn(label: string, onClick: () => void, opts: BtnOpts = {}): HTMLButtonElement {
  return h('button', {
    class: 'btn ' + (opts.cls ?? ''),
    type: 'button',
    title: opts.title,
    disabled: opts.disabled,
    text: label,
    onclick: () => {
      if (!opts.quiet) sfx('ui_click');
      onClick();
    },
    onmouseenter: () => sfx('ui_hover'),
  });
}

export function clear(el: Element): void {
  while (el.firstChild) el.removeChild(el.firstChild);
}

/** Marks, formatted. */
export const mk = (v: number): string => (Number.isFinite(v) ? fmtMoney(v) : '—');
export const pct = (v: number, digits = 0): string => (Number.isFinite(v) ? (v * 100).toFixed(digits) + '%' : '—');
export const metres = (v: number): string => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + ' m';
export const clock = fmtClock;

/** "day 3, 14:20" for an absolute game time in hours. */
export function when(t: number): string {
  return `day ${Math.floor(t / 24) + 1}, ${fmtClock(t)}`;
}

/** "1h20" / "40m" for a span in hours. */
export function span(hours: number): string {
  if (!Number.isFinite(hours)) return 'not soon';
  const total = Math.max(0, Math.round(hours * 60));
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return hh ? `${hh}h${String(mm).padStart(2, '0')}` : `${mm}m`;
}

/** A labelled figure: small caption over a mono value. */
export function stat(label: string, value: string, tone?: 'good' | 'bad' | 'warn'): HTMLElement {
  return h('div', { class: 'stat' + (tone ? ' is-' + tone : '') }, h('span', { class: 'stat-l', text: label }), h('span', { class: 'stat-v num', text: value }));
}

/** A horizontal meter, 0..1, optionally centred (for −1..1 values). */
export function meter(value: number, opts: { centred?: boolean; tone?: string; title?: string } = {}): HTMLElement {
  const v = Math.max(opts.centred ? -1 : 0, Math.min(1, Number.isFinite(value) ? value : 0));
  const fill = h('i');
  if (opts.centred) {
    fill.style.left = v >= 0 ? '50%' : `${50 + v * 50}%`;
    fill.style.width = `${Math.abs(v) * 50}%`;
  } else fill.style.width = `${v * 100}%`;
  return h('span', { class: `meter ${opts.centred ? 'meter-c' : ''} ${opts.tone ?? (opts.centred ? (v < 0 ? 'is-bad' : 'is-good') : '')}`, title: opts.title }, fill);
}

export function section(title: string, ...kids: (Node | string | null | false)[]): HTMLElement {
  return h('section', { class: 'sec' }, h('h3', { class: 'sec-t', text: title }), ...kids);
}

/** Simple table from header labels and row cell arrays. Cells flagged numeric get the mono face. */
export function table(head: string[], rows: (Node | string | number)[][], opts: { cls?: string; numericFrom?: number; empty?: string } = {}): HTMLElement {
  if (!rows.length) return h('p', { class: 'muted', text: opts.empty ?? 'Nothing to show.' });
  const nf = opts.numericFrom ?? 1;
  return h(
    'table',
    { class: 'tbl ' + (opts.cls ?? '') },
    h('thead', null, h('tr', null, head.map((t, i) => h('th', { class: i >= nf ? 'r' : '', text: t })))),
    h('tbody', null, rows.map((r) => h('tr', null, r.map((c, i) => h('td', { class: i >= nf ? 'r num' : '' }, c))))),
  );
}

export function isTyping(): boolean {
  const a = document.activeElement;
  if (!a) return false;
  if (a instanceof HTMLTextAreaElement) return true;
  return a instanceof HTMLInputElement && ['text', 'number', 'search'].includes(a.type);
}

export const reducedMotion = (): boolean => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
