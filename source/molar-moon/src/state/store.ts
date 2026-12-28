import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { ACHIEVEMENTS, levelOf, SHOP, toolsFrom, type AchievementId } from '../game/catalog';
import type { CaseSpec, Finding, ToolId } from '../game/types';
import { freshSave, loadSave, loadSettings, storeSave, storeSettings, type SaveData, type Settings } from './save';

export type Screen = 'loading' | 'menu' | 'patients' | 'clinic' | 'awards' | 'settings' | 'treatment' | 'results';
export type ArchFocus = 'both' | 'upper' | 'lower';

export interface StepView { tool: ToolId; progress: number; done: boolean }
export interface JobView { id: number; kind: Finding; teeth: number[]; charted: boolean; done: boolean; steps: StepView[]; step: number }
export interface Diagnosis { fdi: number; options: Finding[]; wrong: Finding[] }
export interface HudState {
  phase: 'exam' | 'treat' | 'done';
  comfort: number;
  time: number;
  jobs: JobView[];
  active: number;
  /** Instrument the current step asks for. */
  want: ToolId | null;
  /** Teeth already probed and found healthy. */
  seen: number[];
}
export interface Toast { id: number; tone: 'good' | 'bad' | 'info'; key: string }
export interface Result {
  caseId: string; who: string; accuracy: number; speed: number; technique: number; quality: number; comfort: number; overall: number; stars: number;
  before: number; after: number; time: number; pay: number; tip: number; bonus: number; xp: number; levelBefore: number; levelAfter: number; achievements: AchievementId[]; best: boolean; failed: boolean; daily: boolean; dailyMet: boolean;
}

export interface GameState {
  screen: Screen;
  /** Screen to go back to from settings. */
  from: Screen;
  loading: number;
  paused: boolean;
  tool: ToolId | null;
  focus: ArchFocus;
  xray: boolean;
  hud: HudState | null;
  diagnosis: Diagnosis | null;
  speech: { text: string; at: number } | null;
  toasts: Toast[];
  activeCase: CaseSpec | null;
  previewCase: CaseSpec | null;
  result: Result | null;
  thumbs: Partial<Record<string, string>>;
  fatal: string | null;
  save: SaveData;
  settings: Settings;

  set(patch: Partial<GameState>): void;
  go(screen: Screen): void;
  toast(key: string, tone?: Toast['tone']): void;
  updateSave(patch: Partial<SaveData>): void;
  updateSettings(patch: Partial<Settings>): void;
  newGame(): void;
  buy(id: string): boolean;
  award(ids: AchievementId[]): AchievementId[];
}

let toastId = 0;

export const useGame = create<GameState>()(subscribeWithSelector((set, get) => ({
  screen: 'loading', from: 'menu', loading: 0, paused: false, tool: null, focus: 'both', xray: false, hud: null, diagnosis: null, speech: null, toasts: [],
  activeCase: null, previewCase: null, result: null, thumbs: {}, fatal: null, save: loadSave(), settings: loadSettings(),

  set: (patch) => set(patch),
  go: (screen) => set((s) => ({ screen, from: s.screen === 'settings' ? s.from : s.screen })),
  toast: (key, tone = 'info') => {
    if (get().toasts.some((q) => q.key === key)) return;
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, key, tone }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((q) => q.id !== id) })), 3200);
  },
  updateSave: (patch) => { const save = { ...get().save, ...patch }; storeSave(save); set({ save }); },
  updateSettings: (patch) => { const settings = { ...get().settings, ...patch }; storeSettings(settings); set({ settings }); },
  newGame: () => { const save = { ...freshSave(), started: true }; storeSave(save); set({ save, result: null }); },
  buy: (id) => {
    const { save } = get(), item = SHOP.find((q) => q.id === id);
    if (!item || save.owned.includes(id) || save.money < item.price || levelOf(save.xp) < item.level) return false;
    get().updateSave({ money: save.money - item.price, owned: [...save.owned, id] });
    if (SHOP.filter((q) => q.group === 'room').every((q) => get().save.owned.includes(q.id))) get().award(['landlord']);
    return true;
  },
  award: (ids) => {
    const have = get().save.achievements;
    const fresh = ACHIEVEMENTS.filter((a) => ids.includes(a) && !have.includes(a));
    if (fresh.length) get().updateSave({ achievements: [...have, ...fresh] });
    return fresh;
  },
})));

export const game = (): GameState => useGame.getState();
export const ownedTools = (): Set<ToolId> => toolsFrom(game().save.owned);
