import type { ShopItem, ShopItemState, ShopView } from '../ui/UiApi';
import { WEAPONS } from '../weapons/Weapon';
import { SHARDS } from '../world/WorldMap';
import type { Ctx } from './Context';
import { PLAYER } from './GameConfig';
import type { CoatKind, HatKind, WeaponId } from './Types';

export type ShopId = 'gunsmith' | 'dealer' | 'mercantile' | 'tailor' | 'wardrobe' | 'diner' | 'saloon' | 'gas' | 'doc' | 'garage' | 'marshal';

interface ItemDef {
  id: string;
  name: string;
  desc: string;
  price: number;
  group: string;
  swatch?: number;
  /** Fixed prices ignore the player's standing (bribes, free wardrobe changes). */
  fixed?: boolean;
  state(c: Ctx): ShopItemState;
  note?(c: Ctx): string;
  apply(c: Ctx): void;
}

interface ShopDef {
  title: string;
  keeper: string;
  blurb: string;
  items(c: Ctx): ItemDef[];
}

const MAX_TONICS = 5;
const MAX_DYNAMITE = 6;
const PAINTS: Array<[string, number]> = [['Bone white', 0xe6dfd8], ['Wine', 0x72151d], ['Ember red', 0xab0b1a], ['Saddle rose', 0xaf7d7e], ['Midnight', 0x150607], ['Smoke', 0x6e6c6a]];
const CLOTH_COLOURS: Array<[string, number]> = [['Bone', 0xf1ede7], ['Tan', 0xd3b9b7], ['Saddle', 0xaf7d7e], ['Wine', 0x72151d], ['Umber', 0x2d0a0d], ['Night', 0x150607], ['Ash', 0xa5a29e]];
const HATS: Array<[HatKind, string, number]> = [['cowboy', 'Cattleman hat', 0], ['bowler', 'Bowler', 38], ['cap', 'Flat cap', 26], ['none', 'Bare head', 0]];
const COATS: Array<[CoatKind, string, number]> = [['duster', 'Long duster', 0], ['vest', 'Waistcoat', 42], ['poncho', 'Basin poncho', 55], ['none', 'Shirt sleeves', 0]];

const heal = (name: string, desc: string, price: number, hp: number, group = 'Food & drink'): ItemDef => ({
  id: `heal:${name}`, name, desc, price, group,
  state: (c) => (c.player.health >= c.player.maxHealth ? 'full' : 'buy'),
  apply: (c) => c.player.heal(hp),
});

const tonic = (price: number): ItemDef => ({
  id: 'tonic', name: 'Snake-oil tonic', desc: 'Drink with F to mend 50 health on the move.', price, group: 'Supplies',
  state: (c) => (c.progress.tonics >= MAX_TONICS ? 'full' : 'buy'),
  note: (c) => `${c.progress.tonics} / ${MAX_TONICS}`,
  apply: (c) => { c.progress.tonics++; },
});

const vest = (price: number): ItemDef => ({
  id: 'armor', name: 'Leather armour', desc: 'Soaks up most of a hit until it is cut to ribbons.', price, group: 'Supplies',
  state: (c) => (c.player.armor >= PLAYER.maxArmor ? 'full' : 'buy'),
  note: (c) => `${Math.round(c.player.armor)} / ${PLAYER.maxArmor}`,
  apply: (c) => c.player.addArmor(50),
});

const gun = (id: WeaponId, price: number, desc: string): ItemDef => ({
  id: `gun:${id}`, name: WEAPONS[id].name, desc, price, group: 'Firearms',
  state: (c) => (c.combat.owned.has(id) ? 'owned' : 'buy'),
  apply: (c) => {
    if (c.combat.owned.has(id)) return;
    c.combat.give(id);
    c.combat.weapons[id].reset();
  },
});

