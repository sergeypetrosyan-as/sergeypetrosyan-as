/** The voyage: creation, the fixed 60 Hz step, encounters, loot, treasure and boarding. */
import { collide, damageCrew, fireBroadside, stepBalls, stepCondition, stepPending, boardable } from './combat.ts';
import { stepAi } from './ai.ts';
import { AMMO_SPEC } from './combat.ts';
import { PORTS, DOCK_RANGE, addReputation, advanceQuest, maxHpFor, restore } from './economy.ts';
import { Rng, clamp, dist2d } from './math.ts';
import { stepBuoyancy, stepSailing } from './sailing.ts';
import { SHIPS } from './ships.ts';
import type { ShipClass } from './ships.ts';
import type { Ammo, Boarding, Faction, Game, Profile, Ship, SimEvent } from './types.ts';
import { seaHeight, waveParams } from './waves.ts';
import { dangerAt, nextWeather, setWeather, stepWeather } from './weather.ts';
import { FORTS, ISLANDS, WORLD_RADIUS, fortPosition, island, offshore, terrainHeight } from './world.ts';

export const STEP = 1 / 60;
export const FLAGSHIP = 'Sovereign’s Grief';

const NAMES: Readonly<Record<Faction, readonly string[]>> = {
  player: ['Saltcrown'],
  choir: ['Drowned Hymn', 'Widow’s Tithe', 'Black Antiphon', 'Gull’s Debt', 'Red Vesper', 'The Low Note'],
  crown: ['Resolute', 'Steadfast', 'Vigil', 'Magistrate', 'Iron Decree'],
  ledger: ['Fair Margin', 'Patient Sum', 'Amber Weight', 'Good Account', 'Tally'],
};

export function makeShip(g: Game, cls: ShipClass, faction: Faction, x: number, z: number, heading: number, name?: string): Ship {
  const spec = SHIPS[cls];
  const s: Ship = {
    id: g.nextId++, cls, faction, name: name ?? g.rng.pick(NAMES[faction]),
    x, z, heading, vx: 0, vz: 0, yawRate: 0, rudder: 0, y: 0, vy: 0, pitch: 0, pitchRate: 0, roll: 0, rollRate: 0,
    yard: 0, trimEfficiency: 1, sailSet: 2, controls: { helm: 0, sail: 2, anchor: false, trim: null },
    hp: spec.hull, maxHp: spec.hull, sails: 1, masts: spec.masts.map(() => 1), rudderHp: 1, gunsLost: 0,
    crew: spec.crew, maxCrew: spec.crew, water: 0, leaks: 0, fires: [],
    reload: { port: 2, starboard: 2 }, recoil: { port: 9, starboard: 9 },
    sinking: 0, sunk: false, captured: false, byPlayer: false, boarding: null, aground: false,
    ai: { mode: 'patrol', hostile: false, goalX: x, goalZ: z, flank: g.rng.range(-2, 2), think: 0, fleet: 0 },
  };
  g.ships.push(s);
  return s;
}

export function createGame(profile: Profile, seed: number): Game {
  const rng = new Rng(seed);
  const g = {
    rng, time: 0, hour: 16.4,
    weather: { id: 'clear', windHeading: 0.7, windSpeed: 9, sea: 0.75, cloud: 0.3, fog: 0.05, rain: 0, lightning: 0 },
    forecast: 'clear', forecastIn: 150, waves: waveParams(0.75), waveSea: 0.75,
    ships: [], player: null as unknown as Ship, profile, balls: [], pending: [], forts: [], loot: [], events: [],
    boarding: null, digging: null, nextId: 1, spawnIn: 6, strikeIn: 5, over: null,
  } as Game;
  setWeather(g, 'clear');
  const home = PORTS[0]!;
  g.player = makeShip(g, profile.ship, 'player', home.x + 60, home.z + 20, 1.5, 'Saltcrown');
  const p = g.player;
  p.maxHp = maxHpFor(profile, profile.ship);
  p.hp = Math.max(p.maxHp * 0.25, p.maxHp * profile.hp);
  p.crew = profile.crew;
  p.controls.sail = 0;
  p.sailSet = 0;
  p.y = seaHeight(g.waves, p.x, p.z, 0);
  for (const f of FORTS) {
    const pos = fortPosition(f);
    const hp = profile.silenced.includes(f.id) ? 0 : f.hp;
    g.forts.push({ id: f.id, ...pos, guns: f.guns, hp, maxHp: f.hp, reload: 4 });
  }
  return g;
}

