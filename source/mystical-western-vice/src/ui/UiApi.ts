import type * as THREE from 'three';
import type { Records, Settings } from '../game/Storage';
import type { Vec2, WeaponId, WeatherKind } from '../game/Types';
import type { MapBlock } from '../world/WorldLayout';

/**
 * The contract between the game and its DOM interface. The game only ever
 * talks to `HudApi` / `MenusApi`; the UI never reaches into game state.
 */

// ------------------------------------------------------------------- shared
export type BlipKind =
  | 'enemy' | 'law' | 'npc' | 'vehicle' | 'pickup' | 'shard' | 'train'
  | 'objective' | 'waypoint' | 'quest' | 'shop' | 'safehouse' | 'garage' | 'activity';

export interface RadarBlip {
  x: number;
  z: number;
  kind: BlipKind;
}

/** Static geometry for the minimap and the pause-menu map (set once after world generation). */
export interface MapData {
  blocks: readonly MapBlock[];
}

export interface RadarState {
  x: number;
  z: number;
  /** Camera yaw; the radar rotates so "up" is where the camera looks. */
  yaw: number;
  blips: readonly RadarBlip[];
  objective: Vec2 | null;
  waypoint: Vec2 | null;
}

// ---------------------------------------------------------------------- HUD
export type HudContext = 'foot' | 'vehicle' | 'cinematic';

export interface HudSlot {
  id: WeaponId;
  key: string;
  label: string;
  owned: boolean;
  active: boolean;
}

export interface HudWeapon {
  id: WeaponId;
  name: string;
  mag: number;
  magSize: number;
  /** Infinity for the sidearm. */
  reserve: number;
  /** 0 when not reloading, otherwise progress 0..1. */
  reload: number;
}

export interface HudVehicle {
  name: string;
  kmh: number;
  /** 0..1 */
  health: number;
  radio: string;
}

export interface HudObjective {
  /** Mission or activity title (small caps line). */
  mission: string;
  text: string;
  /** e.g. "2 / 3". */
  progress?: string;
  /** Seconds remaining, shown as m:ss. */
  timer?: number;
  /** Distance to the current target in metres. */
  distance?: number;
}

export interface HudArena {
  wave: number;
  total: number;
  hostiles: number;
  score: number;
  best: number;
  multiplier: number;
  /** 0..1 combo time left. */
  comboT: number;
}

export interface HudPrompt {
  key: string;
  label: string;
  /** 0..1 fill for hold-to-confirm actions. */
  hold?: number;
}

export type ToastKind = 'info' | 'cash' | 'good' | 'warn' | 'item';

export type BannerTone = 'mission' | 'passed' | 'failed' | 'wasted' | 'discover' | 'arena';

export interface HudBanner {
  kicker: string;
  title: string;
  sub?: string;
  tone: BannerTone;
}

export type MarkerKind = 'objective' | 'talk' | 'shop' | 'enter' | 'pickup' | 'enemy' | 'vehicle' | 'activity';

/** A world-space point the HUD pins a chip to (clamped to the screen edge when off-screen). */
export interface WorldMarker {
  x: number;
  y: number;
  z: number;
  kind: MarkerKind;
  label?: string;
  /** Hide when further than this (metres); objective markers usually omit it. */
  maxDistance?: number;
}

export type DuelState = 'ready' | 'steady' | 'draw' | 'won' | 'lost' | 'foul';

export interface HudApi {
  show(on: boolean): void;
  setContext(ctx: HudContext): void;
  setMapData(map: MapData): void;

  setHealth(value: number, max: number): void;
  setArmor(value: number, max: number): void;
  setStamina(frac: number): void;
  setCash(amount: number, instant?: boolean): void;
  /** `level` 0..5; `cooling` blinks the stars while the law has lost sight of the player. */
  setHeat(level: number, cooling: boolean): void;
  setClock(hours: number, day: number, weather: WeatherKind): void;
  setZone(name: string): void;

  /** null = hands empty / holstered (weapon panel tucks away). */
  setWeapon(w: HudWeapon | null): void;
  setLoadout(slots: readonly HudSlot[], dynamite: number, tonics: number): void;
  setCrosshair(visible: boolean, gapPx: number, kind?: 'cross' | 'circle'): void;
  hitMarker(kind: 'hit' | 'head' | 'kill'): void;
  setVehicle(v: HudVehicle | null): void;
  setBoost(seconds: number): void;

  setObjective(o: HudObjective | null): void;
  setArena(a: HudArena | null): void;
  prompt(p: HudPrompt | null): void;
  toast(text: string, kind?: ToastKind): void;
  banner(b: HudBanner): void;
  subtitle(speaker: string, text: string, seconds?: number): void;
  clearSubtitle(): void;
  /** Short line floating over a character's head for a couple of seconds. */
  bark(pos: THREE.Vector3, text: string, alarm?: boolean): void;
  feed(text: string, tag?: string, amount?: number): void;
  damage(intensity: number, angle: number | null): void;
  damageNumber(pos: THREE.Vector3, value: number, head: boolean): void;

