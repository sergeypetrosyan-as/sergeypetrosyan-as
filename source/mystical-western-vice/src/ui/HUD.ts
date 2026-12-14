import * as THREE from 'three';
import type { WeatherKind } from '../game/Types';
import type { MapBlock } from '../world/WorldLayout';
import { canvasFont, formatClock, formatDate, formatNumber, onLangChange } from '../../../../i18n/src';
import { distanceText, num, t } from '../i18n';
import { $, el, money, restart, setIcon } from './dom';
import { paintBlip, paintPlayer, paintWorld } from './MapPainter';
import type {
  DuelState, HudApi, HudArena, HudBanner, HudContext, HudObjective, HudPrompt, HudSlot, HudVehicle, HudWeapon,
  MapData, MarkerKind, RadarState, ToastKind, WorldMarker,
} from './UiApi';

interface FloatText {
  el: HTMLElement;
  pos: THREE.Vector3;
  life: number;
  vy: number;
}

interface MarkerChip {
  root: HTMLElement;
  icon: SVGElement;
  label: HTMLElement;
  dist: HTMLElement;
  arrow: HTMLElement;
  kind: MarkerKind | '';
  text: string;
  metres: number;
  shown: boolean;
  edge: boolean;
}

const _proj = new THREE.Vector3();
const RADAR_PX = 176;
const MARKER_POOL = 14;
const EDGE_MARGIN = 54;

const WEATHER_ICON: Record<WeatherKind, string> = {
  clear: 'w-clear',
  overcast: 'w-overcast',
  rain: 'w-rain',
  storm: 'w-storm',
  dust: 'w-dust',
  bloodmoon: 'w-bloodmoon',
};

/** Duel call-outs (translation keys). */
const DUEL_TEXT: Record<DuelState, string> = {
  ready: 'hud.duel.ready',
  steady: 'hud.duel.steady',
  draw: 'hud.duel.draw',
  won: 'hud.duel.won',
  lost: 'hud.duel.lost',
  foul: 'hud.duel.foul',
};

/**
 * DOM HUD. Every setter caches the last value so unchanged state never touches
 * the DOM; per-frame work is limited to transforms on pooled elements.
 */
export class HUD implements HudApi {
  private readonly root = $('hud');
  private readonly e = {
    objective: $('hudObjective'), objMission: $('objMission'), objText: $('objText'), objProgress: $('objProgress'), objTimer: $('objTimer'), objDistance: $('objDistance'),
    arena: $('hudArena'), arenaWave: $('arenaWave'), arenaPips: $('arenaPips'), arenaHostiles: $('arenaHostiles'), arenaScore: $('arenaScore'), arenaBest: $('arenaBest'),
    arenaCombo: $('arenaCombo'), arenaComboValue: $('arenaComboValue'), arenaComboBar: $('arenaComboBar'),
    toasts: $('toasts'), cash: $('hudCash'), cashDelta: $('hudCashDelta'), heat: $('hudHeat'), boost: $('hudBoost'), boostTime: $('hudBoostTime'), boostVignette: $('boostVignette'),
    killfeed: $('killfeed'), health: $('vitHealth'), armor: $('vitArmor'), healthNum: $('hudHealthNum'), armorNum: $('hudArmorNum'),
    stamina: $('hudStamina'), staminaFill: $('hudStaminaFill'), zone: $('hudZone'), clock: $('hudClock'), day: $('hudDay'), weather: $('hudWeather'),
    vehicle: $('hudVehicle'), speedArc: $('speedArc'), speedValue: $('speedValue'), speedCar: $('speedCar'), vehHealth: $('vehHealth'), vehRadio: $('vehRadio'),
    weapon: $('hudWeaponPanel'), weaponName: $('hudWeaponName'), mag: $('hudMag'), reserve: $('hudReserve'), reloadWrap: $('hudReloadWrap'), reload: $('hudReload'),
    slots: $('hudSlots'), dynamite: $('hudDynamite'), dynamiteWrap: $('hudDynamiteWrap'), tonics: $('hudTonics'), tonicsWrap: $('hudTonicsWrap'),
    crosshair: $('crosshair'), hitmarker: $('hitmarker'), dmgDir: $('dmgDir'), damageVignette: $('damageVignette'),
    prompt: $('prompt'), promptKey: $('promptKey'), promptLabel: $('promptLabel'), promptRing: $('promptRing'),
    duel: $('duel'), duelState: $('duelState'), duelDetail: $('duelDetail'),
    banner: $('banner'), bannerKicker: $('bannerKicker'), bannerTitle: $('bannerTitle'), bannerSub: $('bannerSub'),
    subtitle: $('subtitle'), subSpeaker: $('subSpeaker'), subText: $('subText'),
    markers: $('markers'), barks: $('barks'), numbers: $('damageNumbers'), fps: $('fps'),
    letterbox: $('letterbox'), fade: $('fade'),
  };
  private readonly heatStars: Element[];
  private readonly radarCtx: CanvasRenderingContext2D;
  private readonly cache = new Map<string, string | number | boolean>();
  private readonly numbers: FloatText[] = [];
  private readonly barkPool: FloatText[] = [];
  private readonly chips: MarkerChip[] = [];
  private markerList: readonly WorldMarker[] = [];
  private blocks: readonly MapBlock[] = [];
  private ctx: HudContext = 'foot';
  private bars = false;
  private damageTimer = 0;
  private dirTimer = 0;
  private subTimer = 0;
  private cashTarget = 0;
  private cashShown = 0;
  private heatLevel = 0;
  private duelState: DuelState | null = null;