function spawnPoint(g: Game, min: number, max: number): { x: number; z: number } | null {
  for (let i = 0; i < 12; i++) {
    const a = g.rng.range(0, Math.PI * 2);
    const r = g.rng.range(min, max);
    const x = g.player.x + Math.cos(a) * r;
    const z = g.player.z + Math.sin(a) * r;
    if (Math.hypot(x, z) < WORLD_RADIUS && terrainHeight(x, z) < -20) return { x, z };
  }
  return null;
}

export function spawnEncounter(g: Game): void {
  const danger = dangerAt(g.player.x, g.player.z);
  const at = spawnPoint(g, 560, 900);
  if (!at) return;
  const roll = g.rng.next();
  let faction: Faction;
  let classes: ShipClass[];
  if (roll < 0.3) {
    faction = 'ledger';
    classes = danger >= 2 ? ['merchant', 'brigantine'] : ['merchant'];
  } else if (roll < 0.42 && danger >= 1) {
    faction = 'crown';
    classes = danger >= 3 ? ['frigate', 'frigate'] : ['brigantine'];
  } else {
    faction = 'choir';
    const table: ShipClass[][][] = [
      [['sloop']],
      [['sloop'], ['brigantine'], ['sloop', 'sloop']],
      [['brigantine'], ['frigate'], ['brigantine', 'sloop']],
      [['frigate', 'sloop'], ['galleon'], ['frigate', 'brigantine', 'brigantine']],
    ];
    classes = g.rng.pick(table[danger]!);
  }
  const heading = g.rng.range(0, Math.PI * 2);
  const fleet = g.nextId;
  classes.forEach((cls, i) => {
    const s = makeShip(g, cls, faction, at.x + i * 75, at.z + i * 40, heading);
    s.ai.fleet = fleet;
    s.ai.flank = i === 0 ? 1.4 : i === 1 ? -1.4 : 3;
    s.ai.goalX = at.x + g.rng.range(-600, 600);
    s.ai.goalZ = at.z + g.rng.range(-600, 600);
    s.y = seaHeight(g.waves, s.x, s.z, g.time);
  });
}

/** Story ships wait where the current quest sends the player. */
function spawnQuestShips(g: Game): void {
  const step = g.profile.quest.step;
  const p = g.player;
  const near = (id: string): boolean => dist2d(p.x, p.z, island(id).x, island(id).z) < 1100;
  const alive = (name: string): boolean => g.ships.some((s) => s.name === name);
  const place = (cls: ShipClass, faction: Faction, id: string, angle: number, name: string): void => {
    const at = offshore(island(id), angle, 160);
    if (dist2d(at.x, at.z, p.x, p.z) < 250) return;
    const s = makeShip(g, cls, faction, at.x, at.z, angle + Math.PI / 2, name);
    s.ai.goalX = at.x;
    s.ai.goalZ = at.z;
  };
  if (step === 0 && near('mangrove') && !alive('Little Psalm')) {
    place('sloop', 'choir', 'mangrove', -1.2, 'Little Psalm');
    const s = g.ships[g.ships.length - 1]!;
    if (s.name === 'Little Psalm') {
      s.hp = s.maxHp = 260;
      s.crew = 18;
      s.gunsLost = 4;
    }
  }
  if (step === 5 && near('crownwatch') && !alive(FLAGSHIP)) {
    place('warship', 'crown', 'crownwatch', 2.6, FLAGSHIP);
    place('frigate', 'crown', 'crownwatch', 3.3, 'Iron Decree');
    for (const s of g.ships) if (s.name === FLAGSHIP || s.name === 'Iron Decree') s.ai.hostile = true;
  }
}

