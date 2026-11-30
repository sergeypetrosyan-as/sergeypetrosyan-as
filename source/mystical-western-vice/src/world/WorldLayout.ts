import * as THREE from 'three';

/** A place a pooled point light may be assigned to when the camera is near. */
export interface LightSpot {
  x: number;
  y: number;
  z: number;
  color: number;
  intensity: number;
  distance: number;
  /** Fades out in daylight (street and sign lighting). Interior lamps leave this false. */
  nightOnly?: boolean;
  /** 0..1 flicker amount (campfires, lanterns). */
  flicker?: number;
}

export interface SignAnim {
  material: THREE.MeshBasicMaterial;
  base: THREE.Color;
  mode: 'steady' | 'flicker' | 'pulse' | 'chase';
  seed: number;
}

/** Unlit glowing surfaces (lamp heads, light pools, lit windows) that dim by day. */
export interface NightGlow {
  material: THREE.MeshBasicMaterial;
  base: THREE.Color;
  /** Multiplier applied at full daylight (0 = off by day). */
  day: number;
}

export type EmitterKind = 'steam' | 'smoke' | 'fire' | 'embers' | 'dust';

export interface Emitter {
  kind: EmitterKind;
  x: number;
  y: number;
  z: number;
  /** Relative size / rate, 1 = campfire sized. */
  scale: number;
}

export interface RailCrossing {
  x: number;
  z: number;
  /** Two alternating warning lamps. */
  lamps: [THREE.MeshBasicMaterial, THREE.MeshBasicMaterial];
}

/** Footprint drawn on the map screen and minimap. */
export interface MapBlock {
  x: number;
  z: number;
  w: number;
  d: number;
  kind: 'building' | 'interior' | 'rock' | 'structure';
}

/** Everything the generators hand to the runtime besides meshes and collision. */
export interface WorldLayout {
  playerStart: THREE.Vector3;
  playerStartYaw: number;
  lightSpots: LightSpot[];
  signs: SignAnim[];
  blinkers: THREE.MeshBasicMaterial[];
  nightGlows: NightGlow[];
  emitters: Emitter[];
  crossings: RailCrossing[];
  mapBlocks: MapBlock[];
}

export function createLayout(): WorldLayout {
  return {
    playerStart: new THREE.Vector3(25, 0, 15.5),
    playerStartYaw: 0,
    lightSpots: [],
    signs: [],
    blinkers: [],
    nightGlows: [],
    emitters: [],
    crossings: [],
    mapBlocks: [],
  };
}
