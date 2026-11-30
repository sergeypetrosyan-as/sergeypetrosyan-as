import type { Pose2, SurfaceKind, Vec2, VehicleKind } from '../game/Types';

/**
 * Level design as data: the single source of truth for where everything in the
 * open world sits. Generators build geometry around these coordinates; missions,
 * NPCs, shops, the map screen and audio zones read the same numbers.
 *
 * Axes: +x is east (the ocean), -z is north. Yaw 0 faces +z.
 * Vice City occupies x,z in [-110, 110]; the Red Basin desert lies to the west.
 */
export const BOUNDS = { minX: -560, maxX: 119, minZ: -240, maxZ: 240 } as const;

export const CITY = {
  half: 110,
  roads: [-100, -50, 0, 50, 100],
  roadHalf: 7,
  sidewalk: 3,
  blockCenters: [-75, -25, 25, 75],
  lotHalf: 15,
} as const;

export type RoadSurface = 'asphalt' | 'dirt';

/** Axis-aligned road strip. `half` is half the width. */
export interface RoadSeg {
  id: string;
  name: string;
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  half: number;
  surface: RoadSurface;
}

export const DESERT_ROADS: RoadSeg[] = [
  { id: 'route19', name: 'Route 19', x0: -500, z0: 0, x1: -107, z1: 0, half: 5, surface: 'asphalt' },
  { id: 'loopN', name: 'Rattlesnake Loop', x0: -500, z0: -100, x1: -107, z1: -100, half: 5, surface: 'asphalt' },
  { id: 'loopS', name: 'Rattlesnake Loop', x0: -500, z0: 100, x1: -107, z1: 100, half: 5, surface: 'asphalt' },
  { id: 'loopW', name: 'Rattlesnake Loop', x0: -500, z0: -105, x1: -500, z1: 105, half: 5, surface: 'asphalt' },
  { id: 'bypass', name: 'Basin Bypass', x0: -130, z0: -105, x1: -130, z1: 105, half: 5, surface: 'asphalt' },
  { id: 'main', name: 'Main Street', x0: -315, z0: -105, x1: -315, z1: 105, half: 5, surface: 'asphalt' },
  { id: 'gulchTrail', name: 'Gulch Trail', x0: -315, z0: -196, x1: -315, z1: -105, half: 3.5, surface: 'dirt' },
  { id: 'restTrail', name: 'Hollow Trail', x0: -441, z0: -140, x1: -315, z1: -140, half: 3.5, surface: 'dirt' },
  { id: 'restSpur', name: 'Hollow Trail', x0: -441, z0: -176, x1: -441, z1: -140, half: 3, surface: 'dirt' },
  { id: 'oilTrail', name: 'Blackwater Track', x0: -260, z0: 105, x1: -260, z1: 152, half: 3.5, surface: 'dirt' },
  { id: 'hengeTrail', name: 'Moonfall Path', x0: -450, z0: 105, x1: -450, z1: 172, half: 3, surface: 'dirt' },
  { id: 'ranchDrive', name: 'Calloway Drive', x0: -404, z0: 5, x1: -404, z1: 58, half: 3, surface: 'dirt' },
  { id: 'driveInLane', name: 'Starlite Lane', x0: -176, z0: 62, x1: -135, z1: 62, half: 3, surface: 'dirt' },
];

/** The freight line: straight north-south track with three level crossings. */
export const RAIL = { x: -225, minZ: -240, maxZ: 240, crossings: [-100, 0, 100] } as const;

/** Rectangular circuit driven by desert traffic (lane centre lines sit ±1.75 m off this). */
export const DESERT_LOOP = { cx: -315, cz: 0, hx: 185, hz: 100, radius: 10 } as const;

export interface Place {
  id: string;
  name: string;
  x: number;
  z: number;
  /** Discovery / zone radius. */
  radius: number;
  kind: 'district' | 'town' | 'landmark' | 'wild';
  /** One line shown on the map screen. */
  blurb: string;
  /** Shown on the map from the start (otherwise revealed on discovery). */
  known?: boolean;
}