function stepForts(g: Game, dt: number): void {
  const p = g.player;
  for (const f of g.forts) {
    if (f.hp <= 0) continue;
    f.reload -= dt;
    const d = dist2d(p.x, p.z, f.x, f.z);
    if (f.reload > 0 || d > 390 || d < 30 || p.sinking > 0) continue;
    f.reload = g.rng.range(8, 11);
    const spec = AMMO_SPEC.round;
    const flight = d / (spec.speed * 0.85);
    for (let i = 0; i < f.guns; i++) {
      const tx = p.x + p.vx * flight + g.rng.range(-d, d) * 0.055;
      const tz = p.z + p.vz * flight + g.rng.range(-d, d) * 0.055;
      const yaw = Math.atan2(tx - f.x, tz - f.z);
      const run = Math.hypot(tx - f.x, tz - f.z);
      // Plunging fire from the walls: a flat solution with a drag allowance.
      const pitch = Math.atan2(2 - (f.y + 9), run) + (9.81 * run) / (2 * (spec.speed * 0.86) ** 2);
      g.balls.push({
        id: g.nextId++, ammo: 'round', owner: -1, faction: 'crown',
        x: f.x + (i - f.guns / 2) * 2.5, y: f.y + 9, z: f.z,
        vx: Math.sin(yaw) * Math.cos(pitch) * spec.speed, vy: Math.sin(pitch) * spec.speed,
        vz: Math.cos(yaw) * Math.cos(pitch) * spec.speed, life: 12, damage: 22, hitSails: [],
      });
      g.events.push({ kind: 'fire', x: f.x + (i - f.guns / 2) * 2.5, y: f.y + 9, z: f.z, size: yaw, ship: 0 });
    }
  }
}

function dropLoot(g: Game, s: Ship): void {
  const worth = SHIPS[s.cls].hull * (s.faction === 'ledger' ? 0.8 : 0.45);
  g.loot.push({
    id: g.nextId++, x: s.x + g.rng.range(-18, 18), z: s.z + g.rng.range(-18, 18),
    gold: Math.round(worth * g.rng.range(0.7, 1.3)), timber: g.rng.int(3, 14), round: g.rng.int(8, 30), life: 180,
  });
}

/** A ship of the enemy is gone, by gunfire or by boarding. */
function credit(g: Game, s: Ship): void {
  const p = g.profile;
  p.sunk += 1;
  p.xp += Math.round(SHIPS[s.cls].hull * 0.35);
  addReputation(p, s.faction);
  if (s.faction === 'choir') {
    advanceQuest(g, 'firstBlood');
    const br = island('blackreef');
    if (dist2d(s.x, s.z, br.x, br.z) < 1400) advanceQuest(g, 'blackreef');
  }
  if (s.name === FLAGSHIP) {
    advanceQuest(g, 'sovereign');
    g.over = 'won';
  }
  if (s.faction !== 'ledger' && g.rng.chance(0.4)) grantMap(g);
}

export function grantMap(g: Game): void {
  if (g.profile.maps.length >= 3) return;
  const candidates = ISLANDS.filter((i) => i.kind !== 'haven' && i.kind !== 'port' && i.kind !== 'fort');
  const isle = g.rng.pick(candidates);
  const at = offshore(isle, g.rng.range(0, Math.PI * 2), 14);
  g.profile.maps.push({ islandId: isle.id, x: at.x, z: at.z, gold: 250 + isle.danger * 250 + g.rng.int(0, 200) });
  g.events.push({ kind: 'message', x: 0, y: 0, z: 0, size: 1, ship: 0, key: 'msg.newMap', params: { place: isle.id } });
}

const message = (g: Game, key: string, params?: Record<string, string | number>): void => {
  g.events.push({ kind: 'message', x: 0, y: 0, z: 0, size: 1, ship: 0, key, params });
};

export function startBoarding(g: Game): boolean {
  const t = boardable(g);
  if (!t || g.boarding || g.player.sinking > 0) return false;
  g.boarding = { target: t.id, ours: g.player.crew, theirs: t.crew, timer: 2, order: 'charge' };
  t.boarding = g.player.id;
  t.byPlayer = true;
  g.player.boarding = t.id;
  g.events.push({ kind: 'boardStart', x: t.x, y: t.y, z: t.z, size: 1, ship: t.id });
  return true;
}

