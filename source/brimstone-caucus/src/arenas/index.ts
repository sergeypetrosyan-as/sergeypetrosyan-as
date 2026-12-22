import type { Arena, ArenaId } from './types.ts';
import { clearNoiseCache } from './kit.ts';
import { createSaloon } from './saloon.ts';
import { createMesa } from './mesa.ts';
import { createChapel } from './chapel.ts';
import { createDepot } from './depot.ts';

export type { Arena, ArenaId, ArenaLook } from './types.ts';
export { ARENA_IDS } from './types.ts';

const BUILDERS: Record<ArenaId, () => Arena> = {
  saloon: createSaloon,
  mesa: createMesa,
  chapel: createChapel,
  depot: createDepot,
};

/** Build a fully procedural arena. Call `dispose()` on it before building the next one. */
export function createArena(id: ArenaId): Arena {
  const arena = BUILDERS[id]();
  clearNoiseCache();
  return arena;
}
