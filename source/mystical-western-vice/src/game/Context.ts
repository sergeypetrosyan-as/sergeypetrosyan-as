import type * as THREE from 'three';
import type { AudioManager } from '../audio/AudioManager';
import type { ParticleSystem } from '../effects/ParticleSystem';
import type { VisualEffects } from '../effects/VisualEffects';
import type { Hostiles } from '../enemies/Hostiles';
import type { MissionSystem } from '../missions/MissionSystem';
import type { NpcSystem } from '../npc/NpcSystem';
import type { Enemy } from '../enemies/Enemy';
import type { PlayerCombat, ShotTarget } from '../player/PlayerCombat';
import type { PlayerController } from '../player/PlayerController';
import type { ThirdPersonCamera } from '../player/ThirdPersonCamera';
import type { DialogueView, EndStats, HudApi, MenusApi } from '../ui/UiApi';
import type { Fleet } from '../vehicles/Fleet';
import type { TrafficSystem } from '../vehicles/TrafficSystem';
import type { Explosives } from '../weapons/Explosives';
import type { ProjectileSystem } from '../weapons/ProjectileSystem';
import type { CollisionWorld } from '../world/CollisionWorld';
import type { Environment } from '../world/Environment';
import type { Props } from '../world/Props';
import type { Train } from '../world/Train';
import type { World } from '../world/World';
import type { Director } from './Director';
import type { Input } from './Input';
import type { Interactions } from './Interactions';
import type { Pickups } from './Pickups';
import type { Vec2 } from './Types';
import type { Progress } from './Progress';
import type { ShopId } from './Shops';
import type { Wanted } from './Wanted';

/**
 * The shared handle systems use to reach each other. The orchestrator builds
 * every subsystem, puts them here, and passes this around — so no system needs
 * to know how the others were constructed, and none of them owns the game.
 */
export interface Ctx {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  world: World;
  env: Environment;
  collision: CollisionWorld;
  input: Input;
  cam: ThirdPersonCamera;
  player: PlayerController;
  combat: PlayerCombat;
  fleet: Fleet;
  traffic: TrafficSystem;
  train: Train;
  npcs: NpcSystem;
  hostiles: Hostiles;
  wanted: Wanted;
  bolts: ProjectileSystem;
  fx: VisualEffects;
  particles: ParticleSystem;
  pickups: Pickups;
  explosives: Explosives;
  props: Props;
  audio: AudioManager;
  hud: HudApi;
  menus: MenusApi;
  progress: Progress;
  missions: MissionSystem;
  director: Director;
  interactions: Interactions;
  /** Seconds of simulated play. */
  time: number;
  /** Map waypoint set by the player, if any. */
  waypoint: Vec2 | null;
  /** Seconds of double damage left. */
  boost: number;
  /** Mission-owned things bullets can hit (a fleeing truck, a duel rival…). */
  extraTargets: ShotTarget[];
  /** Hooks missions attach for the duration of a step. */
  listeners: {
    kill: Set<(enemy: Enemy, head: boolean, roadkill: boolean) => void>;
    shot: Set<() => void>;
  };

  // --- services provided by the orchestrator
  addCash(amount: number, label?: string): void;
  /** A loud event: townsfolk flee, guards wake, drivers bolt. */
  noise(x: number, z: number, radius: number): void;
  /** Reports a crime at a point; the wanted system decides whether anyone saw it. */
  crime(points: number, x: number, z: number): void;
  damagePlayer(amount: number, fromX: number, fromZ: number): void;
  /** Moves the player (out of any vehicle) and snaps the camera behind them. */
  teleport(x: number, z: number, yaw: number): void;
  openShop(id: ShopId): void;
  /** Shows a choice dialogue; the world keeps running but the player stands still until they answer. */
  dialogue(view: DialogueView | (() => DialogueView), onChoice: (id: string) => void): void;
  /** Speak to a named character: mission hand-ins, job offers, shops, small talk. */
  talk(castId: string): void;
  /** Hides the HUD, shows letterbox bars and freezes player input. */
  cinematic(on: boolean): void;
  save(reason: string): boolean;
  /** Runs the screen through black while `midpoint` executes at full fade. */
  fadeThrough(midpoint: () => void, seconds?: number): void;
  refreshLoadout(): void;
  /** Clears the desert circuit of traffic (scripted chases) or restores it. */
  setDesertTraffic(on: boolean): void;
  /** Ends an arena run: records it and shows the results screen. */
  arenaResults(stats: Omit<EndStats, 'newBest'>): void;
}