function stepBoarding(g: Game, b: Boarding, dt: number): void {
  const p = g.player;
  const t = g.ships.find((s) => s.id === b.target);
  if (!t || t.sinking > 0 || p.sinking > 0) {
    endBoarding(g, t);
    return;
  }
  for (const s of [p, t]) {
    s.vx *= 0.95;
    s.vz *= 0.95;
  }
  b.timer -= dt;
  if (b.timer > 0) return;
  b.timer = 1.6;
  const morale = 0.6 + g.profile.morale / 150;
  const deal = { charge: 1.45, volley: 1.1, hold: 0.6 }[b.order];
  let take = { charge: 1.25, volley: 0.8, hold: 0.45 }[b.order];
  let ourDeal = deal;
  if (b.order === 'volley') {
    if (g.profile.ammo.grape >= 2) g.profile.ammo.grape -= 2;
    else {
      ourDeal = 0.7;
      take = 1;
    }
  }
  const theirs = Math.min(t.crew, Math.max(1, Math.round(p.crew * 0.075 * ourDeal * morale * g.rng.range(0.6, 1.4))));
  const ours = Math.min(p.crew, Math.round(t.crew * 0.065 * take * g.rng.range(0.6, 1.4)));
  t.crew -= theirs;
  damageCrew(g, p, ours);
  b.ours = p.crew;
  b.theirs = t.crew;
  if (t.crew <= SHIPS[t.cls].crew * 0.18) {
    t.captured = true;
    t.ai.hostile = false;
    const gold = Math.round(SHIPS[t.cls].hull * 0.8);
    g.profile.gold += gold;
    g.profile.timber += 10;
    g.profile.ammo.round += 25;
    g.profile.morale = clamp(g.profile.morale + 12, 0, 100);
    message(g, 'msg.captured', { name: t.name, gold });
    credit(g, t);
    t.sinking = STEP;
    endBoarding(g, t);
  } else if (p.crew <= 3) {
    g.over = 'sunk';
    endBoarding(g, t);
  }
}

export function endBoarding(g: Game, t: Ship | undefined): void {
  g.boarding = null;
  g.player.boarding = null;
  if (t) t.boarding = null;
  g.events.push({ kind: 'boardEnd', x: 0, y: 0, z: 0, size: 1, ship: t?.id ?? 0 });
}

/** A treasure site within reach of a party from an anchored ship. */
export function digSite(g: Game): number {
  return g.profile.maps.findIndex((m) => dist2d(m.x, m.z, g.player.x, g.player.z) < 70);
}

export function startDig(g: Game): boolean {
  const map = g.profile.maps[digSite(g)];
  if (!map || g.digging || Math.hypot(g.player.vx, g.player.vz) > 3) return false;
  g.player.controls.anchor = true;
  g.digging = { map, progress: 0 };
  g.events.push({ kind: 'dig', x: map.x, y: 0, z: map.z, size: 1, ship: 0 });
  return true;
}

export function portInReach(g: Game): string | null {
  const p = g.player;
  if (Math.hypot(p.vx, p.vz) > 4.5 || p.sinking > 0) return null;
  if (g.ships.some((s) => s !== p && s.ai.hostile && s.sinking === 0 && dist2d(s.x, s.z, p.x, p.z) < 420)) return null;
  return PORTS.find((port) => dist2d(port.x, port.z, p.x, p.z) < DOCK_RANGE)?.islandId ?? null;
}

/** Patch the hull at sea: one plank of timber at a time. */
export function fieldRepair(g: Game): boolean {
  const s = g.player;
  if (g.profile.timber < 5 || s.sinking > 0) return false;
  if (s.hp >= s.maxHp && s.leaks === 0 && s.sails >= 1 && s.rudderHp >= 1) return false;
  g.profile.timber -= 5;
  s.hp = Math.min(s.maxHp * 0.75 > s.hp ? s.maxHp * 0.75 : s.hp, s.hp + s.maxHp * 0.08);
  s.leaks = Math.max(0, s.leaks - 2);
  s.sails = Math.min(1, s.sails + 0.1);
  s.rudderHp = Math.min(1, s.rudderHp + 0.25);
  s.fires = s.fires.slice(1);
  return true;
}

/** Gather the crew, mend the ship and wake at the haven: the price of being sunk. */
export function salvage(g: Game): void {
  salvageProfile(g.profile);
  restore(g.player);
}

/** What a sinking costs. Kept apart so the save can record it the moment the ship is lost. */
export function salvageProfile(p: Profile): Profile {
  p.gold = Math.floor(p.gold * 0.6);
  p.crew = Math.max(p.crew, Math.ceil(SHIPS[p.ship].crew * 0.5));
  p.morale = 55;
  p.ammo.round = Math.max(p.ammo.round, 80);
  p.hp = 1;
  return p;
}

/** The sea behind the title screen: weather and swell only, no sailing and no fighting. */
export function stepIdle(g: Game): void {
  g.time += STEP;
  stepWeather(g, STEP);
  for (const s of g.ships) stepBuoyancy(g, s, 0, 0, STEP);
}

