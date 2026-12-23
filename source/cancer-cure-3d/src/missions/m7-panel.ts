// DOM building blocks for the tumour-board chart shown in the mission's custom panel.
// Every string arrives already translated: nothing here contains player-visible text.
import { el } from '../core/util.ts';
import type { Evidence } from './types.ts';

const TONE: Record<'neutral' | 'good' | 'warn' | 'bad', string> = { neutral: 'var(--ink)', good: 'var(--good)', warn: 'var(--warn)', bad: 'var(--bad)' };
export type Tone = keyof typeof TONE;

function css<T extends HTMLElement>(node: T, style: string): T { node.style.cssText = style; return node; }

/** The chart root: a column of blocks. */
export function chart(...children: (HTMLElement | null)[]): HTMLElement {
  const root = css(el('div'), 'display:flex;flex-direction:column;gap:9px;font-size:12.5px;line-height:1.4');
  for (const c of children) if (c) root.append(c);
  return root;
}

/** "Fictional case" eyebrow plus the invented patient label. */
export function header(eyebrow: string, title: string): HTMLElement {
  const box = css(el('div'), 'display:flex;flex-direction:column;gap:3px');
  box.append(el('span', 'eyebrow', eyebrow), css(el('b', '', title), 'font:600 16px/1.2 var(--display)'));
  return box;
}

export function section(title: string): HTMLElement {
  return css(el('div', '', title), 'font:500 10.5px/1.2 var(--mono);letter-spacing:0.16em;text-transform:uppercase;color:var(--cy);border-top:1px solid var(--line);padding-top:8px');
}

/** Label above, value below. */
export function field(label: string, value: string, tone: Tone = 'neutral'): HTMLElement {
  const box = css(el('div'), 'display:flex;flex-direction:column;gap:1px');
  box.append(css(el('span', '', label), 'font:500 10.5px/1.3 var(--mono);letter-spacing:0.08em;text-transform:uppercase;color:var(--dim)'), css(el('span', '', value), `color:${TONE[tone]}`));
  return box;
}

/** One line of a laboratory report: the test, its result and what the result means. */
export function reportRow(name: string, result: string, meaning: string | null, tone: Tone): HTMLElement {
  const box = css(el('div'), `display:flex;flex-direction:column;gap:2px;padding-inline-start:8px;border-inline-start:2px solid ${meaning ? TONE[tone] : 'var(--line)'}`);
  box.append(css(el('span', '', name), 'font:500 10.5px/1.3 var(--mono);letter-spacing:0.08em;text-transform:uppercase;color:var(--dim)'));
  box.append(css(el('b', '', result), `font-weight:600;color:${meaning ? TONE[tone] : 'var(--dim)'}`));
  if (meaning) box.append(css(el('span', '', meaning), 'color:#c9dce3'));
  return box;
}

export function text(body: string, dim = false): HTMLElement {
  return css(el('p', '', body), `margin:0;color:${dim ? 'var(--dim)' : '#c9dce3'}`);
}

/** Small-print reminder that this is not advice. */
export function disclaimer(body: string): HTMLElement {
  return css(el('p', '', body), 'margin:0;font-size:11.5px;color:var(--warn);border-top:1px solid var(--line);padding-top:8px');
}

/** A labelled paragraph ("For" / "Limits"). */
export function labelled(label: string, body: string, tone: Tone): HTMLElement {
  const p = css(el('p'), 'margin:0;color:#c9dce3');
  p.append(css(el('b', '', label), `color:${TONE[tone]};font:600 10.5px/1.3 var(--mono);letter-spacing:0.1em;text-transform:uppercase;margin-inline-end:6px`), el('span', '', body));
  return p;
}

/** A qualitative four-pip bar. `level` null draws an empty, dashed bar with the "unknown" caption. */
export function pips(label: string, level: number | null, tone: Tone, unknown: string): HTMLElement {
  const row = css(el('div'), 'display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center');
  row.append(css(el('span', '', label), 'color:var(--dim)'));
  const bar = css(el('span'), 'display:flex;gap:3px;align-items:center');
  if (level === null) {
    bar.append(css(el('span', '', unknown), 'font:500 10.5px/1 var(--mono);letter-spacing:0.08em;text-transform:uppercase;color:var(--warn)'));
  } else {
    for (let i = 0; i < 4; i++) bar.append(css(el('i'), `display:block;width:16px;height:6px;border-radius:2px;background:${i < level ? TONE[tone] : 'rgba(255,255,255,0.12)'}`));
  }
  bar.setAttribute('role', 'img');
  bar.setAttribute('aria-label', level === null ? unknown : `${level}/4`);
  row.append(bar);
  return row;
}

export function badge(evidence: Evidence, label: string, hint: string): HTMLElement {
  const b = css(el('span', `badge ev-${evidence}`, label), 'align-self:flex-start');
  b.title = hint;
  return b;
}

export interface OptionButton { label: string; selected: boolean; visited: boolean; onPress: () => void }

/** A vertical list of option buttons; visited ones keep a coloured edge so the player sees what was explored. */
export function options(list: OptionButton[]): HTMLElement {
  const box = css(el('div'), 'display:flex;flex-direction:column;gap:5px');
  for (const o of list) {
    const b = css(el('button', `btn small${o.selected ? ' on' : ''}`, o.label), `line-height:1.3;${o.visited ? 'border-inline-start:3px solid var(--good)' : 'border-inline-start:3px solid transparent'}`);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(o.selected));
    b.addEventListener('click', o.onPress);
    box.append(b);
  }
  return box;
}

/** A framed block (strategy detail, feedback). */
export function card(tone: Tone, ...children: HTMLElement[]): HTMLElement {
  const box = css(el('div'), `display:flex;flex-direction:column;gap:7px;padding:9px 10px;border:1px solid var(--line);border-inline-start:2px solid ${tone === 'neutral' ? 'var(--cy)' : TONE[tone]};border-radius:4px;background:rgba(95,227,255,0.04)`);
  box.append(...children);
  return box;
}
