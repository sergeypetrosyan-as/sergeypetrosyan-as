/** Saved voyage and settings. Storage may be unavailable; the game runs without it. */
import { newProfile } from './sim/economy.ts';
import { SHIPS } from './sim/ships.ts';
import type { ShipClass } from './sim/ships.ts';
import type { Profile, TreasureMap } from './sim/types.ts';
import { ISLANDS } from './sim/world.ts';
import { QUALITY } from './render/renderer.ts';
import type { Quality } from './render/renderer.ts';

const SAVE = 'saltcrown:save:v1';
const SETTINGS = 'saltcrown:settings:v1';

export interface Voyage {
  profile: Profile;
  x: number;
  z: number;
  heading: number;
  hour: number;
}

export interface Settings {
  quality: Quality;
  volume: number;
  sensitivity: number;
  shake: boolean;
  stats: boolean;
}

function read<T>(key: string): Partial<T> | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Partial<T>) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode or full */
  }
}

/** Integrated graphics start on Medium; the player can raise it in Settings. */
function strongGpu(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  const info = gl?.getExtension('WEBGL_debug_renderer_info');
  const name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return /nvidia|geforce|rtx|radeon rx|apple m\d/i.test(name);
}

export function defaultSettings(): Settings {
  const touch = matchMedia('(pointer: coarse)').matches;
  return {
    quality: touch ? 'low' : strongGpu() ? 'high' : 'medium',
    volume: 0.8,
    sensitivity: 1,
    shake: !matchMedia('(prefers-reduced-motion: reduce)').matches,
    stats: false,
  };
}

type Loose = Record<string, unknown>;

/** A finite number, or the default: a hand-edited or damaged entry must not stop the boot. */
const num = (v: unknown, fallback: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);

/** `base` with every number the saved object holds under the same key. */
function numbers<T extends object>(base: T, saved: unknown): T {
  const from = (saved && typeof saved === 'object' ? saved : {}) as Loose;
  return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, typeof v === 'number' ? num(from[k], v) : v])) as T;
}

const strings = (v: unknown, fallback: string[]): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : fallback);

export function loadSettings(): Settings {
  const base = defaultSettings();
  const s = read<Settings>(SETTINGS) ?? {};
  return {
    quality: s.quality && Object.hasOwn(QUALITY, s.quality) ? s.quality : base.quality,
    volume: num(s.volume, base.volume),
    sensitivity: num(s.sensitivity, base.sensitivity),
    shake: typeof s.shake === 'boolean' ? s.shake : base.shake,
    stats: typeof s.stats === 'boolean' ? s.stats : base.stats,
  };
}
export const saveSettings = (s: Settings): void => write(SETTINGS, s);

export function loadVoyage(): Voyage | null {
  const v = read<Voyage>(SAVE);
  if (!v?.profile || typeof v.profile !== 'object') return null;
  const base = newProfile();
  const p = v.profile;
  const known = (c: unknown): c is ShipClass => typeof c === 'string' && Object.hasOwn(SHIPS, c);
  const owned = Array.isArray(p.owned) ? p.owned.filter(known) : base.owned;
  const ship = known(p.ship) ? p.ship : base.ship;
  const isMap = (m: Partial<TreasureMap> | null): boolean =>
    !!m && typeof m.islandId === 'string' && ISLANDS.some((i) => i.id === m.islandId) && [m.x, m.z, m.gold].every(Number.isFinite);
  return {
    x: num(v.x, 60),
    z: num(v.z, 0),
    heading: num(v.heading, 1.5),
    hour: num(v.hour, 16),
    profile: {
      ...numbers(base, p),
      ship,
      owned: owned.includes(ship) ? owned : [...owned, ship],
      upgrades: numbers(base.upgrades, p.upgrades),
      ammo: numbers(base.ammo, p.ammo),
      reputation: numbers(base.reputation, p.reputation),
      quest: numbers(base.quest, p.quest),
      maps: Array.isArray(p.maps) ? p.maps.filter(isMap) : base.maps,
      discovered: strings(p.discovered, base.discovered),
      silenced: strings(p.silenced, base.silenced),
    },
  };
}

export const saveVoyage = (v: Voyage): void => write(SAVE, v);
