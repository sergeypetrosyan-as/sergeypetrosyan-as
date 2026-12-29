/** Hull and rig specifications. Lengths in metres, speeds in m/s. Also drives the ship models. */
export type ShipClass = 'sloop' | 'brigantine' | 'merchant' | 'frigate' | 'galleon' | 'warship';

export interface MastSpec {
  /** Position along the hull, -0.5 stern .. 0.5 bow. */
  at: number;
  height: number;
  /** Square sails stacked on this mast; 0 means a fore-and-aft rig. */
  squares: number;
}

export interface ShipSpec {
  id: ShipClass;
  length: number;
  beam: number;
  /** Deck height above the waterline. */
  free: number;
  draft: number;
  hull: number;
  speed: number;
  /** Seconds to reach most of top speed. */
  inertia: number;
  /** Peak turn rate, rad/s. */
  turn: number;
  /** Guns on one broadside. */
  guns: number;
  reload: number;
  crew: number;
  cargo: number;
  price: number;
  masts: readonly MastSpec[];
  /** Raised stern structure height. */
  castle: number;
}

export const SHIPS: Readonly<Record<ShipClass, ShipSpec>> = {
  sloop: {
    id: 'sloop', length: 22, beam: 6.6, free: 2.1, draft: 2.1, hull: 420, speed: 13.5, inertia: 6, turn: 0.36,
    guns: 4, reload: 6, crew: 30, cargo: 140, price: 0, castle: 1.1,
    masts: [{ at: 0.04, height: 23, squares: 0 }],
  },
  brigantine: {
    id: 'brigantine', length: 30, beam: 8.4, free: 2.6, draft: 2.7, hull: 720, speed: 13, inertia: 9, turn: 0.28,
    guns: 7, reload: 7, crew: 60, cargo: 200, price: 2400, castle: 1.7,
    masts: [{ at: 0.17, height: 27, squares: 3 }, { at: -0.19, height: 29, squares: 0 }],
  },
  merchant: {
    id: 'merchant', length: 32, beam: 10, free: 3.2, draft: 3.3, hull: 760, speed: 9, inertia: 14, turn: 0.18,
    guns: 3, reload: 10, crew: 32, cargo: 420, price: 3000, castle: 2.6,
    masts: [{ at: 0.21, height: 24, squares: 2 }, { at: -0.05, height: 27, squares: 2 }, { at: -0.31, height: 18, squares: 0 }],
  },
  frigate: {
    id: 'frigate', length: 42, beam: 11, free: 3.5, draft: 3.6, hull: 1300, speed: 14, inertia: 13, turn: 0.22,
    guns: 13, reload: 8, crew: 140, cargo: 320, price: 7500, castle: 1.9,
    masts: [{ at: 0.26, height: 34, squares: 3 }, { at: 0.0, height: 39, squares: 3 }, { at: -0.27, height: 29, squares: 2 }],
  },
  galleon: {
    id: 'galleon', length: 48, beam: 13.6, free: 4.4, draft: 4.2, hull: 2100, speed: 10.5, inertia: 18, turn: 0.15,
    guns: 16, reload: 10, crew: 190, cargo: 500, price: 14000, castle: 4.2,
    masts: [{ at: 0.27, height: 35, squares: 3 }, { at: 0.02, height: 42, squares: 3 }, { at: -0.26, height: 30, squares: 2 }],
  },
  warship: {
    id: 'warship', length: 58, beam: 15.4, free: 5.4, draft: 5, hull: 3200, speed: 11.5, inertia: 22, turn: 0.13,
    guns: 22, reload: 11, crew: 320, cargo: 480, price: 28000, castle: 3,
    masts: [{ at: 0.27, height: 43, squares: 4 }, { at: 0.02, height: 50, squares: 4 }, { at: -0.26, height: 37, squares: 3 }],
  },
};

export const SHIP_ORDER: readonly ShipClass[] = ['sloop', 'brigantine', 'merchant', 'frigate', 'galleon', 'warship'];

/** Half-breadth of the deck at position u (-0.5 stern .. 0.5 bow), as a fraction of half the beam. */
export function hullWidth(u: number): number {
  if (u >= 0.5 || u <= -0.5) return u >= 0.5 ? 0.02 : 0.62;
  if (u > 0.12) {
    const t = (u - 0.12) / 0.38;
    return Math.max(0.02, Math.pow(Math.max(0, 1 - Math.pow(t, 2.1)), 0.62));
  }
  if (u < -0.2) {
    const t = (-0.2 - u) / 0.3;
    return 1 - 0.38 * t * t;
  }
  return 1;
}
