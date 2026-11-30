import { INTERIORS, type DoorSide, type Interior } from '../WorldMap';
import { SURFACE, TONE, type Site } from './Kit';

const WALL = 0.4;
const HEIGHT = 4.2;
const DOOR_HALF = 1.6;
const LINTEL_Y = 2.9;

export interface SignSpec {
  text: string;
  sub?: string;
  color: number;
}

export interface ShellStyle {
  wall: number;
  kind: number;
  floor: number;
  roof: number;
  roofKind?: number;
  /** Tall false front above the door wall carrying the shop sign. */
  front?: SignSpec & { rise?: number };
  lightColor?: number;
}

const OUTWARD: Record<DoorSide, [number, number]> = { N: [0, -1], S: [0, 1], W: [-1, 0], E: [1, 0] };
const FACING: Record<DoorSide, number> = { N: Math.PI, S: 0, W: -Math.PI / 2, E: Math.PI / 2 };

export function interiorById(id: string): Interior {
  const found = INTERIORS.find((i) => i.id === id);
  if (!found) throw new Error(`Unknown interior ${id}`);
  return found;
}

/** A wall run on one side of the rectangle between `from` and `to` along that side. */
function wallRun(site: Site, r: Interior, side: DoorSide, from: number, to: number, y0: number, h: number, color: number, kind: number): void {
  if (to - from < 0.05) return;
  const mid = (from + to) / 2, len = to - from;
  if (side === 'N' || side === 'S') {
    const z = side === 'N' ? r.minZ + WALL / 2 : r.maxZ - WALL / 2;
    site.box(mid, y0, z, len, h, WALL, color, kind, { collide: true });
  } else {
    const x = side === 'W' ? r.minX + WALL / 2 : r.maxX - WALL / 2;
    site.box(x, y0, mid, WALL, h, len, color, kind, { collide: true });
  }
}

function sideRange(r: Interior, side: DoorSide): [number, number] {
  return side === 'N' || side === 'S' ? [r.minX, r.maxX] : [r.minZ + WALL, r.maxZ - WALL];
}

/** Point on the outer face of a side at coordinate `t` along it, pushed `out` metres outward. */
function facePoint(r: Interior, side: DoorSide, t: number, out: number): [number, number] {
  if (side === 'N') return [t, r.minZ - out];
  if (side === 'S') return [t, r.maxZ + out];
  if (side === 'W') return [r.minX - out, t];
  return [r.maxX + out, t];
}

/**
 * Builds the standard walk-in shell for an `INTERIORS` entry: four 0.4 m walls
 * with the 3.2 m doorway, plank floor, flat roof with a camera-only ceiling
 * collider, lit shop windows beside the door, an optional false front and a
 * warm interior light.
 */
export function buildShell(site: Site, id: string, style: ShellStyle): Interior {
  const r = interiorById(id);
  for (const side of ['N', 'S', 'W', 'E'] as const) {
    const [lo, hi] = sideRange(r, side);
    if (side !== r.doorSide) {
      wallRun(site, r, side, lo, hi, 0, HEIGHT, style.wall, style.kind);
      continue;
    }
    if (r.open) continue;
    wallRun(site, r, side, lo, r.door - DOOR_HALF, 0, HEIGHT, style.wall, style.kind);
    wallRun(site, r, side, r.door + DOOR_HALF, hi, 0, HEIGHT, style.wall, style.kind);
    wallRun(site, r, side, r.door - DOOR_HALF, r.door + DOOR_HALF, LINTEL_Y, HEIGHT - LINTEL_Y, style.wall, style.kind);
    for (const [a, b] of [[lo, r.door - DOOR_HALF], [r.door + DOOR_HALF, hi]]) {
      if (b - a < 2.6) continue;
      const [wx, wz] = facePoint(r, side, (a + b) / 2, 0.03);
      const alongX = side === 'N' || side === 'S';
      site.glowBox(wx, 1.3, wz, alongX ? 1.5 : 0.05, 1.3, alongX ? 0.05 : 1.5, TONE.tan, 1.1);
    }
  }
  const cx = (r.minX + r.maxX) / 2, cz = (r.minZ + r.maxZ) / 2;
  const w = r.maxX - r.minX, d = r.maxZ - r.minZ;
  site.box(cx, -0.05, cz, w - 0.1, 0.08, d - 0.1, style.floor, SURFACE.wood);
  site.box(cx, HEIGHT, cz, w + 0.6, 0.25, d + 0.6, style.roof, style.roofKind ?? SURFACE.wood);
  site.ctx.world.addBox(r.minX, HEIGHT, r.minZ, r.maxX, HEIGHT + 0.3, r.maxZ, false);
  site.block(r.minX, r.maxX, r.minZ, r.maxZ, 'interior');
  site.light(cx, 3.3, cz, style.lightColor ?? 0xffc9a0, 26, 17, false, 0.08);
  if (style.front) falseFront(site, r.minX, r.maxX, r.minZ, r.maxZ, r.doorSide, HEIGHT, style.front.rise ?? 2.4, style.wall, style.kind, style.front);
  return r;
}