export const PLACES: Place[] = [
  { id: 'plaza', name: 'Palmwave Plaza', x: 25, z: 25, radius: 24, kind: 'district', blurb: 'The heart of Vice. Everyone passes the fountain eventually.', known: true },
  { id: 'downtown', name: 'Downtown', x: -25, z: -25, radius: 34, kind: 'district', blurb: 'Towers of the cattle banks and wire companies.', known: true },
  { id: 'oceanfront', name: 'Oceanfront', x: 82, z: 0, radius: 40, kind: 'district', blurb: 'Adobe hotels, a long promenade and the black tide.', known: true },
  { id: 'backstreets', name: 'The Backstreets', x: -25, z: 75, radius: 22, kind: 'district', blurb: 'Steam, noodles and people who would rather not be found.' },
  { id: 'parking', name: 'Midnight Parking', x: -75, z: 75, radius: 22, kind: 'district', blurb: 'Coyote Customs keeps a bay on level one.' },
  { id: 'motel', name: 'Moonglow Motor Inn', x: -172, z: -20, radius: 30, kind: 'landmark', blurb: 'Room 1 is yours. Sleep, save, change clothes.' },
  { id: 'gas', name: 'Last Drop Fuel', x: -185, z: 17, radius: 22, kind: 'landmark', blurb: 'Last pumps before the basin.' },
  { id: 'drivein', name: 'Starlite Drive-In', x: -180, z: 62, radius: 28, kind: 'landmark', blurb: 'The screen only lights after dark.' },
  { id: 'dustwater', name: 'Dustwater', x: -315, z: 0, radius: 55, kind: 'town', blurb: 'A frontier crossroads: saloon, mercantile, gunsmith, marshal.' },
  { id: 'ranch', name: 'Calloway Ranch', x: -418, z: 58, radius: 34, kind: 'landmark', blurb: 'Rosa Calloway runs the last honest herd in the basin.' },
  { id: 'hollow', name: 'Hollow Rest', x: -441, z: -168, radius: 34, kind: 'landmark', blurb: 'A chapel and its graves. Quiet by day.' },
  { id: 'gulch', name: 'Scorpion Gulch', x: -300, z: -204, radius: 30, kind: 'wild', blurb: 'Red Hand country. Walk in armed.' },
  { id: 'oil', name: 'Blackwater Field', x: -258, z: 172, radius: 34, kind: 'landmark', blurb: 'Pumpjacks nodding day and night for somebody else.' },
  { id: 'henge', name: 'Moonfall Henge', x: -450, z: 186, radius: 22, kind: 'wild', blurb: 'Eight carved stones. They hum when the moon is high.' },
  { id: 'crossing', name: 'Basin Crossing', x: -225, z: 0, radius: 16, kind: 'landmark', blurb: 'The freight line cuts Route 19 here. It does not stop.' },
];

/** Large rock formations. Generators render them; gameplay avoids them. */
export interface Butte {
  x: number;
  z: number;
  r: number;
  h: number;
}

export const BUTTES: Butte[] = [
  { x: -365, z: -55, r: 26, h: 38 },
  { x: -258, z: -58, r: 19, h: 30 },
  { x: -436, z: -52, r: 15, h: 24 },
  { x: -264, z: 52, r: 17, h: 27 },
  { x: -356, z: 64, r: 13, h: 19 },
  { x: -470, z: -62, r: 11, h: 17 },
  { x: -172, z: -70, r: 15, h: 23 },
  { x: -180, z: -172, r: 30, h: 46 },
  { x: -392, z: -208, r: 23, h: 40 },
  { x: -262, z: -216, r: 18, h: 34 },
  { x: -338, z: -216, r: 18, h: 34 },
  { x: -535, z: -150, r: 22, h: 36 },
  { x: -532, z: 122, r: 20, h: 33 },
  { x: -540, z: -30, r: 13, h: 21 },
  { x: -332, z: 186, r: 26, h: 42 },
  { x: -178, z: 182, r: 28, h: 44 },
  { x: -400, z: 216, r: 19, h: 30 },
  { x: -504, z: 204, r: 17, h: 28 },
];

export type DoorSide = 'N' | 'S' | 'E' | 'W';

