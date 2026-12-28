import type { AchievementId } from '../game/catalog';

export interface CaseRecord { stars: number; score: number; time: number }
export interface Settings { master: number; music: number; effects: number; voices: number; quality: 'auto' | 'low' | 'medium' | 'high'; sensitivity: number; invertY: boolean; leftHanded: boolean; hints: boolean; calm: boolean }
export interface Tally { treated: number; cavities: number; extractions: number; gums: number; whitenings: number; canals: number; implants: number }

export interface SaveData {
  version: 1;
  started: boolean;
  money: number;
  xp: number;
  owned: string[];
  records: Record<string, CaseRecord>;
  achievements: AchievementId[];
  tally: Tally;
  daily: { last: string; streak: number };
  walkins: number;
  tutorial: boolean;
}

const KEY = 'molar-moon:save', SETTINGS = 'molar-moon:settings';

export const freshSave = (): SaveData => ({
  version: 1, started: false, money: 100, xp: 0, owned: [], records: {}, achievements: [],
  tally: { treated: 0, cavities: 0, extractions: 0, gums: 0, whitenings: 0, canals: 0, implants: 0 }, daily: { last: '', streak: 0 }, walkins: 0, tutorial: false,
});
export const defaultSettings = (): Settings => ({
  master: 0.8, music: 0.5, effects: 0.8, voices: 0.8, quality: 'auto', sensitivity: 1, invertY: false, leftHanded: false, hints: true,
  calm: typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
});

function read<T extends object>(key: string, base: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return base;
    const data = JSON.parse(raw) as Partial<T>;
    return data && typeof data === 'object' ? { ...base, ...data } : base;
  } catch { return base; }
}
function write(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode: play on without saving */ }
}

export const loadSave = (): SaveData => { const f = freshSave(), s = read(KEY, f); return { ...s, tally: { ...f.tally, ...s.tally }, daily: { ...f.daily, ...s.daily } }; };
export const storeSave = (s: SaveData): void => write(KEY, s);
export const loadSettings = (): Settings => read(SETTINGS, defaultSettings());
export const storeSettings = (s: Settings): void => write(SETTINGS, s);
