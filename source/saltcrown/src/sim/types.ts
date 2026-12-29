/** Plain data for one running voyage. Everything the renderer, audio and UI read. */
import type { Rng } from './math.ts';
import type { ShipClass } from './ships.ts';
import type { WaveParams } from './waves.ts';

export type Faction = 'player' | 'crown' | 'ledger' | 'choir';
export type Ammo = 'round' | 'chain' | 'grape' | 'shell';
export const AMMO: readonly Ammo[] = ['round', 'chain', 'grape', 'shell'];
export type Side = 'port' | 'starboard';
export type Upgrade = 'hull' | 'sails' | 'guns' | 'reload' | 'rudder' | 'pumps';
export const UPGRADES: readonly Upgrade[] = ['hull', 'sails', 'guns', 'reload', 'rudder', 'pumps'];
export type AiMode = 'patrol' | 'engage' | 'flee' | 'board' | 'trade';
export type WeatherId = 'clear' | 'cloudy' | 'fog' | 'rain' | 'storm' | 'thunder';

export interface Fire {
  /** Position along the hull, -0.5..0.5. */
  at: number;
  heat: number;
}

export interface Controls {
  /** -1 port .. 1 starboard. */
  helm: number;
  /** 0 furled, 1 reefed, 2 battle sail, 3 full. */
  sail: number;
  anchor: boolean;
  /** Yard angle chosen by hand; null lets the crew trim. */
  trim: number | null;
}

export interface Ship {
  id: number;
  cls: ShipClass;
  faction: Faction;
  name: string;
  x: number;
  z: number;
  heading: number;
  vx: number;
  vz: number;
  yawRate: number;
  rudder: number;
  y: number;
  vy: number;
  pitch: number;
  pitchRate: number;
  roll: number;
  rollRate: number;
  /** Yard angle relative to the hull. */
  yard: number;
  trimEfficiency: number;
  sailSet: number;
  controls: Controls;
  hp: number;
  maxHp: number;
  sails: number;
  /** Health of each mast, 1 sound .. 0 fallen. */
  masts: number[];
  rudderHp: number;
  gunsLost: number;
  crew: number;
  maxCrew: number;
  water: number;
  leaks: number;
  fires: Fire[];
  reload: Record<Side, number>;
  /** Seconds since the last broadside, for recoil. */
  recoil: Record<Side, number>;
  sinking: number;
  sunk: boolean;
  captured: boolean;
  /** Set once the player has harmed this ship; only then does its loss count for them. */
  byPlayer: boolean;
  boarding: number | null;
  aground: boolean;
  ai: { mode: AiMode; hostile: boolean; goalX: number; goalZ: number; flank: number; think: number; fleet: number };
}

export interface Ball {
  id: number;
  ammo: Ammo;
  owner: number;
  faction: Faction;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  damage: number;
  hitSails: number[];
}

export interface Fort {
  id: string;
  x: number;
  y: number;
  z: number;
  guns: number;
  hp: number;
  maxHp: number;
  reload: number;
}

export interface Loot {
  id: number;
  x: number;
  z: number;
  gold: number;
  timber: number;
  round: number;
  life: number;
}

export type EventKind =
  | 'fire' | 'splash' | 'hitHull' | 'hitMast' | 'mastFall' | 'hitSail' | 'hitRudder' | 'hitGun' | 'hitLand'
  | 'explode' | 'ignite' | 'sink' | 'collide' | 'aground' | 'thunder' | 'loot' | 'dig' | 'boardStart' | 'boardEnd'
  | 'empty' | 'message' | 'fortDown';

export interface SimEvent {
  kind: EventKind;
  x: number;
  y: number;
  z: number;
  size: number;
  ship: number;
  /** i18n key and parameters for messages shown to the player. */
  key?: string;
  params?: Record<string, string | number>;
}

export interface Weather {
  id: WeatherId;
  /** Where the wind blows toward, radians. */
  windHeading: number;
  windSpeed: number;
  sea: number;
  cloud: number;
  fog: number;
  rain: number;
  lightning: number;
}

export interface Quest {
  step: number;
  /** Progress within the current step. */
  count: number;
}

export interface TreasureMap {
  islandId: string;
  x: number;
  z: number;
  gold: number;
}

/** Everything kept between sessions. */
export interface Profile {
  gold: number;
  ship: ShipClass;
  owned: ShipClass[];
  upgrades: Record<Upgrade, number>;
  ammo: Record<Ammo, number>;
  timber: number;
  rum: number;
  crew: number;
  morale: number;
  xp: number;
  reputation: { crown: number; ledger: number; choir: number };
  quest: Quest;
  maps: TreasureMap[];
  discovered: string[];
  silenced: string[];
  sunk: number;
  hp: number;
  day: number;
}

export interface Boarding {
  target: number;
  ours: number;
  theirs: number;
  timer: number;
  order: 'charge' | 'volley' | 'hold';
}

export interface Shot {
  delay: number;
  ship: number;
  side: Side;
  gun: number;
  ammo: Ammo;
  tx: number;
  ty: number;
  tz: number;
}

export interface Game {
  rng: Rng;
  time: number;
  /** Hour of day, 0..24. */
  hour: number;
  weather: Weather;
  forecast: WeatherId;
  forecastIn: number;
  waves: WaveParams[];
  waveSea: number;
  ships: Ship[];
  player: Ship;
  profile: Profile;
  balls: Ball[];
  pending: Shot[];
  forts: Fort[];
  loot: Loot[];
  events: SimEvent[];
  boarding: Boarding | null;
  digging: { map: TreasureMap; progress: number } | null;
  nextId: number;
  spawnIn: number;
  strikeIn: number;
  over: 'sunk' | 'won' | null;
}
