/** The charted sea: islands, their height field, forts and places of interest. Fixed, not random. */
import { clamp, fbm, smooth } from './math.ts';

export const WORLD_RADIUS = 5200;
export const SEA_FLOOR = -34;

export type IslandKind = 'haven' | 'port' | 'fort' | 'tropical' | 'rocky' | 'hideout' | 'ruins' | 'wreck' | 'cave';

export interface Island {
  id: string;
  kind: IslandKind;
  x: number;
  z: number;
  /** Radius of the visible land, metres. */
  r: number;
  peak: number;
  /** 0 safe waters, 3 the deadliest. */
  danger: number;
  seed: number;
}

export const ISLANDS: readonly Island[] = [
  { id: 'gallows', kind: 'haven', x: 0, z: 0, r: 230, peak: 62, danger: 0, seed: 11 },
  { id: 'ambergate', kind: 'port', x: 1750, z: -850, r: 250, peak: 48, danger: 0, seed: 23 },
  { id: 'mangrove', kind: 'tropical', x: -900, z: 1150, r: 200, peak: 55, danger: 0, seed: 31 },
  { id: 'teeth', kind: 'rocky', x: 950, z: 1500, r: 170, peak: 88, danger: 1, seed: 47 },
  { id: 'bastion', kind: 'fort', x: 2700, z: 850, r: 190, peak: 40, danger: 2, seed: 53 },
  { id: 'palmreach', kind: 'tropical', x: -2150, z: -500, r: 260, peak: 70, danger: 1, seed: 61 },
  { id: 'hollow', kind: 'cave', x: -650, z: -1900, r: 210, peak: 96, danger: 1, seed: 71 },
  { id: 'saltmere', kind: 'ruins', x: 1100, z: -2600, r: 220, peak: 52, danger: 2, seed: 83 },
  { id: 'graveyard', kind: 'wreck', x: -2500, z: 1900, r: 150, peak: 20, danger: 2, seed: 97 },
  { id: 'blackreef', kind: 'hideout', x: -3300, z: -2300, r: 240, peak: 104, danger: 3, seed: 101 },
  { id: 'crownwatch', kind: 'fort', x: 3200, z: -2700, r: 210, peak: 58, danger: 3, seed: 113 },
  { id: 'widow', kind: 'rocky', x: 600, z: 3300, r: 190, peak: 110, danger: 3, seed: 127 },
];

export const island = (id: string): Island => ISLANDS.find((i) => i.id === id) as Island;

/** Terrain height relative to sea level at a world point. */
export function islandHeight(isle: Island, x: number, z: number): number {
  const dx = x - isle.x;
  const dz = z - isle.z;
  const d = Math.hypot(dx, dz);
  if (d > isle.r * 1.7) return SEA_FLOOR;
  // Warp the radius so coasts have bays and headlands.
  const a = Math.atan2(dz, dx);
  const warp = 0.72 + 0.55 * fbm(Math.cos(a) * 1.7 + isle.seed, Math.sin(a) * 1.7 - isle.seed, 3);
  const q = d / (isle.r * warp);
  const shelf = SEA_FLOOR + (SEA_FLOOR * -1 + 2.2) * (1 - smooth(0.92, 1.45, q));
  const rugged = isle.kind === 'rocky' || isle.kind === 'cave' || isle.kind === 'hideout';
  const inner = 1 - smooth(rugged ? 0.45 : 0.25, 0.9, q);
  const n = fbm(x * 0.016 + isle.seed, z * 0.016, 4);
  const ridge = rugged ? 1 - Math.abs(fbm(x * 0.028, z * 0.028 + isle.seed, 4) * 2 - 1) : n;
  const hill = inner * isle.peak * clamp(0.15 + (rugged ? ridge * ridge : n * n * 1.9), 0, 1.1);
  return shelf + hill;
}

export function terrainHeight(x: number, z: number): number {
  let h = SEA_FLOOR;
  for (const isle of ISLANDS) h = Math.max(h, islandHeight(isle, x, z));
  return h;
}

/** A point just off the coast of an island, in the given direction from its centre. */
export function offshore(isle: Island, angle: number, gap = 90): { x: number; z: number } {
  let r = isle.r * 0.7;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  while (r < isle.r * 2 && islandHeight(isle, isle.x + c * r, isle.z + s * r) > -9) r += 8;
  return { x: isle.x + c * (r + gap), z: isle.z + s * (r + gap) };
}

export interface FortSpec {
  id: string;
  islandId: string;
  angle: number;
  guns: number;
  hp: number;
}

export const FORTS: readonly FortSpec[] = [
  { id: 'fort-bastion', islandId: 'bastion', angle: Math.PI * 0.85, guns: 5, hp: 700 },
  { id: 'fort-crownwatch', islandId: 'crownwatch', angle: Math.PI * 0.75, guns: 7, hp: 1100 },
];

/** Where a fort stands: the first ground above the beach, walking inland along its angle. */
export function fortPosition(spec: FortSpec): { x: number; y: number; z: number } {
  const isle = island(spec.islandId);
  const c = Math.cos(spec.angle);
  const s = Math.sin(spec.angle);
  let r = isle.r * 1.5;
  while (r > 20 && islandHeight(isle, isle.x + c * r, isle.z + s * r) < 4) r -= 4;
  const x = isle.x + c * r;
  const z = isle.z + s * r;
  return { x, y: Math.max(4, islandHeight(isle, x, z)), z };
}