/**
 * Walk-in building footprints. Walls are 0.4 m thick, 4.2 m high, with a
 * 3.2 m doorway centred on `door` (an odd integer coordinate so the 2 m
 * navigation grid lines up with the opening).
 */
export interface Interior {
  id: string;
  name: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  doorSide: DoorSide;
  /** Coordinate of the doorway centre along the door wall (x for N/S doors, z for E/W). */
  door: number;
  /** Open-fronted (no wall at all on the door side), e.g. the stable. */
  open?: boolean;
}

export const INTERIORS: Interior[] = [
  { id: 'saloon', name: 'The Carved Moon Saloon', minX: -307, maxX: -291, minZ: -22, maxZ: -8, doorSide: 'S', door: -299 },
  { id: 'mercantile', name: 'Dustwater Mercantile', minX: -339, maxX: -323, minZ: -20, maxZ: -8, doorSide: 'S', door: -331 },
  { id: 'gunsmith', name: 'Iron & Powder', minX: -339, maxX: -323, minZ: 8, maxZ: 20, doorSide: 'N', door: -331 },
  { id: 'marshal', name: "Marshal's Office", minX: -307, maxX: -297, minZ: -38, maxZ: -28, doorSide: 'W', door: -33 },
  { id: 'chapel', name: 'Hollow Rest Chapel', minX: -446, maxX: -436, minZ: -192, maxZ: -178, doorSide: 'S', door: -441 },
  { id: 'room', name: 'Moonglow Room 1', minX: -160, maxX: -150, minZ: -28, maxZ: -20, doorSide: 'S', door: -155 },
  { id: 'stable', name: 'Coyote Customs — Dustwater', minX: -307, maxX: -293, minZ: 8, maxZ: 22, doorSide: 'N', door: -300, open: true },
];

/**
 * Named points that gameplay is scripted against. Generators must keep a
 * 2.5 m clear circle around every anchor and build the matching furniture
 * (counter, bed, board…) next to it.
 */
