import * as THREE from 'three';
import { AudioManager } from '../audio/AudioManager';
import { Ambient } from '../effects/Ambient';
import { ParticleSystem } from '../effects/ParticleSystem';
import { PostProcessing, type FrameLook } from '../effects/PostProcessing';
import { VisualEffects } from '../effects/VisualEffects';
import { Hostiles } from '../enemies/Hostiles';
import { ACTIVITIES } from '../missions/Activities';
import { Encounters } from '../missions/Encounters';
import { MissionSystem } from '../missions/MissionSystem';
import { shotOf } from '../missions/Steps';
import { STORY } from '../missions/Story';
import { castDef } from '../npc/Cast';
import { NpcSystem, type NpcFrame } from '../npc/NpcSystem';
import { PlayerCombat } from '../player/PlayerCombat';
import { PlayerController } from '../player/PlayerController';
import { ThirdPersonCamera, type CameraInput } from '../player/ThirdPersonCamera';
import { HUD } from '../ui/HUD';
import { Menus } from '../ui/Menus';
import type { EndStats, MenuCallbacks, PauseTab } from '../ui/UiApi';
import { Fleet } from '../vehicles/Fleet';
import { TrafficSystem } from '../vehicles/TrafficSystem';
import type { DriveInput } from '../vehicles/Vehicle';
import { Explosives } from '../weapons/Explosives';
import { ProjectileSystem } from '../weapons/ProjectileSystem';
import { WEAPONS } from '../weapons/Weapon';
import { Props } from '../world/Props';
import { Train } from '../world/Train';
import { timeUniform, windUniform } from '../world/Uniforms';
import { World } from '../world/World';
import { ANCHORS, RAIL, surfaceAt } from '../world/WorldMap';
import { CombatRules } from './CombatRules';
import type { Ctx } from './Context';
import { Director, you } from './Director';
import { CLOCK, MAX_FRAME_DT, PALETTE, PLAYER, QUALITY_PRESETS, SIM_STEP } from './GameConfig';
import { HudSync } from './HudSync';
import { Input } from './Input';
import { Interactions } from './Interactions';
import { Pickups } from './Pickups';
import { Progress } from './Progress';
import { applyPerks, applySave, buildSave, summarise } from './SaveData';
import { Social, type OverlayHost } from './Social';
import { loadGame, loadRecords, loadSettings, recordRun, resetRecords, saveGame, saveSettings, type Records, type Settings } from './Storage';
import { Wanted } from './Wanted';
import { bindText, onLangChange } from '../../../../i18n/src';
import { money, num, t } from '../i18n';

type Phase = 'title' | 'playing' | 'paused' | 'overlay' | 'ended';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _col = new THREE.Color();
const _honk = { x: 0, z: 0 };
const TITLE_CENTRE = new THREE.Vector3(10, 12, -6);
const AUTOSAVE_SECONDS = 150;

