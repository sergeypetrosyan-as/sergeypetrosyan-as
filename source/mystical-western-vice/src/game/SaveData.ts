import { WEAPON_ORDER } from '../weapons/Weapon';
import { ANCHORS, zoneAt } from '../world/WorldMap';
import type { SaveSummary } from '../ui/UiApi';
import type { Ctx } from './Context';
import { PLAYER } from './GameConfig';
import type { SaveGame } from './Storage';

export const STORY_COUNT = 7;

export function playTimeText(seconds: number): string {
  const m = Math.floor(seconds / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}

/** Snapshot of everything that persists. The player always resumes on foot. */
export function buildSave(c: Ctx): SaveGame {
  const p = c.player;
  const ammo: SaveGame['ammo'] = {};
  for (const id of WEAPON_ORDER) {
    const w = c.combat.weapons[id];
    ammo[id] = { mag: w.mag, reserve: Number.isFinite(w.reserve) ? w.reserve : 0 };
  }
  return {
    v: 1,
    savedAt: new Date().toISOString(),
    x: p.position.x,
    z: p.position.z,
    yaw: p.facing,
    health: Math.max(1, p.health),
    armor: p.armor,
    cash: c.progress.cash,
    honor: c.progress.honor,
    day: c.env.day,
    time: c.env.hour,
    weather: c.env.weather.kind,
    owned: [...c.combat.owned],
    ammo,
    current: c.combat.current,
    dynamite: c.combat.dynamite,
    tonics: c.progress.tonics,
    missionsDone: [...c.progress.missionsDone],
    shards: [...c.progress.shards],
    discovered: [...c.progress.discovered],
    outfit: { ...c.progress.outfit },
    stats: { ...c.progress.stats },
    flags: [...c.progress.flags],
  };
}

/** Shard perks change the player's limits; re-apply whenever shards or the save change. */
export function applyPerks(c: Ctx): void {
  c.player.maxStamina = PLAYER.stamina * (c.progress.hasPerk(0) ? 1.25 : 1);
  c.player.maxHealth = PLAYER.maxHealth + (c.progress.hasPerk(1) ? 25 : 0);
  c.combat.pistolBonus = c.progress.hasPerk(3) ? 1.3 : 1;
}

/** Restores a save into the live systems. */
export function applySave(c: Ctx, s: SaveGame): void {
  c.progress.load(s);
  c.combat.reset();
  for (const id of s.owned) c.combat.give(id);
  for (const id of WEAPON_ORDER) {
    const a = s.ammo[id];
    const w = c.combat.weapons[id];
    if (!a) continue;
    w.mag = Math.min(w.def.magSize, a.mag);
    if (Number.isFinite(w.def.reserveMax)) w.reserve = Math.min(w.def.reserveMax, a.reserve);
  }
  c.combat.current = c.combat.owned.has(s.current) ? s.current : 'pistol';
  c.combat.dynamite = s.dynamite;
  applyPerks(c);
  c.env.setTime(s.time, s.day);
  c.env.weather.set(s.weather);
  // Resume where the save was made if that spot is still walkable, else at a known-safe door.
  const home = c.progress.flags.has('safehouse') ? ANCHORS.motelRespawn : ANCHORS.plazaStart;
  const ok = c.collision.nav.isOpen(s.x, s.z);
  c.teleport(ok ? s.x : home.x, ok ? s.z : home.z, ok ? s.yaw : home.yaw);
  c.player.health = Math.min(c.player.maxHealth, s.health);
  c.player.armor = s.armor;
  c.player.setOutfit(c.progress.outfit, c.combat.current);
  c.fleet.applyUpgrades();
}

export function summarise(s: SaveGame): SaveSummary {
  const story = s.missionsDone.filter((m) => /^m\d+$/.test(m)).length;
  return {
    zone: zoneAt(s.x, s.z),
    day: s.day,
    cash: s.cash,
    story: `${story} / ${STORY_COUNT}`,
    playTime: playTimeText(s.stats.playTime ?? 0),
    savedAt: s.savedAt,
  };
}