export const ANCHORS = {
  // --- Vice City
  plazaStart: { x: 25, z: 15.5, yaw: 0 },
  juno: { x: 27.5, z: 9.4, yaw: Math.PI },
  dinerCounter: { x: 67, z: 81.6, yaw: Math.PI },
  dinerCook: { x: 67, z: 79.4, yaw: 0 },
  docVane: { x: -26.6, z: 68, yaw: Math.PI / 2 },
  docVisitor: { x: -24.6, z: 68, yaw: -Math.PI / 2 },
  alleyDealer: { x: -26.8, z: 85.6, yaw: Math.PI / 2 },
  alleyDealerVisitor: { x: -24.8, z: 85.6, yaw: -Math.PI / 2 },
  cityGarage: { x: -70, z: 78, yaw: Math.PI / 2 },
  tailor: { x: 89.9, z: 32.4, yaw: Math.PI / 2 },
  tailorVisitor: { x: 92.1, z: 32.4, yaw: -Math.PI / 2 },
  cityClinicRespawn: { x: -25, z: 58.5, yaw: Math.PI },
  arenaTotem: { x: 25, z: 36, yaw: Math.PI },
  // --- Moonglow Motor Inn (safehouse)
  roomBed: { x: -158, z: -25.4, yaw: Math.PI / 2 },
  roomWardrobe: { x: -152, z: -26.6, yaw: 0 },
  roomDoorOutside: { x: -155, z: -17.5, yaw: Math.PI },
  motelRespawn: { x: -155, z: -16, yaw: 0 },
  // --- Last Drop Fuel
  gasCounter: { x: -185, z: 19.4, yaw: 0 },
  gasClerk: { x: -185, z: 22.4, yaw: Math.PI },
  gasPumpA: { x: -188, z: 13, yaw: 0 },
  gasPumpB: { x: -182, z: 13, yaw: 0 },
  // --- Starlite Drive-In
  driveInScreen: { x: -196, z: 62, yaw: Math.PI / 2 },
  driveInBooth: { x: -160, z: 62, yaw: -Math.PI / 2 },
  // --- Dustwater
  saloonBartender: { x: -299, z: -20.4, yaw: 0 },
  saloonBar: { x: -299, z: -17.6, yaw: Math.PI },
  saloonPianist: { x: -293.2, z: -16.5, yaw: Math.PI / 2 },
  saloonPorch: { x: -299, z: -5.8, yaw: 0 },
  mercantileKeeper: { x: -331, z: -18.6, yaw: 0 },
  mercantileCounter: { x: -331, z: -15.6, yaw: Math.PI },
  gunsmithKeeper: { x: -331, z: 18.6, yaw: Math.PI },
  gunsmithCounter: { x: -331, z: 15.6, yaw: 0 },
  marshalDesk: { x: -299.4, z: -33, yaw: -Math.PI / 2 },
  marshalVisitor: { x: -302.4, z: -33, yaw: Math.PI / 2 },
  bountyBoard: { x: -308.8, z: -30, yaw: Math.PI / 2 },
  stableBay: { x: -300, z: 14, yaw: 0 },
  galleryStand: { x: -331, z: 26, yaw: 0 },
  duelPlayer: { x: -315, z: 24, yaw: 0 },
  duelRival: { x: -315, z: 42, yaw: Math.PI },
  townBell: { x: -333, z: -34, yaw: 0 },
  // --- Calloway Ranch
  rosa: { x: -408.4, z: 49, yaw: Math.PI / 2 },
  rosaVisitor: { x: -405.6, z: 49, yaw: -Math.PI / 2 },
  ranchDropoff: { x: -404, z: 62, yaw: 0 },
  // --- Hollow Rest
  preacher: { x: -441, z: -189, yaw: 0 },
  preacherVisitor: { x: -441, z: -186.4, yaw: Math.PI },
  chapelDoorOutside: { x: -441, z: -175.5, yaw: Math.PI },
  relicA: { x: -458, z: -152, yaw: 0 },
  relicB: { x: -426, z: -158, yaw: 0 },
  relicC: { x: -463, z: -168, yaw: 0 },
  // --- Scorpion Gulch
  gulchFire: { x: -300, z: -200, yaw: 0 },
  gulchBoss: { x: -300, z: -216, yaw: 0 },
  gulchEntrance: { x: -315, z: -178, yaw: Math.PI },
  // --- Blackwater Field
  pumpA: { x: -275, z: 160, yaw: 0 },
  pumpB: { x: -255, z: 178, yaw: 0 },
  pumpC: { x: -240, z: 158, yaw: 0 },
  flareStack: { x: -262, z: 192, yaw: 0 },
  oilOverlook: { x: -260, z: 140, yaw: 0 },
  // --- Moonfall Henge
  hengeAltar: { x: -450, z: 186, yaw: 0 },
} as const satisfies Record<string, Pose2>;

export type AnchorId = keyof typeof ANCHORS;

/** Shooting-gallery bottles sit on a rail at this line (y = 1.25). */
export const GALLERY = { z: 36, y: 1.25, xs: [-336, -335, -334, -333, -332, -330, -329, -328, -327, -326] } as const;

/** Places an NPC can sit. Pose yaw is the direction the sitter faces. */
export const SEATS: Pose2[] = [
  { x: -303.5, z: -14.1, yaw: 0 },
  { x: -302, z: -12.5, yaw: -Math.PI / 2 },
  { x: -294.5, z: -14.1, yaw: 0 },
  { x: -296, z: -12.5, yaw: Math.PI / 2 },
  { x: -303, z: -6.4, yaw: 0 },
  { x: -295, z: -6.4, yaw: 0 },
  { x: -409, z: 52, yaw: Math.PI / 2 },
];

export interface VehicleSpawn extends Pose2 {
  kind: VehicleKind;
  name: string;
  color: number;
  accent: number;
}

