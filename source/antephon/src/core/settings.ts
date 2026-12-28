import type { Quality } from '../render/renderer';
export type Action = 'forward' | 'back' | 'left' | 'right' | 'run' | 'crouch' | 'knock' | 'cover' | 'use' | 'lamp' | 'journal';
export interface Settings { quality: Quality; auto: boolean; volume: number; sens: number; invert: boolean; fov: number; bob: number; gamma: number; captions: boolean; balanced: boolean; mercy: 'merciful' | 'just' | 'strict'; keys: Record<Action, string> }
export const DEFAULT_KEYS: Record<Action, string> = { forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', run: 'ShiftLeft', crouch: 'KeyC', knock: 'Mouse0', cover: 'Mouse2', use: 'KeyE', lamp: 'KeyF', journal: 'KeyJ' };
export const ACTION_NAMES: Record<Action, string> = { forward: 'Forward', back: 'Back', left: 'Left', right: 'Right', run: 'Run', crouch: 'Go quietly', knock: 'Knock', cover: 'Stop your ears', use: 'Use', lamp: 'Shutter the lamp', journal: 'Papers' };
const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEF: Settings = { quality: 'medium', auto: true, volume: 0.8, sens: 1, invert: false, fov: 72, bob: still ? 0 : 1, gamma: 1, captions: false, balanced: false, mercy: 'just', keys: { ...DEFAULT_KEYS } };
const KEY = 'antephon.settings';
export const settings: Settings = load();
function load(): Settings { try { const s = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>; return { ...DEF, ...s, keys: { ...DEFAULT_KEYS, ...s.keys } }; } catch { return { ...DEF, keys: { ...DEFAULT_KEYS } }; } }
export function saveSettings() { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* private mode: settings last for the session */ } }
export function keyName(code: string): string { return ({ Mouse0: 'Left click', Mouse1: 'Middle click', Mouse2: 'Right click', ShiftLeft: 'Shift', ShiftRight: 'Right Shift', ControlLeft: 'Ctrl', Space: 'Space', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' } as Record<string, string>)[code] ?? code.replace(/^Key|^Digit/, ''); }
