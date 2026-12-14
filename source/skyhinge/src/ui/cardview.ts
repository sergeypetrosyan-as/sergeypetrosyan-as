/** The physical card: frame, art, stats, and the inspect view. */
import { card } from '../engine/cards.ts';
import type { CardDef, CardId } from '../engine/types.ts';
import {
  cardLore, cardName, cardText, cardTextPlain, choirCreed, choirName, keywordName, keywordText, kindLabel, num, rarityName, t,
} from '../i18n.ts';
import { CHOIR_COLOR, cardArt, glyph } from './art.ts';
import { h, modal } from './dom.ts';

/**
 * The rules words, keyed by the English word the card text uses (for detection) and
 * pointing at the `keywords.<id>` entry that names and explains it in the active language.
 */
export const KEYWORDS: Record<string, string> = {
  Veil: 'veil', Fixed: 'fixed', Ageless: 'ageless', Crack: 'crack', Mend: 'mend', Muffle: 'muffle',
  Echo: 'echo', Recoil: 'recoil', Skip: 'skip', Sweep: 'sweep', Stall: 'stall', Silence: 'silence',
};

const RARITY_MARK: Record<string, string> = { common: '◦', uncommon: '◈', masterwork: '✦' };

const escapeHtml = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** The card's rules with keywords in bold (the locale files carry the <b> marks). */
export function rulesText(def: CardDef): string {
  return cardText(def);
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
        ? h('span', { class: 'stat weight', title: t('card.weightTitle', { count: weight }) }, h('i', { html: glyph('pendulum') }), num(weight))
        : h('span', { class: 'stat kind' }, t('card.stroke')),
      h('span', { class: 'choir-mark', title: choirName(def.choir), html: glyph(def.emblem) }),
    ),
    h('div', { class: 'card-window', html: cardArt(def) }),
    h('div', { class: 'card-name' }, cardName(def.id)),
    h('div', { class: 'card-text', html: def.text ? rulesText(def) : `<i>${escapeHtml(cardLore(def))}</i>` }),
    h(
      'div',
      { class: 'card-foot' },
      isBell ? h('span', { class: 'stat tone', title: t('card.toneTitle', { n: opts.tone ?? def.tone }) }, '∿ ', num(opts.tone ?? def.tone)) : h('span', {}),
      h('span', { class: 'rarity', title: rarityName(def.rarity) }, RARITY_MARK[def.rarity]),
      isBell
        ? h('span', { class: 'stat temper', title: t('card.temperTitle', { count: temper }) }, h('span', { class: 'pips' }, ...Array.from({ length: Math.max(temper, 0) }, () => h('i'))), num(temper))
        : h('span', {}),
    ),
    opts.count ? h('div', { class: 'card-count' }, opts.count) : null,
  );
  el.setAttribute('aria-label', describe(def));
  return el;
}

export function describe(def: CardDef): string {
  const stats = def.kind === 'bell' ? t('card.bellStats', { weight: def.weight, tone: def.tone, temper: def.temper }) : '';
  return t('card.describe', { name: cardName(def.id), choir: choirName(def.choir), kind: kindLabel(def), stats, text: def.text ? cardTextPlain(def) : cardLore(def) }).replace(/\s+/g, ' ').trim();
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
  const words = Object.keys(KEYWORDS).filter((k) => new RegExp(`\\b${k}`, 'i').test(def.text) || def.keywords?.some((x) => x === k.toLowerCase())).map((k) => KEYWORDS[k]);
  const big = cardEl(id, { size: 'lg' });
  tilt(big, 14);
  const body = h(
    'div',
    { class: 'inspect' },
    big,
    h(
      'div',
      { class: 'inspect-info' },
      h('p', { class: 'eyebrow' }, `${choirName(def.choir)} · ${kindLabel(def)}`),
      h('h2', {}, cardName(def.id)),
      extra ? h('p', { class: 'live' }, extra) : null,
      def.kind === 'bell'
        ? h(
          'dl',
          { class: 'statlist' },
          h('dt', {}, t('card.weight')), h('dd', {}, t('card.weightLong', { n: def.weight })),
          h('dt', {}, t('card.tone')), h('dd', {}, t('card.toneLong', { n: def.tone })),
          h('dt', {}, t('card.temper')), h('dd', {}, t('card.temperLong', { n: def.temper })),
        )
        : null,
      def.text ? h('p', { class: 'rules', html: rulesText(def) }) : null,
      h('blockquote', {}, cardLore(def)),
      words.length ? h('div', { class: 'glossary' }, ...words.map((w) => h('p', {}, h('b', {}, keywordName(w)), ' — ', keywordText(w)))) : null,
      h('p', { class: 'creed' }, choirCreed(def.choir)),
    ),
  );
  modal(body, { label: cardName(def.id), wide: true });
}
