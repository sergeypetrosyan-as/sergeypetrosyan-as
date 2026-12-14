/**
 * Localization glue for MYSTICAL WESTERN VICE. Everything player-facing goes
 * through `t()` (namespace `mystical-western-vice`, files in
 * `i18n/locales/mystical-western-vice/`). Game data keeps stable ids and the
 * English source text; translation happens at display time so switching the
 * language never touches game state or saves.
 */
import { formatNumber, has, scoped, setupI18n } from '../../../i18n/src';
import type { Params } from '../../../i18n/src';

export const NS = 'mystical-western-vice';
export const t = scoped(NS);
export type { Params };

/** Loads English plus the visitor's language. The switcher is mounted by the menus (title + pause). */
export function initI18n(): Promise<void> {
  return setupI18n({ ns: NS, files: import.meta.glob('../../../i18n/locales/mystical-western-vice/*.json'), switcher: 'none' });
}

/** Builds a dynamic key from parts, e.g. k('places', id, 'blurb') → "places.plaza.blurb". */
export const k = (...parts: Array<string | number>): string => parts.join('.');

/** Translates `key` when it exists in this namespace, otherwise shows `fallback` untouched. */
export function tOr(key: string, fallback: string, params?: Params): string {
  return has(`${NS}:${key}`) ? t(key, params) : fallback;
}

/** Dollar amounts with locale digits and grouping ("$2,000", "$2 000"). */
export function money(n: number): string {
  return `$${formatNumber(Math.round(n))}`;
}

/** Plain integer with locale digits (no grouping below 10 000). */
export function num(n: number): string {
  return formatNumber(Math.round(n), Math.abs(n) >= 10000 ? {} : { useGrouping: false });
}

/** "3 / 7" with locale digits. */
export function frac(a: number, b: number): string {
  return `${num(a)} / ${num(b)}`;
}

/** One decimal place with locale digits ("12.4", "12,4"). */
export function dec1(n: number): string {
  return formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false });
}

/** Metres or kilometres for distances in the HUD. */
export function distanceText(metres: number, step = 1): string {
  return metres >= 1000 ? t('units.km', { n: dec1(metres / 1000) }) : t('units.m', { n: num(Math.round(metres / step) * step) });
}

/** Play time as "1h 12m" / "12m" in the active language. */
export function playTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  return m >= 60 ? t('units.hoursMinutes', { h: num(Math.floor(m / 60)), m: num(m % 60) }) : t('units.minutes', { m: num(m) });
}

/** Upper-cases for display in the active language (Armenian and Cyrillic have cases too). */
export function upper(s: string): string {
  return s.toLocaleUpperCase(document.documentElement.lang || undefined);
}
