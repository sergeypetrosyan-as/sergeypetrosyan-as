// Localization helpers for VOID SURVIVOR: the scoped translator, locale-aware number/clock formatting
// and canvas font stacks with a per-script fallback (cached, because the HUD sets fonts every frame).
import { canvasFont, formatNumber, onLangChange, scoped } from '../../../i18n/src';

export const NS = 'void-survivor';
export const t = scoped(NS);

/** A number in the active language's digits (no grouping below 10 000, like the runtime's interpolation). */
export function num(n: number): string {
  return formatNumber(n, Math.abs(n) >= 10000 ? {} : { useGrouping: false });
}

const TWO: Intl.NumberFormatOptions = { minimumIntegerDigits: 2, useGrouping: false };
/** mm:ss with locale digits (the game always shows two-digit minutes). */
export function clock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${formatNumber(Math.floor(s / 60), TWO)}:${formatNumber(s % 60, TWO)}`;
}

const fonts = new Map<string, string>();
onLangChange(() => fonts.clear());
/** A full canvas font string (`600 13px "Zilla Slab", serif`) with the active script's fallback stack appended. */
export function font(f: string): string {
  let v = fonts.get(f);
  if (v === undefined) {
    if (fonts.size > 256) fonts.clear();
    v = canvasFont(f);
    fonts.set(f, v);
  }
  return v;
}
