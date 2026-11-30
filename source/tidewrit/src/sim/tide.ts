import { TAU } from '../core/util.ts';

/**
 * The Slow Sea. Everything on the Shelf is priced, scheduled and mapped by this function.
 *
 * Time `t` is in game hours since the first midnight. The sea has a 12.4 h period, so each
 * day's tides arrive ~48 minutes later than the day before; a 7-day "long moon" swells the
 * range from neap (±2.1 m) to spring (±4.3 m). Storm surge is added on top by the weather.
 */
export const TIDE_PERIOD = 12.4;
export const LONG_MOON = 168;
const BASE_AMP = 3.2;
const SPRING_GAIN = 0.35;
const SPRING_PEAK_T = 60; // day 3, noon: the first spring tide of a new game
const PHASE_T = 2.0; // a high water at 02:00 on day 1

export interface TideMods {
  /** Multiplier on the range inside the bay. The Weir's gates set this (story-driven). */
  weirGain: number;
  /** Extra metres from storm surge. */
  surge: number;
}

export function tideAmplitude(t: number, weirGain = 1): number {
  return BASE_AMP * (1 + SPRING_GAIN * Math.cos((TAU * (t - SPRING_PEAK_T)) / LONG_MOON)) * weirGain;
}

/** 1 at spring, 0 at neap. */
export function springness(t: number): number {
  return 0.5 + 0.5 * Math.cos((TAU * (t - SPRING_PEAK_T)) / LONG_MOON);
}

export function tideLevel(t: number, mods: TideMods): number {
  return tideAmplitude(t, mods.weirGain) * Math.cos((TAU * (t - PHASE_T)) / TIDE_PERIOD) + mods.surge;
}

/** Metres per hour; positive = flooding (rising). */
export function tideRate(t: number, mods: TideMods): number {
  return (tideLevel(t + 0.05, mods) - tideLevel(t - 0.05, mods)) / 0.1;
}

export interface TideExtreme {
  t: number;
  level: number;
  high: boolean;
}

/** The next `count` high/low waters after `t`. */
export function nextExtremes(t: number, mods: TideMods, count = 4): TideExtreme[] {
  const out: TideExtreme[] = [];
  // Extremes of the carrier cosine; the slow envelope shifts them by a negligible amount.
  const half = TIDE_PERIOD / 2;
  let k = Math.ceil((t - PHASE_T) / half);
  while (out.length < count) {
    const te = PHASE_T + k * half;
    if (te > t) out.push({ t: te, level: tideLevel(te, mods), high: k % 2 === 0 });
    k++;
  }
  return out;
}

/** Fraction of the coming `span` hours during which ground at `elevation` stays above water. */
export function dryFraction(t: number, elevation: number, mods: TideMods, span = TIDE_PERIOD * 2): number {
  const n = 48;
  let dry = 0;
  for (let i = 0; i < n; i++) if (tideLevel(t + (span * i) / n, mods) < elevation) dry++;
  return dry / n;
}

/** Hours until ground at `elevation` next changes state (floods if dry, drains if wet). Infinity if never within 3 days. */
export function hoursUntilCrossing(t: number, elevation: number, mods: TideMods): number {
  const wet = tideLevel(t, mods) >= elevation;
  for (let dt = 0.05; dt < 72; dt += 0.05) {
    if (tideLevel(t + dt, mods) >= elevation !== wet) return dt;
  }
  return Infinity;
}

/** Highest water expected in the coming `span` hours. */
export function peakLevel(t: number, mods: TideMods, span = 24): number {
  let m = -Infinity;
  for (let dt = 0; dt <= span; dt += 0.2) m = Math.max(m, tideLevel(t + dt, mods));
  return m;
}
