import { formatNumber, scoped } from '../../../../i18n/src';

/** The game's translator (namespace `mystical-western-overdrive`). */
export const t = scoped('mystical-western-overdrive');

/** Race clock m:ss.mmm with locale digits and decimal separator (same rounding as fmtTime). */
export function fmtRaceTime(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '--:--.---';
  const m = Math.floor(v / 60);
  const s = v - m * 60;
  return `${formatNumber(m)}:${formatNumber(s, { minimumIntegerDigits: 2, minimumFractionDigits: 3, maximumFractionDigits: 3, useGrouping: false })}`;
}

/** A number with a fixed count of decimals in locale digits (gaps, distances, lengths). */
export const fmtFixed = (v: number, digits: number): string =>
  formatNumber(v, { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false });

/** A whole number in locale digits. */
export const fmtInt = (v: number): string => formatNumber(v, { useGrouping: false });