  constructor() {
    // Language change: forget cached readouts so the next sync repaints them, and redo one-off text.
    onLangChange(() => {
      this.cache.clear();
      for (const chip of this.chips) chip.metres = -1;
      if (this.duelState) this.e.duelState.textContent = t(DUEL_TEXT[this.duelState]);
      this.e.cash.textContent = money(this.cashShown);
    });
    const canvas = $<HTMLCanvasElement>('radar');
    this.radarCtx = canvas.getContext('2d')!;
    this.heatStars = Array.from(this.e.heat.children);
    for (let i = 0; i < 18; i++) {
      const node = el('span');
      node.style.opacity = '0';
      this.e.numbers.appendChild(node);
      this.numbers.push({ el: node, pos: new THREE.Vector3(), life: 0, vy: 0 });
    }
    for (let i = 0; i < 8; i++) {
      const node = el('span', 'bark');
      node.style.opacity = '0';
      this.e.barks.appendChild(node);
      this.barkPool.push({ el: node, pos: new THREE.Vector3(), life: 0, vy: 0 });
    }
    for (let i = 0; i < MARKER_POOL; i++) {
      const root = el('div', 'wm');
      root.innerHTML = '<i class="wm-arrow"></i><svg class="ico"><use href="#m-objective"/></svg><span class="wm-label"></span><span class="wm-dist"></span>';
      root.style.display = 'none';
      this.e.markers.appendChild(root);
      this.chips.push({
        root,
        icon: root.querySelector('svg')!,
        label: root.querySelector<HTMLElement>('.wm-label')!,
        dist: root.querySelector<HTMLElement>('.wm-dist')!,
        arrow: root.querySelector<HTMLElement>('.wm-arrow')!,
        kind: '', text: '', metres: -1, shown: false, edge: false,
      });
    }
  }

  private changed(key: string, value: string | number | boolean): boolean {
    if (this.cache.get(key) === value) return false;
    this.cache.set(key, value);
    return true;
  }

  private toggle(key: string, node: Element, cls: string, on: boolean): void {
    if (this.changed(key, on)) node.classList.toggle(cls, on);
  }

  private text(key: string, node: Element, value: string): boolean {
    if (!this.changed(key, value)) return false;
    node.textContent = value;
    return true;
  }

  // ------------------------------------------------------------------ frame
  show(on: boolean): void {
    this.root.classList.toggle('hidden', !on);
  }

  setContext(ctx: HudContext): void {
    if (this.ctx === ctx) return;
    this.ctx = ctx;
    this.root.dataset.ctx = ctx;
    this.syncBars();
  }

  setMapData(map: MapData): void {
    this.blocks = map.blocks;
  }

  letterbox(on: boolean): void {
    this.bars = on;
    this.syncBars();
  }

  private syncBars(): void {
    this.e.letterbox.classList.toggle('on', this.bars || this.ctx === 'cinematic');
  }

