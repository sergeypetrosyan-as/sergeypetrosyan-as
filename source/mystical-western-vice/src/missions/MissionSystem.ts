import type { Ctx } from '../game/Context';
import type { Line } from '../game/Director';
import type { Interactable } from '../game/Interactions';
import type { Vec2 } from '../game/Types';
import { castDef, withinHours } from '../npc/Cast';
import { ANCHORS, zoneAt } from '../world/WorldMap';
import type { HudObjective, JournalEntry } from '../ui/UiApi';
import { getLang } from '../../../../i18n/src';
import { money, t, upper, type Params } from '../i18n';
import { availabilityText, bannerTitle, missionGiver, missionKind, missionReward, missionSummary, missionTitle } from './text';

/** One objective of a mission. Steps run in order; `update` returns true when the step is done. */
export interface Step {
  /** Objective line: a translation key, or a function returning already translated text. */
  text?: string | ((c: Ctx, r: MissionRun) => string);
  /** Points the HUD should guide the player to (markers, radar, distance). */
  targets?(c: Ctx, r: MissionRun): readonly Vec2[];
  progress?(c: Ctx, r: MissionRun): string | undefined;
  /** Seconds left; the mission fails when a timed step runs out. */
  timer?(c: Ctx, r: MissionRun): number | undefined;
  /** Translation key shown when the timer runs out (defaults to "Out of time."). */
  failText?: string;
  enter?(c: Ctx, r: MissionRun): void;
  update(c: Ctx, r: MissionRun, dt: number): boolean;
  exit?(c: Ctx, r: MissionRun): void;
  /** A failed mission restarts from the latest step marked as a checkpoint. */
  checkpoint?: boolean;
  /** Set-up that must be repeated when rewinding to a later checkpoint (spawns, world switches). */
  replay?: boolean;
}

export interface MissionDef {
  id: string;
  title: string;
  kind: 'story' | 'side' | 'activity';
  /** Cast id who offers it, or '' when started from a world trigger. */
  giver: string;
  giverName: string;
  place: string;
  summary: string;
  cash: number;
  honor?: number;
  rewardText: string;
  /** Values for the placeholders in this job's translated summary / reward lines. */
  params?: Params;
  requires?: readonly string[];
  repeatable?: boolean;
  /** Only offered between these hours. */
  hours?: readonly [number, number];
  /** What the giver says before the player accepts. */
  pitch: readonly Line[];
  steps(c: Ctx): Step[];
  onComplete?(c: Ctx): void;
  /** Activities end when the player dies instead of rewinding to a checkpoint. */
  onDeath?(c: Ctx, r: MissionRun): void;
}

/** Live state of the mission being played. */
export class MissionRun {
  index = 0;
  stepTime = 0;
  checkpoint = 0;
  restart = { x: 0, z: 0, yaw: 0 };
  readonly data = new Map<string, number>();
  /** Things the player can act on that exist only for this mission. */
  readonly interactables: Interactable[] = [];
  /** Undo actions run when the mission ends or restarts (remove props, restore weather…). */
  readonly cleanups: Array<() => void> = [];
  private readonly signals = new Set<string>();

  constructor(readonly def: MissionDef, readonly steps: Step[]) {}

  get step(): Step {
    return this.steps[this.index];
  }

  signal(name: string): void {
    this.signals.add(name);
  }

  /** Consumes a signal raised by the game (e.g. `talk:marshal`). */
  take(name: string): boolean {
    return this.signals.delete(name);
  }

  num(key: string): number {
    return this.data.get(key) ?? 0;
  }

  add(key: string, n = 1): number {
    const v = this.num(key) + n;
    this.data.set(key, v);
    return v;
  }
}

/** Reason codes are internal; `availabilityText()` turns them into words. */
export type Availability = { ok: true } | { ok: false; reason: 'Done' | 'Locked' | 'Hours'; hours?: readonly [number, number] };

/**
 * Runs missions as ordered steps with checkpoints, rewards and world flags.
 * One mission is active at a time; a failure rewinds to the last checkpoint.
 */
export class MissionSystem {
  active: MissionRun | null = null;
  private retryTimer = 0;
  private failReason = '';
  private objectiveKey = '';

  constructor(private readonly c: Ctx, readonly defs: readonly MissionDef[]) {
    c.interactions.addProvider((out) => {
      if (this.active && this.retryTimer <= 0) for (const it of this.active.interactables) out.push(it);
    });
  }

