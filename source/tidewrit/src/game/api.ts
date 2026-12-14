import type { Emitter } from '../core/util.ts';
import type { Sim } from '../sim/sim.ts';
import type { MarketId, Result } from '../sim/types.ts';
import type { Site } from '../world/layout.ts';

/**
 * The contract between the game and its interface / audio layers.
 * The UI never reaches into rendering or gameplay classes: it reads the simulation,
 * calls actions from `sim/actions.ts`, and talks to the rest through this facade.
 */

export interface Settings {
  quality: 'low' | 'medium' | 'high';
  master: number;
  music: number;
  sfx: number;
  sensitivity: number;
  invertY: boolean;
  /** Multiplier on how fast game time passes while playing (0.5 – 2). */
  timeScale: number;
  fov: number;
  hints: boolean;
}

export interface MissionView {
  id: string;
  title: string;
  summary: string;
  main: boolean;
  state: 'active' | 'done' | 'failed';
  objectives: { text: string; done: boolean }[];
}

/** A page of the Vask ledger: hidden narrative found in the world. */
export interface PageView {
  id: string;
  title: string;
  text: string;
  where: string;
  found: boolean;
}

export interface DialogueOption {
  id: string;
  label: string;
  /** Small right-aligned note, e.g. a price or a consequence. */
  hint?: string;
  disabled?: boolean;
}

export interface DialogueView {
  speaker: string;
  role: string;
  /** Sim agent id when the speaker is a simulated person (for mood / opinion display), else -1. */
  agentId: number;
  text: string;
  options: DialogueOption[];
}

export interface PlayerView {
  x: number;
  y: number;
  z: number;
  /** Camera yaw in radians; 0 looks toward −z (north). */
  yaw: number;
  /** Elevation of the ground under the player, metres above mean sea level. */
  ground: number;
  swimming: boolean;
  onSkimmer: boolean;
  /** 0..1 */
  breath: number;
  /** What the player may still glean by hand this ebb under Combine custom. */
  gleanLeft: number;
  /** District id: the interface shows `districts.<id>`. */
  district: string;
}

export interface MapMark {
  x: number;
  z: number;
  label: string;
  kind: 'mission' | 'page' | 'skimmer' | 'contract' | 'home';
}

export interface SlotInfo {
  slot: number;
  day: number;
  clock: string;
  netWorth: number;
  savedAt: number;
  chapter: string;
}

/** A panel the world asks the interface to open because the player used something. */
export type ContextPanel =
  | { kind: 'market'; market: MarketId }
  | { kind: 'bank' }
  | { kind: 'plot'; plot: string }
  | { kind: 'rest'; where: string; cost: number }
  | { kind: 'notices' };

export type GameMode = 'menu' | 'loading' | 'playing' | 'paused' | 'cinematic' | 'ending';

export type GameEvents = {
  mode: { mode: GameMode };
  loading: { progress: number; label: string };
  toast: { text: string; tone: 'good' | 'bad' | 'info' | 'tide' };
  /** Interaction prompt under the reticle; `null` text hides it. */
  prompt: { text: string | null; key: string };
  dialogue: { view: DialogueView | null };
  context: { panel: ContextPanel | null };
  /** `caption` is an i18n key; `title` is the brand title. */
  cinematic: { active: boolean; title?: string; caption?: string };
  missions: { changed: string };
  saved: { slot: number };
  /** Which ending: 'open', 'hold' or 'sell' (text under `endings.<kind>`). */
  ending: { kind: string };
  /** Sent after a new game or a load: the `Sim` instance behind `api.sim` has been replaced. */
  simReplaced: { fresh: boolean };
};

export type SfxName =
  | 'ui_open' | 'ui_close' | 'ui_click' | 'ui_tab' | 'ui_hover' | 'coin' | 'coins' | 'paper' | 'stamp' | 'deny' | 'rake' | 'cut' | 'splash'
  | 'pickup' | 'door' | 'lever' | 'page' | 'mission' | 'gull' | 'creak' | 'sail' | 'thunder' | 'breath';

export type Surface = 'wood' | 'mud' | 'sand' | 'stone' | 'grass' | 'water';
export type MusicMood = 'menu' | 'explore' | 'tense' | 'reveal' | 'ending' | 'none';

/** Per-frame description of what the listener should be hearing. All values 0..1 unless noted. */
export interface AudioEnv {
  /** 1 when standing at the waterline, 0 far inland. */
  sea: number;
  wind: number;
  rain: number;
  night: number;
  /** −1 ebbing fast … +1 flooding fast. */
  tideRate: number;
  indoor: number;
  /** Bustle: near a working market or the tavern at the right hour. */
  crowd: number;
  underwater: boolean;
  /** Story / danger tension: cut-off by the tide, a bank run, a deadline. */
  tension: number;
  /** Speed of the skimmer, 0 when on foot. */
  skim: number;
}

export interface AudioApi {
  /** Must be called from a user gesture before anything sounds. */
  unlock(): void;
  setVolumes(master: number, music: number, sfx: number): void;
  setEnv(env: AudioEnv): void;
  setListener(x: number, y: number, z: number, yaw: number): void;
  /** One-shot effect; positional when x/z are given. */
  sfx(name: SfxName, at?: { x: number; z: number }, gain?: number): void;
  footstep(surface: Surface): void;
  /** The Weir bell: tolls `count` times from the given position. */
  bell(count: number, x: number, z: number): void;
  music(mood: MusicMood): void;
  update(dt: number): void;
  suspend(on: boolean): void;
}

export interface GameApi {
  /** The live simulation. Replaced on new game / load — never cache it across a `simReplaced` event. */
  readonly sim: Sim;
  readonly events: Emitter<GameEvents>;
  readonly settings: Settings;
  readonly audio: AudioApi;
  readonly mode: GameMode;

  setSetting<K extends keyof Settings>(key: K, value: Settings[K]): void;

  player(): PlayerView;
  missions(): MissionView[];
  pages(): PageView[];
  mapMarks(): MapMark[];
  sites(): Site[];
  /** Terrain elevation at a world position (for the map). */
  heightAt(x: number, z: number): number;

  newGame(): void;
  hasSave(): boolean;
  continueGame(): boolean;
  save(slot: number): void;
  load(slot: number): boolean;
  /** Slot 0 is the autosave; 1–3 are manual. */
  slots(): (SlotInfo | null)[];
  pause(on: boolean): void;
  quitToMenu(): void;

  /** Dialogue: pick an option, or close. */
  choose(optionId: string): void;
  closeDialogue(): void;
  /** Sleep / wait at a lodging. Fast-forwards the whole world. */
  rest(hours: number): Result;
  /** Show the outcome of a player action (toast + sound). */
  report(result: Result): void;
  /** The interface tells the game when a full panel is open (pauses the world, frees the cursor). */
  setUiOpen(open: boolean): void;
  /** Skip the current cinematic. */
  skipCinematic(): void;
}
