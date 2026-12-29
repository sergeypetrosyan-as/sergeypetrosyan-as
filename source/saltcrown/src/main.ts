/** Boot, the fixed-step loop, and the wiring between simulation, picture, sound and panels. */
import '@fontsource/rye/400.css';
import '@fontsource/zilla-slab/500.css';
import '@fontsource/zilla-slab/700.css';
import '@fontsource/public-sans/400.css';
import './styles.css';
import { initI18n, onLangChange, t } from './i18n.ts';
import { Input } from './input.ts';
import { Renderer } from './render/renderer.ts';
import type { Aim, CameraMode, View } from './render/renderer.ts';
import { Sound } from './audio/sound.ts';
import { boardable, bearing, fireBroadside } from './sim/combat.ts';
import { PORTS, newProfile } from './sim/economy.ts';
import { STEP, createGame, digSite, makeShip, drainEvents, fieldRepair, playerFire, portInReach, salvage, salvageProfile, startBoarding, startDig, stepGame, stepIdle } from './sim/game.ts';
import { clamp, dist2d, wrapAngle } from './sim/math.ts';
import { bestYard } from './sim/sailing.ts';
import { SHIPS } from './sim/ships.ts';
import { AMMO } from './sim/types.ts';
import type { Ammo, Game, SimEvent } from './sim/types.ts';
import { seaHeight } from './sim/waves.ts';
import { ISLANDS, terrainHeight } from './sim/world.ts';
import { loadSettings, loadVoyage, saveSettings, saveVoyage } from './storage.ts';
import type { Settings, Voyage } from './storage.ts';
import { button, h, setText } from './ui/dom.ts';
import { Hud } from './ui/hud.ts';
import { Menus } from './ui/menus.ts';

