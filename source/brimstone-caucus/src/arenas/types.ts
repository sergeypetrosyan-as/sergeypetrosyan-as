import type * as THREE from 'three';

export type ArenaId = 'saloon' | 'mesa' | 'chapel' | 'depot';
export const ARENA_IDS: readonly ArenaId[] = ['saloon', 'mesa', 'chapel', 'depot'];

/** Look settings the renderer applies while this arena is on screen. */
export interface ArenaLook {
  exposure: number;
  bloomStrength: number;
  bloomThreshold: number;
  bloomRadius: number;
  /** Multiplied into the final image (colour grade). */
  tint: THREE.Color;
  /** 0..1 vignette strength. */
  vignette: number;
}

export interface Arena {
  readonly id: ArenaId;
  /** Everything the arena owns: geometry, lights, ambient particles. */
  readonly group: THREE.Group;
  /** Radius of the fighting circle centred on the origin; fighters are clamped inside it. */
  readonly radius: number;
  readonly background: THREE.Color | THREE.Texture;
  readonly fog: THREE.FogExp2;
  /** The one shadow-casting light. The game moves `keyLight.target` to the fight's midpoint. */
  readonly keyLight: THREE.DirectionalLight;
  readonly look: ArenaLook;
  /** Per-frame ambient animation (flames, dust, swinging lamps, weather). `focus` is the fight's midpoint. */
  update(dt: number, time: number, focus: THREE.Vector3): void;
  /** A heavy blow landed at `pos` (power 0..1): rattle whatever is nearby, kick up dust. */
  impact(pos: THREE.Vector3, power: number): void;
  dispose(): void;
}