const ammo = (id: WeaponId, name: string, rounds: number, price: number): ItemDef => ({
  id: `ammo:${id}`, name, desc: `${rounds} rounds for the ${WEAPONS[id].shortName.toLowerCase()}.`, price, group: 'Ammunition',
  state: (c) => (!c.combat.owned.has(id) ? 'locked' : c.combat.weapons[id].reserve >= WEAPONS[id].reserveMax ? 'full' : 'buy'),
  note: (c) => (c.combat.owned.has(id) ? `${c.combat.weapons[id].reserve} / ${WEAPONS[id].reserveMax}` : 'No weapon'),
  apply: (c) => c.combat.weapons[id].addAmmo(rounds),
});

const dynamite = (price: number): ItemDef => ({
  id: 'dynamite', name: 'Dynamite', desc: 'Throw with G. Short fuse, wide opinions.', price, group: 'Ammunition',
  state: (c) => (c.combat.dynamite >= MAX_DYNAMITE ? 'full' : 'buy'),
  note: (c) => `${c.combat.dynamite} / ${MAX_DYNAMITE}`,
  apply: (c) => { c.combat.dynamite++; },
});

function arms(markup: number): ItemDef[] {
  const p = (n: number) => Math.round(n * markup);
  return [
    gun('rifle', p(420), 'Fast lever gun. Accurate at range, hungry for rounds.'),
    gun('shotgun', p(560), 'Two barrels of buckshot. Ends arguments at close quarters.'),
    ammo('rifle', 'Repeater rounds', 32, p(34)),
    ammo('shotgun', 'Buckshot', 12, p(38)),
    dynamite(p(55)),
    vest(p(90)),
  ];
}

function clothing(c: Ctx, sell: boolean, kinds: { hats: boolean; coats: boolean; colours: boolean }): ItemDef[] {
  const o = c.progress.outfit;
  const owns = (id: string, free: boolean) => free || c.progress.flags.has(`own:${id}`);
  const items: ItemDef[] = [];
  const add = (id: string, name: string, group: string, price: number, equipped: boolean, wear: () => void, swatch?: number) => {
    const free = price === 0;
    items.push({
      id, name, group, swatch, price: sell ? price : 0, fixed: !sell,
      desc: sell ? 'Yours to keep once bought; change any time at a wardrobe.' : 'From your wardrobe.',
      state: () => (equipped ? 'equipped' : owns(id, free) ? 'owned' : sell ? 'buy' : 'locked'),
      note: () => (!sell && !owns(id, free) ? 'Not owned' : ''),
      apply: (cx) => {
        cx.progress.flags.add(`own:${id}`);
        wear();
        cx.player.setOutfit(cx.progress.outfit, cx.combat.current);
        cx.refreshLoadout();
      },
    });
  };
  if (kinds.hats) for (const [kind, name, price] of HATS) add(`hat:${kind}`, name, 'Hats', price, o.hat === kind, () => { o.hat = kind; });
  if (kinds.coats) for (const [kind, name, price] of COATS) add(`coat:${kind}`, name, 'Coats', price, o.coat === kind, () => { o.coat = kind; });
  if (kinds.colours) {
    for (const [name, hex] of CLOTH_COLOURS) add(`coatc:${hex}`, `${name} coat`, 'Coat colour', hex === 0xf1ede7 ? 0 : 22, o.coatColor === hex, () => { o.coatColor = hex; }, hex);
    for (const [name, hex] of CLOTH_COLOURS) add(`hatc:${hex}`, `${name} hat`, 'Hat colour', hex === 0x2d0a0d ? 0 : 16, o.hatColor === hex, () => { o.hatColor = hex; }, hex);
    for (const [name, hex] of CLOTH_COLOURS) add(`shirtc:${hex}`, `${name} shirt`, 'Shirt colour', hex === 0xd3b9b7 ? 0 : 14, o.shirtColor === hex, () => { o.shirtColor = hex; }, hex);
    add('bandana:on', 'Bandana', 'Extras', 0, o.bandana, () => { o.bandana = true; });
    add('bandana:off', 'No bandana', 'Extras', 0, !o.bandana, () => { o.bandana = false; });
  }
  return items;
}

