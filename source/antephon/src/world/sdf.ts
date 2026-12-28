// The world is one signed distance field: negative inside the air, positive in
// the salt. Meshing, light baking, collision, line of sight, sound occlusion
// and creature navigation all read this same function.

export type V3 = [number, number, number];

export interface Hall {
  t: 'hall';
  a: V3; b: V3;         // floor centre line
  w: number;            // half width
  h: number;            // springing height
  rise?: number;        // vault height above h (0 = flat)
  p?: number;           // superellipse exponent: 2 round, 1.4 pointed
  rib?: number;         // arch rib period along the axis
  cap?: number;         // extra length past both ends
  rough?: number;       // displacement multiplier
}
export interface Dome { t: 'dome'; c: V3; r: number; h: number; rise: number; p?: number; rough?: number }
export interface Spiral {
  t: 'spiral'; c: V3; r0: number; step: number; turns: number; drop: number;
  w: number; h: number; rise: number; bulges: [number, number][];
}
export type Air = Hall | Dome | Spiral;
export type Solid =
  | { t: 'col'; c: V3; r: number; flare: number; top: number }
  | { t: 'block'; c: V3; s: V3 };

export interface Field { airs: Air[]; solids: Solid[] }

const TAU = Math.PI * 2;

// ---------------------------------------------------------------- noise
function h3(x: number, y: number, z: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647 - 1640531527);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
export function vnoise(x: number, y: number, z: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let fx = x - xi, fy = y - yi, fz = z - zi;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const a = h3(xi, yi, zi), b = h3(xi + 1, yi, zi), c = h3(xi, yi + 1, zi), d = h3(xi + 1, yi + 1, zi);
  const e = h3(xi, yi, zi + 1), f = h3(xi + 1, yi, zi + 1), g = h3(xi, yi + 1, zi + 1), k = h3(xi + 1, yi + 1, zi + 1);
  const l1 = a + (b - a) * fx, l2 = c + (d - c) * fx, l3 = e + (f - e) * fx, l4 = g + (k - g) * fx;
  const m1 = l1 + (l2 - l1) * fy, m2 = l3 + (l4 - l3) * fy;
  return m1 + (m2 - m1) * fz;
}
/** Sawn blocks and hackle: how salt looks when it has been cut by hand. */
function carve(x: number, y: number, z: number): number {
  const blocks = h3(Math.floor(x / 1.15 + 0.3), Math.floor(y / 0.8), Math.floor(z / 1.15)) - 0.5;
  return blocks * 0.13 + (vnoise(x * 0.55, y * 0.55, z * 0.55) - 0.5) * 0.34 + (vnoise(x * 1.9, y * 1.9, z * 1.9) - 0.5) * 0.12;
}

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** Cross-section distance: s = |lateral|, y = height above the floor. */
function profile(s: number, y: number, w: number, h: number, rise: number, p: number): number {
  if (y <= h) {
    const dx = s - w, dy = -y;
    if (dx > 0 && dy > 0) return Math.hypot(dx, dy);
    return Math.max(dx, dy);
  }
  if (rise <= 0.01) {
    const dx = s - w, dy = y - h;
    if (dx > 0) return Math.hypot(dx, dy);
    return Math.max(dx, dy);
  }
  const e = Math.pow(Math.pow(s / w, p) + Math.pow((y - h) / rise, p), 1 / p) - 1;
  return e * Math.min(w, rise);
}

export function spiralAt(sp: Spiral, u: number): { x: number; y: number; z: number; yaw: number; w: number } {
  const th = u * TAU, r = sp.r0 - sp.step * u, a = Math.PI + th;
  const x = sp.c[0] + r * Math.cos(a), z = sp.c[2] + r * Math.sin(a);
  const dr = -sp.step / TAU;
  const tx = dr * Math.cos(a) - r * Math.sin(a), tz = dr * Math.sin(a) + r * Math.cos(a);
  return { x, z, y: sp.c[1] - sp.drop * (u / sp.turns), yaw: Math.atan2(-tx, -tz), w: spiralWidth(sp, u) };
}
function spiralWidth(sp: Spiral, u: number): number {
  let w = sp.w;
  const r = sp.r0 - sp.step * u;
  for (const [bu, bw] of sp.bulges) {
    const arc = Math.abs(u - bu) * TAU * r;
    const k = clamp(1 - (arc - 3) / 3, 0, 1);
    w = Math.max(w, sp.w + (bw - sp.w) * k * k * (3 - 2 * k));
  }
  return w;
}

