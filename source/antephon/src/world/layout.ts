import type { Air, Field, Solid, Spiral, V3 } from './sdf';
import { spiralAt } from './sdf';

// Metres. +x east, +z south, the player goes north (−z). Laid out as an ear.

export const SPIRAL: Spiral = {
  t: 'spiral', c: [53, 0, -64], r0: 21, step: 8, turns: 1.8125, drop: 6,
  w: 1.75, h: 2.3, rise: 1.3, bulges: [[0.42, 3.3], [0.95, 3.3], [1.45, 3.2]],
};
export const sp = (u: number) => spiralAt(SPIRAL, u);

const hall = (a: V3, b: V3, w: number, h: number, rise = 0, o: Partial<Extract<Air, { t: 'hall' }>> = {}): Air => ({ t: 'hall', a, b, w, h, rise, ...o });
const cell = (x: number, z: number, hx = 1.9, hz = 2.2): Air => hall([x, 0, z + hz], [x, 0, z - hz], hx, 2.1, 0.9, { p: 1.6 });
const gap = (x0: number, z0: number, x1: number, z1: number, w = 0.75, h = 2.0): Air => hall([x0, 0, z0], [x1, 0, z1], w, h, 0.35);

const airs: Air[] = [
  // Lift shaft and Landing
  hall([0, 0, 3.2], [0, 0, 7.2], 1.75, 36),
  hall([0, 0, 4.6], [0, 0, -10.6], 5, 2.9, 1.9, { p: 1.6, rib: 3.5 }),
  gap(-4, -4, -8, -4, 0.95),
  hall([-7.2, 0, -4], [-13, 0, -4], 2.7, 2.3, 1, { p: 1.6 }),
  hall([0, 0, -10], [0, 0, -13.2], 1.25, 2.5, 0.6),
  // Listening Gallery
  hall([0, 0, -12.8], [0, 0, -38.6], 1.75, 2.5, 1.3, { p: 1.5, rib: 3 }),
  hall([0, 0, -38], [0, 0, -42.6], 1.2, 2.5, 0.5),
  hall([0, 0, -42], [0, 0, -48], 3, 2.8, 1.3, { p: 1.6 }),
  // Galleries of Last Words
  ...[-46, -60, -74].map((z) => hall([-14, 0, z], [14, 0, z], 1.7, 2.5, 1.2, { p: 1.5, rib: 3.5, cap: 1.7 })),
  ...[-14, 0, 14].map((x) => hall([x, 0, -46], [x, 0, -74], 1.7, 2.5, 1.2, { p: 1.5, rib: 3.5, cap: 1.7 })),
  cell(-4.8, -53), gap(-3.9, -53, -1, -53),
  cell(-9.4, -53, 1.6), gap(-10.4, -53, -13, -53),
  cell(4.8, -53), gap(3.9, -53, 1, -53),
  cell(9.4, -53, 1.6), gap(10.4, -53, 13, -53),
  cell(-4.8, -67), gap(-3.9, -67, -1, -67),
  cell(-9.4, -67, 1.6), gap(-10.4, -67, -13, -67),
  cell(4.8, -67, 1.8), gap(3.9, -67, 1, -67),
  cell(9.4, -67, 1.6), gap(10.4, -67, 13, -67),
  cell(-18.6, -53), gap(-17.7, -53, -15, -53),
  cell(-18.6, -67), gap(-17.7, -67, -15, -67),
  cell(18.6, -53), gap(17.7, -53, 15, -53),
  cell(18.6, -67), gap(17.7, -67, 15, -67),
  cell(-18.6, -60, 1.5, 1.5), gap(-18.6, -60.3, -18.6, -65.2, 0.7, 1.9),   // walled up
  hall([0, 0, -75], [0, 0, -81.5], 1.4, 2.6, 0.8),
  // Nave
  hall([0, 0, -80], [0, 0, -120], 15, 7, 7, { p: 1.7, rib: 7 }),
  hall([0, -0.45, -92], [0, -0.45, -110], 6.4, 2),
  gap(-14, -100, -20, -100, 0.7, 1.9), hall([-19, 0, -98], [-19, 0, -102], 1.9, 2, 1, { p: 1.6 }), // walled up
  hall([14, 0, -112], [28, 0, -108], 1.35, 2.5, 0.8, { rib: 3 }),
  // Scriptorium
  hall([32, 0, -98], [32, 0, -113], 5.4, 3, 1.7, { p: 1.5, rib: 3.75 }),
  gap(36.4, -105, 41, -105, 0.7, 1.9), hall([41.5, 0, -103], [41.5, 0, -107], 1.8, 2, 1, { p: 1.6 }), // walled up
  hall([28.5, 0, -99], [27, 0, -92], 1.4, 2.5, 0.8),
  hall([27.2, 0, -93], [26.5, 0, -64], 1.5, 2.5, 1, { p: 1.5, rib: 3 }),
  // Junction and Slype
  { t: 'dome', c: [26.5, 0, -64], r: 3.1, h: 2.6, rise: 2 },
  hall([26.5, 0, -64], [32.4, 0, -64], 1.4, 2.4, 0.7),
  hall([26.5, 0, -62], [25.45, 0, -37.9], 0.95, 2.2, 0.5),
  hall([26.5, 0, -39.2], [9, 0, -35.8], 0.95, 2.2, 0.5),
  hall([10, 0, -36], [4.2, 0, -36], 1.5, 2.3, 0.7),
  gap(5, -36, 1, -36, 0.8, 1.9),
  // Cochlea and Dead Room
  SPIRAL,
  hall([50.5, -6, -58.2], [51.6, -6, -61.4], 0.95, 2.1, 0.4),
  { t: 'dome', c: [53, -6, -64], r: 3.5, h: 2.6, rise: 1.8 },
];

