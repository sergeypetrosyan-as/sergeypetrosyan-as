import type { CoatKind, HatKind, Outfit, QualityLevel, WeaponId, WeatherKind } from './Types';

/**
 * localStorage access that never throws: private windows, blocked storage and
 * corrupted payloads all degrade to defaults. Everything read back is validated.
 */
const SETTINGS_KEY = 'mystical-western-vice.settings.v2';
const RECORDS_KEY = 'mystical-western-vice.records.v1';
const SAVE_KEY = 'mystical-western-vice.save.v1';

function safeRead(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}

function safeWrite(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function num(v: unknown, min: number, max: number, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}

function bool(v: unknown, fallback: boolean): boolean {
  return typeof v === 'boolean' ? v : fallback;
}

function oneOf<T extends string>(v: unknown, options: readonly T[], fallback: T): T {
  return typeof v === 'string' && (options as readonly string[]).includes(v) ? (v as T) : fallback;
}

function strings(v: unknown, max: number): string[] {
  return Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string' && s.length < 64).slice(0, max) : [];
}

// ------------------------------------------------------------------ settings
export interface Settings {
  sensitivity: number;
  invertY: boolean;
  musicVolume: number;
  sfxVolume: number;
  ambienceVolume: number;
  muted: boolean;
  quality: QualityLevel;
  /** Field of view on foot, degrees. */
  fov: number;
  reducedShake: boolean;
  highContrast: boolean;
  subtitles: boolean;
  showFps: boolean;
}

export const QUALITY_LEVELS: readonly QualityLevel[] = ['low', 'medium', 'high', 'ultra'];

export const DEFAULT_SETTINGS: Settings = {
  sensitivity: 1,
  invertY: false,
  musicVolume: 0.5,
  sfxVolume: 0.8,
  ambienceVolume: 0.7,
  muted: false,
  quality: 'medium',
  fov: 70,
  reducedShake: false,
  highContrast: false,
  subtitles: true,
  showFps: false,
};

export function loadSettings(): Settings {
  const data = safeRead(SETTINGS_KEY);
  if (!isObj(data)) return { ...DEFAULT_SETTINGS };
  const d = DEFAULT_SETTINGS;
  return {
    sensitivity: num(data.sensitivity, 0.2, 3, d.sensitivity),
    invertY: bool(data.invertY, d.invertY),
    musicVolume: num(data.musicVolume, 0, 1, d.musicVolume),
    sfxVolume: num(data.sfxVolume, 0, 1, d.sfxVolume),
    ambienceVolume: num(data.ambienceVolume, 0, 1, d.ambienceVolume),
    muted: bool(data.muted, d.muted),
    quality: oneOf(data.quality, QUALITY_LEVELS, d.quality),
    fov: num(data.fov, 55, 90, d.fov),
    reducedShake: bool(data.reducedShake, d.reducedShake),
    highContrast: bool(data.highContrast, d.highContrast),
    subtitles: bool(data.subtitles, d.subtitles),
    showFps: bool(data.showFps, d.showFps),
  };
}

export function saveSettings(s: Settings): void {
  safeWrite(SETTINGS_KEY, s);
}

// ------------------------------------------------------------------- records
/** Nightfall Arena (wave survival) score table. */
export interface RunRecord {
  score: number;
  wave: number;
  kills: number;
  accuracy: number;
  completed: boolean;
  date: string;
}

export interface Records {
  bestScore: number;
  highestWave: number;
  totalKills: number;
  runs: RunRecord[];
}

const EMPTY_RECORDS: Records = { bestScore: 0, highestWave: 0, totalKills: 0, runs: [] };
const MAX_RUNS = 5;

function validRun(v: unknown): RunRecord | null {
  if (!isObj(v)) return null;
  const date = typeof v.date === 'string' && !Number.isNaN(Date.parse(v.date)) ? v.date : null;
  if (!date) return null;
  return {
    score: Math.floor(num(v.score, 0, 1e9, 0)),
    wave: Math.floor(num(v.wave, 0, 999, 0)),
    kills: Math.floor(num(v.kills, 0, 1e6, 0)),
    accuracy: num(v.accuracy, 0, 1, 0),
    completed: bool(v.completed, false),
    date,
  };
}

export function loadRecords(): Records {
  const data = safeRead(RECORDS_KEY);
  if (!isObj(data)) return structuredClone(EMPTY_RECORDS);
  const runs = Array.isArray(data.runs)
    ? data.runs.map(validRun).filter((r): r is RunRecord => r !== null).slice(0, MAX_RUNS)
    : [];
  return {
    bestScore: Math.floor(num(data.bestScore, 0, 1e9, 0)),
    highestWave: Math.floor(num(data.highestWave, 0, 999, 0)),
    totalKills: Math.floor(num(data.totalKills, 0, 1e9, 0)),
    runs,
  };
}

/** Folds a finished run into the records. Returns the updated records and whether it set a new best. */
export function recordRun(run: RunRecord): { records: Records; newBest: boolean } {
  const records = loadRecords();
  const newBest = run.score > records.bestScore;
  records.bestScore = Math.max(records.bestScore, run.score);
  records.highestWave = Math.max(records.highestWave, run.wave);
  records.totalKills += run.kills;
  records.runs = [...records.runs, run].sort((a, b) => b.score - a.score).slice(0, MAX_RUNS);
  safeWrite(RECORDS_KEY, records);
  return { records, newBest };
}

export function resetRecords(): Records {
  safeWrite(RECORDS_KEY, EMPTY_RECORDS);
  return structuredClone(EMPTY_RECORDS);
}

// ----------------------------------------------------------------- save game
export const WEAPON_IDS: readonly WeaponId[] = ['pistol', 'rifle', 'shotgun'];
export const WEATHER_KINDS: readonly WeatherKind[] = ['clear', 'overcast', 'rain', 'storm', 'dust', 'bloodmoon'];
const HATS: readonly HatKind[] = ['none', 'cowboy', 'bowler', 'cap', 'hood'];
const COATS: readonly CoatKind[] = ['none', 'duster', 'vest', 'poncho'];

export const DEFAULT_OUTFIT: Outfit = {
  hat: 'cowboy',
  hatColor: 0x2d0a0d,
  coat: 'duster',
  coatColor: 0xf1ede7,
  shirtColor: 0xd3b9b7,
  pantsColor: 0x2d0a0d,
  bandana: true,
};

export interface WeaponSave {
  mag: number;
  reserve: number;
}

export interface SaveGame {
  v: 1;
  savedAt: string;
  x: number;
  z: number;
  yaw: number;
  health: number;
  armor: number;
  cash: number;
  honor: number;
  day: number;
  /** Hours, 0..24. */
  time: number;
  weather: WeatherKind;
  owned: WeaponId[];
  ammo: Partial<Record<WeaponId, WeaponSave>>;
  current: WeaponId;
  dynamite: number;
  tonics: number;
  missionsDone: string[];
  shards: number[];
  discovered: string[];
  outfit: Outfit;
  /** Free-form counters: play time, kills, distance driven, activity bests… */
  stats: Record<string, number>;
  /** Persistent world switches set by mission outcomes. */
  flags: string[];
}

function validOutfit(v: unknown): Outfit {
  if (!isObj(v)) return { ...DEFAULT_OUTFIT };
  const d = DEFAULT_OUTFIT;
  return {
    hat: oneOf(v.hat, HATS, d.hat),
    hatColor: Math.floor(num(v.hatColor, 0, 0xffffff, d.hatColor)),
    coat: oneOf(v.coat, COATS, d.coat),
    coatColor: Math.floor(num(v.coatColor, 0, 0xffffff, d.coatColor)),
    shirtColor: Math.floor(num(v.shirtColor, 0, 0xffffff, d.shirtColor)),
    pantsColor: Math.floor(num(v.pantsColor, 0, 0xffffff, d.pantsColor)),
    bandana: bool(v.bandana, d.bandana),
  };
}

export function loadGame(): SaveGame | null {
  const data = safeRead(SAVE_KEY);
  if (!isObj(data) || data.v !== 1) return null;
  const savedAt = typeof data.savedAt === 'string' && !Number.isNaN(Date.parse(data.savedAt)) ? data.savedAt : new Date().toISOString();
  const owned = strings(data.owned, 8).filter((w): w is WeaponId => (WEAPON_IDS as readonly string[]).includes(w));
  if (!owned.includes('pistol')) owned.unshift('pistol');
  const ammo: Partial<Record<WeaponId, WeaponSave>> = {};
  if (isObj(data.ammo)) {
    for (const id of WEAPON_IDS) {
      const a = data.ammo[id];
      if (isObj(a)) ammo[id] = { mag: Math.floor(num(a.mag, 0, 999, 0)), reserve: Math.floor(num(a.reserve, 0, 9999, 0)) };
    }
  }
  const stats: Record<string, number> = {};
  if (isObj(data.stats)) {
    for (const [k, v] of Object.entries(data.stats).slice(0, 64)) if (typeof v === 'number' && Number.isFinite(v)) stats[k] = v;
  }
  return {
    v: 1,
    savedAt,
    x: num(data.x, -560, 119, 25),
    z: num(data.z, -240, 240, 15.5),
    yaw: num(data.yaw, -10, 10, 0),
    health: num(data.health, 1, 200, 100),
    armor: num(data.armor, 0, 200, 0),
    cash: Math.floor(num(data.cash, 0, 1e9, 0)),
    honor: num(data.honor, -100, 100, 0),
    day: Math.floor(num(data.day, 1, 1e6, 1)),
    time: num(data.time, 0, 24, 19),
    weather: oneOf(data.weather, WEATHER_KINDS, 'clear'),
    owned,
    ammo,
    current: oneOf(data.current, WEAPON_IDS, 'pistol'),
    dynamite: Math.floor(num(data.dynamite, 0, 99, 0)),
    tonics: Math.floor(num(data.tonics, 0, 99, 0)),
    missionsDone: strings(data.missionsDone, 64),
    shards: Array.isArray(data.shards) ? data.shards.filter((n): n is number => Number.isInteger(n) && n >= 0 && n < 256).slice(0, 256) : [],
    discovered: strings(data.discovered, 64),
    outfit: validOutfit(data.outfit),
    stats,
    flags: strings(data.flags, 64),
  };
}

export function saveGame(save: SaveGame): boolean {
  return safeWrite(SAVE_KEY, save);
}

export function clearGame(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    /* nothing to clear */
  }
}