  availability(def: MissionDef): Availability {
    const p = this.c.progress;
    if (!def.repeatable && p.missionsDone.has(def.id)) return { ok: false, reason: 'Done' };
    for (const r of def.requires ?? []) if (!p.missionsDone.has(r)) return { ok: false, reason: 'Locked' };
    if (!withinHours(this.c.env.hour, def.hours)) return { ok: false, reason: 'Hours', hours: def.hours };
    return { ok: true };
  }

  /** The mission a cast member would offer right now, if any (story first). */
  offerFrom(castId: string): MissionDef | null {
    if (this.active) return null;
    for (const def of this.defs) {
      if (def.giver !== castId) continue;
      if (this.availability(def).ok) return def;
    }
    return null;
  }

  /** A mission that exists for this giver but cannot start yet (to explain why). */
  blockedFrom(castId: string): { def: MissionDef; reason: string } | null {
    for (const def of this.defs) {
      if (def.giver !== castId) continue;
      const a = this.availability(def);
      if (!a.ok && a.reason !== 'Done' && a.reason !== 'Locked') return { def, reason: availabilityText(a) };
    }
    return null;
  }

  byId(id: string): MissionDef {
    const def = this.defs.find((d) => d.id === id);
    if (!def) throw new Error(`Unknown mission: ${id}`);
    return def;
  }

  start(def: MissionDef): void {
    const c = this.c;
    const run = new MissionRun(def, def.steps(c));
    run.restart = { x: c.player.position.x, z: c.player.position.z, yaw: c.player.facing };
    this.active = run;
    this.retryTimer = 0;
    this.objectiveKey = '';
    c.hud.banner({ kicker: missionKind(def), title: bannerTitle(def), sub: def.place.toUpperCase(), tone: 'mission' });
    c.audio.missionStart();
    run.step.enter?.(c, run);
  }

  signal(name: string): void {
    this.active?.signal(name);
  }

  /** True when the active mission is waiting for the player to speak to this cast member. */
  wantsTalk(castId: string): boolean {
    return this.active !== null && this.retryTimer <= 0 && this.active.num(`want:${castId}`) > 0;
  }

  update(dt: number): void {
    const c = this.c;
    const run = this.active;
    if (!run) return;
    if (this.retryTimer > 0) {
      this.retryTimer -= dt;
      if (this.retryTimer <= 0) this.retry();
      return;
    }
    run.stepTime += dt;
    const step = run.step;
    const left = step.timer?.(c, run);
    if (left !== undefined && left <= 0) {
      this.fail(step.failText ?? 'missions.fail.outOfTime');
      return;
    }
    if (!step.update(c, run, dt)) return;
    step.exit?.(c, run);
    run.index++;
    run.stepTime = 0;
    if (run.index >= run.steps.length) {
      this.complete();
      return;
    }
    if (run.step.checkpoint) {
      run.checkpoint = run.index;
      run.restart = { x: c.player.position.x, z: c.player.position.z, yaw: c.player.facing };
    }
    run.step.enter?.(c, run);
    c.audio.objective();
  }

  /** `reason` is a translation key. */
  fail(reason: string): void {
    const c = this.c;
    const run = this.active;
    if (!run || this.retryTimer > 0) return;
    this.failReason = reason;
    this.cleanup(run);
    c.hud.banner({ kicker: t('banners.failed'), title: bannerTitle(run.def), sub: upper(t(reason)), tone: 'failed' });
    c.audio.missionFailed();
    this.retryTimer = 4;
  }

  /** The player died: the mission fails, and restarts once they are back on their feet. */
  onPlayerDied(): void {
    const run = this.active;
    if (!run || this.retryTimer > 0) return;
    if (run.def.onDeath) {
      this.cleanup(run);
      this.active = null;
      this.c.hud.setObjective(null);
      run.def.onDeath(this.c, run);
    } else this.fail('missions.fail.down');
  }

  get retrying(): boolean {
    return this.retryTimer > 0;
  }

  private retry(): void {
    if (this.active) this.c.fadeThrough(() => this.restoreCheckpoint());
  }

  /**
   * Puts the mission and the player back at the last checkpoint. Called on its
   * own timer after a failure, or by the game while the screen is black after a death.
   */
  restoreCheckpoint(): void {
    const c = this.c;
    const run = this.active;
    if (!run) return;
    this.retryTimer = 0;
    run.index = run.checkpoint;
    run.stepTime = 0;
    run.data.clear();
    c.teleport(run.restart.x, run.restart.z, run.restart.yaw);
    c.player.health = Math.max(c.player.health, c.player.maxHealth * 0.75);
    c.wanted.clear(true);
    for (let i = 0; i < run.checkpoint; i++) if (run.steps[i].replay) run.steps[i].enter?.(c, run);
    run.step.enter?.(c, run);
    c.hud.toast(t('toasts.checkpoint', { reason: t(this.failReason) }), 'info');
  }

