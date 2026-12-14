import { h } from './dom';
import { t, tn } from '../../../../i18n/src';

/**
 * A frontier cover with its "Suit of …" plate written as live, translated text over the art.
 * The SVG covers (core/cover.mjs) draw the empty plate; a transparent SVG with the same 300x500
 * viewBox lies on top and writes the label in the visitor's language, so it scales with the cover
 * and re-translates on a language switch.
 */
export function suitCover(src: string, category: string, img: Record<string, unknown>): HTMLElement {
  const suit = { get suit() { return t(`frontier:categories.${category}.suit`); } };
  const label = h('text', { x: 150, y: 465, 'text-anchor': 'middle', class: 'mw-suit' }, tn('frontier:catalog.suitOf', suit));
  return h('span', { class: 'mw-suitcover' },
    h('img', { ...img, src, alt: '' }),
    h('svg', { class: 'mw-suit-layer', viewBox: '0 0 300 500', 'aria-hidden': 'true', focusable: 'false' }, label));
}
