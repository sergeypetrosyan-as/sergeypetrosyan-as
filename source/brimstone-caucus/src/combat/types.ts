import type * as THREE from 'three';
import type { Arena } from '../arenas/types.ts';
import type { AudioEngine, SfxName } from '../audio/types.ts';
import type { CameraRig } from '../render/camera.ts';
import type { Renderer } from '../render/renderer.ts';
import type { Vfx } from '../render/vfx.ts';
import type { Fighter } from './fighter.ts';

export type Action = 'light' | 'heavy' | 'special' | 'grab' | 'dodge' | 'ult';
export const ACTIONS: readonly Action[] = ['light', 'heavy', 'special', 'grab', 'dodge', 'ult'];

/** One tick of intent from a player or the AI. Movement is a world-space direction. */
export interface Intent {
  x: number; z: number;
  block: boolean;
  /** Actions pressed this tick. */
  press: Action[];
}
export const NO_INTENT: Intent = { x: 0, z: 0, block: false, press: [] };

/** What a blow does when it lands. Melee moves and special effects both reduce to this. */
export interface HitSpec {
  damage: number;
  hitstun: number;
  blockstun: number;
  push: number;
  launch?: number;
  knockdown?: boolean;
  unblockable?: boolean;
  heavy?: boolean;
  grab?: boolean;
  /** Projectiles can be parried without stunning their thrower. */
  projectile?: boolean;
  color?: number;
  sfx?: SfxName;
}

export type HitResult = 'miss' | 'hit' | 'block' | 'parry';

export interface Entity {
  /** Advances one tick; return false to be removed. */
  update(world: World): boolean;
  dispose(): void;
}

/** Everything combat code may touch. Implemented by the match. */
export interface World {
  readonly fighters: readonly [Fighter, Fighter];
  readonly vfx: Vfx;
  readonly audio: AudioEngine;
  readonly arena: Arena;
  readonly cam: CameraRig;
  readonly renderer: Renderer;
  /** Parent for effect meshes. */
  readonly stage: THREE.Group;
  /** Ticks since the match started. */
  readonly tick: number;
  other(f: Fighter): Fighter;
  hit(att: Fighter, def: Fighter, spec: HitSpec, at?: THREE.Vector3): HitResult;
  spawn(e: Entity): void;
  hitstop(frames: number): void;
  slowmo(scale: number, seconds: number): void;
  /** The super freeze: a brief cut-in on the fighter with their ultimate's name. */
  superFlash(f: Fighter): void;
  pan(x: number): number;
}