/** Tall facade above one side of a rectangle with the shop's painted sign. */
export function falseFront(site: Site, minX: number, maxX: number, minZ: number, maxZ: number, side: DoorSide, y: number, rise: number, color: number, kind: number, sign: SignSpec): void {
  const alongX = side === 'N' || side === 'S';
  const len = (alongX ? maxX - minX : maxZ - minZ) + 0.6;
  const mid = alongX ? (minX + maxX) / 2 : (minZ + maxZ) / 2;
  const [ox, oz] = OUTWARD[side];
  const fx = alongX ? mid : (side === 'W' ? minX : maxX) + ox * 0.05;
  const fz = alongX ? (side === 'N' ? minZ : maxZ) + oz * 0.05 : mid;
  site.box(fx, y, fz, alongX ? len : 0.3, rise, alongX ? 0.3 : len, color, kind);
  site.box(fx, y + rise, fz, alongX ? len + 0.3 : 0.45, 0.16, alongX ? 0.45 : len + 0.3, TONE.woodDark, SURFACE.wood);
  const signW = Math.min(len * 0.82, 10);
  site.sign(sign.text, fx + ox * 0.2, y + rise * 0.52, fz + oz * 0.2, FACING[side], signW, Math.min(rise * 0.66, signW / 3.2), sign.color, 'steady', sign.sub, false);
}

export interface FacadeStyle {
  wall: number;
  kind: number;
  height: number;
  front: DoorSide;
  sign: SignSpec;
  rise?: number;
}

/** Non-enterable building: solid box with a door, lit windows, false front and sign. */
export function buildFacade(site: Site, minX: number, maxX: number, minZ: number, maxZ: number, s: FacadeStyle): void {
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  site.box(cx, 0, cz, maxX - minX, s.height, maxZ - minZ, s.wall, s.kind, { collide: true });
  site.box(cx, s.height, cz, maxX - minX + 0.5, 0.2, maxZ - minZ + 0.5, TONE.woodDark, SURFACE.wood);
  site.block(minX, maxX, minZ, maxZ, 'building');
  const alongX = s.front === 'N' || s.front === 'S';
  const [ox, oz] = OUTWARD[s.front];
  const mid = alongX ? cx : cz;
  const face = (t: number, out: number): [number, number] => (alongX ? [t, (s.front === 'N' ? minZ : maxZ) + oz * out] : [(s.front === 'W' ? minX : maxX) + ox * out, t]);
  const [dx, dz] = face(mid, 0.03);
  site.box(dx, 0, dz, alongX ? 1.3 : 0.06, 2.3, alongX ? 0.06 : 1.3, TONE.dark, SURFACE.wood);
  const half = (alongX ? maxX - minX : maxZ - minZ) / 2;
  if (half > 3.2) {
    for (const off of [-1, 1]) {
      const [wx, wz] = face(mid + off * (half * 0.55 + 0.4), 0.03);
      site.glowBox(wx, 1.2, wz, alongX ? 1.3 : 0.05, 1.2, alongX ? 0.05 : 1.3, TONE.tan, 1.0);
    }
  }
  falseFront(site, minX, maxX, minZ, maxZ, s.front, s.height, s.rise ?? 2, s.wall, s.kind, s.sign);
}

/** Raised plank walk the player can step onto, with a shade roof on posts along its outer edge. */
export function boardwalk(site: Site, minX: number, maxX: number, minZ: number, maxZ: number, outer: DoorSide | null, doorAt: number | null = null): void {
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  site.box(cx, 0, cz, maxX - minX, 0.1, maxZ - minZ, TONE.woodLight, SURFACE.wood, { collide: true });
  if (!outer) return;
  const alongX = outer === 'N' || outer === 'S';
  site.box(cx, 3.15, cz, maxX - minX + 0.2, 0.1, maxZ - minZ + 0.2, TONE.woodDark, SURFACE.wood);
  const lo = alongX ? minX : minZ, hi = alongX ? maxX : maxZ;
  const edge = outer === 'N' ? minZ + 0.12 : outer === 'S' ? maxZ - 0.12 : outer === 'W' ? minX + 0.12 : maxX - 0.12;
  const count = Math.max(2, Math.round((hi - lo) / 4) + 1);
  for (let i = 0; i < count; i++) {
    const t = lo + 0.15 + ((hi - lo - 0.3) * i) / (count - 1);
    if (doorAt !== null && Math.abs(t - doorAt) < 2.1) continue;
    site.box(alongX ? t : edge, 0.1, alongX ? edge : t, 0.16, 3.05, 0.16, TONE.woodDark, SURFACE.wood);
  }
}

