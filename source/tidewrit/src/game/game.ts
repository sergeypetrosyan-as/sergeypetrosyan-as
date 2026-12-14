import * as THREE from 'three';
import { Emitter, clamp, fmtClock, smoothstep } from '../core/util.ts';
import { clockOf, goodAmount, metresPlain, num, onLangChange, placeName, resultText, roleName, t } from '../i18n.ts';
import { Actors } from '../entities/actors.ts';
import { FollowCamera, Player } from '../entities/player.ts';
import * as act from '../sim/actions.ts';
import { createState } from '../sim/data.ts';
import { Sim } from '../sim/sim.ts';
import { tideRate } from '../sim/tide.ts';
import type { Result } from '../sim/types.ts';
import { Cinematics, ENDING_SHOTS, INTRO } from '../story/cinematics.ts';
import { Story } from '../story/story.ts';
import type { StoryHost, StoryState } from '../story/story.ts';
import type { InteractPoint } from '../world/architecture.ts';
import { PADS, PLACES, SITE, SITES, WEIR } from '../world/layout.ts';
import type { Site } from '../world/layout.ts';
import { World } from '../world/world.ts';
import type { AudioApi, ContextPanel, GameApi, GameEvents, GameMode, MapMark, MissionView, MusicMood, PageView, PlayerView, Settings, SlotInfo } from './api.ts';
import { Gleaning } from './gleaning.ts';
import type { GleanNode } from './gleaning.ts';
import { Input } from './input.ts';
import { Post } from './post.ts';

/** One game day lasts this many real seconds at time scale 1. */
const DAY_SECONDS = 1200;
const SAVE_KEY = 'tidewrit.save.';
const SETTINGS_KEY = 'tidewrit.settings';
const QUALITY = {
  low: { ratio: 0.85, post: false, shadows: 0, veg: 0.3 },
  medium: { ratio: 1.25, post: true, shadows: 1024, veg: 0.6 },
  high: { ratio: 1.75, post: true, shadows: 2048, veg: 1 },
} as const;

interface SaveFile {
  v: number;
  sim: string;
  story: StoryState;
  player: { x: number; y: number; z: number; yaw: number };
  skimmer: { x: number; z: number; rot: number };
  glean: number;
  meta: SlotInfo;
}

const DEFAULT_SETTINGS: Settings = { quality: 'high', master: 0.8, music: 0.6, sfx: 0.8, sensitivity: 1, invertY: false, timeScale: 1, fov: 62, hints: true };

/** The district id under a point; the HUD shows `districts.<id>`. */
function districtOf(x: number, z: number, ground: number): string {
  const inPad = (i: number, m: number): boolean => Math.abs(x - PADS[i][0]) < PADS[i][2] + m && Math.abs(z - PADS[i][1]) < PADS[i][3] + m;
  if (Math.abs(z - WEIR.z) < 8 && x > WEIR.x0 - 4 && x < WEIR.x1 + 4) return 'weir';
  if (inPad(0, 10)) return 'sluicegate';
  if (inPad(1, 8)) return 'lowRows';
  if (inPad(2, 8)) return 'yard';
  if (inPad(3, 6)) return 'pans';
  if (inPad(4, 10)) return 'drowned';
  if (inPad(6, 10)) return 'drycrown';
  if (Math.hypot(x - SITE.hulk.x, z - SITE.hulk.z) < 40) return 'hulk';
  if (ground < 1.9) return 'flats';
  if (ground > 13) return 'moor';
  return 'strand';
}

/**
 * The running game: owns the renderer and the frame loop, connects the simulation to the
 * world, the player, the story, and — through `GameApi` — to the interface and audio.
 */
export class Game implements GameApi {
  readonly events = new Emitter<GameEvents>();
  readonly settings: Settings;
  readonly audio: AudioApi;
  mode: GameMode = 'loading';
  sim: Sim;

  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(62, 1, 0.25, 2600);
  private post!: Post;
  private world!: World;
  private actors!: Actors;
  private gleaning!: Gleaning;
  private hero!: Player;
  private follow = new FollowCamera();
  private cinema = new Cinematics();
  private story: Story;
  private input: Input;