export const VEHICLE_SPAWNS: VehicleSpawn[] = [
  { kind: 'sports', name: 'SOLARA GT', x: 25, z: 5.3, yaw: Math.PI / 2, color: 0xc9b0ae, accent: 0xab0b1a },
  { kind: 'muscle', name: 'DIABLO 440', x: -71, z: 72, yaw: Math.PI / 2, color: 0x0d0505, accent: 0xf1ede7 },
  { kind: 'sports', name: 'NIGHTRUNNER', x: 78.2, z: 84, yaw: Math.PI, color: 0x460e13, accent: 0xeeb9b9 },
  { kind: 'sedan', name: 'CALDERA', x: -40, z: -5.3, yaw: -Math.PI / 2, color: 0x8f6263, accent: 0xd3b9b7 },
  { kind: 'taxi', name: 'VICE CAB', x: 60, z: 5.3, yaw: Math.PI / 2, color: 0xd3b9b7, accent: 0xab0b1a },
  { kind: 'pickup', name: 'MESA HAULER', x: -5.3, z: -62, yaw: Math.PI, color: 0x72151d, accent: 0xd3b9b7 },
  { kind: 'pickup', name: 'MESA HAULER', x: -166, z: -12, yaw: Math.PI / 2, color: 0xaf7d7e, accent: 0xf1ede7 },
  { kind: 'sedan', name: 'CALDERA', x: -175, z: 23, yaw: 0, color: 0x2d0a0d, accent: 0xd3b9b7 },
  { kind: 'pickup', name: 'MESA HAULER', x: -286, z: -6.9, yaw: Math.PI / 2, color: 0x480e13, accent: 0xd3b9b7 },
  { kind: 'buggy', name: 'DUST DEVIL', x: -296, z: 17, yaw: Math.PI, color: 0xe6dfd8, accent: 0xe30016 },
  { kind: 'cruiser', name: 'MARSHAL INTERCEPTOR', x: -302, z: -43, yaw: Math.PI / 2, color: 0x150607, accent: 0xf1ede7 },
  { kind: 'pickup', name: 'CALLOWAY RIG', x: -398, z: 56, yaw: 0, color: 0x8f6263, accent: 0xf1ede7 },
  { kind: 'buggy', name: 'DUST DEVIL', x: -288, z: -190, yaw: 0, color: 0x2d0a0d, accent: 0xe30016 },
  { kind: 'muscle', name: 'DIABLO 440', x: -250, z: 186, yaw: Math.PI / 2, color: 0x72151d, accent: 0x030303 },
  { kind: 'sedan', name: 'CALDERA', x: -170, z: 56, yaw: Math.PI / 2, color: 0xe6dfd8, accent: 0xab0b1a },
];

/** Moon shards: the exploration collectible. Order is stable (save data indexes into it). */
export const SHARDS: Vec2[] = [
  { x: 38.6, z: 38.6 },
  { x: -87.5, z: 62.5 },
  { x: -26.2, z: 62 },
  { x: 118, z: -36 },
  { x: 110, z: 106 },
  { x: 67, z: 71.6 },
  { x: -91.5, z: -91.5 },
  { x: 76, z: -25 },
  { x: -25, z: -42.6 },
  { x: 40, z: -108.5 },
  { x: -180, z: -31 },
  { x: -200.5, z: 62 },
  { x: -290, z: 32 },
  { x: -444.4, z: -190.4 },
  { x: -459, z: 197 },
  { x: -300, z: -219.5 },
  { x: -267, z: 196 },
  { x: -428, z: 71 },
  { x: -221, z: -231 },
  { x: -541, z: 2 },
];

/** Guard posts used by hostile camps. */
export const CAMPS = {
  gulch: [
    { x: -304, z: -196 }, { x: -296, z: -203 }, { x: -308, z: -206 }, { x: -291, z: -196 },
    { x: -300, z: -211 }, { x: -312, z: -188 }, { x: -286, z: -186 }, { x: -306, z: -214 },
  ],
  oil: [
    { x: -271, z: 164 }, { x: -252, z: 174 }, { x: -243, z: 162 }, { x: -260, z: 186 }, { x: -266, z: 150 }, { x: -248, z: 190 },
  ],
} as const satisfies Record<string, Vec2[]>;