function garage(c: Ctx): ItemDef[] {
  const v = c.fleet.current;
  if (!v) return [];
  const up = c.progress.flags;
  const upgrade = (flag: string, name: string, desc: string, price: number): ItemDef => ({
    id: flag, name, desc, price, group: 'Tuning (fitted to every car you drive)',
    state: () => (up.has(flag) ? 'owned' : 'buy'),
    apply: (cx) => { cx.progress.flags.add(flag); cx.fleet.applyUpgrades(); },
  });
  const items: ItemDef[] = [
    {
      id: 'repair', name: 'Full repair', desc: 'Panels, glass, engine. Good as the day it was stolen.', group: 'Workshop',
      price: Math.round(18 + (1 - v.healthFrac) * 120),
      state: () => (v.healthFrac > 0.98 ? 'full' : 'buy'),
      note: () => `${Math.round(v.healthFrac * 100)}%`,
      apply: () => v.repair(),
    },
  ];
  for (const [name, hex] of PAINTS) {
    items.push({
      id: `paint:${hex}`, name: `Respray — ${name}`, desc: 'New colour. The marshals lose a hot car they cannot recognise.', price: 70, group: 'Paint', swatch: hex,
      state: () => (v.color === hex ? 'equipped' : 'buy'),
      apply: (cx) => {
        v.setPaint(hex);
        if (cx.wanted.level > 0 && cx.wanted.level <= 3) cx.wanted.clear();
      },
    });
  }
  items.push(
    upgrade('up_engine', 'Engine tune', 'Harder launch and a higher top end.', 850),
    upgrade('up_armor', 'Steel plating', 'Half again as much punishment before she burns.', 650),
    upgrade('up_tyres', 'Basin tyres', 'More grip everywhere, far more off the road.', 480),
  );
  return items;
}

