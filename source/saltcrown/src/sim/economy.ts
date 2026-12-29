/** Ports, prices, upgrades, quests and reputation. */
import { clamp, dist2d } from './math.ts';
import { SHIPS, SHIP_ORDER } from './ships.ts';
import type { ShipClass } from './ships.ts';
import { AMMO } from './types.ts';
import type { Ammo, Faction, Game, Profile, Ship, Upgrade } from './types.ts';
import { ISLANDS, island, offshore } from './world.ts';
import type { Island } from './world.ts';

export const PORTS: readonly { islandId: string; x: number; z: number }[] = [
  { islandId: 'gallows', ...offshore(island('gallows'), 0.15, 75) },
  { islandId: 'ambergate', ...offshore(island('ambergate'), Math.PI * 0.95, 75) },
];
export const DOCK_RANGE = 110;

export const PRICES: Readonly<Record<Ammo | 'timber' | 'rum' | 'crew', { each: number; lot: number }>> = {
  round: { each: 2, lot: 20 },
  chain: { each: 3, lot: 10 },
  grape: { each: 3, lot: 10 },
  shell: { each: 9, lot: 10 },
  timber: { each: 4, lot: 10 },
  rum: { each: 3, lot: 10 },
  crew: { each: 15, lot: 5 },
};

export const MAX_UPGRADE = 3;
export const upgradePrice = (level: number): number => [500, 1100, 2400][level] ?? 0;

export const xpForRank = (rank: number): number => 250 * rank * rank;
export const rank = (xp: number): number => Math.floor(Math.sqrt(Math.max(0, xp) / 250));
export const shipRank: Readonly<Record<ShipClass, number>> = { sloop: 0, brigantine: 1, merchant: 1, frigate: 2, galleon: 3, warship: 4 };

export function newProfile(): Profile {
  return {
    gold: 450,
    ship: 'sloop',
    owned: ['sloop'],
    upgrades: { hull: 0, sails: 0, guns: 0, reload: 0, rudder: 0, pumps: 0 },
    ammo: { round: 120, chain: 30, grape: 30, shell: 0 },
    timber: 30,
    rum: 20,
    crew: 30,
    morale: 75,
    xp: 0,
    reputation: { crown: 0, ledger: 10, choir: -20 },
    quest: { step: 0, count: 0 },
    maps: [],
    discovered: ['gallows'],
    silenced: [],
    sunk: 0,
    hp: 1,
    day: 1,
  };
}

export const cargoUsed = (p: Profile): number =>
  Math.ceil(AMMO.reduce((n, a) => n + p.ammo[a], 0) / 4 + p.timber + p.rum);

export function buy(g: Game, item: Ammo | 'timber' | 'rum' | 'crew'): boolean {
  const p = g.profile;
  const { each, lot } = PRICES[item];
  const spec = SHIPS[p.ship];
  let n = lot;
  if (item === 'crew') n = Math.min(lot, spec.crew - p.crew);
  else {
    const room = spec.cargo - cargoUsed(p);
    n = Math.min(lot, item === 'timber' || item === 'rum' ? room : room * 4);
  }
  n = Math.min(n, Math.floor(p.gold / each));
  if (n <= 0) return false;
  p.gold -= n * each;
  if (item === 'crew') {
    p.crew += n;
    g.player.crew = p.crew;
  } else if (item === 'timber' || item === 'rum') p[item] += n;
  else p.ammo[item] += n;
  return true;
}

export const repairCost = (g: Game): number => {
  const s = g.player;
  const damage = s.maxHp - s.hp + (1 - s.sails) * 150 + s.masts.reduce((n, m) => n + (1 - m) * 140, 0) +
    (1 - s.rudderHp) * 80 + s.gunsLost * 20 + s.leaks * 15;
  return Math.ceil(damage * 0.45);
};

export function restore(s: Ship): void {
  s.hp = s.maxHp;
  s.sails = 1;
  s.masts = s.masts.map(() => 1);
  s.rudderHp = 1;
  s.gunsLost = 0;
  s.leaks = 0;
  s.water = 0;
  s.fires = [];
}

export function repair(g: Game): boolean {
  const cost = repairCost(g);
  if (cost <= 0 || g.profile.gold < cost) return false;
  g.profile.gold -= cost;
  restore(g.player);
  return true;
}

