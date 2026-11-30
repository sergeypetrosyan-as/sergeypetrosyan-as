import type { WeatherKind } from '../../game/Types';

type RGB = readonly [number, number, number];

/** One keyframe of the day. Colours are linear-light and pre-tone-mapping. */
interface SkyKey {
  h: number;
  zenith: RGB;
  horizon: RGB;
  /** Colour of the bloom around the low sun / moon on the horizon. */
  glow: RGB;
  light: RGB;
  lightI: number;
  hemiSky: RGB;
  hemiGround: RGB;
  hemiI: number;
  fog: number;
  /** 1 = deep night (stars, window glow, lamps). */
  night: number;
  exposure: number;
}

const NIGHT: Omit<SkyKey, 'h'> = {
  zenith: [0.01, 0.003, 0.004], horizon: [0.075, 0.012, 0.014], glow: [0.2, 0.085, 0.07],
  light: [0.86, 0.84, 0.86], lightI: 0.95, hemiSky: [0.2, 0.125, 0.14], hemiGround: [0.012, 0.005, 0.006], hemiI: 0.62,
  fog: 0.0062, night: 1, exposure: 1.05,
};

const KEYS: SkyKey[] = [
  { h: 0, ...NIGHT },
  { h: 4.6, ...NIGHT },
  { h: 5.4, zenith: [0.03, 0.012, 0.02], horizon: [0.3, 0.09, 0.07], glow: [0.9, 0.35, 0.2], light: [0.9, 0.6, 0.55], lightI: 0.22, hemiSky: [0.3, 0.15, 0.16], hemiGround: [0.02, 0.008, 0.008], hemiI: 0.8, fog: 0.0052, night: 0.85, exposure: 1.05 },
  { h: 6.3, zenith: [0.1, 0.06, 0.09], horizon: [0.85, 0.42, 0.3], glow: [1.6, 0.8, 0.45], light: [1, 0.56, 0.36], lightI: 1.15, hemiSky: [0.5, 0.3, 0.28], hemiGround: [0.1, 0.05, 0.04], hemiI: 0.9, fog: 0.0042, night: 0.35, exposure: 1 },
  { h: 8, zenith: [0.26, 0.2, 0.22], horizon: [0.8, 0.62, 0.54], glow: [1.2, 0.95, 0.8], light: [1, 0.86, 0.72], lightI: 2.3, hemiSky: [0.68, 0.56, 0.54], hemiGround: [0.24, 0.16, 0.13], hemiI: 1.1, fog: 0.003, night: 0, exposure: 0.92 },
  { h: 12, zenith: [0.34, 0.27, 0.29], horizon: [0.86, 0.74, 0.66], glow: [1.1, 1, 0.9], light: [1, 0.93, 0.84], lightI: 2.9, hemiSky: [0.76, 0.64, 0.6], hemiGround: [0.3, 0.2, 0.17], hemiI: 1.2, fog: 0.0026, night: 0, exposure: 0.88 },
  { h: 16, zenith: [0.32, 0.24, 0.25], horizon: [0.88, 0.7, 0.58], glow: [1.3, 1, 0.75], light: [1, 0.88, 0.72], lightI: 2.6, hemiSky: [0.74, 0.6, 0.55], hemiGround: [0.28, 0.18, 0.15], hemiI: 1.15, fog: 0.0028, night: 0, exposure: 0.9 },
  { h: 18, zenith: [0.2, 0.1, 0.12], horizon: [0.95, 0.48, 0.28], glow: [1.8, 0.8, 0.35], light: [1, 0.62, 0.36], lightI: 1.7, hemiSky: [0.6, 0.36, 0.32], hemiGround: [0.18, 0.09, 0.07], hemiI: 1, fog: 0.0034, night: 0.15, exposure: 0.96 },
  { h: 19, zenith: [0.1, 0.035, 0.05], horizon: [0.8, 0.22, 0.12], glow: [1.6, 0.45, 0.16], light: [1, 0.42, 0.26], lightI: 0.75, hemiSky: [0.44, 0.2, 0.19], hemiGround: [0.07, 0.03, 0.025], hemiI: 0.9, fog: 0.0044, night: 0.5, exposure: 1 },
  { h: 20, zenith: [0.03, 0.008, 0.014], horizon: [0.28, 0.05, 0.045], glow: [0.6, 0.12, 0.08], light: [0.9, 0.7, 0.66], lightI: 0.22, hemiSky: [0.3, 0.13, 0.135], hemiGround: [0.015, 0.005, 0.005], hemiI: 0.85, fog: 0.0056, night: 0.9, exposure: 1.05 },
  { h: 21, ...NIGHT },
  { h: 24, ...NIGHT },
];

