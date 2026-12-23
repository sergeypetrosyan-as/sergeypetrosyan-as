import * as THREE from 'three';
import type { AudioEngine } from '../audio/types.ts';
import { bioTime } from '../bio/common.ts';
import { t } from '../i18n.ts';
import type { Control, Evidence, Inspectable, LabelHandle, Mission, MissionContext, MissionFactory, MissionId, Readout } from '../missions/types.ts';
import { CameraRig } from './camera.ts';
import { DEFAULT_LOOK, Renderer } from './renderer.ts';
import type { Quality } from './renderer.ts';

export const MISSION_IDS: MissionId[] = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7'];
export const ACHIEVEMENTS = ['firstLook', 'cartographer', 'perfectQuiz', 'm1_spotter', 'm2_scout', 'm3_brakesOff', 'm4_lockAndKey', 'm5_balance', 'm6_planner', 'm7_tumorBoard', 'scholar', 'graduate'] as const;

export interface Save {
  missions: Partial<Record<MissionId, { done: boolean; best: number }>>;
  achievements: string[];
  introSeen: boolean;
  settings: { quality: Quality; volume: number; music: number; sfx: number };
}
const KEY = 'cancer-cure-3d:v1';
const freshSave = (): Save => ({ missions: {}, achievements: [], introSeen: false, settings: { quality: 'high', volume: 0.8, music: 0.7, sfx: 0.9 } });

/** A non-interactive 3D scene: the menu backdrop and the opening cinematic. */
export interface Backdrop { group: THREE.Group; background?: THREE.Color; fog?: THREE.FogExp2 | null; update(dt: number, time: number): void; dispose(): void }
/** The opening film drives the camera itself and reports when it is over. */
export interface Film extends Backdrop { readonly finished: boolean; skip(): void }

export interface LabelView { key: string; anchor: () => THREE.Vector3; evidence?: Evidence; tone?: string; visible: boolean; el?: HTMLElement }

/** What the app needs from the DOM layer. */
export interface AppUi {
  missionStarted(id: MissionId, steps: number): void;
  stepChanged(index: number, step: { id: string; evidence?: Evidence }): void;
  stepProgress(k: number): void;
  setControls(list: Control[]): void;
  setReadouts(list: Readout[]): void;
  showInfo(i: Inspectable | null): void;
  setHover(i: Inspectable | null): void;
  caption(text: string | null): void;
  compare(cfg: { before: string; after: string; value?: number; onChange: (k: number) => void } | null): void;
  panel(el: HTMLElement | null): void;
  toast(text: string, tone?: string): void;
  achievement(id: string): void;
  labelAdded(l: LabelView): void;
  labelRemoved(l: LabelView): void;
  startQuiz(mission: Mission): void;
  frame(dt: number): void;
  filmCaption(text: string | null): void;
  filmEnded(): void;
}

export class App {
  readonly renderer: Renderer;
  readonly rig: CameraRig;
  save: Save;
  ui!: AppUi;
  time = 0;
  private last = 0;
  missionId: MissionId | null = null;
  mission: Mission | null = null;
  stepIndex = 0;
  paused = false;
  private backdrop: Backdrop | null = null;
  film: Film | null = null;
  private inspectables = new Map<string, Inspectable>();
  private seen = new Set<string>();
  private hover: Inspectable | null = null;
  current: Inspectable | null = null;
  private returnView: { pos: THREE.Vector3; look: THREE.Vector3 } | null = null;
  readonly labels = new Set<LabelView>();
  private ray = new THREE.Raycaster();
  private mouse = new THREE.Vector2(9, 9);
  private pickClock = 0;
  private captionTimer = 0;
  private stepDone = false;
  /** Factories are registered by main.ts so the engine does not import mission code. */
  factories: Partial<Record<MissionId, MissionFactory>> = {};
  makeMenu: ((app: App) => Backdrop) | null = null;
  makeFilm: ((app: App) => Film) | null = null;

