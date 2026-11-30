import { clamp, fbm, lerp, smoothstep, vnoise } from '../core/util.ts';
import { PADS, STRIPS } from './layout.ts';

/**
 * The shape of the Shelf. `rawHeight` is the analytic definition; `HeightField` bakes it to a
 * grid that the terrain mesh, the water shader, physics and the map all sample identically.
 */

export const FIELD_SIZE = 1800;
export const FIELD_RES = 384; // segments per side

/** Shore profile: metres of elevation as a function of distance seaward of the coastline. */
function shoreProfile(d: number): number {
  if (d < 60) return lerp(2.6, -0.3, d / 60);
  if (d < 200) return lerp(-0.3, -1.6, (d - 60) / 140);
  if (d < 400) return lerp(-1.6, -3.9, (d - 200) / 200);
  if (d < 560) return lerp(-3.9, -10, smoothstep(400, 560, d));
  return -10 - Math.min(5, (d - 560) * 0.02);
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number): number {
  const dx = bx - ax;
  const dz = bz - az;
  const t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1);
  return Math.hypot(px - ax - dx * t, pz - az - dz * t);
}

export function rawHeight(x: number, z: number): number {
  const coast = 28 + 26 * Math.sin(x / 230 + 0.6) + 14 * Math.sin(x / 97);
  const d = z - coast;
  let h: number;
  if (d < 0) {
    const up = -d;
    const marsh = lerp(0.22, 1, smoothstep(-720, -540, x));
    const hills = fbm(x / 280 + 3.1, z / 280 - 1.7, 4) * 30 * smoothstep(60, 360, up);
    const knolls = (fbm(x / 70, z / 70, 3) - 0.4) * 5 * smoothstep(10, 140, up);
    h = 2.6 + (up * 0.042 + hills + knolls) * marsh;
    // Marsh pools in the west.
    if (marsh < 0.9) h -= Math.max(0, vnoise(x / 34, z / 34) - 0.62) * 6 * (1 - marsh);
  } else {
    h = shoreProfile(d);
    // Tidal creeks braid the flats and fill first when the sea comes back.
    const creek = Math.pow(1 - Math.abs(2 * vnoise(x / 84 + 5, z / 120) - 1), 6);
    h -= creek * 0.9 * smoothstep(30, 110, d) * (1 - smoothstep(380, 470, d));
    h += (fbm(x / 16, z / 16, 3) - 0.5) * 0.34;
  }
  for (const [cx, cz, hx, hz, ph, feather] of PADS) {
    const dx = Math.max(Math.abs(x - cx) - hx, 0);
    const dz = Math.max(Math.abs(z - cz) - hz, 0);
    const dist = Math.hypot(dx, dz);
    if (dist < feather) h = lerp(h, ph + (fbm(x / 11, z / 11, 2) - 0.5) * 0.16, 1 - smoothstep(0, feather, dist));
  }
  for (const [ax, az, bx, bz, sh, hw] of STRIPS) {
    const dist = segDist(x, z, ax, az, bx, bz);
    if (dist < hw + 7) h = Math.max(h, lerp(sh, h, smoothstep(hw, hw + 7, dist)));
  }
  // The Shelf ends: beyond the rim there is only the Slow Sea.
  const rim = Math.max(Math.abs(x), Math.abs(z));
  if (rim > 780) h = lerp(h, -14, smoothstep(780, 880, rim));
  const east = smoothstep(690, 770, x);
  if (east > 0) h = lerp(h, -11, east);
  return h;
}

export class HeightField {
  readonly size = FIELD_SIZE;
  readonly res = FIELD_RES;
  readonly n = FIELD_RES + 1;
  readonly cell = FIELD_SIZE / FIELD_RES;
  readonly data: Float32Array;

  constructor() {
    const n = this.n;
    this.data = new Float32Array(n * n);
    const half = this.size / 2;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) this.data[j * n + i] = rawHeight(-half + i * this.cell, -half + j * this.cell);
    }
  }

  /** Bilinear sample — the single source of truth for "how high is the ground here". */
  at(x: number, z: number): number {
    const half = this.size / 2;
    const fx = clamp((x + half) / this.cell, 0, this.res - 0.001);
    const fz = clamp((z + half) / this.cell, 0, this.res - 0.001);
    const i = Math.floor(fx);
    const j = Math.floor(fz);
    const u = fx - i;
    const v = fz - j;
    const n = this.n;
    const d = this.data;
    const a = d[j * n + i];
    const b = d[j * n + i + 1];
    const c = d[(j + 1) * n + i];
    const e = d[(j + 1) * n + i + 1];
    return lerp(lerp(a, b, u), lerp(c, e, u), v);
  }

  /** Unit surface normal (x, y, z) written into `out`. */
  normal(x: number, z: number, out: { x: number; y: number; z: number }): void {
    const e = this.cell;
    const dx = this.at(x - e, z) - this.at(x + e, z);
    const dz = this.at(x, z - e) - this.at(x, z + e);
    const len = Math.hypot(dx, 2 * e, dz);
    out.x = dx / len;
    out.y = (2 * e) / len;
    out.z = dz / len;
  }

  slope(x: number, z: number): number {
    const e = this.cell;
    return Math.hypot(this.at(x + e, z) - this.at(x - e, z), this.at(x, z + e) - this.at(x, z - e)) / (2 * e);
  }
}
