/** The lines of a hull: where the deck, the keel and the planking are at any point along her. */
import { clamp, smooth } from '../sim/math.ts';
import { hullWidth } from '../sim/ships.ts';
import type { ShipSpec } from '../sim/ships.ts';

/** Height of the main deck's edge at position u, before castles. */
export const sheer = (spec: ShipSpec, u: number): number => spec.free + Math.max(0, u - 0.25) * spec.free * 0.9 + Math.max(0, -u - 0.25) * spec.free * 0.3;
export const castleAt = (spec: ShipSpec, u: number): number => (u < -0.24 ? spec.castle : 0);
export const keelY = (spec: ShipSpec, u: number): number => -spec.draft * (1 - smooth(0.3, 0.52, u) * 0.75 - smooth(-0.35, -0.52, u) * 0.35);
/** The deck a hand stands on at position u. */
export const deckAt = (spec: ShipSpec, u: number): number => sheer(spec, u) + castleAt(spec, u);

/** Outboard half-breadth at position u and height y. */
export function breadth(spec: ShipSpec, u: number, y: number): number {
  const top = sheer(spec, u) + castleAt(spec, u) + 0.95;
  const keel = keelY(spec, u);
  let shape: number;
  if (y < 0) shape = 0.1 + 0.83 * Math.pow(clamp((y - keel) / -keel, 0, 1), 0.42);
  else if (y < spec.free * 0.55) shape = 0.93 + 0.07 * (y / (spec.free * 0.55));
  else shape = 1 - 0.13 * clamp((y - spec.free * 0.55) / Math.max(1, top - spec.free * 0.55), 0, 1);
  return (spec.beam / 2) * hullWidth(u) * shape;
}