export const maxHpFor = (p: Profile, cls: ShipClass): number => Math.round(SHIPS[cls].hull * (1 + p.upgrades.hull * 0.12));

export function buyUpgrade(g: Game, u: Upgrade): boolean {
  const p = g.profile;
  const level = p.upgrades[u];
  const cost = upgradePrice(level);
  if (level >= MAX_UPGRADE || p.gold < cost) return false;
  p.gold -= cost;
  p.upgrades[u] = level + 1;
  if (u === 'hull') {
    const max = maxHpFor(p, p.ship);
    g.player.hp += max - g.player.maxHp;
    g.player.maxHp = max;
  }
  return true;
}

export function canBuyShip(p: Profile, cls: ShipClass): 'owned' | 'ok' | 'gold' | 'rank' {
  if (p.owned.includes(cls)) return 'owned';
  if (rank(p.xp) < shipRank[cls]) return 'rank';
  return p.gold >= SHIPS[cls].price ? 'ok' : 'gold';
}

/** Buys (if needed) and takes command of a hull. The crew follow; extra hands stay ashore. */
export function takeShip(g: Game, cls: ShipClass): boolean {
  const p = g.profile;
  const state = canBuyShip(p, cls);
  if (state !== 'ok' && state !== 'owned') return false;
  if (state === 'ok') {
    p.gold -= SHIPS[cls].price;
    p.owned.push(cls);
  }
  p.ship = cls;
  const s = g.player;
  // A hull already owned comes back as battered as the one just left; only a new one is sound.
  const worn = state === 'owned' ? { hp: s.hp / s.maxHp, sails: s.sails, rudder: s.rudderHp } : null;
  s.cls = cls;
  s.maxHp = maxHpFor(p, cls);
  s.masts = SHIPS[cls].masts.map(() => 1);
  restore(s);
  if (worn) {
    s.hp = s.maxHp * worn.hp;
    s.sails = worn.sails;
    s.rudderHp = worn.rudder;
  }
  p.crew = Math.min(p.crew, SHIPS[cls].crew);
  s.crew = p.crew;
  s.maxCrew = SHIPS[cls].crew;
  return true;
}

export { SHIP_ORDER };

export function addReputation(p: Profile, victim: Faction): void {
  const r = p.reputation;
  if (victim === 'choir') {
    r.choir -= 4;
    r.ledger += 3;
    r.crown += 2;
  } else if (victim === 'ledger') {
    r.ledger -= 10;
    r.crown -= 5;
    r.choir += 4;
  } else if (victim === 'crown') {
    r.crown -= 10;
    r.choir += 5;
  }
  for (const k of ['crown', 'ledger', 'choir'] as const) r[k] = clamp(r[k], -100, 100);
}

export interface QuestDef {
  id: 'firstBlood' | 'ledger' | 'treasure' | 'bastion' | 'blackreef' | 'sovereign';
  goal: number;
  reward: number;
  islandId: string | null;
}

export const QUESTS: readonly QuestDef[] = [
  { id: 'firstBlood', goal: 1, reward: 300, islandId: 'mangrove' },
  { id: 'ledger', goal: 1, reward: 250, islandId: 'ambergate' },
  { id: 'treasure', goal: 1, reward: 500, islandId: null },
  { id: 'bastion', goal: 1, reward: 1500, islandId: 'bastion' },
  { id: 'blackreef', goal: 2, reward: 2500, islandId: 'blackreef' },
  { id: 'sovereign', goal: 1, reward: 10000, islandId: 'crownwatch' },
];

export function advanceQuest(g: Game, id: QuestDef['id']): void {
  const q = QUESTS[g.profile.quest.step];
  if (!q || q.id !== id) return;
  g.profile.quest.count += 1;
  if (g.profile.quest.count < q.goal) return;
  g.profile.gold += q.reward;
  g.profile.xp += q.reward;
  g.profile.quest = { step: g.profile.quest.step + 1, count: 0 };
  g.events.push({ kind: 'message', x: 0, y: 0, z: 0, size: 1, ship: 0, key: 'msg.questDone', params: { gold: q.reward } });
}

export function nearestIsland(x: number, z: number): Island {
  let best = ISLANDS[0]!;
  for (const i of ISLANDS) if (dist2d(x, z, i.x, i.z) - i.r < dist2d(x, z, best.x, best.z) - best.r) best = i;
  return best;
}
