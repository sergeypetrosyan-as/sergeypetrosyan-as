import type { QualityLevel, VehicleKind } from './Types';

export type { QualityLevel };

export interface QualityPreset {
  /** Upper bound for renderer pixel ratio (also capped by devicePixelRatio). */
  maxPixelRatio: number;
  bloom: boolean;
  shadows: boolean;
  shadowMap: number;
  grain: boolean;
  godRays: boolean;
  maxParticles: number;
  cityTraffic: number;
  desertTraffic: number;
  /** Ambient townsfolk kept alive around the player. */
  crowd: number;
  /** Real point lights re-assigned to the nearest lamps. */
  poolLights: number;
  rainDrops: number;
  antialias: boolean;
}

export const QUALITY_PRESETS: Record<QualityLevel, QualityPreset> = {
  low: { maxPixelRatio: 0.75, bloom: false, shadows: false, shadowMap: 1024, grain: false, godRays: false, maxParticles: 220, cityTraffic: 3, desertTraffic: 2, crowd: 10, poolLights: 0, rainDrops: 500, antialias: false },
  medium: { maxPixelRatio: 1, bloom: true, shadows: false, shadowMap: 1024, grain: true, godRays: false, maxParticles: 420, cityTraffic: 5, desertTraffic: 3, crowd: 16, poolLights: 3, rainDrops: 1100, antialias: false },
  high: { maxPixelRatio: 1.25, bloom: true, shadows: true, shadowMap: 2048, grain: true, godRays: true, maxParticles: 700, cityTraffic: 7, desertTraffic: 4, crowd: 22, poolLights: 5, rainDrops: 1800, antialias: false },
  ultra: { maxPixelRatio: 2, bloom: true, shadows: true, shadowMap: 4096, grain: true, godRays: true, maxParticles: 900, cityTraffic: 8, desertTraffic: 5, crowd: 28, poolLights: 7, rainDrops: 2600, antialias: true },
};

/** Fixed simulation rate; frames are split into equal sub-steps no longer than this. */
export const SIM_STEP = 1 / 60;
export const MAX_FRAME_DT = 0.1;

export const PLAYER = {
  radius: 0.42,
  height: 1.8,
  crouchHeight: 1.25,
  walkSpeed: 4.4,
  runSpeed: 7.6,
  aimSpeed: 3,
  crouchSpeed: 2.3,
  accel: 22,
  decel: 26,
  airControl: 0.3,
  /** Radians per second the body can turn toward its travel direction. */
  turnRate: 11,
  jumpVelocity: 7.4,
  gravity: 22,
  coyoteTime: 0.1,
  jumpBuffer: 0.12,
  maxHealth: 100,
  maxArmor: 100,
  stepHeight: 0.45,
  stamina: 100,
  sprintDrain: 13,
  staminaRegen: 24,
  staminaDelay: 0.7,
  rollTime: 0.55,
  rollSpeed: 8.6,
  rollCost: 22,
  rollDodge: 0.32,
  /** Health regenerates to this fraction after a quiet spell. */
  regenFloor: 0.35,
  regenDelay: 6,
  regenRate: 5,
  punchDamage: 28,
  punchReach: 1.9,
};

export interface VehicleSpec {
  maxSpeed: number;
  reverseSpeed: number;
  accel: number;
  brake: number;
  /** Lateral grip on asphalt (1/s). */
  grip: number;
  /** Grip while the handbrake is held. */
  driftGrip: number;
  maxSteer: number;
  /** 0..1: how much grip and power survive off-road. */
  offroad: number;
  /** Relative mass for car-to-car shoves. */
  mass: number;
  health: number;
  /** Camera distance behind the car. */
  camDistance: number;
}

export const VEHICLE_SPECS: Record<VehicleKind, VehicleSpec> = {
  sports: { maxSpeed: 42, reverseSpeed: 11, accel: 19, brake: 34, grip: 9.5, driftGrip: 1.6, maxSteer: 0.56, offroad: 0.35, mass: 1, health: 100, camDistance: 7.4 },
  muscle: { maxSpeed: 39, reverseSpeed: 10, accel: 21, brake: 28, grip: 6.4, driftGrip: 1.1, maxSteer: 0.52, offroad: 0.45, mass: 1.3, health: 130, camDistance: 7.8 },
  sedan: { maxSpeed: 31, reverseSpeed: 9, accel: 12, brake: 28, grip: 8, driftGrip: 2.2, maxSteer: 0.54, offroad: 0.5, mass: 1.15, health: 110, camDistance: 7.6 },
  taxi: { maxSpeed: 32, reverseSpeed: 9, accel: 13, brake: 29, grip: 8.2, driftGrip: 2.2, maxSteer: 0.56, offroad: 0.5, mass: 1.15, health: 120, camDistance: 7.6 },
  pickup: { maxSpeed: 30, reverseSpeed: 10, accel: 13, brake: 26, grip: 7.2, driftGrip: 2.4, maxSteer: 0.5, offroad: 0.85, mass: 1.7, health: 170, camDistance: 8.4 },
  buggy: { maxSpeed: 34, reverseSpeed: 12, accel: 18, brake: 30, grip: 8.6, driftGrip: 2, maxSteer: 0.66, offroad: 1, mass: 0.7, health: 75, camDistance: 6.6 },
  cruiser: { maxSpeed: 38, reverseSpeed: 11, accel: 17, brake: 34, grip: 9, driftGrip: 1.9, maxSteer: 0.56, offroad: 0.55, mass: 1.3, health: 150, camDistance: 7.6 },
};

export const VEHICLE = {
  drag: 0.32,
  rolling: 2.2,
  enterDistance: 3,
  /** Above this forward speed (m/s) the player cannot step out. */
  exitSpeed: 9,
};

export const ARENA = {
  totalWaves: 6,
  comboWindow: 3.2,
  maxCombo: 6,
};

export const CLOCK = {
  /** Real seconds per in-game hour. */
  hourSeconds: 60,
  startHour: 18.4,
};

/**
 * 19_mystical-western palette (design/19_mystical-western/palette.mjs): the five
 * Actual Solutions brand colours and their derived tints, plus gameplay roles.
 * Player = bone (moonlight), hostile = brand red, collectible = rose.
 */
export const PALETTE = {
  red: 0xe30016,
  wine: 0x72151d,
  bone: 0xf1ede7,
  ink: 0x030303,
  white: 0xffffff,
  night: 0x150607,
  dusk: 0x320b0e,
  mesa: 0x480e13,
  ember: 0xab0b1a,
  rose: 0xe96b74,
  blush: 0xeeb9b9,
  tan: 0xd3b9b7,
  saddle: 0xaf7d7e,
  umber: 0x2d0a0d,
  smoke: 0x6e6c6a,
  ash: 0xa5a29e,
  // roles
  player: 0xf1ede7,
  hostile: 0xe30016,
  collectible: 0xe96b74,
} as const;