const solids: Solid[] = [
  { t: 'block', c: [0, -0.4, -101], s: [1.35, 0.4, 10] },                 // causeway
  { t: 'block', c: [0, 0.3, -117.2], s: [4.2, 0.3, 2.6] },               // organ dais
  { t: 'block', c: [0, 0.15, -114.2], s: [2.6, 0.15, 0.6] },             // and its step
];
for (const z of [-85.5, -93, -100.5, -108, -115])
  for (const x of [-9.2, 9.2]) solids.push({ t: 'col', c: [x, 0, z], r: 0.72, flare: 2.6, top: 13.5 });

export const FIELD: Field = { airs, solids };

// ---------------------------------------------------------------- static lights
export interface BakeLight { p: V3; c: V3; r: number; i: number; kind: 'lamp' | 'gas' | 'none' }
const AMBER: V3 = [1, 0.62, 0.33], ROSE: V3 = [1, 0.46, 0.38], PALE: V3 = [0.75, 0.82, 0.9];
const L = (x: number, y: number, z: number, c: V3, i: number, r = 10, kind: BakeLight['kind'] = 'lamp'): BakeLight => ({ p: [x, y, z], c, i, r, kind });

export const LIGHTS: BakeLight[] = [
  L(0, 2.6, 4.7, PALE, 1.6, 8, 'none'),
  L(-4.2, 1.9, 0, AMBER, 3.4), L(4.2, 1.9, -5, AMBER, 3.4), L(-3.2, 1.25, -9.4, ROSE, 1.8, 8),
  L(-10.5, 1.9, -6.1, ROSE, 2.2, 8),
  L(1.35, 2.1, -15.5, AMBER, 1.8, 8), L(-1.35, 2.1, -24.5, AMBER, 1.5, 8), L(-1.35, 2.1, -36.6, ROSE, 1.0, 7),
  L(-2.5, 1.9, -43.4, AMBER, 2.4, 9),
  // Galleries: a lamp where you can be seen, darkness where you need to be
  L(0, 3.1, -60, ROSE, 3.4, 12), L(-14, 3.0, -46, AMBER, 2.2, 10), L(14, 3.0, -60, AMBER, 2.4, 11), L(-14, 3.0, -74, ROSE, 2.4, 11),
  L(14, 3.0, -74, AMBER, 1.6, 9), L(0, 2.4, -75.4, AMBER, 2.4, 9), L(14, 3.0, -46, ROSE, 1.6, 9),
  L(-6.2, 0.9, -54.6, ROSE, 1.2, 6), L(6.2, 0.9, -51.4, ROSE, 1.2, 6), L(-6.2, 0.9, -68.6, ROSE, 1.1, 6), L(10.4, 0.9, -65.3, ROSE, 1.1, 6),
  L(-19.8, 1.8, -51.6, AMBER, 1.8, 7), L(19.8, 0.9, -51.4, ROSE, 1.4, 6), L(19.9, 1.8, -68.4, AMBER, 1.8, 7), L(-19.6, 0.9, -68.6, ROSE, 0.9, 6),
  L(-18.6, 0.5, -59.2, PALE, 0.9, 5, 'none'),
  // Nave: candles low, the vault left to the imagination
  L(-13.2, 1.6, -84, AMBER, 4, 14), L(13.2, 1.6, -90, AMBER, 4, 14), L(-13.2, 1.6, -106, ROSE, 5, 15), L(12.6, 1.8, -109, AMBER, 5, 15),
  L(-3, 2.2, -118.4, ROSE, 6, 18), L(3, 2.2, -118.4, ROSE, 6, 18), L(0, 11, -101, PALE, 9, 22, 'none'),
  L(-19.6, 0.5, -100, PALE, 0.9, 5, 'none'), L(20, 2.2, -111.2, AMBER, 1.4, 8),
  // Scriptorium
  L(32, 1.25, -105.5, AMBER, 3.2, 11), L(36.6, 2.1, -99.6, ROSE, 2, 8), L(27.4, 2.1, -111.6, ROSE, 2, 8), L(42, 0.5, -105, PALE, 0.9, 5, 'none'),
  L(28.1, 2.1, -86, AMBER, 1.2, 8), L(25.4, 2.1, -72, AMBER, 1.2, 8),
  L(26.5, 3.4, -64, ROSE, 2.2, 9), L(26.4, 1.9, -46, ROSE, 0.8, 7), L(8.6, 1.7, -34.8, AMBER, 0.9, 6),
];
for (const [u, c, i] of [[0.06, AMBER, 1.4], [0.24, ROSE, 1.2], [0.42, ROSE, 3], [0.6, AMBER, 1.1], [0.78, ROSE, 1.0], [0.95, ROSE, 3], [1.13, AMBER, 0.9], [1.3, ROSE, 0.8], [1.45, ROSE, 3], [1.65, PALE, 0.9]] as [number, V3, number][]) {
  const q = sp(u);
  LIGHTS.push(L(q.x, q.y + 2.9, q.z, c, i, 9));
}