  fade(opacity: number, seconds: number): void {
    const s = this.e.fade.style;
    s.transitionDuration = `${Math.max(0, seconds)}s`;
    s.opacity = String(Math.min(1, Math.max(0, opacity)));
  }

  // ----------------------------------------------------------------- vitals
  setHealth(value: number, max: number): void {
    const v = Math.max(0, Math.ceil(value));
    if (!this.changed('hp', v)) return;
    const pct = Math.max(0, Math.min(1, value / max));
    this.e.health.style.strokeDasharray = `${(pct * 100).toFixed(1)} 100`;
    this.e.healthNum.textContent = num(v);
    this.e.health.classList.toggle('low', pct < 0.3);
    this.e.healthNum.parentElement!.classList.toggle('low', pct < 0.3);
  }

  setArmor(value: number, max: number): void {
    const v = Math.max(0, Math.ceil(value));
    if (!this.changed('arm', v)) return;
    this.e.armor.style.strokeDasharray = `${(Math.max(0, Math.min(1, value / max)) * 100).toFixed(1)} 100`;
    this.e.armorNum.textContent = v > 0 ? `+${num(v)}` : '';
  }

  setStamina(frac: number): void {
    const f = Math.max(0, Math.min(1, frac));
    this.toggle('stOff', this.e.stamina, 'off', f >= 0.995);
    const step = Math.round(f * 50);
    if (this.changed('st', step)) this.e.staminaFill.style.transform = `scaleX(${(step / 50).toFixed(2)})`;
    this.toggle('stLow', this.e.stamina, 'low', f < 0.2);
  }

  setCash(amount: number, instant = false): void {
    const target = Math.round(amount);
    if (target === this.cashTarget && !instant) return;
    const delta = target - this.cashTarget;
    this.cashTarget = target;
    if (instant) {
      this.cashShown = target;
      this.e.cash.textContent = money(target);
      return;
    }
    if (delta !== 0) {
      this.e.cashDelta.textContent = `${delta > 0 ? '+' : '−'}${money(Math.abs(delta))}`;
      this.e.cashDelta.classList.toggle('loss', delta < 0);
      restart(this.e.cashDelta, 'show');
    }
  }

  setHeat(level: number, cooling: boolean): void {
    const n = Math.max(0, Math.min(5, Math.round(level)));
    if (this.changed('heat', n)) {
      this.heatStars.forEach((s, i) => s.classList.toggle('on', i < n));
      this.e.heat.classList.toggle('off', n === 0);
      if (n > this.heatLevel) restart(this.e.heat, 'pulse');
      this.heatLevel = n;
    }
    this.toggle('heatCool', this.e.heat, 'cooling', cooling && n > 0);
  }

  setClock(hours: number, day: number, weather: WeatherKind): void {
    const h24 = ((Math.floor(hours) % 24) + 24) % 24;
    const m = Math.floor((hours - Math.floor(hours)) * 60);
    if (this.changed('clockHM', h24 * 60 + m)) this.cache.delete('clock');
    if (!this.cache.has('clock')) this.text('clock', this.e.clock, formatDate(new Date(2000, 0, 1, h24, m), { hour: 'numeric', minute: '2-digit' }));
    this.text('day', this.e.day, t('hud.day', { day }));
    const night = h24 >= 20 || h24 < 5;
    const symbol = weather === 'clear' && night ? 'w-night' : WEATHER_ICON[weather];
    if (this.changed('wx', symbol)) {
      setIcon(this.e.weather, symbol);
      this.e.weather.classList.toggle('blood', weather === 'bloodmoon');
    }
  }

  setZone(name: string): void {
    if (this.text('zone', this.e.zone, name.toUpperCase())) restart(this.e.zone, 'fresh');
  }

  // ----------------------------------------------------------------- weapon
  setWeapon(w: HudWeapon | null): void {
    this.toggle('wAway', this.e.weapon, 'away', w === null);
    if (!w) return;
    this.text('wName', this.e.weaponName, w.name);
    if (this.text('mag', this.e.mag, num(w.mag))) this.e.mag.classList.toggle('low', w.mag <= Math.ceil(w.magSize * 0.25));
    this.text('res', this.e.reserve, w.reserve === Infinity ? '∞' : num(w.reserve));
    const reloading = w.reload > 0;
    this.toggle('rl', this.e.reloadWrap, 'on', reloading);
    if (reloading) this.e.reload.style.transform = `scaleX(${Math.min(1, w.reload).toFixed(3)})`;
  }