export function counter(site: Site, minX: number, maxX: number, minZ: number, maxZ: number): void {
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  site.box(cx, 0, cz, maxX - minX, 1.0, maxZ - minZ, TONE.wood, SURFACE.wood, { collide: true });
  site.box(cx, 1.0, cz, maxX - minX + 0.16, 0.08, maxZ - minZ + 0.16, TONE.woodDark, SURFACE.wood);
}

/** Chair whose sitter faces `yaw`. */
export function chair(site: Site, x: number, z: number, yaw: number): void {
  site.box(x, 0, z, 0.34, 0.42, 0.34, TONE.woodDark, SURFACE.wood, { rotY: yaw });
  site.box(x, 0.42, z, 0.46, 0.06, 0.46, TONE.wood, SURFACE.wood, { rotY: yaw });
  site.box(x - Math.sin(yaw) * 0.22, 0.48, z - Math.cos(yaw) * 0.22, 0.46, 0.55, 0.06, TONE.wood, SURFACE.wood, { rotY: yaw });
}

export function roundTable(site: Site, x: number, z: number): void {
  site.cyl(x, 0, z, 0.12, 0.2, 0.72, TONE.woodDark, SURFACE.wood);
  site.cyl(x, 0.72, z, 0.72, 0.72, 0.07, TONE.wood, SURFACE.wood, { seg: 12 });
  site.collider(x, z, 1.1, 1.1, 0.8);
}

/** Wall shelf with rows of small goods. `alongX` runs the shelf in x at fixed z (or vice versa). */
export function shelf(site: Site, a0: number, a1: number, fixed: number, alongX: boolean, goods: readonly number[]): void {
  const mid = (a0 + a1) / 2, len = a1 - a0;
  for (const y of [1.2, 1.9, 2.6]) {
    site.box(alongX ? mid : fixed, y, alongX ? fixed : mid, alongX ? len : 0.34, 0.05, alongX ? 0.34 : len, TONE.woodDark, SURFACE.wood);
    for (let t = a0 + 0.3, i = 0; t < a1 - 0.2; t += 0.42, i++) {
      const tall = 0.2 + ((i * 7 + Math.round(y * 10)) % 4) * 0.06;
      site.box(alongX ? t : fixed, y + 0.05, alongX ? fixed : t, 0.14, tall, 0.14, goods[(i + Math.round(y * 3)) % goods.length]);
    }
  }
}

export function barrel(site: Site, x: number, z: number, collide = true): void {
  site.cyl(x, 0, z, 0.36, 0.33, 1.0, TONE.wood, SURFACE.wood, { seg: 9, collide });
  site.cyl(x, 0.3, z, 0.375, 0.375, 0.06, TONE.iron, SURFACE.plain, { seg: 9 });
  site.cyl(x, 0.72, z, 0.375, 0.375, 0.06, TONE.iron, SURFACE.plain, { seg: 9 });
}

export function crate(site: Site, x: number, z: number, size = 1, yaw = 0.1, y = 0): void {
  site.box(x, y, z, size, size, size, TONE.woodLight, SURFACE.wood, { rotY: yaw, collide: y === 0 });
}

/** Post-and-rail fence between two points; one thin collider for the run. */
export function fence(site: Site, x0: number, z0: number, x1: number, z1: number, height = 1.2, collide = true): void {
  const len = Math.hypot(x1 - x0, z1 - z0);
  const yaw = Math.atan2(x1 - x0, z1 - z0);
  const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
  const posts = Math.max(2, Math.round(len / 2.6) + 1);
  for (let i = 0; i < posts; i++) {
    const t = i / (posts - 1);
    site.box(x0 + (x1 - x0) * t, 0, z0 + (z1 - z0) * t, 0.14, height, 0.14, TONE.woodDark, SURFACE.wood, { rotY: yaw });
  }
  for (const y of [height * 0.45, height * 0.85]) site.box(mx, y, mz, 0.06, 0.1, len, TONE.wood, SURFACE.wood, { rotY: yaw });
  if (collide) {
    const alongZ = Math.abs(z1 - z0) > Math.abs(x1 - x0);
    site.collider(mx, mz, alongZ ? 0.2 : len, alongZ ? len : 0.2, height);
  }
}

/** Lantern on a bracket: glowing body plus a flickering night light. */
export function lantern(site: Site, x: number, y: number, z: number, intensity = 16): void {
  site.box(x, y + 0.24, z, 0.05, 0.3, 0.05, TONE.iron);
  site.glowBox(x, y, z, 0.2, 0.26, 0.2, 0xffb27a, 2.2);
  site.light(x, y, z, 0xffa868, intensity, 13, true, 0.35);
}