let floorOut = 0; // floor height of the nearest shape, set by airDist

function airDist(sh: Air, x: number, y: number, z: number): number {
  if (sh.t === 'hall') {
    const ax = sh.a[0], az = sh.a[2];
    const dx = sh.b[0] - ax, dz = sh.b[2] - az;
    const L = Math.hypot(dx, dz) || 1e-5, ux = dx / L, uz = dz / L;
    const px = x - ax, pz = z - az;
    const t = px * ux + pz * uz, s = Math.abs(px * uz - pz * ux);
    const fy = sh.a[1] + (sh.b[1] - sh.a[1]) * clamp(t / L, 0, 1);
    floorOut = fy;
    let w = sh.w, h = sh.h;
    if (sh.rib) {
      const k = Math.abs(((t / sh.rib) % 1 + 1) % 1 - 0.5) * sh.rib;
      if (k < 0.34) { w -= 0.26; h -= 0.2; }
    }
    const d = profile(s, y - fy, w, h, sh.rise ?? 0, sh.p ?? 2);
    const cap = sh.cap ?? 0, e = Math.max(-t - cap, t - L - cap);
    if (d > 0 && e > 0) return Math.hypot(d, e);
    return Math.max(d, e);
  }
  if (sh.t === 'dome') {
    floorOut = sh.c[1];
    return profile(Math.hypot(x - sh.c[0], z - sh.c[2]), y - sh.c[1], sh.r, sh.h, sh.rise, sh.p ?? 2);
  }
  const rx = x - sh.c[0], rz = z - sh.c[2], r = Math.hypot(rx, rz);
  let th = (Math.atan2(rz, rx) - Math.PI) % TAU; if (th < 0) th += TAU;
  let best = 1e9, bu = 0;
  for (let n = -1; n < 3; n++) {
    const u = (th + n * TAU) / TAU, cu = clamp(u, 0, sh.turns);
    let s: number;
    if (cu === u) s = Math.abs(r - (sh.r0 - sh.step * u));
    else {
      const q = sh.r0 - sh.step * cu, a = Math.PI + cu * TAU;
      s = Math.hypot(rx - q * Math.cos(a), rz - q * Math.sin(a));
    }
    if (s < best) { best = s; bu = cu; }
  }
  const fy = sh.c[1] - sh.drop * (bu / sh.turns);
  floorOut = fy;
  let w = spiralWidth(sh, bu), h = sh.h;
  const arc = bu * TAU * sh.r0 * 0.7, k = Math.abs((arc / 3) % 1 - 0.5) * 3;
  if (k < 0.3) { w -= 0.22; h -= 0.18; }
  return profile(best, y - fy, w, h, sh.rise * (w / sh.w), 1.5);
}