  setLoadout(slots: readonly HudSlot[], dynamite: number, tonics: number): void {
    let sig = '';
    for (const s of slots) sig += `${s.id}:${s.key}:${s.label}:${s.owned ? 1 : 0}${s.active ? 1 : 0}|`;
    if (this.changed('slots', sig)) {
      this.e.slots.textContent = '';
      for (const s of slots) {
        if (!s.owned) continue;
        const node = el('div', s.active ? 'slot active' : 'slot');
        node.append(el('kbd', undefined, s.key), document.createTextNode(s.label));
        this.e.slots.appendChild(node);
      }
    }
    if (this.text('dyn', this.e.dynamite, num(dynamite))) this.e.dynamiteWrap.classList.toggle('none', dynamite <= 0);
    if (this.text('ton', this.e.tonics, num(tonics))) this.e.tonicsWrap.classList.toggle('none', tonics <= 0);
  }

  setCrosshair(visible: boolean, gapPx: number, kind: 'cross' | 'circle' = 'cross'): void {
    this.toggle('xh', this.e.crosshair, 'hidden-x', !visible);
    this.toggle('xhc', this.e.crosshair, 'circle', kind === 'circle');
    const g = Math.round(gapPx);
    if (this.changed('xhs', g)) this.e.crosshair.style.setProperty('--gap', `${g}px`);
  }

  hitMarker(kind: 'hit' | 'head' | 'kill'): void {
    const node = this.e.hitmarker;
    node.className = 'hitmarker';
    void node.offsetWidth;
    node.classList.add('show');
    if (kind !== 'hit') node.classList.add(kind);
  }

  setVehicle(v: HudVehicle | null): void {
    this.toggle('vehOff', this.e.vehicle, 'off', v === null);
    if (!v) return;
    const kmh = Math.round(v.kmh);
    if (this.text('spd', this.e.speedValue, num(kmh))) {
      this.e.speedArc.style.strokeDasharray = `${(Math.min(1, v.kmh / 180) * 100).toFixed(1)} 100`;
    }
    this.text('car', this.e.speedCar, v.name);
    const hp = Math.round(Math.max(0, Math.min(1, v.health)) * 40);
    if (this.changed('vhp', hp)) {
      this.e.vehHealth.style.transform = `scaleX(${(hp / 40).toFixed(3)})`;
      this.e.vehHealth.parentElement!.classList.toggle('low', hp < 12);
    }
    this.text('radio', this.e.vehRadio, v.radio);
  }

  setBoost(seconds: number): void {
    const on = seconds > 0;
    if (this.changed('boostOn', on)) {
      this.e.boost.classList.toggle('hidden', !on);
      this.e.boostVignette.classList.toggle('on', on);
    }
    if (on) this.text('boostT', this.e.boostTime, t('units.s', { n: num(Math.ceil(seconds)) }));
  }

  // -------------------------------------------------------------- objective
  setObjective(o: HudObjective | null): void {
    this.toggle('objOff', this.e.objective, 'off', o === null);
    if (!o) return;
    const a = this.text('objM', this.e.objMission, o.mission);
    const b = this.text('objT', this.e.objText, o.text);
    if (a || b) restart(this.e.objective, 'fresh');
    this.text('objP', this.e.objProgress, o.progress ?? '');
    let timer = '';
    if (o.timer !== undefined) {
      const secs = Math.max(0, Math.ceil(o.timer));
      timer = formatClock(secs);
      this.toggle('objUrgent', this.e.objTimer, 'urgent', secs <= 10);
    }
    this.text('objTm', this.e.objTimer, timer);
    let dist = '';
    if (o.distance !== undefined) dist = distanceText(o.distance, 5);
    this.text('objD', this.e.objDistance, dist);
  }