export interface SkyState {
  zenith: [number, number, number];
  horizon: [number, number, number];
  glow: [number, number, number];
  light: [number, number, number];
  lightI: number;
  hemiSky: [number, number, number];
  hemiGround: [number, number, number];
  hemiI: number;
  fog: number;
  night: number;
  exposure: number;
}

export function createSkyState(): SkyState {
  return { zenith: [0, 0, 0], horizon: [0, 0, 0], glow: [0, 0, 0], light: [0, 0, 0], lightI: 0, hemiSky: [0, 0, 0], hemiGround: [0, 0, 0], hemiI: 0, fog: 0, night: 0, exposure: 1 };
}

const VEC_FIELDS = ['zenith', 'horizon', 'glow', 'light', 'hemiSky', 'hemiGround'] as const;
const NUM_FIELDS = ['lightI', 'hemiI', 'fog', 'night', 'exposure'] as const;

/** Writes the interpolated palette for an hour (0..24) into `out`. */
export function sampleSky(hour: number, out: SkyState): SkyState {
  const h = ((hour % 24) + 24) % 24;
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1].h <= h) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const span = b.h - a.h;
  let t = span > 0 ? (h - a.h) / span : 0;
  t = t * t * (3 - 2 * t);
  for (const f of VEC_FIELDS) {
    const va = a[f], vb = b[f], o = out[f];
    o[0] = va[0] + (vb[0] - va[0]) * t;
    o[1] = va[1] + (vb[1] - va[1]) * t;
    o[2] = va[2] + (vb[2] - va[2]) * t;
  }
  for (const f of NUM_FIELDS) out[f] = a[f] + (b[f] - a[f]) * t;
  return out;
}

/** How a weather state bends the clear-sky palette. All values are targets that get blended. */
export interface WeatherParams {
  cloud: number;
  rain: number;
  wind: number;
  /** Multiplies direct light. */
  sun: number;
  /** Multiplies fog density. */
  fog: number;
  /** 0..1 airborne dust: tints fog toward tan and thickens the motes. */
  dust: number;
  /** 0..1 blood-moon tint (night only). */
  blood: number;
  lightning: boolean;
  label: string;
}

export const WEATHER: Record<WeatherKind, WeatherParams> = {
  clear: { cloud: 0.18, rain: 0, wind: 0.22, sun: 1, fog: 1, dust: 0, blood: 0, lightning: false, label: 'Clear' },
  overcast: { cloud: 0.8, rain: 0, wind: 0.35, sun: 0.55, fog: 1.35, dust: 0, blood: 0, lightning: false, label: 'Overcast' },
  rain: { cloud: 0.95, rain: 0.7, wind: 0.5, sun: 0.32, fog: 2, dust: 0, blood: 0, lightning: false, label: 'Rain' },
  storm: { cloud: 1, rain: 1, wind: 0.85, sun: 0.2, fog: 2.5, dust: 0, blood: 0, lightning: true, label: 'Thunderstorm' },
  dust: { cloud: 0.4, rain: 0, wind: 1, sun: 0.6, fog: 4.2, dust: 1, blood: 0, lightning: false, label: 'Dust storm' },
  bloodmoon: { cloud: 0.3, rain: 0, wind: 0.4, sun: 1.15, fog: 1.25, dust: 0, blood: 1, lightning: false, label: 'Blood moon' },
};
