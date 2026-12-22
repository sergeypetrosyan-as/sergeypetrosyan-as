import type { ArenaId } from '../arenas/types.ts';
import type { AudioEngine } from '../audio/types.ts';
import type { AiLevel } from '../combat/ai.ts';
import { Match } from '../combat/match.ts';
import type { MatchConfig, MatchEvents, MatchResult, Mode } from '../combat/match.ts';
import { LADDER } from '../fighters/roster.ts';
import type { FighterId } from '../fighters/types.ts';
import { Renderer } from '../render/renderer.ts';
import type { Quality } from '../render/renderer.ts';
import { Input } from './input.ts';
import { Showcase, renderPortraits } from './showcase.ts';

export interface Save {
  v: 1;
  settings: { master: number; music: number; sfx: number; quality: Quality };
  matches: number; wins: number; finishers: number;
  /** Best Campaign Trail score per candidate. */
  best: Partial<Record<FighterId, number>>;
  cleared: boolean;
  difficulty: AiLevel;
}

const KEY = 'brimstone-caucus:v1';
const DEFAULT: Save = { v: 1, settings: { master: 0.8, music: 0.6, sfx: 0.9, quality: 'high' }, matches: 0, wins: 0, finishers: 0, best: {}, cleared: false, difficulty: 1 };

function load(): Save {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Save> | null;
    if (raw && raw.v === 1) return { ...DEFAULT, ...raw, settings: { ...DEFAULT.settings, ...raw.settings } };
  } catch { /* corrupt or unavailable storage: start fresh */ }
  return structuredClone(DEFAULT);
}

export interface ArcadeRun { player: FighterId; order: FighterId[]; stage: number; score: number; level: AiLevel }

/** Which venue each candidate calls home. */
export const HOME: Record<FighterId, ArenaId> = { vega: 'mesa', crowe: 'saloon', rook: 'chapel', coil: 'depot', thorne: 'saloon', ash: 'mesa', vane: 'depot', hollis: 'chapel' };

export function scoreOf(r: MatchResult, level: AiLevel): number {
  const s = r.stats[0];
  const base = s.damage + r.hpLeft * 1000 + s.maxCombo * 120 + s.parries * 150 + (r.perfect ? 1500 : 0) + (r.finisher ? 1000 : 0) + Math.max(0, 90 - r.seconds) * 8;
  return Math.round((base * (1 + level * 0.25)) / 10) * 10;
}

export interface GameHooks {
  /** Match lifecycle for the HUD layer. */
  matchStarted(match: Match): MatchEvents;
  matchEnded(result: MatchResult, cfg: MatchConfig): void;
  frame(dt: number): void;
}

/** Owns the renderer, audio, input and whichever scene is live (menu showcase or a match). */
export class Game {
  readonly renderer: Renderer;
  readonly input = new Input();
  readonly save: Save = load();
  readonly showcase: Showcase;
  portraits = {} as Record<FighterId, string>;
  match: Match | null = null;
  arcade: ArcadeRun | null = null;
  hooks!: GameHooks;
  private last = performance.now();
  private time = 0;
  private lastCfg: MatchConfig | null = null;

  constructor(canvas: HTMLCanvasElement, readonly audio: AudioEngine) {
    this.renderer = new Renderer(canvas);
    this.renderer.setQuality(this.save.settings.quality);
    this.showcase = new Showcase(this.renderer);
    this.applyVolumes();
  }

  boot(): void {
    this.portraits = renderPortraits(this.renderer);
    this.showcase.setArena('mesa');
    requestAnimationFrame(this.loop);
  }

  persist(): void { try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* storage may be blocked */ } }
  applyVolumes(): void { const s = this.save.settings; this.audio.setVolumes({ master: s.master, music: s.music, sfx: s.sfx }); }
  setQuality(q: Quality): void { this.save.settings.quality = q; this.renderer.setQuality(q); this.persist(); }

  /** Candidates that can be picked right now. */
  unlocked(id: FighterId): boolean { return id !== 'hollis' || this.save.cleared; }
  get maxDifficulty(): AiLevel { return this.save.cleared ? 3 : 2; }

  startArcade(player: FighterId, level: AiLevel): void {
    const order = LADDER.filter((id) => id !== player);
    this.arcade = { player, order, stage: 0, score: 0, level };
  }

  /** Config for the current rung of the ladder: the opposition sharpens as the trail goes on. */
  arcadeConfig(): MatchConfig {
    const a = this.arcade!, opp = a.order[a.stage]!;
    const bump = a.stage >= a.order.length - 2 ? 2 : a.stage >= 2 ? 1 : 0;
    return { p1: a.player, p2: opp, arena: HOME[opp], mode: 'arcade', p2Human: false, aiLevel: Math.min(3, a.level + bump) as AiLevel, rounds: 2, timer: 90 };
  }

  quickConfig(mode: Mode, p1: FighterId, p2: FighterId, arena: ArenaId): MatchConfig {
    const training = mode === 'training';
    return { p1, p2, arena, mode, p2Human: mode === 'versus', aiLevel: this.save.difficulty, rounds: training ? 99 : 2, timer: training ? 0 : 90 };
  }

  startMatch(cfg: MatchConfig): void {
    this.endMatch();
    this.showcase.dispose();
    this.lastCfg = cfg;
    this.input.twoPlayers = cfg.p2Human;
    this.input.clear();
    let events: MatchEvents | null = null;
    const proxy: MatchEvents = {
      announce: (...a) => events?.announce(...a), introCard: (p) => events?.introCard(p), callout: (...a) => events?.callout(...a),
      combo: (...a) => events?.combo(...a), ultimate: (p) => events?.ultimate(p), finisherTitle: (id) => events?.finisherTitle(id),
      end: (r) => { this.record(r, cfg); events?.end(r); this.hooks.matchEnded(r, cfg); },
    };
    this.match = new Match(cfg, this.renderer, this.audio, this.input.read, proxy);
    events = this.hooks.matchStarted(this.match);
  }

  restart(): void { if (this.lastCfg) this.startMatch(this.lastCfg); }

  private record(r: MatchResult, cfg: MatchConfig): void {
    if (cfg.mode === 'training') return;
    const s = this.save;
    s.matches++; if (r.winner === 0) s.wins++;
    if (r.finisher && r.winner === 0) s.finishers++;
    this.persist();
  }

  /** Leaves the match and brings the menu backdrop back. */
  endMatch(): void {
    if (!this.match) return;
    this.match.dispose(); this.match = null;
    this.input.twoPlayers = false;
  }

  toMenuScene(): void {
    this.endMatch();
    this.showcase.setArena('mesa'); this.showcase.setFighter(null); this.showcase.setMode('wide');
    this.audio.music('menu');
  }

  private loop = (now: number): void => {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now; this.time += dt;
    this.input.frame();
    if (this.match) this.match.update(dt); else this.showcase.update(dt);
    this.hooks.frame(dt);
    this.renderer.render(dt, this.time);
  };
}
