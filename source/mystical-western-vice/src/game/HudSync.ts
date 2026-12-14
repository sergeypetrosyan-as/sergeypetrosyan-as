import * as THREE from 'three';
import { activityLabel, ACTIVITY_TRIGGERS } from '../missions/Activities';
import { missionTitle } from '../missions/text';
import { CAST, castRole } from '../npc/Cast';
import { formatNumber } from '../../../../i18n/src';
import { dec1, frac, k, money, num, t } from '../i18n';
import type { BlipKind, HudSlot, MapMarker, MapState, RadarBlip, StatRow, WorldMarker } from '../ui/UiApi';
import { WEAPON_ORDER, WEAPONS } from '../weapons/Weapon';
import { ANCHORS, PLACES, SHARDS, zoneAt } from '../world/WorldMap';
import type { Ctx } from './Context';
import { playTimeText, STORY_COUNT } from './SaveData';
import type { ShopId } from './Shops';

/** Which shop a cast member keeps, if any. */
export const SHOP_OF: Readonly<Record<string, ShopId>> = {
  cook: 'diner', doc: 'doc', dealer: 'dealer', tailor: 'tailor', clerk: 'gas', bartender: 'saloon', keeper: 'mercantile', gunsmith: 'gunsmith',
};

const GARAGES = [ANCHORS.cityGarage, ANCHORS.stableBay] as const;

/**
 * Pushes game state into the HUD and builds the data the pause menu shows.
 * Fast-changing readouts go every frame (the HUD caches them); the radar,
 * world markers, clock and discovery checks run on slower timers.
 */
export class HudSync {
  private readonly blips: RadarBlip[] = [];
  private blipCount = 0;
  private readonly markers: WorldMarker[] = [];
  private readonly radarOut: RadarBlip[] = [];
  private readonly markerOut: WorldMarker[] = [];
  private radarTimer = 0;
  private markerTimer = 0;
  private slowTimer = 0;
  private lastHour = -1;
  onHour: (hour: number) => void = () => undefined;

  constructor(private readonly c: Ctx) {}

  reset(): void {
    this.radarTimer = this.markerTimer = this.slowTimer = 0;
    this.lastHour = -1;
  }

  /** Weapon slots, dynamite and tonic counts — only when something changed. */
  refreshLoadout(): void {
    const c = this.c;
    const slots: HudSlot[] = WEAPON_ORDER.map((id) => ({
      id, key: WEAPONS[id].hudKey, label: t(k('weapons', id, 'short')), owned: c.combat.owned.has(id), active: c.combat.current === id && !c.combat.holstered,
    }));
    c.hud.setLoadout(slots, c.combat.dynamite, c.progress.tonics);
  }

  frame(dt: number, live: boolean, aiming: boolean): void {
    const c = this.c;
    const p = c.player;
    const v = c.fleet.current;
    const hud = c.hud;
    hud.setHealth(p.health, p.maxHealth);
    hud.setArmor(p.armor, 100);
    hud.setStamina(p.stamina / p.maxStamina);
    hud.setCash(c.progress.cash);
    hud.setHeat(c.wanted.level, c.wanted.cooling);
    hud.setBoost(c.boost);

    const drawn = v ? c.combat.weapons.pistol : c.combat.holstered ? null : c.combat.weapon;
    hud.setWeapon(drawn ? {
      id: drawn.def.id, name: t(k('weapons', drawn.def.id, 'name')), mag: drawn.mag, magSize: drawn.def.magSize, reserve: drawn.reserve,
      reload: drawn.reloading ? 1 - drawn.reloadLeft / drawn.def.reloadTime : 0,
    } : null);
    if (drawn && p.alive && live) {
      const spread = (aiming ? drawn.def.aimSpread : drawn.def.spread) * (v ? 2.2 : p.crouching ? 0.6 : 1) + drawn.bloom;
      const px = (Math.tan(spread) / Math.tan(THREE.MathUtils.degToRad(c.camera.fov / 2))) * (window.innerHeight / 2);
      hud.setCrosshair(true, 6 + px, drawn.def.pellets > 1 ? 'circle' : 'cross');
    } else hud.setCrosshair(false, 8);

    hud.setVehicle(v ? { name: v.name, kmh: v.speedKmh, health: v.healthFrac, radio: c.audio.station >= 0 ? c.audio.stations[c.audio.station] : t('hud.radioOff') } : null);

    const it = c.interactions.current;
    if (!live || !p.alive) hud.prompt(null);
    else if (it && !it.silent) hud.prompt({ key: 'E', label: it.label, hold: it.hold ? c.interactions.holdProgress : undefined });
    else if (v) hud.prompt(v.fuse >= 0 ? { key: 'E', label: t('prompts.bailOut') } : null);
    else if (drawn && drawn.mag === 0 && !drawn.reloading && drawn.reserve > 0) hud.prompt({ key: 'R', label: t('prompts.reload') });
    else hud.prompt(null);

    this.radarTimer -= dt;
    if (this.radarTimer <= 0) {
      this.radarTimer = 1 / 12;
      this.radar();
    }
    this.markerTimer -= dt;
    if (this.markerTimer <= 0) {
      this.markerTimer = 0.1;
      this.worldMarkers();
    }
    this.slowTimer -= dt;
    if (this.slowTimer <= 0) {
      this.slowTimer = 0.5;
      this.slow();
    }
    c.missions.syncHud();
    hud.update(dt, c.camera, window.innerWidth, window.innerHeight);
  }

