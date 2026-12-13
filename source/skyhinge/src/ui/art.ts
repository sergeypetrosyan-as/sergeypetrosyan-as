/**
 * Card art, drawn as SVG from data: each choir casts its own bell silhouette,
 * each card carries its own emblem, and colour comes from the choir. Nothing
 * here is a bitmap, so cards stay sharp at any size.
 */
import type { CardDef, Choir, Emblem } from '../engine/types.ts';

export const CHOIR_COLOR: Record<Choir, { main: string; deep: string; glow: string }> = {
  ember: { main: '#e8743f', deep: '#6b1f12', glow: '#ffb27a' },
  lumen: { main: '#8fd3e6', deep: '#1d4a5e', glow: '#e4fbff' },
  ballast: { main: '#86a596', deep: '#1f3a33', glow: '#c9e6d6' },
  quick: { main: '#b79df2', deep: '#352663', glow: '#e7dcff' },
  unsung: { main: '#cdb98f', deep: '#4a3c24', glow: '#f6ead0' },
};

/** 24×24 line glyphs, stroked in currentColor. */
const GLYPH: Record<Emblem, string> = {
  plain: '<circle cx="12" cy="14" r="4"/><path d="M12 4v6"/>',
  flame: '<path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-2-1-4 0-6z"/>',
  spark: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>',
  hammer: '<path d="M4 7l6-3 3 3-6 3zM10 7l9 9-2 2-9-9"/>',
  bellows: '<path d="M6 4h12l-3 12H9zM12 16v5M9 8h6M10 12h4"/>',
  maw: '<path d="M3 8q9-6 18 0M3 16q9 6 18 0M6 10v4M10 10.5v3M14 10.5v3M18 10v4"/>',
  pyre: '<path d="M6 21h12M8 21l4-6 4 6M12 3c2 3 4 4 4 7a4 4 0 0 1-8 0c0-2 2-3 2-5 1 1 2 1 2 2"/>',
  ash: '<path d="M4 18h16M6 14h12M9 10h6M11 6h2"/>',
  wing: '<path d="M3 14c4-1 7-5 9-10 0 6 3 10 9 11-6 1-10 0-12-2-2 2-4 2-6 1z"/>',
  mirror: '<ellipse cx="12" cy="10" rx="6" ry="7"/><path d="M12 17v5M8 22h8M9 7l3 3"/>',
  prism: '<path d="M12 3l8 16H4zM12 3v16M20 11l3-1M20 14l3 1"/>',
  veil: '<path d="M4 6q8-4 16 0v12q-8 4-16 0zM8 8v10M12 7v12M16 8v10"/>',
  lantern: '<path d="M9 3h6M8 6h8l1 12H7zM12 9v6M10 21h4"/>',
  halo: '<ellipse cx="12" cy="6" rx="7" ry="2.5"/><circle cx="12" cy="15" r="4"/>',
  star: '<path d="M12 2l2.5 7H22l-6 4.5 2.3 7.5L12 16.5 5.7 21 8 13.5 2 9h7.5z"/>',
  swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  ghost: '<path d="M6 21V10a6 6 0 0 1 12 0v11l-3-2-3 2-3-2zM10 10v1M14 10v1"/>',
  anchor: '<circle cx="12" cy="4.5" r="2"/><path d="M12 6.5V21M8 9h8M5 14a7 7 0 0 0 14 0"/>',
  knot: '<path d="M6 12a3 3 0 1 1 6 0 3 3 0 1 0 6 0 3 3 0 1 0-6 0 3 3 0 1 1-6 0"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
  chain: '<path d="M4 14l4-4a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4-4zM12 10l4-4a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4-4z"/>',
  weight: '<path d="M8 8h8l3 12H5zM10 8a2 2 0 1 1 4 0"/>',
  fog: '<path d="M3 8h12M6 12h15M3 16h10M9 20h10"/>',
  keel: '<path d="M3 8h18l-4 8H7zM12 16v5M12 3v5"/>',
  drop: '<path d="M12 3c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z"/>',
  cloth: '<path d="M4 5h16l-2 14H6zM4 5l4 4M20 5l-4 4M9 13h6"/>',
  bolt: '<path d="M13 2L5 14h6l-2 8 8-12h-6z"/>',
  pendulum: '<path d="M12 2v12M12 2l6 9M12 2L6 9"/><circle cx="12" cy="17" r="3"/>',
  leap: '<path d="M3 18q4-10 9 0q5-10 9 0M10 20h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  boot: '<path d="M8 3v11l-4 3v3h16v-3l-6-2V3z"/>',
  twins: '<circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/>',
  escapement: '<path d="M3 12l4-6 5 6 5-6 4 6M3 12l4 6 5-6 5 6 4-6"/>',
  rewind: '<path d="M11 6L4 12l7 6zM20 6l-7 6 7 6z"/>',
  lurch: '<path d="M4 12h12M12 6l6 6-6 6M20 6v12"/>',
  hand: '<path d="M7 21V11M7 11V5a1.5 1.5 0 0 1 3 0v6M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v8c0 4-2 8-6 8H7"/>',
  crown: '<path d="M3 18l2-10 5 5 2-8 2 8 5-5 2 10z"/>',
  alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M4 5l3-2M20 5l-3-2"/>',
  moon: '<path d="M16 3a9 9 0 1 0 5 13A7 7 0 0 1 16 3z"/>',
  scrap: '<path d="M4 6l6 2-2 5 5-1 1 6M14 4l5 3-2 3M5 17l4 3"/>',
  fork: '<path d="M8 3v8a4 4 0 0 0 8 0V3M12 15v6"/>',
  cups: '<path d="M5 10h14l-2 9H7zM9 10V6h6v4"/>',
};

