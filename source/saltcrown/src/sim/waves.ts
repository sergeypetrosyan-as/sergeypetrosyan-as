/**
 * The sea surface as a sum of Gerstner waves. The ocean shader is generated from the same
 * table, so what a hull floats on is exactly what is drawn.
 */
import { G, TAU, clamp } from './math.ts';
import { ISLANDS } from './world.ts';

export interface WaveDef {
  length: number;
  /** Amplitude in a moderate sea, metres. */
  amp: number;
  /** Offset from the prevailing wind, radians. */
  dir: number;
  steep: number;
}

export const WAVES: readonly WaveDef[] = [
  { length: 173, amp: 0.95, dir: 0.0, steep: 0.55 },
  { length: 101, amp: 0.55, dir: 0.42, steep: 0.6 },
  { length: 63, amp: 0.34, dir: -0.55, steep: 0.65 },
  { length: 39, amp: 0.21, dir: 0.78, steep: 0.7 },
  { length: 24, amp: 0.13, dir: -0.25, steep: 0.72 },
  { length: 15, amp: 0.082, dir: 1.15, steep: 0.72 },
  { length: 9.2, amp: 0.05, dir: -1.05, steep: 0.7 },
  { length: 5.7, amp: 0.03, dir: 0.2, steep: 0.65 },
];

/** Heading the swell travels toward. Fixed so phases stay continuous while the wind shifts. */
export const SWELL_HEADING = 0.7;

export interface WaveParams {
  dx: number;
  dz: number;
  k: number;
  w: number;
  amp: number;
  q: number;
}

/** Long waves grow faster than ripples as the sea gets up. */
export function waveParams(sea: number): WaveParams[] {
  return WAVES.map((d, i) => {
    const k = TAU / d.length;
    const grow = i < 3 ? sea : 0.45 + sea * 0.55;
    const amp = d.amp * grow;
    const q = Math.min(d.steep / (k * Math.max(amp, 0.001) * WAVES.length), 1.6) * clamp(0.45 + sea * 0.3, 0, 1);
    return {
      dx: Math.sin(SWELL_HEADING + d.dir),
      dz: Math.cos(SWELL_HEADING + d.dir),
      k,
      w: Math.sqrt(G * k),
      amp,
      q,
    };
  });
}

/** Islands shelter their coasts: swell dies away toward the shore. */
export function shelter(x: number, z: number): number {
  let f = 1;
  for (const isle of ISLANDS) {
    const d = Math.hypot(x - isle.x, z - isle.z);
    const t = clamp((d - isle.r * 0.95) / (isle.r * 1.1), 0, 1);
    f = Math.min(f, 0.18 + 0.82 * t * t * (3 - 2 * t));
  }
  return f;
}

/** Surface height at a world position. Gerstner points move sideways, so solve for the source. */
export function seaHeight(params: readonly WaveParams[], x: number, z: number, time: number): number {
  const damp = shelter(x, z);
  let px = x;
  let pz = z;
  let y = 0;
  for (let it = 0; it < 3; it++) {
    let ox = 0;
    let oz = 0;
    y = 0;
    for (const p of params) {
      const th = p.k * (p.dx * px + p.dz * pz) - p.w * time;
      const a = p.amp * damp;
      const c = Math.cos(th);
      ox += p.q * a * p.dx * c;
      oz += p.q * a * p.dz * c;
      y += a * Math.sin(th);
    }
    px = x - ox;
    pz = z - oz;
  }
  return y;
}