export interface Bounds { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number }
export function airBounds(sh: Air): Bounds {
  if (sh.t === 'hall') {
    const m = sh.w + (sh.cap ?? 0) + 0.2;
    return {
      x0: Math.min(sh.a[0], sh.b[0]) - m, x1: Math.max(sh.a[0], sh.b[0]) + m,
      z0: Math.min(sh.a[2], sh.b[2]) - m, z1: Math.max(sh.a[2], sh.b[2]) + m,
      y0: Math.min(sh.a[1], sh.b[1]), y1: Math.max(sh.a[1], sh.b[1]) + sh.h + (sh.rise ?? 0),
    };
  }
  if (sh.t === 'dome') return { x0: sh.c[0] - sh.r, x1: sh.c[0] + sh.r, z0: sh.c[2] - sh.r, z1: sh.c[2] + sh.r, y0: sh.c[1], y1: sh.c[1] + sh.h + sh.rise };
  const R = sh.r0 + 4;
  return { x0: sh.c[0] - R, x1: sh.c[0] + R, z0: sh.c[2] - R, z1: sh.c[2] + R, y0: sh.c[1] - sh.drop, y1: sh.c[1] + sh.h + sh.rise * 2 };
}
function solidBounds(s: Solid): Bounds {
  if (s.t === 'col') { const r = s.r + s.flare; return { x0: s.c[0] - r, x1: s.c[0] + r, z0: s.c[2] - r, z1: s.c[2] + r, y0: s.c[1], y1: s.top }; }
  return { x0: s.c[0] - s.s[0], x1: s.c[0] + s.s[0], y0: s.c[1] - s.s[1], y1: s.c[1] + s.s[1], z0: s.c[2] - s.s[2], z1: s.c[2] + s.s[2] };
}
export function cull(f: Field, b: Bounds, pad: number): Field {
  const hit = (q: Bounds) => q.x0 - pad < b.x1 && q.x1 + pad > b.x0 && q.y0 - pad < b.y1 && q.y1 + pad > b.y0 && q.z0 - pad < b.z1 && q.z1 + pad > b.z0;
  return { airs: f.airs.filter((a) => hit(airBounds(a))), solids: f.solids.filter((s) => hit(solidBounds(s))) };
}

function solidDist(s: Solid, x: number, y: number, z: number): number {
  if (s.t === 'col') {
    // Hourglass: a throat, wide where it meets floor and vault.
    const t = clamp((y - s.c[1]) / (s.top - s.c[1]), 0, 1), q = Math.abs(t - 0.42) / 0.58;
    const r = s.r + s.flare * Math.pow(q, 2.6);
    const a = Math.atan2(z - s.c[2], x - s.c[0]);
    return (Math.hypot(x - s.c[0], z - s.c[2]) - r - Math.sin(a * 9 + y * 0.35) * 0.07) * 0.85;
  }
  const dx = Math.abs(x - s.c[0]) - s.s[0], dy = Math.abs(y - s.c[1]) - s.s[1], dz = Math.abs(z - s.c[2]) - s.s[2];
  return Math.min(Math.max(dx, dy, dz), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0));
}

let floorNear = 0;
/** Smooth field: what bodies and sound feel. */
export function field(f: Field, x: number, y: number, z: number): number {
  let d = 1e3, fl = 0;
  for (const a of f.airs) {
    const q = airDist(a, x, y, z);
    if (q < d) { d = q; fl = floorOut; }
  }
  for (const s of f.solids) d = Math.max(d, -solidDist(s, x, y, z));
  floorNear = fl;
  return d;
}
/** Displaced field: what the eye sees. Floors stay flat so feet do not lie. */
export function fieldRough(f: Field, x: number, y: number, z: number): number {
  const d = field(f, x, y, z);
  if (d > 0.7 || d < -0.7) return d;
  const k = clamp((y - floorNear - 0.02) / 0.7, 0, 1);
  return d + carve(x, y, z) * (0.06 + 0.94 * k);
}
export function floorGuess(): number { return floorNear; }

/** March straight down from yStart to the floor. */
export function floorBelow(f: Field, x: number, yStart: number, z: number): number {
  let y = yStart;
  for (let i = 0; i < 40; i++) {
    const d = -field(f, x, y, z);
    if (d < 0.012) return y - Math.max(d, 0);
    y -= Math.max(d * 0.9, 0.012);
    if (y < yStart - 6) break;
  }
  return y;
}
/** 1 = clear air between the points, 0 = solid salt. */
export function trace(f: Field, ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
  const dx = bx - ax, dy = by - ay, dz = bz - az, L = Math.hypot(dx, dy, dz);
  let t = 0.05;
  for (let i = 0; i < 48 && t < L - 0.1; i++) {
    const d = -field(f, ax + (dx * t) / L, ay + (dy * t) / L, az + (dz * t) / L);
    if (d < 0.01) return false;
    t += Math.max(d * 0.9, 0.06);
  }
  return true;
}