  setArena(a: HudArena | null): void {
    this.toggle('arOff', this.e.arena, 'off', a === null);
    if (!a) return;
    if (this.changed('arW', a.wave * 100 + a.total)) {
      this.e.arenaWave.textContent = num(Math.max(1, a.wave));
      this.e.arenaPips.textContent = '';
      for (let i = 1; i <= a.total; i++) this.e.arenaPips.appendChild(el('i', i < a.wave ? 'done' : i === a.wave ? 'now' : ''));
    }
    this.text('arH', this.e.arenaHostiles, num(a.hostiles));
    if (this.text('arS', this.e.arenaScore, formatNumber(a.score))) restart(this.e.arenaScore, 'bump');
    this.text('arB', this.e.arenaBest, formatNumber(a.best));
    const on = a.multiplier > 1;
    this.toggle('arC', this.e.arenaCombo, 'on', on);
    this.text('arCv', this.e.arenaComboValue, `x${num(a.multiplier)}`);
    if (on) this.e.arenaComboBar.style.transform = `scaleX(${Math.max(0, Math.min(1, a.comboT)).toFixed(3)})`;
  }

  prompt(p: HudPrompt | null): void {
    this.toggle('prOff', this.e.prompt, 'off', p === null);
    if (!p) return;
    this.text('prK', this.e.promptKey, p.key);
    this.text('prL', this.e.promptLabel, p.label);
    const holding = p.hold !== undefined;
    this.toggle('prH', this.e.promptRing, 'hold', holding);
    if (holding) {
      const step = Math.round(Math.max(0, Math.min(1, p.hold!)) * 100);
      if (this.changed('prHv', step)) this.e.promptRing.style.setProperty('--hold', `${step}%`);
    }
  }

  toast(text: string, kind: ToastKind = 'info'): void {
    const box = this.e.toasts;
    const node = el('div', `toast ${kind}`, text);
    box.appendChild(node);
    while (box.children.length > 4) box.firstElementChild!.remove();
    window.setTimeout(() => node.classList.add('out'), 3300);
    window.setTimeout(() => node.remove(), 3600);
  }

  banner(b: HudBanner): void {
    this.e.bannerKicker.textContent = b.kicker;
    this.e.bannerTitle.textContent = b.title;
    this.e.bannerSub.textContent = b.sub ?? '';
    this.e.banner.dataset.tone = b.tone;
    restart(this.e.banner, 'show');
  }

  subtitle(speaker: string, text: string, seconds?: number): void {
    this.e.subSpeaker.textContent = speaker;
    this.e.subSpeaker.classList.toggle('hidden', !speaker);
    this.e.subText.textContent = text;
    this.e.subtitle.classList.remove('off');
    this.subTimer = seconds ?? Math.max(2.5, text.length * 0.065);
  }

  clearSubtitle(): void {
    this.subTimer = 0;
    this.e.subtitle.classList.add('off');
  }

  bark(pos: THREE.Vector3, text: string, alarm = false): void {
    const b = this.barkPool.reduce((a, c) => (c.life < a.life ? c : a));
    b.pos.copy(pos);
    b.pos.y += 0.35;
    b.life = 2.4;
    b.vy = 0.12;
    b.el.textContent = text;
    b.el.className = alarm ? 'bark alarm' : 'bark';
  }

  feed(text: string, tag = '', amount = 0): void {
    const row = el('div');
    if (amount !== 0) row.appendChild(el('span', amount > 0 ? 'pts' : 'pts loss', `${amount > 0 ? '+' : '−'}${money(Math.abs(amount))}`));
    row.appendChild(document.createTextNode(text));
    if (tag) row.appendChild(el('span', 'tag', tag));
    const feed = this.e.killfeed;
    feed.prepend(row);
    while (feed.children.length > 5) feed.lastElementChild!.remove();
    window.setTimeout(() => row.remove(), 3100);
  }

  /** @param angle direction of the attacker relative to the camera (radians, 0 = ahead) */
  damage(intensity: number, angle: number | null): void {
    this.damageTimer = Math.min(1, 0.35 + intensity);
    this.e.damageVignette.style.transition = 'none';
    this.e.damageVignette.style.opacity = String(this.damageTimer);
    if (angle !== null) {
      this.e.dmgDir.style.transform = `rotate(${angle}rad)`;
      this.e.dmgDir.classList.add('on');
      this.dirTimer = 0.1;
    }
  }

  damageNumber(pos: THREE.Vector3, value: number, head: boolean): void {
    const n = this.numbers.reduce((a, b) => (b.life < a.life ? b : a));
    n.pos.copy(pos);
    n.pos.x += (Math.random() - 0.5) * 0.4;
    n.life = 0.8;
    n.vy = 1.6;
    n.el.textContent = num(value);
    n.el.className = head ? 'head' : '';
  }