/** Lets the browser paint and handle input between heavy loading stages. */
async function yieldToMain(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (s && typeof s.yield === 'function') await s.yield();
  else await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

/**
 * Top-level orchestrator: owns the renderer, builds every subsystem into the
 * shared context, runs the fixed-substep simulation and moves between title,
 * play, pause, overlays and results. The rules of the game live in the systems
 * it wires together, not here.
 */
export class Game implements OverlayHost {
  private readonly c: Ctx;
  private readonly camera = new THREE.PerspectiveCamera(70, 1, 0.1, 1600);
  private readonly post: PostProcessing;
  private readonly rules: CombatRules;
  private readonly social: Social;
  private readonly hudSync: HudSync;
  private readonly ambient: Ambient;
  private readonly encounters: Encounters;
  private readonly headlight = new THREE.SpotLight(0xfff1dd, 0, 70, 0.55, 0.65, 1.1);
  private readonly look: FrameLook = { damage: 0, night: 1, saturation: 1, tint: new THREE.Vector3(1, 1, 1), sunU: 0.5, sunV: 0.5, rays: 0, blur: 0 };
  private readonly camInput: CameraInput = { aiming: false, speed: 0, heading: 0, interior: 0, sprinting: false, lookBack: false, chaseDistance: 7.5, slip: 0, velX: 0, velZ: 0 };
  private readonly drive: DriveInput = { throttle: 0, steer: 0, handbrake: false };
  private readonly npcFrame: NpcFrame;
  private readonly obstacles: Array<{ x: number; z: number }> = [];
  private readonly crossingPoints = RAIL.crossings.map((z) => ({ x: RAIL.x, z }));
  private phase: Phase = 'title';
  private settings: Settings;
  private records: Records;
  private lastFrame = 0;
  private raf = 0;
  private deathTimer = -1;
  private fade: { t: number; dur: number; mid: (() => void) | null } | null = null;
  private endStats: EndStats | null = null;
  private tonicTimer = -1;
  private abandonHold = 0;
  private autosave = AUTOSAVE_SECONDS;
  private overlayClosedAt = 0;
  private stepDust = 0;
  private resolutionScale = 1;
  private frameAccum = 0;
  private frameCount = 0;
  private slowWindows = 0;
  private fpsAccum = 0;
  private fpsFrames = 0;
  private readonly cleanup: Array<() => void> = [];
  private disposed = false;
  /** Dev-only: lets automated browser tests run the simulation without pointer lock. */
  debugNoLock = false;

  /** Builds the world in stages (keeping the loading screen alive) and returns a ready game. */
  static async create(canvas: HTMLCanvasElement): Promise<Game> {
    const settings = loadSettings();
    let game: Game | null = null;
    const cb: MenuCallbacks = {
      onNewGame: () => game?.newGame(),
      onContinue: () => game?.continueGame(),
      onResume: () => game?.resume(),
      onSaveGame: () => { game?.saveNow(t('toasts.gameSaved')); game?.refreshPause(); },
      onQuit: () => game?.toTitle(),
      onSettings: (s) => game?.applySettings(s),
      onResetRecords: () => game?.resetArenaRecords(),
      onLock: () => game?.c.input.requestLock(),
      onUiSound: (k) => game?.uiSound(k),
      onGesture: () => {
        game?.c.audio.unlock();
        game?.c.audio.startMusic();
      },
      onShopBuy: (id) => game?.social.buy(id),
      onOverlayClose: () => game?.social.close(),
      onDialogueChoice: (id) => game?.social.choose(id),
      onWaypoint: (pos) => { if (game) game.c.waypoint = pos; },
      onEndContinue: () => game?.closeResults(),
    };
    const menus = new Menus(settings, cb);
    const preset = QUALITY_PRESETS[settings.quality];
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: preset.antialias, powerPreference: 'high-performance', stencil: false });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    const world = new World(scene, QUALITY_PRESETS.ultra.rainDrops);
    await world.build(async (fraction, label) => {
      menus.setLoading(fraction, label);
      await yieldToMain();
    }, preset.poolLights);
    menus.setLoading(0.8, 'loading.wakingTown');
    await yieldToMain();
    game = new Game(canvas, renderer, scene, world, menus, settings);
    menus.setLoading(0.95, 'loading.lightingLamps');
    await yieldToMain();
    world.environment.bakeEnvironment(renderer);
    menus.setLoading(1, 'loading.ready');
    return game;
  }

  private constructor(private readonly canvas: HTMLCanvasElement, private readonly renderer: THREE.WebGLRenderer, scene: THREE.Scene, world: World, menus: Menus, settings: Settings) {
    this.settings = settings;
    this.records = loadRecords();
    const collision = world.collision;
    const c = {} as Ctx;
    this.c = c;
    c.scene = scene;
    c.camera = this.camera;
    c.world = world;
    c.env = world.environment;
    c.collision = collision;
    c.input = new Input(canvas);
    c.cam = new ThirdPersonCamera(this.camera, collision);
    c.audio = new AudioManager();
    c.hud = new HUD();
    c.menus = menus;
    c.progress = new Progress();
    c.progress.reset();
    c.player = new PlayerController(c.progress.outfit);
    c.combat = new PlayerCombat();
    c.particles = new ParticleSystem();
    c.fx = new VisualEffects();
    c.pickups = new Pickups();
    c.explosives = new Explosives(collision);
    c.bolts = new ProjectileSystem(collision, [PALETTE.hostile, PALETTE.bone]);
    c.interactions = new Interactions();
    c.time = 0;
    c.waypoint = null;
    c.boost = 0;
    c.extraTargets = [];
    c.listeners = { kill: new Set(), shot: new Set() };
    this.bindServices();

    this.rules = new CombatRules(c);
    c.hostiles = new Hostiles(collision);
    c.npcs = new NpcSystem(collision, this.rules.npc);
    c.wanted = new Wanted(c.hostiles, c.npcs, collision, {
      onLevel: (level, rose) => {
        if (rose) {
          c.audio.heat(level);
          if (level === 1) c.hud.toast(t('toasts.marshalsLooking'), 'warn');
        }
      },
      onCleared: () => {
        c.audio.heatClear();
        c.hud.toast(t('toasts.heatOff'), 'good');
      },
      onLawSpawn: (x, z) => {
        if (Math.hypot(x - c.player.position.x, z - c.player.position.z) < 60) c.audio.spawnWhoosh();
      },
    });
    const ultra = QUALITY_PRESETS.ultra;
    c.traffic = new TrafficSystem(ultra.cityTraffic, ultra.desertTraffic);
    c.train = new Train(world.layout.crossings);
    c.props = new Props(collision, this.rules.props);
    c.fleet = new Fleet(c, this.rules.fleet);
    c.director = new Director(c.hud, c.audio, c.npcs, (id) => castDef(id).pitch);
    c.missions = new MissionSystem(c, [...STORY, ...ACTIVITIES]);
    this.social = new Social(c, this);
    this.hudSync = new HudSync(c);
    this.ambient = new Ambient(c);
    this.encounters = new Encounters(c);
    this.rules.init();
    c.hostiles.onCampCleared = (id) => {
      c.hud.banner({ kicker: t('banners.campCleared'), title: id === 'gulch' ? 'SCORPION GULCH' : 'BLACKWATER FIELD', sub: `+${money(200)}`, tone: 'discover' });
      c.addCash(200);
      c.progress.addHonor(3);
      c.progress.count('campsCleared');
    };
    c.explosives.onBlast = (b) => this.rules.onBlast(b);
    c.explosives.onFuse = (x, y, z) => {
      if (Math.random() < 0.5) c.particles.emit(x, y, z, (Math.random() - 0.5) * 2, 1.5, (Math.random() - 0.5) * 2, _col.setRGB(1, 0.7, 0.3), 0.07, 0.3, 6);
    };
    this.hudSync.onHour = (hour) => {
      if (this.phase === 'playing') this.ambient.hourBell(c.player.position.x, c.player.position.z);
      if (hour === 12 && this.phase === 'playing' && Math.hypot(c.player.position.x + 315, c.player.position.z) < 90) c.hud.toast(t('toasts.highNoon'), 'info');
    };
    c.env.onThunder = (d) => c.audio.thunder(d);

    this.npcFrame = {
      px: 0, pz: 0, playerSpeed: 0, playerArmed: false, aiming: false, camX: 0, camZ: 0, fwdX: 0, fwdZ: 1, inVehicle: false, vehVX: 0, vehVZ: 0,
      hour: 0, night: false, weather: 'clear', rain: 0, honor: 0, flags: c.progress.flags,
    };

    this.post = new PostProcessing(renderer, scene, this.camera);
    scene.add(
      c.player.character.root, c.fleet.group, c.traffic.group, c.train.group, c.hostiles.group, c.npcs.group, c.props.group,
      c.bolts.group, c.fx.group, c.particles.group, c.pickups.group, c.explosives.group, this.headlight, this.headlight.target,
    );
    c.hud.setMapData({ blocks: world.layout.mapBlocks });
    menus.setMapData({ blocks: world.layout.mapBlocks });
    menus.setRecords(this.records);
    this.applySettings(settings);
    this.bindEvents();
    this.resize();
    this.toTitle();
  }

  // -------------------------------------------------------------- services
  private bindServices(): void {
    const c = this.c;
    c.addCash = (amount, label) => {
      if (amount <= 0) return;
      c.progress.cash += Math.round(amount);
      c.progress.count('earned', amount);
      c.audio.cash();
      if (label) c.hud.toast(`${label}: +${money(amount)}`, 'cash');
    };
    c.noise = (x, z, radius) => {
      c.npcs.alarm(x, z, radius * 0.95);
      c.hostiles.alertNear(x, z, radius);
      c.traffic.panic(x, z, radius);
    };
    c.crime = (points, x, z) => c.wanted.crime(points, x, z);
    c.damagePlayer = (amount, fromX, fromZ) => this.damagePlayer(amount, fromX, fromZ);
    c.teleport = (x, z, yaw) => {
      if (c.fleet.current) c.fleet.exit(true);
      c.player.position.set(x, 0, z);
      c.player.velocity.set(0, 0, 0);
      c.player.facing = yaw;
      c.player.sync();
      c.cam.snapTo(c.player.position, yaw + Math.PI);
      this.rules.snapTarget();
    };
    c.openShop = (id) => this.social.openShop(id);
    c.dialogue = (view, onChoice) => this.social.dialogue(view, onChoice);
    c.talk = (castId) => this.social.talk(castId);
    c.cinematic = (on) => {
      c.player.frozen = on || this.social.overlayOpen;
      c.hud.setContext(on ? 'cinematic' : c.fleet.current ? 'vehicle' : 'foot');
    };
    c.save = (reason) => this.saveNow(reason);
    c.fadeThrough = (midpoint, seconds = 0.5) => {
      this.fade = { t: 0, dur: seconds, mid: midpoint };
      c.hud.fade(1, seconds);
    };
    c.refreshLoadout = () => this.hudSync.refreshLoadout();
    onLangChange(() => this.relocalize());
    onLangChange(() => this.relocalize());
    c.setDesertTraffic = (on) => {
      const preset = QUALITY_PRESETS[this.settings.quality];
      c.traffic.setCounts(preset.cityTraffic, on ? preset.desertTraffic : 0);
    };
    c.arenaResults = (stats) => {
      const { records, newBest } = recordRun({ score: stats.score, wave: stats.waves, kills: stats.kills, accuracy: stats.accuracy, completed: stats.won, date: new Date().toISOString() });
      this.records = records;
      c.progress.best('arenaBest', stats.score);
      c.addCash(stats.cash);
      this.endStats = { ...stats, newBest };
      if (c.player.alive) this.showResults();
    };
  }

  // ------------------------------------------------------------ lifecycle
  start(): void {
    this.lastFrame = performance.now();
    const frame = (now: number) => {
      if (this.disposed) return;
      this.raf = requestAnimationFrame(frame);
      this.frame(now);
    };
    this.raf = requestAnimationFrame(frame);
  }

  private bindEvents(): void {
    const c = this.c;
    const on = (t: EventTarget, type: string, fn: (e: Event) => void) => {
      t.addEventListener(type, fn);
      this.cleanup.push(() => t.removeEventListener(type, fn));
    };
    on(window, 'resize', () => this.resize());
    on(document, 'visibilitychange', () => { if (document.hidden) this.pause(); });
    on(window, 'blur', () => this.pause());
    on(document, 'pointerlockchange', () => {
      if (document.pointerLockElement === this.canvas) {
        if (this.phase === 'playing') c.menus.show('none');
      } else if (this.phase === 'playing' && !this.debugNoLock) {
        this.pause();
      }
    });
    on(document, 'pointerlockerror', () => {
      if (this.phase === 'playing' && !this.debugNoLock) c.menus.show('lock');
    });
    on(this.canvas, 'click', () => {
      if (this.phase === 'playing' && !c.input.locked) c.input.requestLock();
    });
    on(window, 'keydown', (e) => {
      const k = e as KeyboardEvent;
      if (this.phase !== 'playing' || k.repeat) return;
      // The Escape that just closed a shop or dialogue must not also open the pause menu.
      if (k.code === 'Escape' && !c.input.locked && performance.now() - this.overlayClosedAt > 300) this.pause();
      else if (k.code === 'KeyP') this.pause();
      else if (k.code === 'KeyM') this.pause('map');
      else if (k.code === 'KeyJ') this.pause('journal');
    });
    on(this.canvas, 'webglcontextlost', (e) => {
      e.preventDefault();
      cancelAnimationFrame(this.raf);
      bindText(document.getElementById('fatalText')!, 'mystical-western-vice:fatal.contextLost');
      document.getElementById('fatal')!.classList.remove('hidden');
    });
  }

  private resize(): void {
    const w = window.innerWidth, h = window.innerHeight;
    const preset = QUALITY_PRESETS[this.settings.quality];
    const pr = Math.min(window.devicePixelRatio || 1, preset.maxPixelRatio) * this.resolutionScale;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.post.setSize(w, h, pr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.c.particles.setViewportHeight(h * pr);
  }

  private applySettings(s: Settings): void {
    const c = this.c;
    const qualityChanged = s.quality !== this.settings.quality;
    this.settings = s;
    saveSettings(s);
    c.cam.sensitivity = s.sensitivity;
    c.cam.invertY = s.invertY;
    c.cam.reducedShake = s.reducedShake;
    c.cam.baseFov = s.fov;
    c.audio.setVolumes(s.musicVolume, s.sfxVolume, s.ambienceVolume, s.muted);
    c.director.subtitles = s.subtitles;
    const preset = QUALITY_PRESETS[s.quality];
    this.post.setEffects(preset.bloom, preset.godRays);
    c.particles.setLimit(preset.maxParticles);
    c.traffic.setCounts(preset.cityTraffic, preset.desertTraffic);
    c.npcs.setCrowdLimit(preset.crowd);
    c.world.setPoolLights(preset.poolLights);
    document.body.classList.toggle('no-grain', !preset.grain);
    const shadowsChanged = this.renderer.shadowMap.enabled !== preset.shadows;
    this.renderer.shadowMap.enabled = preset.shadows;
    c.env.setShadows(preset.shadows, preset.shadowMap);
    if (shadowsChanged) {
      c.scene.traverse((o) => {
        const m = (o as THREE.Mesh).material;
        if (Array.isArray(m)) m.forEach((x) => (x.needsUpdate = true));
        else if (m) m.needsUpdate = true;
      });
    }
    if (!s.showFps) c.hud.setFps(null);
    if (qualityChanged) this.resolutionScale = 1;
    this.resize();
  }

  private uiSound(kind: Parameters<MenuCallbacks['onUiSound']>[0]): void {
    const a = this.c.audio;
    if (kind === 'click') a.uiClick();
    else if (kind === 'hover') a.uiHover();
    else if (kind === 'open') a.uiOpen();
    else if (kind === 'close') a.uiClose();
    else if (kind === 'tab') a.uiTab();
    else a.deny();
  }

  private resetArenaRecords(): void {
    this.records = resetRecords();
    this.c.menus.setRecords(this.records);
  }

  // --------------------------------------------------------------- phases
  private resetWorld(): void {
    const c = this.c;
    c.missions.reset();
    c.director.cancel();
    this.social.reset();
    this.encounters.reset();
    c.fleet.reset();
    c.hostiles.reset();
    c.npcs.reset();
    c.wanted.reset();
    c.bolts.clear();
    c.fx.clear();
    c.particles.clear();
    c.pickups.clear();
    c.explosives.clear();
    c.props.reset();
    c.train.reset();
    c.interactions.reset();
    c.extraTargets.length = 0;
    c.listeners.kill.clear();
    c.listeners.shot.clear();
    c.waypoint = null;
    c.boost = 0;
    c.time = 0;
    c.hud.resetTransient();
    c.hud.setObjective(null);
    c.hud.fade(0, 0);
    c.hud.letterbox(false);
    this.deathTimer = -1;
    this.fade = null;
    this.endStats = null;
    this.tonicTimer = -1;
    this.autosave = AUTOSAVE_SECONDS;
    c.audio.setEngine(false, 0, 0, 0);
    c.audio.siren(false);
    c.audio.heartbeat(false);
  }

  private toTitle(): void {
    const c = this.c;
    this.phase = 'title';
    c.input.enabled = false;
    c.input.exitLock();
    this.resetWorld();
    c.env.setTime(19.4, 1);
    c.env.rate = 0;
    c.env.weather.set('clear');
    c.player.spawn(c.world.layout.playerStart, c.world.layout.playerStartYaw);
    c.player.armed = false;
    c.player.character.setWeapon(null);
    c.cam.setOrbit(TITLE_CENTRE, 64, 15, 0.045);
    c.cam.setMode('orbit', 0);
    c.hud.show(false);
    const save = loadGame();
    c.menus.setSave(save ? summarise(save) : null);
    c.menus.setRecords(this.records);
    c.menus.show('title');
    this.ambient.setMusic('title');
  }

  private beginPlay(): void {
    const c = this.c;
    c.audio.unlock();
    c.audio.startMusic();
    this.phase = 'playing';
    c.env.rate = 1;
    c.player.armed = false;
    c.player.character.setWeapon(null);
    c.player.character.setMysticalWestern(WEAPONS[c.combat.current].color);
    c.cam.setMode('foot', 0);
    c.cam.snapTo(c.player.position, c.player.facing + Math.PI);
    this.rules.snapTarget();
    this.hudSync.reset();
    this.hudSync.refreshLoadout();
    c.hud.show(true);
    c.hud.setContext('foot');
    c.hud.setCash(c.progress.cash, true);
    c.menus.show('none');
    c.input.enabled = true;
    c.input.releaseAll();
    c.input.requestLock();
    if (!c.input.locked && !this.debugNoLock) window.setTimeout(() => this.checkLock(), 400);
  }

  private newGame(): void {
    const c = this.c;
    this.resetWorld();
    c.progress.reset();
    c.combat.reset();
    applyPerks(c);
    c.env.setTime(CLOCK.startHour, 1);
    c.env.weather.set('clear');
    c.player.spawn(c.world.layout.playerStart, c.world.layout.playerStartYaw);
    c.player.health = c.player.maxHealth;
    c.player.armor = 0;
    c.player.setOutfit(c.progress.outfit, 'pistol');
    this.beginPlay();
    // Arrival: a slow look across the plaza toward the western gate.
    c.cinematic(true);
    c.cam.playShot(shotOf([58, 20, 62], [40, 7, 34], [22, 2, 12], 7, 46), 0);
    c.director.say([
      you('intro.line1'),
      you('intro.line2'),
    ], () => {
      c.cinematic(false);
      c.cam.setMode('foot', 1.4);
      c.hud.banner({ kicker: 'MYSTICAL WESTERN VICE', title: t('intro.title'), sub: `${t('hud.day', { day: 1 })} · Palmwave Plaza`, tone: 'mission' });
    });
  }

  private continueGame(): void {
    const c = this.c;
    const save = loadGame();
    if (!save) {
      this.newGame();
      return;
    }
    this.resetWorld();
    c.player.spawn(c.world.layout.playerStart, 0);
    applySave(c, save);
    this.beginPlay();
  }

  private checkLock(): void {
    if (this.phase === 'playing' && !this.c.input.locked && !this.debugNoLock && this.c.menus.screen === 'none') this.c.menus.show('lock');
  }

  private canSave(): string | null {
    const c = this.c;
    // Translation keys, shown by the pause menu.
    if (c.missions.active) return 'pause.cantSave.mission';
    if (c.wanted.level > 0) return 'pause.cantSave.wanted';
    if (!c.player.alive) return 'pause.cantSave.now';
    return null;
  }

  private saveNow(reason: string): boolean {
    const c = this.c;
    if (this.canSave() !== null) return false;
    if (!saveGame(buildSave(c))) return false;
    this.autosave = AUTOSAVE_SECONDS;
    c.hud.toast(reason, 'good');
    c.audio.save();
    return true;
  }

  /** Language switched: redraw the open pause panels, shop or dialogue and the loadout without touching the simulation. */
  private relocalize(): void {
    if (this.phase === 'paused') this.refreshPause();
    this.social.relocalize();
    this.hudSync.refreshLoadout();
  }

  private refreshPause(): void {
    const c = this.c;
    const blocked = this.canSave();
    c.menus.setCanSave(blocked === null, blocked ?? undefined);
    c.menus.setJournal(c.missions.journal());
    c.menus.setStats(this.hudSync.stats());
    c.menus.setMapState(this.hudSync.mapState());
  }

  private pause(tab?: PauseTab): void {
    const c = this.c;
    if (this.phase !== 'playing') return;
    this.phase = 'paused';
    c.input.enabled = false;
    c.input.releaseAll();
    c.input.exitLock();
    c.audio.setEngine(false, 0, 0, 0);
    this.refreshPause();
    c.menus.openPause(tab);
  }

  private resume(): void {
    const c = this.c;
    if (this.phase !== 'paused') return;
    this.phase = 'playing';
    c.input.enabled = true;
    c.menus.show('none');
    c.input.requestLock();
    if (!this.debugNoLock) window.setTimeout(() => this.checkLock(), 400);
  }

  enterOverlay(): void {
    const c = this.c;
    if (this.phase !== 'playing') return;
    this.phase = 'overlay';
    c.input.enabled = false;
    c.input.releaseAll();
    c.input.exitLock();
  }

  exitOverlay(): void {
    const c = this.c;
    if (this.phase !== 'overlay') return;
    this.phase = 'playing';
    this.overlayClosedAt = performance.now();
    c.menus.show('none');
    c.input.enabled = true;
    c.input.requestLock();
    if (!this.debugNoLock) window.setTimeout(() => this.checkLock(), 400);
  }

  private showResults(): void {
    const c = this.c;
    if (!this.endStats) return;
    this.phase = 'ended';
    c.input.enabled = false;
    c.input.releaseAll();
    c.input.exitLock();
    c.menus.setRecords(this.records);
    c.menus.showEnd(this.endStats);
    this.endStats = null;
  }

  private closeResults(): void {
    if (this.phase !== 'ended') return;
    this.phase = 'paused';
    this.resume();
  }

  // ----------------------------------------------------------------- loop
  private frame(now: number): void {
    const c = this.c;
    let dt = (now - this.lastFrame) / 1000;
    this.lastFrame = now;
    if (!(dt > 0)) return;
    dt = Math.min(dt, MAX_FRAME_DT);
    this.trackPerformance(dt);
    this.updateFade(dt);

    const phase = this.phase;
    const live = phase === 'playing' && (c.input.locked || this.debugNoLock);
    const running = live || phase === 'overlay' || phase === 'title' || phase === 'ended';
    const simDt = dt * (this.deathTimer > 0 ? 0.4 : 1);
    if (live) c.cam.rotate(c.input.mouseDX, c.input.mouseDY, c.input.wheel, c.input.sprintHeld && c.fleet.current === null && c.player.velocity.lengthSq() < 0.5);
    if (running) {
      const steps = Math.max(1, Math.ceil(simDt / SIM_STEP));
      const h = simDt / steps;
      for (let i = 0; i < steps; i++) this.simulate(h, live, i === 0);
      this.visuals(simDt, live);
    }
    timeUniform.value = c.time;
    c.input.endFrame();
    this.post.render(this.look);
  }

  private updateFade(dt: number): void {
    const f = this.fade;
    if (!f) return;
    f.t += dt;
    if (f.mid && f.t >= f.dur) {
      const mid = f.mid;
      f.mid = null;
      mid();
      this.c.hud.fade(0, f.dur);
    }
    if (f.t >= f.dur * 2) this.fade = null;
  }

  /** One fixed sub-step of the world. `first` gates once-per-frame edge inputs. */
  private simulate(dt: number, live: boolean, first: boolean): void {
    const c = this.c;
    const title = this.phase === 'title';
    const p = c.player;
    c.time += dt;

    // Listener / focus point: the title camera's subject, otherwise the player.
    const fx = title ? TITLE_CENTRE.x : p.position.x, fz = title ? TITLE_CENTRE.z : p.position.z;
    const obstacles = this.obstacles;
    obstacles.length = 0;
    if (!title) obstacles.push(p.position);
    for (const v of c.fleet.vehicles) obstacles.push(v.position);
    for (const cp of this.crossingPoints) if (c.train.crossingClosed(cp.z)) obstacles.push(cp);
    c.traffic.update(dt, obstacles, fx, fz, c.env.state.night);
    if (c.traffic.takeHonk(_honk) && !title) {
      const d = Math.hypot(_honk.x - p.position.x, _honk.z - p.position.z);
      if (d < 40) c.audio.honk(d / 40);
    }
    if (c.train.update(dt, c.time, fx, fz)) c.audio.trainHorn(Math.min(1, Math.abs(c.train.headZ - fz) / 200));

    const nf = this.npcFrame;
    this.camera.getWorldDirection(_v1);
    nf.camX = this.camera.position.x;
    nf.camZ = this.camera.position.z;
    nf.fwdX = _v1.x;
    nf.fwdZ = _v1.z;
    nf.hour = c.env.hour;
    nf.night = c.env.isNight;
    nf.weather = c.env.weather.kind;
    nf.rain = c.env.weather.now.rain;
    nf.honor = c.progress.honor;
    if (title) {
      nf.px = fx; nf.pz = fz;
      nf.playerSpeed = 0;
      nf.playerArmed = nf.aiming = nf.inVehicle = false;
      c.npcs.update(dt, nf);
      return;
    }

    const v = c.fleet.current;
    if (first && live) this.handleKeys(dt);
    const aiming = c.input.aimHeld && !v && p.alive && !p.frozen;
    c.combat.damageMultiplier = c.boost > 0 ? 2 : 1;

    let drive: DriveInput | null = null;
    if (v) {
      drive = this.drive;
      drive.throttle = c.input.axis('KeyS', 'KeyW', 'ArrowDown', 'ArrowUp');
      drive.steer = c.input.axis('KeyD', 'KeyA', 'ArrowRight', 'ArrowLeft');
      drive.handbrake = c.input.isDown('Space');
    } else {
      const ev = p.update(dt, c.input, c.cam.yaw, c.cam.pitch, aiming, c.collision);
      const surface = surfaceAt(p.position.x, p.position.z);
      if (ev.footstep) {
        c.audio.footstep(p.sprinting, surface);
        if (surface === 'sand' && p.sprinting && ++this.stepDust % 2 === 0) c.particles.dust(p.position.x, 0.1, p.position.z, 2, 0.4, _col.setRGB(0.55, 0.38, 0.32), 0.35, 0.25);
      }
      if (ev.jumped) c.audio.jump();
      if (ev.rolled) {
        c.audio.roll();
        if (surface === 'sand' || surface === 'dirt') c.particles.dust(p.position.x, 0.1, p.position.z, 5, 0.9, _col.setRGB(0.55, 0.38, 0.32), 0.5, 0.3);
      }
      if (ev.landed) {
        c.audio.land();
        if (ev.hardLanding) c.cam.addTrauma(0.25);
      }
    }

    let driveBy: THREE.Vector3 | null = null;
    if (v) {
      _v2.copy(v.model.seat);
      _v2.y = 1.2;
      _v2.x += Math.sign(v.model.seat.x || 1) * 0.55;
      driveBy = v.localToWorld(_v2, _v1);
    }
    if (c.input.fireHeld || c.input.firePressed) this.rules.refreshTargets();
    c.combat.update(dt, c.input, first, this.camera, p, c.collision, this.rules.targets, aiming, this.rules.combat, driveBy);

    c.fleet.update(dt, drive, c.env.weather.wetness, c.env.state.night);
    this.rules.trackTarget(dt, true);
    c.explosives.update(dt);
    c.hostiles.update(dt, this.rules.ai, c.env.day, c.progress.flags);
    c.bolts.update(dt, this.rules.boltTarget(), {
      onHitTarget: (dmg, bx, bz) => {
        if (c.fleet.current) c.fleet.current.hit(dmg * 0.5);
        this.damagePlayer(c.fleet.current ? dmg * 0.6 : dmg, bx, bz);
      },
      onHitWorld: (x, y, z, nx, ny, nz) => c.particles.sparks(x, y, z, nx, ny, nz, 6, _col.set(PALETTE.ember)),
    });
    c.wanted.update(dt, p.position.x, p.position.z, p.position.y, p.alive);

    nf.px = p.position.x;
    nf.pz = p.position.z;
    nf.playerSpeed = Math.hypot(p.velocity.x, p.velocity.z);
    nf.playerArmed = p.armed;
    nf.aiming = aiming;
    nf.inVehicle = v !== null;
    nf.vehVX = v ? v.velocity.x : 0;
    nf.vehVZ = v ? v.velocity.y : 0;
    c.npcs.update(dt, nf);

    const collected = c.pickups.update(dt, c.time, p.position.x, p.position.z, p.alive, v ? 2.6 : 1.4);
    if (collected) this.rules.onPickup(collected, c.pickups.lastValue);
    c.props.update(dt, c.time, p.position.x, p.position.z, p.alive, c.progress.shards, c.env.day);

    // On foot on the rails when the freight comes through.
    if (!v && p.alive && c.train.hits(p.position.x, p.position.z, PLAYER.radius)) {
      const side = Math.sign(p.position.x - RAIL.x) || 1;
      p.position.x = RAIL.x + side * 2.4;
      p.velocity.set(side * 9, 4, c.train.velocityZ * 0.4);
      this.damagePlayer(400, RAIL.x, p.position.z - c.train.velocityZ);
    }

    c.missions.update(dt);
    this.encounters.update(dt);
    c.director.update(dt);
    const facing = v ? v.heading : p.facing;
    c.interactions.update(dt, p.position.x, p.position.z, facing, first && c.input.wasPressed('KeyE'), c.input.isDown('KeyE'), live && p.alive);

    if (c.boost > 0) c.boost = Math.max(0, c.boost - dt);
    if (this.tonicTimer > 0) {
      this.tonicTimer -= dt;
      if (this.tonicTimer <= 0) {
        p.heal(50);
        c.audio.pickup('health');
      }
    }
    c.progress.count('playTime', dt);
    if (v) c.progress.count('driven', v.velocity.length() * dt);
    this.autosave -= dt;
    if (this.autosave <= 0) {
      this.autosave = AUTOSAVE_SECONDS;
      if (live && !v) this.saveNow(t('toasts.autosaved'));
    }
    this.updateDeath(dt);
  }

  /** Edge-triggered keys that are not movement or weapons. */
  private handleKeys(dt: number): void {
    const c = this.c;
    const input = c.input;
    const p = c.player;
    const v = c.fleet.current;
    if (c.director.busy && (input.take('Enter') || (p.frozen && input.firePressed))) c.director.skip();
    if (input.wasPressed('KeyV')) c.cam.swapShoulder();
    if (v) {
      if (input.wasPressed('KeyR')) {
        const next = c.audio.station + 1 >= c.audio.stations.length ? -1 : c.audio.station + 1;
        c.audio.setStation(next);
        c.hud.toast(next < 0 ? t('toasts.radioOff') : c.audio.stations[next], 'info');
      }
      if (input.wasPressed('KeyH')) {
        c.audio.honk(0);
        c.npcs.honk(v.position.x, v.position.z, Math.sin(v.heading), Math.cos(v.heading));
      }
    } else if (input.wasPressed('KeyF') && p.alive && !p.busy && !p.frozen) {
      if (c.progress.tonics <= 0) c.hud.toast(t('toasts.noTonic'), 'warn');
      else if (p.health >= p.maxHealth) c.hud.toast(t('toasts.fullHealth'), 'info');
      else {
        c.progress.tonics--;
        p.play('drink', 1.5);
        this.tonicTimer = 1;
        this.hudSync.refreshLoadout();
      }
    }
    // Hold Backspace to walk away from the current mission.
    if (c.missions.active && input.isDown('Backspace')) {
      this.abandonHold += dt;
      if (this.abandonHold > 1.2) {
        this.abandonHold = 0;
        c.missions.abandon();
      }
    } else this.abandonHold = 0;
  }

  private damagePlayer(amount: number, fromX: number, fromZ: number): void {
    const c = this.c;
    const p = c.player;
    if (!p.alive || this.phase === 'title' || amount <= 0) return;
    const lost = p.damage(amount, fromX, fromZ);
    const dx = fromX - p.position.x, dz = fromZ - p.position.z;
    const yaw = c.cam.yaw;
    const fwd = dx * -Math.sin(yaw) + dz * -Math.cos(yaw);
    const right = dx * Math.cos(yaw) + dz * -Math.sin(yaw);
    c.hud.damage(lost / 40, Math.atan2(right, fwd));
    this.rules.damagePulse = Math.min(1, this.rules.damagePulse + lost / 30);
    c.cam.addTrauma(0.25);
    c.audio.playerHurt();
  }

  private updateDeath(dt: number): void {
    const c = this.c;
    const p = c.player;
    if (p.alive) return;
    if (this.deathTimer < 0) {
      this.deathTimer = 3.4;
      if (c.fleet.current) c.fleet.exit(true);
      c.progress.count('deaths');
      c.audio.wasted();
      c.audio.setEngine(false, 0, 0, 0);
      c.hud.banner({ kicker: t('banners.deathKicker'), title: t('banners.death'), tone: 'wasted' });
      c.missions.onPlayerDied();
      return;
    }
    if (this.deathTimer === 0) return;
    this.deathTimer = Math.max(0, this.deathTimer - dt / 0.4);
    if (this.deathTimer === 0) c.fadeThrough(() => this.respawn(), 0.8);
  }

  private respawn(): void {
    const c = this.c;
    const p = c.player;
    this.deathTimer = -1;
    const retry = c.missions.retrying;
    // Wake up at the nearer of Doc Vane's alley and the motel (once it is yours).
    const doc = ANCHORS.cityClinicRespawn, motel = ANCHORS.motelRespawn;
    const useMotel = c.progress.flags.has('safehouse') && Math.hypot(p.position.x - motel.x, p.position.z - motel.z) < Math.hypot(p.position.x - doc.x, p.position.z - doc.z);
    const at = useMotel ? motel : doc;
    _v1.set(at.x, 0, at.z);
    p.spawn(_v1, at.yaw);
    p.health = p.maxHealth;
    p.armed = false;
    c.combat.holstered = true;
    p.character.setWeapon(null);
    c.hud.setContext('foot');
    c.cam.setMode('foot', 0);
    c.cam.snapTo(p.position, p.facing + Math.PI);
    c.wanted.clear(true);
    c.bolts.clear();
    if (retry) c.missions.restoreCheckpoint();
    else {
      const fee = Math.min(150, Math.round(c.progress.cash * 0.1));
      c.progress.cash -= fee;
      c.env.setTime(c.env.hour + 3, c.env.day + (c.env.hour + 3 >= 24 ? 1 : 0));
      c.hud.toast(fee > 0 ? t(useMotel ? 'toasts.respawnMotel' : 'toasts.respawnDoc', { cash: money(fee) }) : t('toasts.respawnFree'), 'info');
    }
    this.rules.snapTarget();
    this.hudSync.refreshLoadout();
    if (this.endStats) this.showResults();
  }

  // --------------------------------------------------------------- visuals
  private visuals(dt: number, live: boolean): void {
    const c = this.c;
    const p = c.player;
    const v = c.fleet.current;
    const title = this.phase === 'title';
    const fx = title ? TITLE_CENTRE.x : p.position.x, fz = title ? TITLE_CENTRE.z : p.position.z;

    this.ambient.update(dt, fx, fz, title);
    c.env.interior = this.ambient.interior;
    c.env.update(dt, this.camera, fx, fz);
    this.renderer.toneMappingExposure = c.env.exposure;
    c.world.update(c.time, dt, fx, fz);

    // Camera
    const ci = this.camInput;
    ci.interior = this.ambient.interior;
    if (v) {
      ci.aiming = false;
      ci.speed = v.velocity.length();
      ci.heading = v.heading;
      ci.sprinting = false;
      ci.lookBack = live && c.input.isDown('KeyC');
      ci.chaseDistance = v.spec.camDistance;
      ci.slip = v.lateralSpeed;
      ci.velX = v.velocity.x;
      ci.velZ = v.velocity.y;
      c.cam.update(dt, v.position, ci);
    } else {
      ci.aiming = live && c.input.aimHeld && p.alive && !p.frozen;
      ci.speed = Math.hypot(p.velocity.x, p.velocity.z);
      ci.sprinting = p.sprinting;
      ci.lookBack = false;
      ci.slip = 0;
      ci.velX = p.velocity.x;
      ci.velZ = p.velocity.z;
      c.cam.update(dt, p.position, ci);
      if (title || p.frozen) p.idle(dt);
      // Do not let the character fill the lens when the camera is squeezed against a wall.
      if (p.alive && c.cam.mode === 'foot') p.character.root.visible = !c.cam.tooClose;
    }

    c.hostiles.updateVisuals(dt, this.camera.position, c.time);
    c.fx.update(dt);
    const wind = windUniform.value;
    c.particles.update(dt, wind.x * wind.y * 2.2, wind.z * wind.y * 2.2);
    c.particles.setLight(0.16 + (1 - c.env.state.night) * 0.84);

    // Driving feedback: engine voice and real headlights at night.
    if (v && live) {
      c.audio.setEngine(true, v.forwardSpeed, c.input.axis('KeyS', 'KeyW', 'ArrowDown', 'ArrowUp'), Math.abs(v.lateralSpeed), v.kind, v.surface);
    }
    if (v && v.lightsOn) {
      const s = Math.sin(v.heading), co = Math.cos(v.heading);
      this.headlight.position.set(v.position.x + s * 1.9, 0.9, v.position.z + co * 1.9);
      this.headlight.target.position.set(v.position.x + s * 22, 0, v.position.z + co * 22);
      this.headlight.intensity = 55 * c.env.state.night;
    } else this.headlight.intensity = 0;

    this.rules.damagePulse = Math.max(0, this.rules.damagePulse - dt * 2);
    this.updateLook(v ? v.velocity.length() / v.spec.maxSpeed : 0);
    c.audio.heartbeat(!title && p.alive && p.health < p.maxHealth * 0.25);

    if (!title) {
      this.hudSync.frame(dt, live, ci.aiming);
      if (this.settings.showFps) this.showFps(dt);
    }
  }

  /** Post-processing parameters for this frame: grade, light shafts, speed blur. */
  private updateLook(speedRatio: number): void {
    const c = this.c;
    const look = this.look;
    const p = c.player;
    const night = c.env.state.night;
    look.damage = this.rules.damagePulse;
    look.night = night;
    const hurt = p.alive ? Math.max(0, 1 - p.health / (p.maxHealth * 0.4)) : 1;
    look.saturation = 1.04 - hurt * 0.5;
    look.tint.set(1.03, 0.985 - night * 0.015, 0.96 - night * 0.01);
    look.blur = Math.max(0, speedRatio - 0.55) * 2;
    // Light shafts only when the sun is up, in front of the camera and not clouded over.
    const sun = c.env.sunDir;
    _v1.copy(this.camera.position).addScaledVector(sun, 500).project(this.camera);
    const onScreen = _v1.z < 1 && Math.abs(_v1.x) < 1.3 && Math.abs(_v1.y) < 1.3 && sun.y > 0.02;
    const want = onScreen ? Math.min(1, c.env.directLight / 2) * (1 - c.env.weather.now.cloud * 0.9) * (1 - this.ambient.interior) : 0;
    look.rays += (want - look.rays) * 0.1;
    look.sunU = _v1.x * 0.5 + 0.5;
    look.sunV = _v1.y * 0.5 + 0.5;
  }

  private showFps(dt: number): void {
    this.fpsAccum += dt;
    this.fpsFrames++;
    if (this.fpsAccum < 0.5) return;
    this.c.hud.setFps(t('hud.fps', { n: num(this.fpsFrames / this.fpsAccum) }));
    this.fpsAccum = 0;
    this.fpsFrames = 0;
  }

  /**
   * Adaptive resolution: two consecutive slow windows (sub-40 FPS) step the
   * render scale down; sustained headroom steps it back up. Very long frames
   * (>125 ms) mean a throttled/background tab, not a slow GPU, and are ignored.
   */
  private trackPerformance(dt: number): void {
    this.frameAccum += dt;
    this.frameCount++;
    if (this.frameAccum < 1.5) return;
    const avg = this.frameAccum / this.frameCount;
    const prev = this.resolutionScale;
    const slow = avg > 1 / 40 && avg < 0.125 && document.visibilityState === 'visible';
    this.slowWindows = slow ? this.slowWindows + 1 : 0;
    if (this.slowWindows >= 2) {
      this.resolutionScale = Math.max(0.6, this.resolutionScale * 0.88);
      this.slowWindows = 0;
    } else if (avg < 1 / 57 && this.resolutionScale < 1) {
      this.resolutionScale = Math.min(1, this.resolutionScale * 1.06);
    }
    if (prev !== this.resolutionScale) this.resize();
    this.frameAccum = 0;
    this.frameCount = 0;
  }

  /** Exposed for automated smoke tests in development builds. */
  get debug() {
    return {
      ctx: this.c,
      renderer: this.renderer,
      phase: () => this.phase,
      newGame: () => this.newGame(),
      continueGame: () => this.continueGame(),
      pause: (tab?: PauseTab) => this.pause(tab),
      resume: () => this.resume(),
      toTitle: () => this.toTitle(),
      render: () => this.post.render(this.look),
      /** Steps whole frames with synthetic timestamps (works even when rAF is throttled). */
      advance: (seconds: number, fps = 60) => {
        let t = this.lastFrame;
        for (let i = 0, n = Math.round(seconds * fps); i < n; i++) {
          t += 1000 / fps;
          this.frame(t);
        }
      },
    };
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach((fn) => fn());
    const c = this.c;
    c.input.dispose();
    c.audio.dispose();
    c.particles.dispose();
    this.post.dispose();
    c.world.dispose();
    c.hostiles.dispose();
    c.npcs.dispose();
    c.scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      const m = mesh.material;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else m?.dispose();
    });
    this.renderer.dispose();
  }
}
