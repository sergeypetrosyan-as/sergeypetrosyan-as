/**
 * Localization helpers for this game. Level data (world/levels/*.ts) keeps its English text
 * for tooling (check-levels); the player sees the translated strings looked up here by level id.
 */
import { formatNumber, getLang, scoped } from '../../../i18n/src';
import type { LevelDef } from './world/Level';

export const NS = 'mystical-western-jump';
export const t = scoped(NS);

/** Display text keys per level id. Terminal keys are in the level's left-to-right order. */
const LEVEL_KEYS: Record<string, { name: string; intro: string; terminals: string[] }> = {
  '1-1': { name: 'levels.rooftopRun.name', intro: 'levels.rooftopRun.intro', terminals: ['levels.rooftopRun.terminal'] },
  '1-2': { name: 'levels.billboardHeights.name', intro: 'levels.billboardHeights.intro', terminals: ['levels.billboardHeights.terminal'] },
  '2-1': { name: 'levels.assemblyLine.name', intro: 'levels.assemblyLine.intro', terminals: ['levels.assemblyLine.terminal'] },
  '2-2': { name: 'levels.reactorCore.name', intro: 'levels.reactorCore.intro', terminals: ['levels.reactorCore.terminal'] },
  '3-1': { name: 'levels.phaseShift.name', intro: 'levels.phaseShift.intro', terminals: ['levels.phaseShift.terminal'] },
  '3-2': { name: 'levels.staticThrone.name', intro: 'levels.staticThrone.intro', terminals: ['levels.staticThrone.terminal'] },
};

const WORLD_KEYS = ['worlds.downtown', 'worlds.factory', 'worlds.glitch'];

export const upper = (s: string): string => s.toLocaleUpperCase(getLang());

export const levelName = (def: LevelDef): string => (LEVEL_KEYS[def.id] ? t(LEVEL_KEYS[def.id].name) : def.name);
export const levelIntro = (def: LevelDef): string => (LEVEL_KEYS[def.id] ? t(LEVEL_KEYS[def.id].intro) : def.intro);
export const worldName = (world: number, fallback: string): string => (WORLD_KEYS[world] ? t(WORLD_KEYS[world]) : fallback);

/** The terminal text in the active language; `fallback` is the English text from the level data. */
export function terminalText(def: LevelDef, index: number, fallback: string): string {
  const key = LEVEL_KEYS[def.id]?.terminals[index];
  return key ? t(key) : fallback;
}

/** m:ss.t with locale digits (seconds in). */
export function fmtTime(s: number): string {
  const m = Math.floor(s / 60);
  const r = s - m * 60;
  return `${formatNumber(m)}:${formatNumber(r, { minimumIntegerDigits: 2, minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;
}

export const num = (n: number): string => formatNumber(n);