async function boot(): Promise<void> {
  await initI18n();
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  const ui = document.getElementById('ui')!;
  const loading = document.getElementById('loading')!;
  const settings: Settings = loadSettings();
  const sound = new Sound();
  sound.setVolume(settings.volume);
  const input = new Input(canvas);
  const nameView = (): void => canvas.setAttribute('aria-label', t('a11y.view'));
  nameView();
  onLangChange(nameView);

  let renderer: Renderer;
  try {
    renderer = new Renderer(canvas, settings.quality);
  } catch (error) {
    console.error(error);
    loading.textContent = t('title.failed');
    return;
  }

  const view: View = { mode: 'chase', yaw: 1.5, pitch: 0.2, zoom: 1, spyglass: false, shake: settings.shake, orbit: true };
  let game!: Game;
  let ammo: Ammo = 'round';
  let port = 'gallows';
  let playing = false;
  let aim: Aim | null = null;
  let touch = matchMedia('(pointer: coarse)').matches;
  let autosave = 0;
  let wonShown = false;

  const hud = new Hud((a) => (ammo = a));

  const snapshot = (): Voyage => ({ profile: game.profile, x: game.player.x, z: game.player.z, heading: game.player.heading, hour: game.hour });
  const save = (): void => {
    if (!playing) return;
    if (game.player.sinking === 0 && game.over !== 'sunk') saveVoyage(snapshot());
    // Once the ship is going down, quitting or reloading must cost the same as waiting it out.
    else saveVoyage(wreck());
  };
  const wreck = (): Voyage => ({ profile: salvageProfile(structuredClone(game.profile)), ...haven() });
  const haven = (): Omit<Voyage, 'profile'> => ({ x: PORTS[0]!.x + 60, z: PORTS[0]!.z + 20, heading: 1.5, hour: 8 });

  const load = (voyage: Voyage | null): void => {
    game = createGame(voyage?.profile ?? newProfile(), (Math.random() * 2 ** 31) | 0);
    if (voyage && terrainHeight(voyage.x, voyage.z) < -SHIPS[voyage.profile.ship].draft) {
      game.player.x = voyage.x;
      game.player.z = voyage.z;
      game.player.heading = voyage.heading;
      game.player.y = seaHeight(game.waves, voyage.x, voyage.z, 0);
    }
    if (voyage) game.hour = voyage.hour;
    view.yaw = game.player.heading + 0.5;
    view.pitch = 0.2;
    wonShown = false;
    renderer.reset(game);
  };

  const menus = new Menus({
    game: () => game,
    settings,
    hasSave: () => loadVoyage() !== null,
    portName: () => port,
    newVoyage: () => {
      load(null);
      saveVoyage(snapshot());
      start();
      menus.open('help');
    },
    continueVoyage: () => {
      load(loadVoyage());
      start();
    },
    resume: () => resume(),
    toTitle: () => {
      save();
      playing = false;
      view.orbit = true;
      menus.open('title');
    },
    apply: () => {
      view.shake = settings.shake;
      sound.setVolume(settings.volume);
      saveSettings(settings);
    },
    quality: (q) => {
      if (q === settings.quality) return;
      settings.quality = q;
      saveSettings(settings);
      save();
      location.reload();
    },
    rise: () => {
      salvage(game);
      const profile = game.profile;
      load({ profile, ...haven() });
      start();
      saveVoyage(snapshot());
    },
    sound: (kind) => sound[kind](),
  });

  const running = (): boolean => playing && menus.screen === null;
  const resume = (): void => {
    menus.open(null);
    input.active = true;
    canvas.focus();
  };
  const start = (): void => {
    playing = true;
    view.orbit = false;
    sound.unlock();
    resume();
  };
  const show = (screen: Parameters<Menus['open']>[0]): void => {
    input.active = false;
    input.release();
    menus.open(screen);
    sound.quiet();
    input.unlock();
    save();
  };

  input.onUnlock = () => {
    // The browser swallows Escape while the pointer is captured, so losing it means "pause".
    if (running() && !game.boarding) show('pause');
  };

  window.addEventListener('pointerdown', (e) => {
    sound.unlock();
    // A touch laptop switches back to mouse aiming as soon as the mouse is used again.
    const byTouch = e.pointerType === 'touch';
    if (byTouch !== touch && (byTouch || e.pointerType === 'mouse')) {
      touch = byTouch;
      document.body.classList.toggle('touch', touch);
    }
  });
  document.body.classList.toggle('touch', touch);
  window.addEventListener('resize', () => renderer.resize());
  document.addEventListener('visibilitychange', () => {
    sound.suspend(document.hidden);
    if (document.hidden && running()) show('pause');
  });
  window.addEventListener('pagehide', save);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    save();
    location.reload();
  });
  onLangChange(() => menus.render());

  // Boarding orders sit over the live scene.
  const boardPanel = h('section', 'panel boarding');
  const boardTitle = h('h2');
  const boardOurs = h('span');
  const boardTheirs = h('span');
  const orders = (['charge', 'volley', 'hold'] as const).map((id) => {
    const name = h('strong');
    const note = h('small');
    const el = button('', () => {
      if (game.boarding) game.boarding.order = id;
    }, 'btn');
    el.append(name, note);
    return { id, el, name, note };
  });
  boardPanel.append(boardTitle, h('div', 'tally', boardOurs, boardTheirs), h('div', 'orders', ...orders.map((o) => o.el)));
  boardPanel.hidden = true;

  // Touch controls feed the same codes as the keyboard.
  const pad = (label: string, code: string, hold: boolean, cls = ''): HTMLButtonElement => {
    const b = button('', () => {}, `pad ${cls}`);
    b.dataset.label = label;
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (hold) input.hold(code, true);
      else input.press(code);
    });
    for (const end of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(end, () => hold && input.hold(code, false));
    return b;
  };
  const pads = [
    pad('left', 'KeyA', true), pad('right', 'KeyD', true), pad('more', 'KeyW', false), pad('less', 'KeyS', false),
    pad('fire', 'Fire', false, 'big'), pad('shot', 'NextAmmo', false), pad('act', 'Act', false), pad('camera', 'KeyC', false), pad('menu', 'KeyP', false),
  ];
  const touchLayer = h('div', 'touch-controls', h('div', 'pads-left', ...pads.slice(0, 4)), h('div', 'pads-right', ...pads.slice(4)));

  ui.append(hud.root, boardPanel, touchLayer, menus.root);
  const labelPads = (): void => {
    for (const p of pads) setText(p, t(`touch.${p.dataset.label}`));
  };
  labelPads();
  onLangChange(labelPads);

  const interact = (): void => {
    const at = portInReach(game);
    if (at) {
      port = at;
      game.player.controls.sail = 0;
      game.player.controls.anchor = true;
      game.ships = game.ships.filter((s) => s === game.player || !s.ai.hostile);
      menus.tab = 'supplies';
      show('port');
    } else if (digSite(game) >= 0) startDig(game);
  };

  const handle = (code: string): void => {
    const p = game.player;
    const c = p.controls;
    switch (code) {
      case 'KeyW':
      case 'ArrowUp':
        c.anchor = false;
        c.sail = Math.min(3, c.sail + 1);
        break;
      case 'KeyS':
      case 'ArrowDown':
        c.sail = Math.max(0, c.sail - 1);
        break;
      case 'KeyX':
        c.anchor = !c.anchor;
        break;
      case 'KeyT':
        c.trim = null;
        break;
      case 'Digit1':
      case 'Digit2':
      case 'Digit3':
      case 'Digit4':
        ammo = AMMO[Number(code.slice(5)) - 1]!;
        break;
      case 'NextAmmo':
        ammo = AMMO[(AMMO.indexOf(ammo) + 1) % AMMO.length]!;
        break;
      case 'KeyC': {
        const modes: CameraMode[] = ['chase', 'deck', 'cinematic'];
        view.mode = modes[(modes.indexOf(view.mode) + 1) % modes.length]!;
        view.yaw = p.heading + (view.mode === 'deck' ? 0 : 0.3);
        view.pitch = view.mode === 'deck' ? 0.08 : 0.2;
        break;
      }
      case 'Space':
      case 'Fire': {
        // On touch there is no reticle to steer, so the guns lay on the nearest foe that bears.
        let shot = aim;
        if (touch || view.mode === 'cinematic') {
          const bears = (at: { x: number; z: number }): boolean => bearing(p, at.x, at.z).off < 0.6 && dist2d(at.x, at.z, p.x, p.z) < 420;
          const range = (at: { x: number; z: number }): number => dist2d(at.x, at.z, p.x, p.z);
          const foes = [
            ...game.ships.filter((s) => s !== p && s.sinking === 0 && bears(s)).map((s) => ({ x: s.x, y: s.y + 2, z: s.z, threat: s.ai.hostile })),
            ...game.forts.filter((f) => f.hp > 0 && bears(f)).map((f) => ({ x: f.x, y: f.y + 5, z: f.z, threat: true })),
          ];
          foes.sort((a, b) => Number(b.threat) - Number(a.threat) || range(a) - range(b));
          const foe = foes[0];
          if (foe) shot = { x: foe.x, y: foe.y, z: foe.z, range: 0, side: bearing(p, foe.x, foe.z).side, bears: true };
        }
        if (!shot) break;
        if (game.profile.ammo[ammo] <= 0) hud.toast(t('hud.noShot', { ammo: t(`ammo.${ammo}`) }), 'bad');
        else playerFire(game, ammo, shot.x, shot.y, shot.z);
        break;
      }
      case 'KeyF':
        interact();
        break;
      case 'KeyB':
        if (!startBoarding(game)) hud.toast(t('msg.noBoard'));
        else input.unlock();
        break;
      case 'Act':
        if (boardable(game)) handle('KeyB');
        else interact();
        break;
      case 'KeyR':
        hud.toast(t(fieldRepair(game) ? 'msg.repaired' : 'msg.noRepair'));
        break;
      case 'KeyM':
        show('chart');
        break;
      case 'Tab':
      case 'KeyI':
        show('log');
        break;
      case 'KeyP':
        show('pause');
        break;
      default:
        break;
    }
  };

  const onEvent = (e: SimEvent): void => {
    renderer.event(e, game);
    const ours = e.ship === game.player.id;
    switch (e.kind) {
      case 'fire':
        sound.cannon(e.x, e.z);
        break;
      case 'splash':
        if (e.size > 0.5 || Math.random() < 0.15) sound.splash(e.x, e.z);
        break;
      case 'hitHull':
      case 'hitMast':
      case 'hitGun':
      case 'hitRudder':
      case 'hitLand':
        if (e.size > 0.5 || Math.random() < 0.2) sound.impact(e.x, e.z, clamp(e.size, 0.4, 1.4));
        break;
      case 'collide':
      case 'aground':
        sound.impact(e.x, e.z, 1.4);
        break;
      case 'hitSail':
        if (Math.random() < 0.5) sound.rip(e.x, e.z);
        break;
      case 'mastFall': {
        sound.mastFall(e.x, e.z);
        const name = game.ships.find((s) => s.id === e.ship)?.name ?? '';
        hud.toast(ours ? t('msg.ourMast') : t('msg.mastFell', { name }), ours ? 'bad' : 'good');
        break;
      }
      case 'explode':
      case 'fortDown':
        sound.explosion(e.x, e.z);
        break;
      case 'thunder':
        sound.thunder(e.x, e.z);
        break;
      case 'ignite':
        if (ours) {
          hud.toast(t('msg.ourFire'), 'bad');
          sound.shout(0.2, 850);
        }
        break;
      case 'sink': {
        sound.sinking(e.x, e.z);
        const name = game.ships.find((s) => s.id === e.ship)?.name ?? '';
        if (!ours) {
          hud.toast(t('msg.enemySunk', { name }), 'good');
          sound.shout(0.22, 620);
        }
        break;
      }
      case 'loot':
      case 'dig':
        sound.coin();
        break;
      case 'boardStart':
        sound.shout(0.35, 750);
        break;
      case 'message': {
        const params = { ...e.params };
        if (typeof params.place === 'string') params.place = t(`isle.${params.place}`);
        hud.toast(t(e.key!, params), 'good');
        break;
      }
      default:
        break;
    }
  };

  const steer = (dt: number): void => {
    const c = game.player.controls;
    const helm = (input.down('KeyD', 'ArrowRight') ? 1 : 0) - (input.down('KeyA', 'ArrowLeft') ? 1 : 0);
    c.helm = helm;
    const trim = (input.down('KeyE') ? 1 : 0) - (input.down('KeyQ') ? 1 : 0);
    if (trim) c.trim = clamp((c.trim ?? bestYard(wrapAngle(game.weather.windHeading - game.player.heading))) + trim * dt * 0.7, -1.05, 1.05);
  };

  const mouse = (): void => {
    const k = 0.0026 * settings.sensitivity * (input.spy ? 0.3 : 1);
    view.yaw = wrapAngle(view.yaw - input.dx * k);
    view.pitch = clamp(view.pitch + input.dy * k, view.mode === 'deck' ? -0.7 : -0.06, view.mode === 'deck' ? 0.7 : 1.15);
    view.zoom = clamp(view.zoom + input.wheel * 0.1, 0.5, 2.6);
    view.spyglass = input.spy;
    input.dx = input.dy = input.wheel = 0;
  };

  const ambience = (dt: number): void => {
    const p = game.player;
    const cam = renderer.camera;
    const dir = cam.getWorldDirection(cam.userData.dir ?? (cam.userData.dir = cam.position.clone()));
    const flat = Math.hypot(dir.x, dir.z) || 1;
    sound.setListener({ x: cam.position.x, y: cam.position.y, z: cam.position.z, fx: dir.x / flat, fz: dir.z / flat });
    let coast = 0;
    for (const i of ISLANDS) coast = Math.max(coast, clamp(1 - (dist2d(p.x, p.z, i.x, i.z) - i.r) / 300, 0, 1));
    let harbour = 0;
    for (const spot of PORTS) harbour = Math.max(harbour, clamp(1 - (dist2d(p.x, p.z, spot.x, spot.z) - 60) / 250, 0, 1));
    const off = Math.abs(wrapAngle(game.weather.windHeading - p.heading));
    let fire = 0;
    let firePan = 0;
    for (const s of game.ships) {
      if (!s.fires.length) continue;
      let heat = 0;
      for (const f of s.fires) heat += f.heat;
      const dx = s.x - cam.position.x;
      const dz = s.z - cam.position.z;
      const d = Math.hypot(dx, dz);
      const heard = clamp(heat * 0.6, 0, 1) / (1 + d / 45);
      if (heard > fire) {
        fire = heard;
        firePan = (-dx * dir.z + dz * dir.x) / flat / (d + 20);
      }
    }
    sound.update({
      wind: game.weather.windSpeed, sea: game.weather.sea, speed: Math.hypot(p.vx, p.vz), rain: game.weather.rain,
      strain: clamp(Math.abs(p.rollRate) * 5 + Math.abs(p.pitchRate) * 6, 0, 1),
      luff: p.sailSet > 0.5 ? clamp((off - 2.1) * 2 + (1 - p.trimEfficiency), 0, 1) : 0,
      harbour, coast, night: game.hour < 6 || game.hour > 19 ? 1 : 0,
      muffled: cam.position.y < seaHeight(game.waves, cam.position.x, cam.position.z, game.time),
      fire, firePan, plunge: clamp(-p.pitchRate * 4 + (game.weather.sea - 1) * 0.15, 0, 1),
    }, dt);
  };

  load(loadVoyage());
  game.hour = 17.3;
  menus.open('title');

  let last = performance.now();
  let lag = 0;
  let frames = 0;
  let fpsClock = 0;
  let fps = '';
  const frame = (now: number): void => {
    requestAnimationFrame(frame);
    const ms = Math.min(100, now - last);
    last = now;
    const dt = ms / 1000;
    frames++;
    fpsClock += dt;
    if (fpsClock >= 0.5) {
      const info = renderer.gl.info.render;
      fps = settings.stats ? `${Math.round(frames / fpsClock)} fps · ${info.calls} draws · ${Math.round(info.triangles / 1000)}k tris` : '';
      frames = 0;
      fpsClock = 0;
    }

    const codes = input.drain();
    if (running() && codes.includes('Escape')) show('pause');
    else if (codes.includes('Escape') || (codes.includes('KeyP') && !running() && playing)) menus.escape();
    else if (running()) for (const code of codes) handle(code);
    else if (playing && ((codes.includes('KeyM') && menus.screen === 'chart') || (codes.includes('Tab') && menus.screen === 'log'))) resume();

    if (running()) {
      steer(dt);
      mouse();
      lag += dt;
      while (lag >= STEP) {
        stepGame(game);
        for (const e of drainEvents(game)) onEvent(e);
        lag -= STEP;
      }
      autosave += dt;
      if (autosave > 15) {
        autosave = 0;
        save();
      }
      if (game.over === 'sunk') show('sunk');
      else if (game.over === 'won' && !wonShown) {
        wonShown = true;
        show('won');
        game.over = null;
      }
    } else {
      input.dx = input.dy = input.wheel = 0;
      // The sea keeps rolling behind the title screen.
      if (menus.screen === 'title') {
        lag += dt;
        for (; lag >= STEP; lag -= STEP) stepIdle(game);
        drainEvents(game);
      } else lag = 0;
    }

    const boarding = game.boarding;
    boardPanel.hidden = !boarding || !running();
    if (boarding) {
      setText(boardTitle, t('board.title', { name: game.ships.find((s) => s.id === boarding.target)?.name ?? '' }));
      setText(boardOurs, t('board.ours', { count: boarding.ours }));
      setText(boardTheirs, t('board.theirs', { count: boarding.theirs }));
      for (const o of orders) {
        setText(o.name, t(`board.${o.id}`));
        setText(o.note, t(`board.${o.id}Note`));
        o.el.classList.toggle('on', boarding.order === o.id);
      }
    }

    // Frozen panels keep the last picture; only the title and live play animate.
    const animate = running() || menus.screen === 'title';
    aim = renderer.render(game, view, running() && view.mode !== 'cinematic' && !touch ? ammo : null, animate ? dt : 0);
    if (playing) hud.update(game, { ammo, aim, locked: input.locked, touch, fps }, renderer);
    if (running()) {
      renderer.adapt(ms);
      ambience(dt);
    }
  };
  requestAnimationFrame((now) => {
    last = now;
    frame(now);
    loading.remove();
  });

  if (import.meta.env.DEV) {
    Object.assign(window, { saltcrown: { get game() { return game; }, view, renderer, resume: () => { load(loadVoyage()); start(); }, makeShip, fireBroadside,
      /** Runs the voyage forward regardless of the frame clock, drawing every other step. */
      advance: (seconds: number) => {
        for (let i = 0; i < seconds * 60; i++) {
          stepGame(game);
          for (const e of drainEvents(game)) onEvent(e);
          if (i % 2) renderer.render(game, view, null, STEP * 2);
        }
      },
    } });
  }
}

void boot();