/** Spots where ambient townsfolk like to stand around (outside the sidewalk network). */
export const HANGOUTS: Pose2[] = [
  { x: 20, z: 13, yaw: 0.6 }, { x: 31, z: 14.5, yaw: -0.5 }, { x: 14, z: 30, yaw: 1.2 }, { x: 36, z: 31, yaw: -1.4 },
  { x: 90.6, z: -18, yaw: Math.PI / 2 }, { x: 90.6, z: 22, yaw: Math.PI / 2 }, { x: 110.4, z: -50, yaw: Math.PI / 2 }, { x: 110.4, z: 44, yaw: Math.PI / 2 },
  { x: 64, z: 82, yaw: 0.4 }, { x: -23.6, z: 72, yaw: 2.4 },
  { x: -163, z: -17, yaw: 0.2 }, { x: -181, z: 18.6, yaw: -0.4 }, { x: -172, z: 66, yaw: -1.6 }, { x: -166, z: 58, yaw: -1.5 },
  { x: -297, z: -5.4, yaw: 0.3 }, { x: -301, z: -5.6, yaw: -0.3 }, { x: -327, z: -6, yaw: 0.2 }, { x: -309, z: -31, yaw: -1.4 },
  { x: -333, z: 6, yaw: 3.0 }, { x: -309, z: 30, yaw: -1.2 }, { x: -321, z: 28, yaw: 1.3 }, { x: -290, z: 6.2, yaw: 2.8 },
  { x: -300.5, z: -12.6, yaw: 1.2 }, { x: -297.5, z: -16.8, yaw: 3.0 }, { x: -334, z: -13, yaw: 0.8 },
  { x: -414, z: 60, yaw: 0.5 }, { x: -402, z: 66, yaw: -2 },
];

export function inCity(x: number, z: number): boolean {
  return x > -CITY.half - 2 && Math.abs(z) < CITY.half + 2;
}

/** Nearest named place whose radius contains the point, else the broad region. */
export function zoneAt(x: number, z: number): string {
  let best: Place | null = null;
  let bestD = Infinity;
  for (const p of PLACES) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d < p.radius && d / p.radius < bestD) {
      bestD = d / p.radius;
      best = p;
    }
  }
  if (best) return best.name;
  if (inCity(x, z)) return x > 60 ? 'Oceanfront' : 'Vice City';
  return 'The Red Basin';
}

function onSeg(r: RoadSeg, x: number, z: number, pad: number): boolean {
  const minX = Math.min(r.x0, r.x1) - (r.x0 === r.x1 ? r.half + pad : 0);
  const maxX = Math.max(r.x0, r.x1) + (r.x0 === r.x1 ? r.half + pad : 0);
  const minZ = Math.min(r.z0, r.z1) - (r.z0 === r.z1 ? r.half + pad : 0);
  const maxZ = Math.max(r.z0, r.z1) + (r.z0 === r.z1 ? r.half + pad : 0);
  return x >= minX && x <= maxX && z >= minZ && z <= maxZ;
}

/** Road surface under a point, or null when off-road. */
export function roadAt(x: number, z: number, pad = 0): RoadSurface | null {
  if (inCity(x, z) && x < 107) {
    for (const r of CITY.roads) {
      if (Math.abs(x - r) < CITY.roadHalf + pad || Math.abs(z - r) < CITY.roadHalf + pad) return 'asphalt';
    }
    return null;
  }
  let found: RoadSurface | null = null;
  for (const r of DESERT_ROADS) {
    if (!onSeg(r, x, z, pad)) continue;
    if (r.surface === 'asphalt') return 'asphalt';
    found = 'dirt';
  }
  return found;
}

export function nearButte(x: number, z: number, pad = 0): boolean {
  for (const b of BUTTES) if (Math.hypot(x - b.x, z - b.z) < b.r + pad) return true;
  return false;
}

export function interiorAt(x: number, z: number): Interior | null {
  for (const i of INTERIORS) if (x > i.minX && x < i.maxX && z > i.minZ && z < i.maxZ) return i;
  return null;
}

/** What the ground is made of under a point (footsteps, tyre grip, dust). */
export function surfaceAt(x: number, z: number): SurfaceKind {
  if (interiorAt(x, z)) return 'wood';
  if (inCity(x, z)) {
    if (x >= 113) return 'sand';
    if (Math.abs(x - 25) < 15 && Math.abs(z - 25) < 15) return 'plaza';
    return 'asphalt';
  }
  const road = roadAt(x, z);
  if (road === 'asphalt') return 'asphalt';
  if (road === 'dirt') return 'dirt';
  if (x > -311 && x < -289 && z > -8.2 && z < -5) return 'wood';
  return 'sand';
}