const SHOPS: Record<ShopId, ShopDef> = {
  gunsmith: { title: 'IRON & POWDER', keeper: 'Ada Brandt', blurb: 'Fair prices, honest steel. No refunds on dynamite.', items: () => arms(1) },
  dealer: { title: 'BACK-ALLEY ARMS', keeper: 'Whisper', blurb: 'Same iron as Dustwater. You pay for not being seen buying it.', items: () => arms(1.22) },
  mercantile: {
    title: 'DUSTWATER MERCANTILE', keeper: 'Hollis Pratt', blurb: 'Everything a body needs and nothing it wants.',
    items: (c) => [tonic(28), vest(90), ...clothing(c, true, { hats: true, coats: true, colours: false })],
  },
  tailor: { title: 'LUMEN TAILORS', keeper: 'Madame Odile', blurb: 'Colour is cheap. Looking like you belong is not.', items: (c) => clothing(c, true, { hats: false, coats: false, colours: true }) },
  wardrobe: { title: 'WARDROBE', keeper: 'Moonglow Room 1', blurb: 'Everything you own, on hangers.', items: (c) => clothing(c, false, { hats: true, coats: true, colours: true }) },
  diner: {
    title: 'MIDNIGHT DINER', keeper: 'Big Lou', blurb: 'Open all night. Somebody has to feed this town.',
    items: () => [heal('Bowl of red', 'Chili that fights back. +60 health.', 10, 60), heal('Slice of pie', '+30 health.', 6, 30), heal('Black coffee', '+15 health and your wind back.', 4, 15)],
  },
  saloon: {
    title: 'THE CARVED MOON SALOON', keeper: 'Mama Orla', blurb: 'Whiskey, chili, or gossip. All three are strong.',
    items: (c) => [
      heal('Whiskey', 'Takes the edge off. +25 health.', 6, 25),
      heal('Chili', '+60 health.', 10, 60),
      {
        id: 'rumour', name: 'Buy a rumour', desc: 'Orla marks a moon shard on your map.', price: 20, group: 'Gossip',
        state: () => (nextHint(c) < 0 ? 'full' : 'buy'),
        note: () => `${c.progress.shards.size} / ${SHARDS.length} found`,
        apply: (cx) => {
          const i = nextHint(cx);
          if (i >= 0) cx.progress.flags.add(`hint:${i}`);
        },
      },
      {
        id: 'round', name: 'Round for the house', desc: 'The town remembers generosity.', price: 40, group: 'Gossip',
        state: () => 'buy',
        apply: (cx) => cx.progress.addHonor(5),
      },
    ],
  },
  gas: {
    title: 'LAST DROP FUEL', keeper: 'Eddie', blurb: 'Last pumps before the basin.',
    items: (c) => [
      heal('Jerky', '+20 health.', 4, 20),
      tonic(32),
      {
        id: 'kit', name: 'Roadside repair', desc: 'Eddie patches up the nearest car on the forecourt.', price: 60, group: 'Supplies',
        state: () => {
          const v = c.fleet.nearest(c.player.position.x, c.player.position.z, 16);
          return !v ? 'locked' : v.healthFrac > 0.98 ? 'full' : 'buy';
        },
        note: () => (c.fleet.nearest(c.player.position.x, c.player.position.z, 16) ? '' : 'No car nearby'),
        apply: (cx) => cx.fleet.nearest(cx.player.position.x, cx.player.position.z, 16)?.repair(),
      },
    ],
  },
  doc: {
    title: 'DOC VANE', keeper: 'Doc Hollis Vane', blurb: 'He stitches. He does not ask.',
    items: () => [heal('Patch me up', 'Back to full health.', 35, 999, 'Treatment'), tonic(30), vest(100)],
  },
  garage: { title: 'COYOTE CUSTOMS', keeper: 'Juno Reyes', blurb: "Bring her in bent, drive her out mean.", items: garage },
  marshal: {
    title: "MARSHAL'S OFFICE", keeper: 'Marshal Ines Calder', blurb: 'The law in Dustwater is practical.',
    items: (c) => [{
      id: 'bribe', name: 'Settle your account', desc: 'A fine, paid in cash, and the marshals stop looking.', group: 'Fines', fixed: true,
      price: c.wanted.level * 140,
      state: () => (c.wanted.level === 0 ? 'full' : 'buy'),
      note: () => (c.wanted.level === 0 ? 'Nothing owed' : `Heat ${c.wanted.level}`),
      apply: (cx) => { cx.wanted.clear(); cx.progress.addHonor(-2); },
    }],
  },
};

function nextHint(c: Ctx): number {
  for (let i = 0; i < SHARDS.length; i++) if (!c.progress.shards.has(i) && !c.progress.flags.has(`hint:${i}`)) return i;
  return -1;
}

function priceOf(c: Ctx, item: ItemDef): number {
  return item.fixed || item.price === 0 ? item.price : c.progress.price(item.price);
}

/** Builds what the shop screen shows right now. */
export function shopView(c: Ctx, id: ShopId): ShopView {
  const def = SHOPS[id];
  const items: ShopItem[] = def.items(c).map((it) => ({
    id: it.id,
    name: it.name,
    desc: it.desc,
    price: priceOf(c, it),
    state: it.state(c),
    group: it.group,
    note: it.note?.(c) || undefined,
    swatch: it.swatch,
  }));
  return { id, title: def.title, keeper: def.keeper, blurb: def.blurb, cash: c.progress.cash, items };
}

/** Attempts a purchase (or an equip of something owned). Returns whether anything changed. */
export function shopBuy(c: Ctx, id: ShopId, itemId: string): boolean {
  const item = SHOPS[id].items(c).find((it) => it.id === itemId);
  if (!item) return false;
  const state = item.state(c);
  if (state === 'owned') {
    item.apply(c);
    return true;
  }
  if (state !== 'buy') return false;
  const price = priceOf(c, item);
  if (c.progress.cash < price) return false;
  c.progress.cash -= price;
  c.progress.count('spent', price);
  item.apply(c);
  return true;
}