  private blip(x: number, z: number, kind: BlipKind): void {
    let b = this.blips[this.blipCount];
    if (!b) {
      b = { x, z, kind };
      this.blips.push(b);
    }
    b.x = x;
    b.z = z;
    b.kind = kind;
    this.blipCount++;
  }

  private marker(x: number, y: number, z: number, kind: WorldMarker['kind'], label?: string, maxDistance?: number): void {
    const n = this.markerOut.length;
    let m = this.markers[n];
    if (!m) {
      m = { x, y, z, kind };
      this.markers.push(m);
    }
    m.x = x; m.y = y; m.z = z;
    m.kind = kind;
    m.label = label;
    m.maxDistance = maxDistance;
    this.markerOut.push(m);
  }

  /** Points of interest that exist regardless of distance (shared by radar and map). */
  private forEachPoi(fn: (x: number, z: number, kind: BlipKind, label: string) => void): void {
    const c = this.c;
    for (const def of CAST) {
      const a = ANCHORS[def.anchor(c.progress.flags)];
      const offer = c.missions.offerFrom(def.id);
      if (offer) fn(a.x, a.z, 'quest', `${def.name} — ${missionTitle(offer)}`);
      else if (SHOP_OF[def.id]) fn(a.x, a.z, 'shop', `${def.name} · ${castRole(def)}`);
    }
    if (c.progress.flags.has('safehouse')) fn(ANCHORS.roomBed.x, ANCHORS.roomBed.z, 'safehouse', t('places.moonglowRoom'));
    for (const g of GARAGES) fn(g.x, g.z, 'garage', 'Coyote Customs');
    if (!c.missions.active) {
      for (const t of ACTIVITY_TRIGGERS) {
        if (c.missions.availability(c.missions.byId(t.id)).ok) fn(t.x, t.z, 'activity', activityLabel(t));
      }
    }
    const sight = c.progress.hasPerk(2);
    for (let i = 0; i < SHARDS.length; i++) {
      if (c.progress.shards.has(i) || !(sight || c.progress.flags.has(`hint:${i}`))) continue;
      fn(SHARDS[i].x, SHARDS[i].z, 'shard', t('map.legend.shard'));
    }
  }

  private radar(): void {
    const c = this.c;
    const p = c.player.position;
    this.blipCount = 0;
    for (const e of c.hostiles.pool) {
      if (!e.alive) continue;
      const d = Math.hypot(e.position.x - p.x, e.position.z - p.z);
      if (d < (e.alerted ? 120 : 45)) this.blip(e.position.x, e.position.z, e.def.faction === 'law' ? 'law' : 'enemy');
    }
    this.forEachPoi((x, z, kind) => {
      if (kind === 'quest' || kind === 'safehouse' || Math.hypot(x - p.x, z - p.z) < 180) this.blip(x, z, kind);
    });
    for (const v of c.fleet.vehicles) {
      if (v !== c.fleet.current && v.drivable && Math.hypot(v.position.x - p.x, v.position.z - p.z) < 110) this.blip(v.position.x, v.position.z, 'vehicle');
    }
    c.pickups.forEachActive((x, z) => this.blip(x, z, 'pickup'));
    if (c.train.active) this.blip(-225, c.train.headZ, 'train');
    const out = this.radarOut;
    out.length = 0;
    for (let i = 0; i < this.blipCount; i++) out.push(this.blips[i]);
    const target = c.missions.targets()[0] ?? null;
    c.hud.drawRadar({ x: p.x, z: p.z, yaw: c.cam.yaw, blips: out, objective: target, waypoint: c.waypoint });
  }