  constructor(readonly canvas: HTMLCanvasElement, readonly audio: AudioEngine) {
    this.renderer = new Renderer(canvas);
    this.rig = new CameraRig(this.renderer.camera, canvas);
    this.save = this.load();
    this.applySettings();
    canvas.addEventListener('pointermove', (e) => { this.mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1); });
    canvas.addEventListener('pointerleave', () => this.mouse.set(9, 9));
    canvas.addEventListener('pointerup', (e) => {
      if (this.rig.dragged || e.button !== 0) return;
      this.mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      const hit = this.pick();
      if (hit) this.openInfo(hit.item, hit.point);
    });
  }

  // ───────── persistence ─────────
  private load(): Save {
    try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw) as Partial<Save>; const f = freshSave(); return { ...f, ...s, settings: { ...f.settings, ...(s.settings ?? {}) } }; } } catch { /* private mode or corrupt data: start fresh */ }
    return freshSave();
  }
  persist(): void { try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* storage unavailable */ } }
  resetProgress(): void { const settings = this.save.settings; this.save = { ...freshSave(), settings }; this.persist(); }
  applySettings(): void {
    const s = this.save.settings;
    this.renderer.setQuality(s.quality);
    this.audio.setVolume(s.volume, s.music, s.sfx);
  }
  unlocked(id: MissionId): boolean { const i = MISSION_IDS.indexOf(id); return i === 0 || !!this.save.missions[MISSION_IDS[i - 1]!]?.done; }
  achieve(id: string): void {
    if (this.save.achievements.includes(id) || !(ACHIEVEMENTS as readonly string[]).includes(id)) return;
    this.save.achievements.push(id); this.persist();
    this.audio.sfx('achievement'); this.ui.achievement(id);
  }

  // ───────── scenes ─────────
  boot(): void { this.last = performance.now(); requestAnimationFrame(this.loop); }

  private clearScene(): void {
    if (this.mission) { this.renderer.scene.remove(this.mission.group); this.mission.dispose(); this.mission = null; this.missionId = null; }
    if (this.backdrop) { this.renderer.scene.remove(this.backdrop.group); this.backdrop.dispose(); this.backdrop = null; }
    this.film = null;
    this.inspectables.clear(); this.seen.clear(); this.hover = null; this.current = null; this.returnView = null;
    for (const l of [...this.labels]) { this.labels.delete(l); this.ui.labelRemoved(l); }
    this.ui.setControls([]); this.ui.setReadouts([]); this.ui.showInfo(null); this.ui.caption(null); this.ui.compare(null); this.ui.panel(null); this.ui.setHover(null);
    const r = this.renderer;
    r.barsTarget = 0; r.desatTarget = 0; r.dof = false; r.applyLook(DEFAULT_LOOK);
    r.camera.fov = 50; r.camera.updateProjectionMatrix();
    this.rig.free = true; this.rig.drift = 0; this.rig.bounds = 40; this.rig.minDist = 0.6; this.rig.maxDist = 60; this.rig.boundsCenter.set(0, 0, 0);
    this.paused = false;
  }

  private stage(b: Backdrop): void {
    const s = this.renderer.scene;
    s.add(b.group);
    s.background = b.background ?? new THREE.Color(0x04070c);
    s.fog = b.fog ?? null;
  }

  toMenu(): void {
    if (this.backdrop && !this.film && !this.mission) return;
    this.clearScene();
    if (this.makeMenu) { this.backdrop = this.makeMenu(this); this.stage(this.backdrop); }
    this.rig.free = false;
    this.audio.music('menu'); this.audio.heartbeat(0);
  }

  playFilm(): void {
    this.clearScene();
    if (!this.makeFilm) { this.ui.filmEnded(); return; }
    this.film = this.makeFilm(this); this.backdrop = this.film; this.stage(this.film);
    this.rig.free = false;
    this.renderer.barsTarget = 1;
    this.audio.music('intro');
  }

  startMission(id: MissionId): void {
    const factory = this.factories[id];
    if (!factory) return;
    this.clearScene();
    this.missionId = id;
    const m = factory(this.context(id));
    this.mission = m;
    this.stage({ group: m.group, background: m.background, fog: m.fog, update: () => undefined, dispose: () => undefined });
    if (m.look) this.renderer.applyLook(m.look);
    this.rig.bounds = m.bounds ?? 30; this.rig.minDist = m.minDist ?? 0.8; this.rig.maxDist = m.maxDist ?? 45;
    this.rig.set(m.home.pos, m.home.look);
    this.stepIndex = -1;
    this.ui.missionStarted(id, m.steps.length);
    this.audio.heartbeat(58);
    this.gotoStep(0);
  }

  private gotoStep(i: number): void {
    const m = this.mission;
    if (!m) return;
    if (this.stepIndex >= 0) m.steps[this.stepIndex]?.exit?.();
    this.closeInfo(false);
    if (i >= m.steps.length) { this.audio.duck(0.6); this.ui.startQuiz(m); return; }
    this.stepIndex = i; this.stepDone = false;
    const step = m.steps[i]!;
    this.ui.stepChanged(i, step);
    step.enter?.();
  }
  nextStep(): void { if (this.mission && this.stepDone) { this.audio.sfx('uiClick'); this.gotoStep(this.stepIndex + 1); } }
  /** For reviewers and replay: jump without meeting the goal. */
  skipStep(): void { if (this.mission) this.gotoStep(this.stepIndex + 1); }

  /** Quiz finished: store the result and hand out achievements. `score` is the fraction answered correctly first time. */
  finishMission(score: number): void {
    const id = this.missionId;
    if (!id) return;
    this.audio.duck(0);
    const prev = this.save.missions[id];
    this.save.missions[id] = { done: true, best: Math.max(prev?.best ?? 0, score) };
    this.persist();
    this.audio.sfx('missionComplete'); this.audio.music('hope');
    if (id === 'm1') this.achieve('firstLook');
    if (this.inspectables.size > 0 && [...this.inspectables.keys()].every((k) => this.seen.has(k))) this.achieve('cartographer');
    if (score >= 1) this.achieve('perfectQuiz');
    if (MISSION_IDS.every((m) => this.save.missions[m]?.done)) {
      this.achieve('graduate');
      if (MISSION_IDS.every((m) => (this.save.missions[m]?.best ?? 0) >= 1)) this.achieve('scholar');
    }
  }

  // ───────── inspection ─────────
  private pick(): { item: Inspectable; point: THREE.Vector3 } | null {
    if (!this.mission || this.paused || this.rig.flying) return null;
    this.ray.setFromCamera(this.mouse, this.renderer.camera);
    let best: { item: Inspectable; point: THREE.Vector3; d: number } | null = null;
    for (const item of this.inspectables.values()) {
      if (item === this.current || (item.enabled && !item.enabled()) || !item.object.visible) continue;
      const hit = this.ray.intersectObject(item.object, true)[0];
      if (hit && (!best || hit.distance < best.d)) best = { item, point: hit.point, d: hit.distance };
    }
    return best;
  }

  openInfo(item: Inspectable, at?: THREE.Vector3): void {
    if (this.current) this.current.highlight?.(0);
    else this.returnView = { pos: this.rig.position.clone(), look: this.rig.target.clone() };
    this.current = item; this.seen.add(item.id);
    const box = new THREE.Box3().setFromObject(item.object), sphere = box.getBoundingSphere(new THREE.Sphere());
    const instanced = (item.object as THREE.InstancedMesh).isInstancedMesh;
    const point = item.anchor ? item.anchor() : instanced && at ? at.clone() : sphere.center;
    const dist = item.distance ?? (instanced ? 4 : Math.max(0.6, sphere.radius * 3.2));
    void this.rig.focus(point, dist, 1.1);
    item.highlight?.(1); item.onInspect?.();
    this.audio.sfx('inspect');
    this.ui.showInfo(item);
  }

  closeInfo(flyBack = true): void {
    if (!this.current) return;
    this.current.highlight?.(0); this.current = null;
    this.ui.showInfo(null);
    if (flyBack && this.returnView) void this.rig.flyTo(this.returnView.pos, this.returnView.look, 0.9);
    this.returnView = null;
  }

  private context(id: MissionId): MissionContext {
    const app = this;
    return {
      id, renderer: this.renderer, scene: this.renderer.scene, camera: this.rig, audio: this.audio, quality: this.save.settings.quality, t,
      inspect: {
        add: (i) => { this.inspectables.set(i.id, i); },
        remove: (k) => { if (this.current?.id === k) this.closeInfo(false); this.inspectables.delete(k); },
        seen: (k) => this.seen.has(k),
        count: (ids) => (ids ?? [...this.inspectables.keys()]).filter((k) => this.seen.has(k)).length,
        open: (k) => { const i = this.inspectables.get(k); if (i) this.openInfo(i); },
      },
      controls: (list) => this.ui.setControls(list),
      readouts: (list) => this.ui.setReadouts(list),
      label(key, anchor, opts): LabelHandle {
        const fn = typeof anchor === 'function' ? anchor : (): THREE.Vector3 => anchor.getWorldPosition(new THREE.Vector3());
        const l: LabelView = { key, anchor: fn, evidence: opts?.evidence, tone: opts?.tone, visible: true };
        app.labels.add(l); app.ui.labelAdded(l);
        return { remove: () => { if (app.labels.delete(l)) app.ui.labelRemoved(l); }, setVisible: (v) => { l.visible = v; } };
      },
      caption: (key, seconds) => { this.ui.caption(key ? t(key) : null); this.captionTimer = key ? seconds ?? 0 : 0; },
      compare: (cfg) => this.ui.compare(cfg),
      panel: (el) => this.ui.panel(el),
      toast: (key, tone) => this.ui.toast(t(key), tone),
      achieve: (a) => this.achieve(a),
    };
  }

  // ───────── frame ─────────
  private loop = (now: number): void => {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.tick(dt);
  };

  /** One frame. Public so tests can drive the clock by hand. */
  tick(dt: number): void {
    const sim = this.paused ? 0 : dt;
    this.time += sim; bioTime.value = this.time;
    const m = this.mission;
    if (m && sim > 0) {
      const step = m.steps[this.stepIndex];
      step?.update?.(sim, this.time);
      m.update(sim, this.time);
      if (step) {
        const k = Math.max(0, Math.min(1, step.progress()));
        this.ui.stepProgress(k);
        if (k >= 1 && !this.stepDone) { this.stepDone = true; this.audio.sfx('objective'); }
      }
      if (this.captionTimer > 0) { this.captionTimer -= sim; if (this.captionTimer <= 0) this.ui.caption(null); }
      if ((this.pickClock += dt) > 0.07) {
        this.pickClock = 0;
        const h = this.pick()?.item ?? null;
        if (h !== this.hover) {
          if (this.hover && this.hover !== this.current) this.hover.highlight?.(0);
          this.hover = h;
          if (h) { h.highlight?.(0.6); this.audio.sfx('uiHover', { gain: 0.5 }); }
          this.ui.setHover(h);
        }
      }
    } else if (this.backdrop && sim > 0) {
      this.backdrop.update(sim, this.time);
      if (this.film?.finished) { this.film = null; this.renderer.barsTarget = 0; this.save.introSeen = true; this.persist(); this.ui.filmEnded(); }
    }
    this.rig.update(dt);
    this.ui.frame(dt);
    this.renderer.render(dt, this.time);
  }
}