export function glyph(e: Emblem, cls = 'glyph'): string {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPH[e]}</svg>`;
}

const SILHOUETTE: Record<Choir, string> = {
  unsung: 'M50 14c-4 0-6 3-6 6-14 3-20 16-20 34 0 12-4 18-10 24h72c-6-6-10-12-10-24 0-18-6-31-20-34 0-3-2-6-6-6z',
  ember: 'M50 14c-4 0-6 3-6 6-11 3-16 15-17 30-1 14-8 22-17 28h80c-9-6-16-14-17-28-1-15-6-27-17-30 0-3-2-6-6-6z',
  lumen: 'M50 9c-3 0-5 3-5 5-8 3-11 16-11 34 0 14-3 23-7 30h46c-4-7-7-16-7-30 0-18-3-31-11-34 0-2-2-5-5-5z',
  ballast: 'M50 20c-5 0-7 3-7 6-18 3-26 14-26 28 0 10-3 17-7 24h80c-4-7-7-14-7-24 0-14-8-25-26-28 0-3-2-6-7-6z',
  quick: 'M50 18c-3 0-5 2-5 5-10 2-15 12-15 26 0 10-3 17-8 24h56c-5-7-8-14-8-24 0-14-5-24-15-26 0-3-2-5-5-5z',
};

let uid = 0;

/** The art window of a card: a bell for bells, a sigil for strokes. */
export function cardArt(def: CardDef): string {
  const c = CHOIR_COLOR[def.choir];
  const id = `a${++uid}`;
  const bg = `<radialGradient id="${id}b" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${c.deep}" stop-opacity=".95"/><stop offset="1" stop-color="#0b0912"/></radialGradient>`;
  const metal = `<linearGradient id="${id}m" x1="0" x2="1"><stop offset="0" stop-color="${c.deep}"/><stop offset=".35" stop-color="${c.main}"/><stop offset=".55" stop-color="${c.glow}"/><stop offset=".75" stop-color="${c.main}"/><stop offset="1" stop-color="${c.deep}"/></linearGradient>`;
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `<line x1="${50 + Math.cos(a) * 34}" y1="${48 + Math.sin(a) * 34}" x2="${50 + Math.cos(a) * 44}" y2="${48 + Math.sin(a) * 44}"/>`;
  }).join('');
  const dial = `<g stroke="${c.main}" stroke-opacity=".28" stroke-width="1.2">${rays}</g><circle cx="50" cy="48" r="44" fill="none" stroke="${c.main}" stroke-opacity=".18"/>`;
  if (def.kind === 'stroke') {
    return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true"><defs>${bg}</defs><rect width="100" height="100" fill="url(#${id}b)"/>${dial}
      <circle cx="50" cy="48" r="26" fill="none" stroke="${c.glow}" stroke-opacity=".35"/><circle cx="50" cy="48" r="18" fill="${c.deep}" stroke="${c.main}"/>
      <g transform="translate(34 32) scale(1.34)" color="${c.glow}">${GLYPH[def.emblem].replace(/<(path|circle|ellipse)/g, '<$1 fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"')}</g></svg>`;
  }
  const scale = 0.72 + Math.min(def.weight, 6) * 0.045;
  const tx = 50 - 50 * scale;
  const ty = 52 - 50 * scale;
  const ring = def.rarity === 'masterwork' ? `<circle cx="50" cy="48" r="38" fill="none" stroke="${c.glow}" stroke-width=".8" stroke-dasharray="2 3"/>` : '';
  return `<svg class="art" viewBox="0 0 100 100" aria-hidden="true"><defs>${bg}${metal}</defs><rect width="100" height="100" fill="url(#${id}b)"/>${dial}${ring}
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      <path d="M38 12h24" stroke="${c.main}" stroke-width="3" stroke-linecap="round"/>
      <path d="${SILHOUETTE[def.choir]}" fill="url(#${id}m)" stroke="${c.glow}" stroke-opacity=".5" stroke-width=".8"/>
      <path d="M22 70h56" stroke="${c.deep}" stroke-opacity=".6" stroke-width="2"/>
      <circle cx="50" cy="84" r="5" fill="${c.deep}" stroke="${c.main}"/>
      <g transform="translate(38 36) scale(1)" color="${c.deep}">${GLYPH[def.emblem].replace(/<(path|circle|ellipse)/g, '<$1 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}</g>
    </g></svg>`;
}