// ---------------------------------------------------------------- zones
export interface Zone {
  id: string; name: string; box: [number, number, number, number]; // x0,x1,z0,z1
  wet: number; decay: number;             // reverb
  fog: number; tint: V3; ambient: number; // look
  loud: number;                           // floor material multiplier for steps
}
const zone = (id: string, name: string, box: Zone['box'], wet: number, decay: number, fog: number, tint: V3, ambient: number, loud = 1): Zone => ({ id, name, box, wet, decay, fog, tint, ambient, loud });
export const ZONES: Zone[] = [
  zone('landing', 'The Landing', [-14.5, 6, -11.6, 9], 0.35, 1.8, 0.018, [0.5, 0.36, 0.32], 0.34),
  zone('gallery', 'The Listening Gallery', [-2.6, 2.6, -41, -11.6], 0.6, 3.4, 0.03, [0.42, 0.34, 0.36], 0.24),
  zone('slype', 'The Slype', [2.6, 28.4, -61, -33], 0.4, 1.6, 0.03, [0.38, 0.33, 0.4], 0.2),
  zone('words', 'The Galleries of Last Words', [-22, 22, -77.4, -41], 0.55, 2.8, 0.032, [0.44, 0.33, 0.32], 0.24),
  zone('nave', 'The Nave', [-22, 17.2, -121, -77.4], 0.85, 6.5, 0.013, [0.36, 0.34, 0.42], 0.3),
  zone('office', 'The Scriptorium', [17.2, 44, -114, -96], 0.25, 1.1, 0.02, [0.5, 0.37, 0.28], 0.3),
  zone('junction', 'The Turning', [23, 30, -96, -60.6], 0.45, 2.2, 0.026, [0.42, 0.34, 0.36], 0.24),
  zone('cochlea', 'The Cochlea', [29.6, 78, -90, -40], 0.75, 4.2, 0.034, [0.4, 0.31, 0.38], 0.22),
];
export const DEAD: Zone = zone('dead', 'The Dead Room', [49, 57, -68, -60], 0, 0.1, 0.002, [0.3, 0.22, 0.2], 0.3, 0.05);
export function zoneAt(x: number, z: number): Zone {
  if (Math.hypot(x - 53, z + 64) < 4) return DEAD;
  for (const q of ZONES) if (x >= q.box[0] && x <= q.box[1] && z >= q.box[2] && z <= q.box[3]) return q;
  return ZONES[0]!;
}

// ---------------------------------------------------------------- floor coverings
/** Felt strips: quiet ground. x0,x1,z0,z1,y */
export const FELT: [number, number, number, number, number][] = [
  [-1.3, 1.3, -10, 2.8, 0], [-0.8, 0.8, -22, -13.4, 0], [-0.8, 0.8, -38, -31, 0],
  [-10.9, -7.9, -55, -51, 0], [3.1, 6.5, -69, -65, 0],                                 // felt booths
  [-13.2, -4, -60.9, -59.1, 0], [13.2, 14.8, -72, -62.5, 0], [-14.8, -13.2, -58, -48, 0],
  [28.5, 35.5, -109, -101, 0],
];
export type Surface = 'salt' | 'felt' | 'brine' | 'dead';
export function surfaceAt(x: number, y: number, z: number): Surface {
  if (Math.hypot(x - 53, z + 64) < 3.8) return 'dead';
  if (y < -0.15 && y > -1 && x < 17 && z < -90) return 'brine';
  for (const f of FELT) if (x > f[0] && x < f[1] && z > f[2] && z < f[3]) return 'felt';
  return 'salt';
}
/** Rooms padded in felt: nothing in them carries. */
export const BOOTHS: { x: number; z: number; r: number }[] = [{ x: -9.4, z: -53, r: 2.3 }, { x: 4.8, z: -67, r: 2.4 }];
export const inBooth = (x: number, z: number) => BOOTHS.some((b) => Math.hypot(b.x - x, b.z - z) < b.r);

/** Where salt meets coal: the far wall of the Dead Room. */
export const FALL: V3 = [56.1, -5, -64];