  setMarkers(markers: readonly WorldMarker[]): void;
  drawRadar(state: RadarState): void;
  letterbox(on: boolean): void;
  /** Fades a full-screen black layer to `opacity` over `seconds`. */
  fade(opacity: number, seconds: number): void;
  duel(state: DuelState | null, detail?: string): void;
  setFps(text: string | null): void;

  /** Per-frame: projects markers, barks and damage numbers. */
  update(dt: number, camera: THREE.Camera, width: number, height: number): void;
  resetTransient(): void;
}

// -------------------------------------------------------------------- menus
export type Screen = 'none' | 'title' | 'pause' | 'lock' | 'end' | 'shop' | 'dialogue';
export type PauseTab = 'map' | 'journal' | 'stats' | 'settings' | 'controls';
export type UiSound = 'click' | 'hover' | 'open' | 'close' | 'tab' | 'deny';

export interface SaveSummary {
  zone: string;
  day: number;
  cash: number;
  /** Story missions finished, out of `storyTotal`. */
  storyDone: number;
  storyTotal: number;
  /** Total play time in seconds (formatted by the menu in the active language). */
  playSeconds: number;
  savedAt: string;
}

export type JournalStatus = 'active' | 'available' | 'done' | 'locked';

export interface JournalEntry {
  id: string;
  title: string;
  kind: 'story' | 'side' | 'activity';
  giver: string;
  place: string;
  status: JournalStatus;
  summary: string;
  reward: string;
}

export interface StatRow {
  label: string;
  value: string;
}

export interface MapMarker extends Vec2 {
  kind: BlipKind;
  label: string;
}

export interface MapState {
  x: number;
  z: number;
  yaw: number;
  /** Ids of discovered `PLACES` (undiscovered ones show as "?"). */
  discovered: readonly string[];
  markers: readonly MapMarker[];
  waypoint: Vec2 | null;
}

export type ShopItemState = 'buy' | 'owned' | 'equipped' | 'full' | 'locked';

export interface ShopItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  state: ShopItemState;
  /** Section heading the item is listed under. */
  group?: string;
  /** Small right-aligned note, e.g. "x3 held". */
  note?: string;
  /** Hex colour swatch for paint / clothing items. */
  swatch?: number;
}

export interface ShopView {
  id: string;
  title: string;
  keeper: string;
  blurb: string;
  cash: number;
  items: ShopItem[];
}

export interface DialogueChoice {
  id: string;
  label: string;
  hint?: string;
}

export interface DialogueView {
  speaker: string;
  role?: string;
  text: string;
  choices: DialogueChoice[];
}

export interface EndStats {
  won: boolean;
  score: number;
  kills: number;
  waves: number;
  accuracy: number;
  headshots: number;
  bestCombo: number;
  time: number;
  newBest: boolean;
  cash: number;
}

export interface MenuCallbacks {
  onNewGame(): void;
  onContinue(): void;
  onResume(): void;
  onSaveGame(): void;
  onQuit(): void;
  onSettings(s: Settings): void;
  onResetRecords(): void;
  onLock(): void;
  onUiSound(kind: UiSound): void;
  /** First user gesture, so audio can be unlocked. */
  onGesture(): void;
  onShopBuy(itemId: string): void;
  /** Shop or dialogue dismissed by the player (Esc / close button). */
  onOverlayClose(): void;
  onDialogueChoice(choiceId: string): void;
  onWaypoint(pos: Vec2 | null): void;
  onEndContinue(): void;
}

export interface MenusApi {
  readonly screen: Screen;
  /** True while a sub-dialog (confirm, settings from title…) is on top. */
  readonly modalOpen: boolean;
  show(screen: Screen): void;
  /** `labelKey` is a translation key (the label stays live if the language changes). */
  setLoading(progress: number, labelKey: string): void;
  hideLoading(): void;
  setSave(summary: SaveSummary | null): void;
  /** Whether "Save game" in the pause menu is enabled, with the reason shown when it is not. */
  setCanSave(ok: boolean, reasonKey?: string): void;
  setRecords(r: Records): void;
  setMapData(map: MapData): void;
  setJournal(entries: readonly JournalEntry[]): void;
  setStats(rows: readonly StatRow[]): void;
  setMapState(state: MapState): void;
  openPause(tab?: PauseTab): void;
  openShop(shop: ShopView): void;
  updateShop(shop: ShopView): void;
  openDialogue(d: DialogueView): void;
  /** Re-renders the open dialogue in place (after a language change), without retyping. */
  updateDialogue(d: DialogueView): void;
  showEnd(stats: EndStats): void;
  /** Both arguments are translation keys. */
  confirm(textKey: string, yesKey: string): Promise<boolean>;
}