  setMarkers(markers: readonly WorldMarker[]): void {
    this.markerList = markers;
  }

  duel(state: DuelState | null, detail = ''): void {
    this.toggle('duelOff', this.e.duel, 'off', state === null);
    this.duelState = state;
    if (!state) return;
    if (this.changed('duelS', state)) {
      this.e.duelState.textContent = t(DUEL_TEXT[state]);
      this.e.duel.dataset.state = state;
      restart(this.e.duelState, 'hit');
    }
    this.text('duelD', this.e.duelDetail, detail);
  }

  setFps(text: string | null): void {
    this.toggle('fpsOff', this.e.fps, 'hidden', text === null);
    if (text !== null) this.text('fps', this.e.fps, text);
  }

  // ------------------------------------------------------------------ radar
  /** Minimap rotated so "up" is the camera's facing. */
  drawRadar(state: RadarState): void {
    const g = this.radarCtx;
    const S = RADAR_PX, R = S / 2;
    const range = this.ctx === 'vehicle' ? 115 : 72;
    const k = R / range;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.clearRect(0, 0, S, S);
    g.save();
    g.beginPath();
    g.arc(R, R, R - 1, 0, Math.PI * 2);
    g.clip();
    g.translate(R, R);
    g.rotate(state.yaw);
    g.scale(k, k);
    g.translate(-state.x, -state.z);
    const reach = range * 1.45;
    paintWorld(g, this.blocks, { minX: state.x - reach, maxX: state.x + reach, minZ: state.z - reach, maxZ: state.z + reach });
    g.restore();

    g.save();
    g.beginPath();
    g.arc(R, R, R - 1, 0, Math.PI * 2);
    g.clip();
    g.fillStyle = 'rgba(21, 6, 7, 0.28)';
    g.fillRect(0, 0, S, S);
    const cos = Math.cos(state.yaw), sin = Math.sin(state.yaw);
    const limit = R - 9;
    const place = (wx: number, wz: number, clampEdge: boolean): boolean => {
      const dx = (wx - state.x) * k, dy = (wz - state.z) * k;
      let sx = dx * cos - dy * sin, sy = dx * sin + dy * cos;
      const d = Math.hypot(sx, sy);
      if (d > limit) {
        if (!clampEdge) return false;
        sx = (sx / d) * limit;
        sy = (sy / d) * limit;
      }
      _proj.set(R + sx, R + sy, d > limit ? 1 : 0);
      return true;
    };
    for (const b of state.blips) {
      const pinned = b.kind === 'objective' || b.kind === 'waypoint' || b.kind === 'quest' || b.kind === 'safehouse';
      if (place(b.x, b.z, pinned)) paintBlip(g, b.kind, _proj.x, _proj.y, _proj.z ? 0.82 : 1);
    }
    if (state.waypoint && place(state.waypoint.x, state.waypoint.z, true)) paintBlip(g, 'waypoint', _proj.x, _proj.y);
    if (state.objective && place(state.objective.x, state.objective.z, true)) paintBlip(g, 'objective', _proj.x, _proj.y);
    g.restore();

    // North tick on the rim (north is -z).
    const nx = R + Math.sin(state.yaw) * (R - 7), ny = R - Math.cos(state.yaw) * (R - 7);
    g.fillStyle = '#150607';
    g.beginPath(); g.arc(nx, ny, 6.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#F1EDE7';
    g.font = canvasFont('700 9px "Zilla Slab", Georgia, serif');
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(t('hud.north'), nx, ny + 0.5);
    paintPlayer(g, R, R, 0, 0.9);
  }

  // ----------------------------------------------------------------- update
  update(dt: number, camera: THREE.Camera, width: number, height: number): void {
    if (this.damageTimer > 0) {
      this.damageTimer = Math.max(0, this.damageTimer - dt * 1.6);
      this.e.damageVignette.style.opacity = String(this.damageTimer);
    }
    if (this.dirTimer > 0) {
      this.dirTimer -= dt;
      if (this.dirTimer <= 0) this.e.dmgDir.classList.remove('on');
    }
    if (this.subTimer > 0) {
      this.subTimer -= dt;
      if (this.subTimer <= 0) this.e.subtitle.classList.add('off');
    }
    if (this.cashShown !== this.cashTarget) {
      const diff = this.cashTarget - this.cashShown;
      const step = Math.max(1, Math.ceil(Math.abs(diff) * Math.min(1, dt * 7)));
      this.cashShown += Math.sign(diff) * Math.min(Math.abs(diff), step);
      this.e.cash.textContent = money(this.cashShown);
    }
    this.floatTexts(this.numbers, dt, camera, width, height, 2.5, 0.94);
    this.floatTexts(this.barkPool, dt, camera, width, height, 3, 1);
    this.projectMarkers(camera, width, height);
  }

  private floatTexts(list: FloatText[], dt: number, camera: THREE.Camera, width: number, height: number, fade: number, drag: number): void {
    for (const n of list) {
      if (n.life <= 0) continue;
      n.life -= dt;
      n.pos.y += n.vy * dt;
      n.vy *= drag;
      _proj.copy(n.pos).project(camera);
      if (n.life <= 0 || _proj.z > 1) {
        n.el.style.opacity = '0';
        continue;
      }
      const x = (_proj.x * 0.5 + 0.5) * width;
      const y = (-_proj.y * 0.5 + 0.5) * height;
      n.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      n.el.style.opacity = String(Math.min(1, n.life * fade));
    }
  }

  private projectMarkers(camera: THREE.Camera, width: number, height: number): void {
    const list = this.markerList;
    const cx = width / 2, cy = height / 2;
    const hx = cx - EDGE_MARGIN, hy = cy - EDGE_MARGIN;
    for (let i = 0; i < this.chips.length; i++) {
      const chip = this.chips[i];
      const m = i < list.length ? list[i] : null;
      let show = m !== null;
      let metres = 0;
      if (m) {
        metres = Math.hypot(m.x - camera.position.x, m.y - camera.position.y, m.z - camera.position.z);
        if (m.maxDistance !== undefined && metres > m.maxDistance) show = false;
      }
      if (!show || !m) {
        if (chip.shown) { chip.shown = false; chip.root.style.display = 'none'; }
        continue;
      }
      _proj.set(m.x, m.y, m.z).project(camera);
      const behind = _proj.z > 1;
      let dx = _proj.x * cx, dy = -_proj.y * cy;
      if (behind) { dx = -dx * 1000; dy = -dy * 1000 + 1; }
      let edge = false;
      if (Math.abs(dx) > hx || Math.abs(dy) > hy) {
        const t = Math.min(hx / Math.max(1e-3, Math.abs(dx)), hy / Math.max(1e-3, Math.abs(dy)));
        dx *= t;
        dy *= t;
        edge = true;
      }
      if (!chip.shown) { chip.shown = true; chip.root.style.display = ''; }
      if (chip.kind !== m.kind) {
        chip.kind = m.kind;
        chip.root.dataset.kind = m.kind;
        setIcon(chip.icon, `m-${m.kind}`);
      }
      const label = m.label ?? '';
      if (chip.text !== label) { chip.text = label; chip.label.textContent = label; }
      const rounded = metres < 100 ? Math.round(metres) : Math.round(metres / 10) * 10;
      if (chip.metres !== rounded) {
        chip.metres = rounded;
        chip.dist.textContent = distanceText(rounded);
      }
      if (chip.edge !== edge) { chip.edge = edge; chip.root.classList.toggle('edge', edge); }
      if (edge) chip.arrow.style.transform = `rotate(${Math.atan2(dy, dx).toFixed(2)}rad)`;
      chip.root.style.transform = `translate(${(cx + dx).toFixed(1)}px, ${(cy + dy).toFixed(1)}px) translate(-50%, -50%)`;
    }
  }

  resetTransient(): void {
    this.e.killfeed.textContent = '';
    this.e.toasts.textContent = '';
    for (const n of this.numbers) { n.life = 0; n.el.style.opacity = '0'; }
    for (const b of this.barkPool) { b.life = 0; b.el.style.opacity = '0'; }
    this.damageTimer = 0;
    this.e.damageVignette.style.opacity = '0';
    this.e.dmgDir.classList.remove('on');
    this.e.banner.classList.remove('show');
    this.e.cashDelta.classList.remove('show');
    this.clearSubtitle();
    this.markerList = [];
    this.cache.clear();
  }
}