  private worldMarkers(): void {
    const c = this.c;
    this.markerOut.length = 0;
    const targets = c.missions.targets();
    for (let i = 0; i < targets.length && i < 6; i++) this.marker(targets[i].x, 1.9, targets[i].z, 'objective');
    for (const it of c.interactions.nearby) {
      if (it.marker && it !== c.interactions.current) this.marker(it.x, it.markerY ?? 2.2, it.z, it.marker, it.markerLabel, 30);
    }
    const w = c.waypoint;
    if (w) {
      this.marker(w.x, 2, w.z, 'activity', t('hud.waypoint'));
      if (Math.hypot(w.x - c.player.position.x, w.z - c.player.position.z) < 9) {
        c.waypoint = null;
        c.hud.toast(t('toasts.waypointReached'), 'info');
      }
    }
    c.hud.setMarkers(this.markerOut);
  }

  private slow(): void {
    const c = this.c;
    const p = c.player.position;
    c.hud.setZone(zoneAt(p.x, p.z));
    c.hud.setClock(c.env.hour, c.env.day, c.env.weather.kind);
    const hour = Math.floor(c.env.hour);
    if (hour !== this.lastHour) {
      if (this.lastHour >= 0) this.onHour(hour);
      this.lastHour = hour;
    }
    for (const place of PLACES) {
      if (c.progress.discovered.has(place.id) || Math.hypot(place.x - p.x, place.z - p.z) > place.radius) continue;
      c.progress.discovered.add(place.id);
      if (place.known) continue;
      c.hud.banner({ kicker: t('banners.discovered'), title: place.name.toUpperCase(), sub: t(k('places', place.id, 'blurb')), tone: 'discover' });
      c.audio.discover();
      c.addCash(15);
    }
  }

  mapState(): MapState {
    const c = this.c;
    const markers: MapMarker[] = [];
    // Only jobs and the safehouse are named on the map; everything else is an icon with a legend.
    this.forEachPoi((x, z, kind, label) => markers.push({ x, z, kind, label: kind === 'quest' || kind === 'safehouse' ? label : '' }));
    const targets = c.missions.targets();
    if (targets[0] && c.missions.active) markers.push({ x: targets[0].x, z: targets[0].z, kind: 'objective', label: missionTitle(c.missions.active.def) });
    return { x: c.player.position.x, z: c.player.position.z, yaw: c.cam.yaw, discovered: [...c.progress.discovered], markers, waypoint: c.waypoint };
  }

  stats(): StatRow[] {
    const c = this.c;
    const s = c.progress.stats;
    const n = (key: string) => formatNumber(Math.round(s[key] ?? 0));
    const story = [...c.progress.missionsDone].filter((m) => /^m\d+$/.test(m)).length;
    const best = (key: string, fmt: (v: number) => string) => (s[key] === undefined ? '—' : fmt(s[key]));
    return [
      { label: t('stats.timePlayed'), value: playTimeText(s.playTime ?? 0) },
      { label: t('stats.day'), value: num(c.env.day) },
      { label: t('stats.cash'), value: money(c.progress.cash) },
      { label: t('stats.standing'), value: `${t(k('standing', c.progress.standing))} (${num(c.progress.honor)})` },
      { label: t('stats.story'), value: frac(story, STORY_COUNT) },
      { label: t('stats.jobs'), value: n('missions') },
      { label: t('stats.places'), value: frac(c.progress.discovered.size, PLACES.length) },
      { label: t('stats.shards'), value: frac(c.progress.shards.size, SHARDS.length) },
      { label: t('stats.kills'), value: n('kills') },
      { label: t('stats.headshots'), value: n('headshots') },
      { label: t('stats.driven'), value: t('units.km', { n: dec1((s.driven ?? 0) / 1000) }) },
      { label: t('stats.carsStolen'), value: n('carsStolen') },
      { label: t('stats.carsWrecked'), value: n('carsWrecked') },
      { label: t('stats.duelsWon'), value: n('duelsWon') },
      { label: t('stats.bestGallery'), value: best('galleryBest', (v) => frac(v, 10)) },
      { label: t('stats.bestRaceLoop'), value: best('race_loop', (v) => t('units.s', { n: dec1(v) })) },
      { label: t('stats.bestRaceCity'), value: best('race_city', (v) => t('units.s', { n: dec1(v) })) },
      { label: t('stats.bestArena'), value: best('arenaBest', (v) => formatNumber(v)) },
      { label: t('stats.encounters'), value: n('encounters') },
      { label: t('stats.deaths'), value: n('deaths') },
    ];
  }
}