export function stepGame(g: Game): void {
  const dt = STEP;
  g.time += dt;
  const hourBefore = g.hour;
  stepWeather(g, dt);
  if (g.hour < hourBefore) {
    g.profile.day += 1;
    // The crew drink each dawn, and grumble when the casks run dry.
    const ration = Math.ceil(g.profile.crew / 12);
    g.profile.morale = clamp(g.profile.morale + (g.profile.rum >= ration ? 6 : -14), 0, 100);
    g.profile.rum = Math.max(0, g.profile.rum - ration);
  }
  if (g.forecastIn <= STEP) g.forecast = nextWeather(g);
  const p = g.player;

  g.spawnIn -= dt;
  if (g.spawnIn <= 0) {
    g.spawnIn = g.rng.range(24, 44);
    const nearHome = PORTS.some((port) => dist2d(port.x, port.z, p.x, p.z) < 420);
    if (!nearHome && g.ships.length < 6) spawnEncounter(g);
    spawnQuestShips(g);
  }

  for (const s of g.ships) {
    stepAi(g, s, dt);
    stepSailing(g, s, dt);
    const was = s.sinking;
    stepCondition(g, s, dt);
    if (was === 0 && s.sinking > 0 && s !== p && s.byPlayer) {
      dropLoot(g, s);
      credit(g, s);
    }
  }
  collide(g);
  stepForts(g, dt);
  stepPending(g, dt);
  stepBalls(g, dt);
  if (g.boarding) stepBoarding(g, g.boarding, dt);

  for (const f of g.forts) {
    if (f.hp <= 0 && !g.profile.silenced.includes(f.id)) {
      g.profile.silenced.push(f.id);
      const gold = Math.round(f.maxHp);
      g.profile.gold += gold;
      g.profile.xp += gold;
      message(g, 'msg.fortSilenced', { gold });
      if (f.id === 'fort-bastion') advanceQuest(g, 'bastion');
    }
  }
  // A player who already silenced the Bastion still moves on.
  if (g.profile.silenced.includes('fort-bastion')) advanceQuest(g, 'bastion');

  for (const l of g.loot) {
    l.life -= dt;
    if (dist2d(l.x, l.z, p.x, p.z) < SHIPS[p.cls].length * 0.5 + 12) {
      l.life = 0;
      g.profile.gold += l.gold;
      g.profile.timber += l.timber;
      g.profile.ammo.round += l.round;
      g.events.push({ kind: 'loot', x: l.x, y: 0, z: l.z, size: 1, ship: 0 });
      message(g, 'msg.loot', { gold: l.gold, timber: l.timber, shot: l.round });
    }
  }
  g.loot = g.loot.filter((l) => l.life > 0);

  if (g.digging) {
    const d = g.digging;
    if (Math.hypot(p.vx, p.vz) > 4 || dist2d(d.map.x, d.map.z, p.x, p.z) > 110) g.digging = null;
    else {
      d.progress += dt / 9;
      if (d.progress >= 1) {
        g.profile.gold += d.map.gold;
        g.profile.xp += d.map.gold / 2;
        g.profile.maps = g.profile.maps.filter((m) => m !== d.map);
        g.events.push({ kind: 'loot', x: d.map.x, y: 0, z: d.map.z, size: 2, ship: 0 });
        message(g, 'msg.treasure', { gold: d.map.gold });
        g.digging = null;
        advanceQuest(g, 'treasure');
      }
    }
  }
  if (g.profile.quest.step === 2 && g.profile.maps.length === 0) grantMap(g);

  for (const isle of ISLANDS) {
    if (!g.profile.discovered.includes(isle.id) && dist2d(p.x, p.z, isle.x, isle.z) < isle.r + 380) {
      g.profile.discovered.push(isle.id);
      g.profile.xp += 40;
      message(g, 'msg.discovered', { place: isle.id });
    }
  }
  if (dist2d(p.x, p.z, island('ambergate').x, island('ambergate').z) < 480) advanceQuest(g, 'ledger');

  // The edge of the chart: the sea turns you back.
  const out = Math.hypot(p.x, p.z);
  if (out > WORLD_RADIUS) {
    p.x *= WORLD_RADIUS / out;
    p.z *= WORLD_RADIUS / out;
  }

  g.ships = g.ships.filter((s) => s === p || (!s.sunk && dist2d(s.x, s.z, p.x, p.z) < 1900));
  g.profile.crew = p.crew;
  g.profile.hp = p.hp / p.maxHp;
  if (p.sinking > 6 && !g.over) g.over = 'sunk';
}

/** Player gunnery: fire the loaded ammunition at a world point. */
export function playerFire(g: Game, ammo: Ammo, x: number, y: number, z: number): boolean {
  return fireBroadside(g, g.player, ammo, x, y, z);
}

export function drainEvents(g: Game): SimEvent[] {
  const out = g.events;
  g.events = [];
  return out;
}