  /** Drops the active mission without reward. */
  abandon(): void {
    const run = this.active;
    if (!run) return;
    this.cleanup(run);
    this.active = null;
    this.retryTimer = 0;
    this.c.hud.setObjective(null);
    this.c.hud.toast(t('toasts.abandoned', { title: missionTitle(run.def) }), 'warn');
  }

  private complete(): void {
    const c = this.c;
    const run = this.active!;
    const def = run.def;
    this.cleanup(run);
    this.active = null;
    const first = !c.progress.missionsDone.has(def.id);
    c.progress.missionsDone.add(def.id);
    c.progress.count('missions');
    if (def.honor) c.progress.addHonor(def.honor);
    def.onComplete?.(c);
    if (def.cash > 0) c.addCash(def.cash);
    c.hud.setObjective(null);
    if (def.kind !== 'activity') {
      c.hud.banner({ kicker: t('banners.passed'), title: bannerTitle(def), sub: def.cash > 0 ? `+${money(def.cash)}` : upper(missionReward(def)), tone: 'passed' });
      c.audio.missionPassed();
    }
    if (first || def.kind !== 'activity') c.save(t('toasts.autosaved'));
  }

  private cleanup(run: MissionRun): void {
    const c = this.c;
    for (const fn of run.cleanups) fn();
    run.cleanups.length = 0;
    run.interactables.length = 0;
    for (const e of c.hostiles.pool) if (e.active && e.group.startsWith('m:')) e.retire();
    c.director.cancel();
    c.cinematic(false);
    c.wanted.suspended = false;
    c.env.weather.release();
  }

  reset(): void {
    if (this.active) this.cleanup(this.active);
    this.active = null;
    this.retryTimer = 0;
  }

  /** Where the HUD should point right now. */
  targets(): readonly Vec2[] {
    const run = this.active;
    if (!run || this.retryTimer > 0) return NO_TARGETS;
    return run.step.targets?.(this.c, run) ?? NO_TARGETS;
  }

  /** Pushes the objective tracker to the HUD (only when it changed, plus live timer/distance). */
  syncHud(): void {
    const c = this.c;
    const run = this.active;
    if (!run) {
      // Free roam: point at whoever has the next chapter of the story.
      const next = this.defs.find((d) => d.kind === 'story' && this.availability(d).ok);
      const key = next ? `next:${next.id}:${getLang()}` : 'none';
      if (key === this.objectiveKey) return;
      this.objectiveKey = key;
      if (!next) {
        c.hud.setObjective(null);
        return;
      }
      const at = ANCHORS[castDef(next.giver).anchor(c.progress.flags)];
      c.hud.setObjective({ mission: t('hud.story'), text: t('objectives.findGiver', { name: next.giverName, zone: zoneAt(at.x, at.z) }) });
      return;
    }
    if (this.retryTimer > 0) return;
    const step = run.step;
    const text = typeof step.text === 'function' ? step.text(c, run) : step.text ? t(step.text) : '';
    const progress = step.progress?.(c, run);
    const timer = step.timer?.(c, run);
    const tgt = this.targets()[0];
    const distance = tgt ? Math.round(Math.hypot(tgt.x - c.player.position.x, tgt.z - c.player.position.z)) : undefined;
    const key = `${getLang()}|${run.index}|${text}|${progress}|${timer === undefined ? '' : Math.ceil(timer)}|${distance === undefined ? '' : Math.round(distance / 5)}`;
    if (key === this.objectiveKey) return;
    this.objectiveKey = key;
    const o: HudObjective = { mission: missionTitle(run.def), text, progress, timer, distance };
    c.hud.setObjective(o);
  }

  journal(): JournalEntry[] {
    const done = this.c.progress.missionsDone;
    return this.defs.map((def) => {
      const a = this.availability(def);
      const status = this.active?.def === def ? 'active' : done.has(def.id) && !def.repeatable ? 'done' : a.ok ? 'available' : a.reason === 'Locked' ? 'locked' : 'available';
      return {
        id: def.id,
        title: status === 'locked' ? '???' : missionTitle(def),
        kind: def.kind,
        giver: status === 'locked' ? t('journal.unknown') : missionGiver(def),
        place: status === 'locked' ? '—' : def.place,
        status,
        summary: status === 'locked' ? t('journal.lockedSummary') : missionSummary(def) + (!a.ok && a.reason !== 'Done' && a.reason !== 'Locked' ? ` (${availabilityText(a)})` : ''),
        reward: missionReward(def),
      };
    });
  }
}

const NO_TARGETS: readonly Vec2[] = [];