  private uiOpen = false;
  private inDialogue = false;
  private last = 0;
  private time = 0;
  private storyTimer = 0;
  private promptText: string | null = null;
  private gleanHold = 0;
  private restCtx: { where: string; cost: number } | null = null;
  private warnedTide = false;
  private fadeTarget = 0;
  private musicOverride = 0;
  private dynScale = 1;
  private frameAcc = 0;
  private frameCount = 0;
  private simUnsubs: (() => void)[] = [];
  private storyHost: StoryHost;
  private endingPending: string | null = null;
  private drowning = false;

  constructor(canvas: HTMLCanvasElement, audio: AudioApi) {
    this.audio = audio;
    this.settings = { ...DEFAULT_SETTINGS, ...this.readJson<Partial<Settings>>(SETTINGS_KEY) };
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.input = new Input(canvas);
    this.sim = new Sim(createState(20261130));
    const game = this;
    this.storyHost = {
      get sim() {
        return game.sim;
      },
      playerPos: () => this.hero.pos,
      toast: (text, tone) => this.events.emit('toast', { text, tone }),
      openContext: (panel) => this.openContext(panel),
      giveSkimmer: () => this.giveSkimmer(true),
      ending: (kind) => (this.endingPending = kind),
      sfx: (name) => this.audio.sfx(name),
      music: (mood) => this.setMusic(mood, 90),
      save: () => this.save(0),
    };
    this.story = new Story(this.storyHost);
    audio.setVolumes(this.settings.master, this.settings.music, this.settings.sfx);
    this.input.onLockChange = (locked) => {
      if (!locked && this.mode === 'playing' && !this.uiOpen && !this.inDialogue) this.pause(true);
    };
    canvas.addEventListener('click', () => {
      if (this.mode === 'playing' && !this.uiOpen) this.input.lock();
    });
    window.addEventListener('resize', () => this.resize());
    // A language switch re-sends the interaction prompt in the new language on the next frame.
    onLangChange(() => (this.promptText = '\u0000'));
    this.cinema.onShot = (shot) => this.events.emit('cinematic', { active: !!shot, title: shot?.title, caption: shot?.caption });
  }

  // ───────────────────────── boot ─────────────────────────

  async boot(): Promise<void> {
    // Yield so the loading screen can paint; the timer covers a throttled background tab.
    const frame = (): Promise<void> => new Promise((r) => {
      requestAnimationFrame(() => r());
      window.setTimeout(r, 120);
    });
    const progress = (p: number, label: string): void => this.events.emit('loading', { progress: p, label: t(`loading.${label}`) });
    this.setMode('loading');
    progress(0.03, 'almanac');
    await frame();
    await frame();
    const q = QUALITY[this.settings.quality];
    this.world = new World(this.scene, (site) => this.sim.plot(site)?.elev, q.veg, progress);
    await frame();
    progress(0.82, 'waking');
    this.actors = new Actors(this.world);
    this.gleaning = new Gleaning(this.world);
    this.hero = new Player(this.world.mats);
    this.hero.onStep = (surface) => this.audio.footstep(surface);
    this.hero.onSplash = () => this.audio.sfx('splash');
    this.scene.add(this.actors.group, this.gleaning.group, this.hero.figure.root, this.hero.skimmer.root);
    this.post = new Post(this.renderer, this.scene, this.camera);
    this.applyQuality(false);
    // The menu's backdrop world starts in full morning light.
    this.sim.advance(1.5);
    this.bindSim(true);
    this.hero.figure.root.visible = false;
    this.hero.skimmer.root.visible = false;
    await frame();
    // Warm the shaders so the first real frame does not hitch.
    this.camera.position.set(-250, 60, 320);
    this.camera.lookAt(-80, 0, 0);
    this.world.update(0.016, this.sim, new THREE.Vector3(-80, 3, 0), this.renderer);
    this.renderer.compile(this.scene, this.camera);
    progress(1, 'lowWater');
    await frame();
    this.setMode('menu');
    this.audio.music('menu');
    this.last = performance.now();
    requestAnimationFrame((t) => this.frame(t));
  }

