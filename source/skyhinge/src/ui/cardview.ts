/** The physical card: frame, art, stats, and the inspect view. */
import { CHOIR_INFO, card } from '../engine/cards.ts';
import type { CardDef, CardId } from '../engine/types.ts';
import { CHOIR_COLOR, cardArt, glyph } from './art.ts';
import { h, modal } from './dom.ts';

export const KEYWORDS: Record<string, string> = {
  Veil: 'Hung face down. Your rival sees only a covered bell until it strikes or is cracked.',
  Fixed: 'Cannot be moved or swapped by anything.',
  Ageless: 'Striking costs it no Temper. It can still be cracked.',
  Crack: 'Takes Temper from a bell. At 0 Temper it falls silent.',
  Mend: 'Gives Temper back (never above 6).',
  Muffle: 'The bell’s next strike makes no sound and costs nothing. Then it rings normally.',
  Echo: 'A bell strikes outside the Hand’s sweep. An Echo never causes another Echo.',
  Recoil: 'The Hand swings back without striking, so it will strike those hours again. It never swings back past XII.',
  Skip: 'The Hand leaps an hour without striking it.',
  Sweep: 'The Hand advances an hour right now and strikes it.',
  Stall: 'The Hand does not advance at the end of this turn.',
  Silence: 'When a bell falls silent it leaves the Dial for its owner’s discard pile.',
};

const RARITY_MARK: Record<string, string> = { common: '◦', uncommon: '◈', masterwork: '✦' };

export function rulesText(def: CardDef): string {
  return def.text
    .replace(/\b(Veil|Fixed|Ageless|Crack|Mend|Muffle|Echoes|Echo|Recoil|Skip|Sweep|Stall|Silence|Hang|Strike)\b/g, '<b>$1</b>');
}

export interface CardOpts {
  size?: 'sm' | 'md' | 'lg';
  /** Live numbers, when the card is a bell already hanging. */
  temper?: number;
  tone?: number;
  weight?: number;
  count?: string;
  dim?: boolean;
}

export function cardEl(id: CardId, opts: CardOpts = {}): HTMLElement {
  const def = card(id);
  const c = CHOIR_COLOR[def.choir];
  const isBell = def.kind === 'bell';
  const temper = opts.temper ?? def.temper;
  const weight = opts.weight ?? def.weight;
  const el = h(
    'div',
    {
      class: `card ${opts.size ?? 'md'} ${def.kind} ${def.rarity} choir-${def.choir}${opts.dim ? ' dim' : ''}`,
      style: `--c:${c.main};--cd:${c.deep};--cg:${c.glow}`,
      'data-card': id,
    },
    h('div', { class: 'card-sheen' }),
    h(
      'div',
      { class: 'card-top' },
      isBell
        ? h('span', { class: 'stat weight', title: `Weight ${weight}: hangs at least ${weight} hours ahead of the Hand` }, h('i', { html: glyph('pendulum') }), String(weight))
        : h('span', { class: 'stat kind' }, 'Stroke'),
      h('span', { class: 'choir-mark', title: CHOIR_INFO[def.choir].name, html: glyph(def.emblem) }),
    ),
    h('div', { class: 'card-window', html: cardArt(def) }),
    h('div', { class: 'card-name' }, def.name),
    h('div', { class: 'card-text', html: def.text ? rulesText(def) : `<i>${def.lore}</i>` }),
    h(
      'div',
      { class: 'card-foot' },
      isBell ? h('span', { class: 'stat tone', title: `Tone ${opts.tone ?? def.tone}: pulls the Sky this far each strike` }, '∿ ', String(opts.tone ?? def.tone)) : h('span', {}),
      h('span', { class: 'rarity', title: def.rarity }, RARITY_MARK[def.rarity]),
      isBell
        ? h('span', { class: 'stat temper', title: `Temper ${temper}: strikes left before it falls silent` }, h('span', { class: 'pips' }, ...Array.from({ length: Math.max(temper, 0) }, () => h('i'))), String(temper))
        : h('span', {}),
    ),
    opts.count ? h('div', { class: 'card-count' }, opts.count) : null,
  );
  el.setAttribute('aria-label', describe(def));
  return el;
}

export function describe(def: CardDef): string {
  const stats = def.kind === 'bell' ? `Bell, Weight ${def.weight}, Tone ${def.tone}, Temper ${def.temper}.` : 'Stroke.';
  return `${def.name}. ${CHOIR_INFO[def.choir].name}, ${def.rarity}. ${stats} ${def.text}`;
}

/** Subtle tilt and moving light under the pointer. */
export function tilt(el: HTMLElement, strength = 10): void {
  el.addEventListener('pointermove', (e) => {
    if (document.documentElement.classList.contains('reduce-motion')) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * strength).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * strength).toFixed(2)}deg`);
    el.style.setProperty('--lx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--ly', `${((y + 0.5) * 100).toFixed(1)}%`);
  });
  el.addEventListener('pointerleave', () => {
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  });
}

export function inspect(id: CardId, extra?: string): void {
  const def = card(id);
  const words = Object.keys(KEYWORDS).filter((k) => new RegExp(`\\b${k}`, 'i').test(def.text) || def.keywords?.some((x) => x === k.toLowerCase()));
  const big = cardEl(id, { size: 'lg' });
  tilt(big, 14);
  const body = h(
    'div',
    { class: 'inspect' },
    big,
    h(
      'div',
      { class: 'inspect-info' },
      h('p', { class: 'eyebrow' }, `${CHOIR_INFO[def.choir].name} · ${def.rarity} ${def.kind}`),
      h('h2', {}, def.name),
      extra ? h('p', { class: 'live' }, extra) : null,
      def.kind === 'bell'
        ? h(
          'dl',
          { class: 'statlist' },
          h('dt', {}, 'Weight'), h('dd', {}, `${def.weight} — hang it at least this many hours ahead of the Hand.`),
          h('dt', {}, 'Tone'), h('dd', {}, `${def.tone} — how far each strike pulls the Sky.`),
          h('dt', {}, 'Temper'), h('dd', {}, `${def.temper} — strikes it survives before it falls silent.`),
        )
        : null,
      def.text ? h('p', { class: 'rules', html: rulesText(def) }) : null,
      h('blockquote', {}, def.lore),
      words.length ? h('div', { class: 'glossary' }, ...words.map((w) => h('p', {}, h('b', {}, w), ' — ', KEYWORDS[w]))) : null,
      h('p', { class: 'creed' }, CHOIR_INFO[def.choir].creed),
    ),
  );
  modal(body, { label: def.name, wide: true });
}