  private bindSim(fresh: boolean): void {
    for (const off of this.simUnsubs) off();
    const ev = this.sim.events;
    this.simUnsubs = [
      ev.on('tideTurn', ({ high, level }) => {
        this.warnedTide = false;
        if (this.mode !== 'playing') return;
        this.audio.bell(high ? 2 : 1, this.world.built.bell.x, this.world.built.bell.z);
        this.events.emit('toast', { text: t(high ? 'toasts.highWater' : 'toasts.lowWater', { level: metresPlain(level) }), tone: 'tide' });
      }),
      ev.on('day', () => {
        if (this.mode === 'playing' || this.mode === 'paused') this.save(0);
      }),
      ev.on('flood', ({ plot }) => {
        if (plot.owner === 'player' && this.mode === 'playing') this.events.emit('toast', { text: t('toasts.flooding', { place: placeName(plot.name) }), tone: 'bad' });
      }),
      ev.on('bankRun', ({ started }) => {
        if (this.mode === 'playing') this.events.emit('toast', { text: t(started ? 'toasts.runStarted' : 'toasts.runOver'), tone: started ? 'bad' : 'info' });
      }),
      ev.on('paperDue', ({ paper, paid }) => {
        if (this.mode !== 'playing') return;
        this.audio.sfx(paid ? 'stamp' : 'deny');
        this.events.emit('toast', { text: paid ? t('toasts.notePaid', { amount: num(paper.amount) }) : t('toasts.noteUnpaid'), tone: paid ? 'good' : 'bad' });
      }),
    ];
    this.actors.bind(this.sim);
    this.world.settle(this.sim);
    this.events.emit('simReplaced', { fresh });
  }

  private setMode(mode: GameMode): void {
    this.mode = mode;
    this.events.emit('mode', { mode });
  }

  // ───────────────────────── settings & quality ─────────────────────────

  setSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
    this.settings[key] = value;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    if (key === 'master' || key === 'music' || key === 'sfx') this.audio.setVolumes(this.settings.master, this.settings.music, this.settings.sfx);
    if (key === 'quality') this.applyQuality(true);
    if (key === 'fov') this.resize();
  }

  private applyQuality(rebuildVeg: boolean): void {
    const q = QUALITY[this.settings.quality];
    this.post.enabled = q.post;
    this.world.setShadows(q.shadows > 0, q.shadows || 1024);
    if (rebuildVeg) this.world.setVegetation(q.veg);
    this.dynScale = 1;
    this.resize();
  }

  private resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio, QUALITY[this.settings.quality].ratio) * this.dynScale;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.post?.setSize(w, h, ratio);
    this.camera.aspect = w / h;
    this.camera.fov = this.settings.fov;
    this.camera.updateProjectionMatrix();
  }

  /** Adaptive resolution: give up pixels before giving up frames, and take them back when there is room. */
  private adapt(dt: number): void {
    this.frameAcc += dt;
    this.frameCount++;
    if (this.frameAcc < 2) return;
    const fps = this.frameCount / this.frameAcc;
    this.frameAcc = 0;
    this.frameCount = 0;
    const before = this.dynScale;
    if (fps < 34) this.dynScale = Math.max(0.6, this.dynScale - 0.1);
    else if (fps > 56) this.dynScale = Math.min(1, this.dynScale + 0.05);
    if (before !== this.dynScale) this.resize();
  }

  // ───────────────────────── GameApi: views ─────────────────────────

  player(): PlayerView {
    const p = this.hero;
    return {
      x: p.pos.x, y: p.pos.y, z: p.pos.z, yaw: this.follow.yaw, ground: p.ground, swimming: p.swimming, onSkimmer: p.mounted, breath: p.breath,
      gleanLeft: this.gleaning.left, district: districtOf(p.pos.x, p.pos.z, p.ground),
    };
  }
  missions(): MissionView[] {
    return this.story.missionViews();
  }
  pages(): PageView[] {
    return this.story.pageViews();
  }
  mapMarks(): MapMark[] {
    const marks = this.story.marks();
    if (this.hero.hasSkimmer && !this.hero.mounted) marks.push({ x: this.hero.skimmer.pos.x, z: this.hero.skimmer.pos.z, label: t('map.mudskate'), kind: 'skimmer' });
    return marks;
  }
  sites(): Site[] {
    return SITES;
  }
  heightAt(x: number, z: number): number {
    return this.world.field.at(x, z);
  }

  // ───────────────────────── GameApi: session ─────────────────────────

  newGame(): void {
    if (this.mode === 'loading') return;
    this.audio.unlock();
    this.sim = new Sim(createState((Date.now() % 900000) + 1000));
    this.story = new Story(this.storyHost);
    this.bindSim(true);
    this.gleaning.left = 10;
    this.endingPending = null;
    const sp = PLACES.spawn;
    this.hero.mounted = false;
    this.hero.hasSkimmer = false;
    this.hero.skimmer.root.visible = false;
    this.hero.figure.root.visible = true;
    this.hero.teleport(sp.x, sp.z, this.world);
    this.hero.heading = -Math.PI / 2;
    this.follow.snap(this.hero.pos, -1.9);
    this.setMode('cinematic');
    this.audio.music('explore');
    this.cinema.play(INTRO, () => {
      this.setMode('playing');
      this.input.lock();
      this.events.emit('toast', { text: t('toasts.welcome'), tone: 'info' });
      this.save(0);
    });
  }

  hasSave(): boolean {
    return this.slots().some((s) => s !== null);
  }

  continueGame(): boolean {
    const best = this.slots().filter((s): s is SlotInfo => s !== null).sort((a, b) => b.savedAt - a.savedAt)[0];
    return best ? this.load(best.slot) : false;
  }

  slots(): (SlotInfo | null)[] {
    return [0, 1, 2, 3].map((i) => this.readJson<SaveFile>(SAVE_KEY + i)?.meta ?? null);
  }

  save(slot: number): void {
    if (!this.hero || this.mode === 'menu' || this.mode === 'loading' || this.mode === 'cinematic') return;
    const active = this.story.missionViews().find((m) => m.state === 'active' && m.main);
    const p = this.hero;
    const file: SaveFile = {
      v: 1, sim: this.sim.serialize(), story: this.story.state,
      player: { x: p.pos.x, y: p.pos.y, z: p.pos.z, yaw: this.follow.yaw },
      skimmer: { x: p.skimmer.pos.x, z: p.skimmer.pos.z, rot: p.skimmer.rot },
      glean: this.gleaning.left,
      meta: { slot, day: this.sim.day, clock: fmtClock(this.sim.hod), netWorth: this.sim.playerNetWorth(), savedAt: Date.now(), chapter: this.story.state.ending ? 'After the Weir' : (active ? this.story.englishTitle(active.id) : 'Free tide') },
    };
    try {
      localStorage.setItem(SAVE_KEY + slot, JSON.stringify(file));
      this.events.emit('saved', { slot });
    } catch {
      this.events.emit('toast', { text: t('toasts.saveFailed'), tone: 'bad' });
    }
  }

  load(slot: number): boolean {
    const file = this.readJson<SaveFile>(SAVE_KEY + slot);
    if (!file || file.v !== 1 || this.mode === 'loading') return false;
    this.audio.unlock();
    try {
      this.sim = new Sim(JSON.parse(file.sim));
    } catch {
      return false;
    }
    this.story = new Story(this.storyHost, file.story);
    this.bindSim(false);
    this.gleaning.left = file.glean;
    this.endingPending = null;
    const p = this.hero;
    p.mounted = false;
    p.figure.root.visible = true;
    p.teleport(file.player.x, file.player.z, this.world, file.player.y);
    this.follow.snap(p.pos, file.player.yaw);
    p.hasSkimmer = this.story.flag('skimmer') > 0;
    p.skimmer.root.visible = p.hasSkimmer;
    if (p.hasSkimmer) p.skimmer.place(file.skimmer.x, file.skimmer.z, file.skimmer.rot, this.world, this.sim.level());
    this.cinema.active = false;
    this.events.emit('cinematic', { active: false });
    this.uiOpen = false;
    this.inDialogue = false;
    this.input.enabled = true;
    this.setMode('playing');
    this.audio.music('explore');
    this.events.emit('missions', { changed: 'load' });
    return true;
  }

  pause(on: boolean): void {
    if (on && this.mode === 'playing') {
      this.setMode('paused');
      this.input.unlock();
      this.audio.suspend(true);
    } else if (!on && (this.mode === 'paused' || this.mode === 'ending')) {
      this.audio.suspend(false);
      this.setMode('playing');
      this.input.lock();
    }
  }

  quitToMenu(): void {
    if (this.mode === 'paused' || this.mode === 'playing' || this.mode === 'ending') {
      this.setMode('paused');
      this.save(0);
    }
    this.audio.suspend(false);
    this.input.unlock();
    this.hero.figure.root.visible = false;
    this.hero.skimmer.root.visible = false;
    this.events.emit('dialogue', { view: null });
    this.events.emit('context', { panel: null });
    this.uiOpen = false;
    this.inDialogue = false;
    this.setMode('menu');
    this.audio.music('menu');
  }

  skipCinematic(): void {
    this.cinema.skip();
  }

  // ───────────────────────── GameApi: interaction ─────────────────────────

  choose(optionId: string): void {
    const next = this.story.choose(optionId);
    this.audio.sfx('ui_click');
    this.inDialogue = !!next;
    this.events.emit('dialogue', { view: next });
    this.events.emit('missions', { changed: 'dialogue' });
    if (!next && this.endingPending) this.showEnding();
  }

  closeDialogue(): void {
    this.story.current = null;
    this.inDialogue = false;
    this.events.emit('dialogue', { view: null });
  }

  private showEnding(): void {
    const kind = this.endingPending!;
    this.endingPending = null;
    this.setMode('cinematic');
    this.cinema.play(ENDING_SHOTS, () => {
      this.setMode('ending');
      this.input.unlock();
      this.events.emit('ending', { kind });
    });
  }

  rest(hours: number): Result {
    const ctx = this.restCtx;
    if (!ctx) return { ok: false, msg: 'There is nowhere to lie down here.', key: 'noBed' };
    const p = this.sim.s.player;
    if (p.cash < ctx.cost) return { ok: false, msg: `A room is ${ctx.cost} marks.`, key: 'roomCost', params: { amount: ctx.cost } };
    if (ctx.cost > 0) {
      p.cash -= ctx.cost;
      const tavern = this.sim.firm('tavern');
      (tavern?.alive ? tavern : this.sim.s.markets.exchange).cash += ctx.cost;
    }
    const steps = Math.round(clamp(hours, 1, 12) * 4);
    for (let i = 0; i < steps; i++) this.sim.advance(0.25);
    this.actors.settle(this.sim);
    this.world.settle(this.sim);
    this.post.fade = 1;
    this.fadeTarget = 0;
    this.story.tick();
    this.save(0);
    const sea = this.sim.level();
    const making = tideRate(this.sim.s.t, this.sim.mods) > 0;
    return {
      ok: true,
      msg: `You wake at ${fmtClock(this.sim.hod)} on day ${this.sim.day}. The sea stands at ${sea.toFixed(1)} m and is ${making ? 'making' : 'falling'}.`,
      key: making ? 'wokeMaking' : 'wokeFalling',
      params: { clock: clockOf(this.sim.hod), day: this.sim.day, level: metresPlain(sea) },
    };
  }

  report(result: Result): void {
    this.audio.sfx(result.ok ? 'coin' : 'deny');
    this.events.emit('toast', { text: resultText(result), tone: result.ok ? 'good' : 'bad' });
  }

  setUiOpen(open: boolean): void {
    this.uiOpen = open;
    this.input.enabled = !open;
    if (open) this.input.unlock();
    else {
      this.restCtx = null;
      this.inDialogue = !!this.story.current;
      if (this.mode === 'playing') this.input.lock();
      this.story.tick();
      this.events.emit('missions', { changed: 'ui' });
    }
  }

  private openContext(panel: ContextPanel): void {
    this.audio.sfx('ui_open');
    this.events.emit('context', { panel });
  }

  private giveSkimmer(announce: boolean): void {
    const p = this.hero;
    p.hasSkimmer = true;
    p.skimmer.root.visible = true;
    p.skimmer.place(PLACES.skimmer.x, PLACES.skimmer.z, 2.4, this.world, this.sim.level());
    if (announce) this.events.emit('toast', { text: t('toasts.mudskate'), tone: 'good' });
  }

  private setMusic(mood: MusicMood, seconds: number): void {
    this.musicOverride = seconds;
    this.audio.music(mood);
  }

  // ───────────────────────── the frame ─────────────────────────

  private frame(now: number): void {
    requestAnimationFrame((t) => this.frame(t));
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (dt <= 0) return;
    this.time += dt;
    const sim = this.sim;
    const hoursPerSec = (24 / DAY_SECONDS) * this.settings.timeScale;
    let focus = this.hero.pos;
    let fade = 0;

    if (this.mode === 'menu') {
      sim.advance(dt * hoursPerSec * 5);
      const a = this.time * 0.02;
      this.camera.position.set(-90 + Math.cos(a) * 300, 46 + Math.sin(a * 1.7) * 14, 60 + Math.sin(a) * 250);
      this.camera.lookAt(-70, 2, 0);
      focus = new THREE.Vector3(-90, 3, 20);
      this.actors.update(dt, sim, this.camera.position);
    } else if (this.mode === 'cinematic') {
      sim.advance(dt * hoursPerSec);
      fade = this.cinema.update(dt, this.camera);
      focus = this.camera.position.clone().setY(3);
      this.actors.update(dt, sim, this.camera.position);
    } else if (this.mode === 'playing') {
      if (!this.uiOpen && !this.inDialogue) {
        sim.advance(dt * hoursPerSec);
        this.updatePlay(dt);
      }
      this.adapt(dt);
    }

    if (this.mode !== 'paused' && this.mode !== 'ending') {
      this.world.update(dt, sim, focus, this.renderer);
      if (this.world.sky.thunder) this.audio.sfx('thunder');
      this.gleaning.update(sim.level(), sim.s.player.standing.combine);
      this.updateAudio(dt);
    }
    this.post.fade += (this.fadeTarget - this.post.fade) * Math.min(1, dt * 2.5);
    const keep = this.post.fade;
    this.post.fade = Math.max(keep, fade);
    const sunY = this.world.sky.sunDir.y;
    this.post.render(dt, this.time, this.world.night, this.camera.position.y < sim.level() - 0.05, smoothstep(0.35, 0.02, Math.abs(sunY - 0.12)));
    this.post.fade = keep;
    this.input.endFrame();
  }

  private updatePlay(dt: number): void {
    const sim = this.sim;
    const sea = sim.level();
    const p = this.hero;
    const flow = clamp(tideRate(sim.s.t, sim.mods) / 2, -1, 1);
    p.update(dt, this.input, this.follow.yaw, this.world, sea, flow, sim.s.weather.wind, this.time);
    this.follow.update(dt, this.camera, this.input.look(), this.settings.sensitivity, this.settings.invertY, p, this.world, sea);
    this.actors.update(dt, sim, p.pos);
    this.interactions(dt, sea);

    // The sea takes people who stay in it too long.
    if (p.breath <= 0 && !this.drowning) this.drown();
    // A warning when the flood is about to cut you off on the flats.
    if (!this.warnedTide && !p.mounted && flow > 0.15 && p.ground < 1.6 && p.ground - sea < 0.8 && p.ground - sea > -0.4) {
      this.warnedTide = true;
      this.events.emit('toast', { text: t('toasts.tideBehind'), tone: 'tide' });
    }

    this.storyTimer -= dt;
    if (this.storyTimer <= 0) {
      this.storyTimer = 0.5;
      if (this.story.tick()) this.events.emit('missions', { changed: 'tick' });
    }
    if (this.musicOverride > 0) {
      this.musicOverride -= dt;
      if (this.musicOverride <= 0) this.audio.music('explore');
    }
  }

  private drown(): void {
    this.drowning = true;
    const sim = this.sim;
    const p = sim.s.player;
    this.fadeTarget = 1;
    this.audio.sfx('breath');
    window.setTimeout(() => {
      let lost = 0;
      for (const g of Object.keys(p.inv) as (keyof typeof p.inv)[]) {
        lost += p.inv[g];
        p.inv[g] = 0;
      }
      for (let i = 0; i < 12; i++) sim.advance(0.25);
      const door = this.world.built.doors.vask;
      this.hero.mounted = false;
      this.hero.breath = 0.6;
      this.hero.teleport(door.x, door.z, this.world);
      this.actors.settle(sim);
      this.world.settle(sim);
      this.fadeTarget = 0;
      this.drowning = false;
      this.events.emit('toast', { text: lost > 0 ? t('toasts.rescuedLost', { count: lost }) : t('toasts.rescued'), tone: 'bad' });
    }, 1400);
  }

  /** Find what the player could use right now, show the prompt, and act on E / F. */
  private interactions(dt: number, sea: number): void {
    const p = this.hero;
    const pos = p.pos;
    let text: string | null = null;
    let key = 'E';
    let action: (() => void) | null = null;
    let glean: GleanNode | null = null;

    if (p.mounted) {
      text = p.speed < 3 ? t('prompts.stepOff') : null;
      key = 'F';
      if (this.input.pressed('KeyF') && p.speed < 3) {
        p.mounted = false;
        p.pos.x += Math.cos(p.heading) * 1.4;
        p.pos.z -= Math.sin(p.heading) * 1.4;
        p.pos.y = Math.max(this.world.field.at(p.pos.x, p.pos.z), p.pos.y - 0.2);
        this.audio.sfx('creak');
      }
    } else {
      let best = 2.8;
      if (p.hasSkimmer) {
        const d = p.skimmer.pos.distanceTo(pos);
        if (d < 3.4) {
          text = t('prompts.board');
          key = 'F';
          if (this.input.pressed('KeyF')) {
            p.mounted = true;
            this.audio.sfx('sail');
          }
        }
      }
      const actor = this.actors.nearest(pos, 2.6);
      if (actor) {
        best = Math.hypot(actor.pos.x - pos.x, actor.pos.z - pos.z);
        text = t('prompts.talk', { who: actor.agent.met ? actor.agent.name : roleName(actor.agent.role) });
        key = 'E';
        action = () => {
          this.audio.sfx('ui_open');
          this.inDialogue = true;
          this.events.emit('dialogue', { view: this.story.talk(actor.agent.id) });
        };
      }
      let point: InteractPoint | null = null;
      for (const ip of this.world.built.interact) {
        const d = Math.hypot(ip.pos.x - pos.x, ip.pos.z - pos.z);
        if (d < best && Math.abs(ip.pos.y - 1.2 - pos.y) < 2.6) {
          best = d;
          point = ip;
        }
      }
      if (point) {
        const ip = point;
        key = 'E';
        const label = ip.kind === 'deed' || ip.kind === 'market' ? placeName(ip.label) : t(`prompts.points.${ip.ref}`);
        text = { market: t('prompts.trade', { place: label }), bank: t('prompts.bank'), deed: t('prompts.deed', { place: label }), bed: label, notices: t('prompts.notices'), console: label, bell: label, strongbox: label, page: label, lore: label }[ip.kind];
        action = () => this.usePoint(ip);
      }
      const node = this.gleaning.near(pos, sea, Math.min(best, 2.4));
      if (node && !p.swimming) {
        glean = node;
        const allowed = node.free || this.gleaning.left > 0;
        key = 'E';
        const verb = t(node.good === 'salt' ? 'prompts.rakeSalt' : node.good === 'kelp' ? 'prompts.cutKelp' : 'prompts.priseGlass');
        text = allowed ? (node.free ? verb : t('prompts.gleanLeft', { action: verb, count: this.gleaning.left })) : t('prompts.custom');
        action = null;
      }
    }

    // Gleaning is held, not pressed: salt does not jump into a sack.
    if (glean && this.input.held('KeyE') && (glean.free || this.gleaning.left > 0)) {
      this.gleanHold += dt;
      p.figure.animate(dt, 0, 'work');
      if (this.gleanHold > 1.15) {
        this.gleanHold = 0;
        const r = act.harvest(this.sim, glean.good, 1);
        if (r.ok) {
          glean.left--;
          if (!glean.free) this.gleaning.left--;
          this.audio.sfx(glean.good === 'kelp' ? 'cut' : glean.good === 'salt' ? 'rake' : 'pickup');
          this.events.emit('toast', { text: t('toasts.gleaned', { amount: goodAmount(glean.good, 1), load: num(this.sim.invCount()), cap: num(this.sim.s.player.cap) }), tone: 'good' });
        } else {
          this.audio.sfx('deny');
          this.events.emit('toast', { text: resultText(r), tone: 'bad' });
        }
      }
    } else this.gleanHold = 0;

    if (action && this.input.pressed('KeyE')) action();
    if (text !== this.promptText) {
      this.promptText = text;
      this.events.emit('prompt', { text, key });
    }
  }

  private usePoint(ip: InteractPoint): void {
    switch (ip.kind) {
      case 'market':
        this.openContext({ kind: 'market', market: ip.ref as 'exchange' });
        break;
      case 'bank':
        this.openContext({ kind: 'bank' });
        break;
      case 'deed':
        if (ip.ref === 'vask') this.story.readLien();
        this.openContext({ kind: 'plot', plot: ip.ref });
        break;
      case 'notices':
        this.openContext({ kind: 'notices' });
        break;
      case 'bed': {
        const home = ip.ref === 'vask';
        // `where` is a site id; the rest panel shows its name.
        this.restCtx = { where: home ? 'vask' : 'tavern', cost: home ? 0 : Math.round(3 * this.sim.s.priceLevel) };
        this.openContext({ kind: 'rest', ...this.restCtx });
        break;
      }
      default: {
        const view = this.story.interact(ip.kind, ip.ref);
        if (view) {
          this.audio.sfx(ip.kind === 'console' ? 'lever' : 'paper');
          this.inDialogue = true;
          this.events.emit('dialogue', { view });
          this.events.emit('missions', { changed: 'interact' });
        }
      }
    }
  }

  private updateAudio(dt: number): void {
    const sim = this.sim;
    const s = sim.s;
    const p = this.hero;
    const playing = this.mode === 'playing';
    const listener = playing ? p.pos : this.camera.position;
    const sea = sim.level();
    const ground = playing ? p.ground : 2;
    const tension = playing ? Math.max(1 - p.breath, s.bank.run ? 0.45 : 0, this.story.flag('ally') && !this.story.state.ending ? 0.55 : 0) : 0;
    const hod = sim.hod;
    const crowd = playing ? clamp(this.actors.crowd(p.pos, 16) / 6, 0, 1) * (hod > 6 && hod < 22 ? 1 : 0.2) : 0.15;
    this.audio.setListener(listener.x, listener.y, listener.z, this.follow.yaw);
    this.audio.setEnv({
      sea: clamp(1 - (ground - sea - 0.3) / 9, 0.08, 1), wind: s.weather.wind, rain: s.weather.rain, night: this.world.night,
      tideRate: clamp(tideRate(s.t, sim.mods) / 2, -1, 1), indoor: playing && p.indoor ? 1 : 0, crowd,
      underwater: this.camera.position.y < sea - 0.05, tension, skim: playing && p.mounted ? clamp(p.speed / 15, 0, 1) : 0,
    });
    this.audio.update(dt);
  }

  private readJson<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
}
