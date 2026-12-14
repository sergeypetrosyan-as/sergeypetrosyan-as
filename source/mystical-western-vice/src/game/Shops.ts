import type { ShopItem, ShopItemState, ShopView } from '../ui/UiApi';
import { WEAPONS } from '../weapons/Weapon';
import { SHARDS } from '../world/WorldMap';
import type { Ctx } from './Context';
import { PLAYER } from './GameConfig';
import type { CoatKind, HatKind, WeaponId } from './Types';
import { frac, k, num, t, tOr } from '../i18n';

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

/** Shop texts are translation keys; items are rebuilt (and translated) every time the shop renders. */
interface ShopDef {
  title: string;
  keeper: string;
  blurb: string;
  items(c: Ctx): ItemDef[];
}

const MAX_TONICS = 5;
const MAX_DYNAMITE = 6;
const PAINTS: Array<[string, number]> = [['shops.paints.boneWhite', 0xe6dfd8], ['shops.paints.wine', 0x72151d], ['shops.paints.emberRed', 0xab0b1a], ['shops.paints.saddleRose', 0xaf7d7e], ['shops.paints.midnight', 0x150607], ['shops.paints.smoke', 0x6e6c6a]];
const CLOTH_COLOURS: Array<[string, number]> = [['bone', 0xf1ede7], ['tan', 0xd3b9b7], ['saddle', 0xaf7d7e], ['wine', 0x72151d], ['umber', 0x2d0a0d], ['night', 0x150607], ['ash', 0xa5a29e]];
const HATS: Array<[HatKind, string, number]> = [['cowboy', 'shops.hats.cowboy', 0], ['bowler', 'shops.hats.bowler', 38], ['cap', 'shops.hats.cap', 26], ['none', 'shops.hats.none', 0]];
const COATS: Array<[CoatKind, string, number]> = [['duster', 'shops.coats.duster', 0], ['vest', 'shops.coats.vest', 42], ['poncho', 'shops.coats.poncho', 55], ['none', 'shops.coats.none', 0]];

/** `key` names the item: `<key>.name` / `<key>.desc`; the id stays the same in every language. */
const heal = (key: string, price: number, hp: number, group = 'shops.groups.food'): ItemDef => ({
  id: `heal:${key}`, name: t(`${key}.name`), desc: t(`${key}.desc`), price, group: t(group),
  state: (c) => (c.player.health >= c.player.maxHealth ? 'full' : 'buy'),
  apply: (c) => c.player.heal(hp),
});

const tonic = (price: number): ItemDef => ({
  id: 'tonic', name: t('shops.items.tonic.name'), desc: t('shops.items.tonic.desc'), price, group: t('shops.groups.supplies'),
  state: (c) => (c.progress.tonics >= MAX_TONICS ? 'full' : 'buy'),
  note: (c) => frac(c.progress.tonics, MAX_TONICS),
  apply: (c) => { c.progress.tonics++; },
});

const vest = (price: number): ItemDef => ({
  id: 'armor', name: t('shops.items.armor.name'), desc: t('shops.items.armor.desc'), price, group: t('shops.groups.supplies'),
  state: (c) => (c.player.armor >= PLAYER.maxArmor ? 'full' : 'buy'),
  note: (c) => frac(Math.round(c.player.armor), PLAYER.maxArmor),
  apply: (c) => c.player.addArmor(50),
});

const gun = (id: WeaponId, price: number): ItemDef => ({
  id: `gun:${id}`, name: t(k('weapons', id, 'name')), desc: t(k('weapons', id, 'desc')), price, group: t('shops.groups.firearms'),
  state: (c) => (c.combat.owned.has(id) ? 'owned' : 'buy'),
  apply: (c) => {
    if (c.combat.owned.has(id)) return;
    c.combat.give(id);
    c.combat.weapons[id].reset();
  },
});

const ammo = (id: WeaponId, rounds: number, price: number): ItemDef => ({
  id: `ammo:${id}`, name: t(k('weapons', id, 'ammo')), desc: t(k('weapons', id, 'ammoDesc'), { count: rounds }), price, group: t('shops.groups.ammunition'),
  state: (c) => (!c.combat.owned.has(id) ? 'locked' : c.combat.weapons[id].reserve >= WEAPONS[id].reserveMax ? 'full' : 'buy'),
  note: (c) => (c.combat.owned.has(id) ? frac(c.combat.weapons[id].reserve, WEAPONS[id].reserveMax) : t('shops.notes.noWeapon')),
  apply: (c) => c.combat.weapons[id].addAmmo(rounds),
});

const dynamite = (price: number): ItemDef => ({
  id: 'dynamite', name: t('shops.items.dynamite.name'), desc: t('shops.items.dynamite.desc'), price, group: t('shops.groups.ammunition'),
  state: (c) => (c.combat.dynamite >= MAX_DYNAMITE ? 'full' : 'buy'),
  note: (c) => frac(c.combat.dynamite, MAX_DYNAMITE),
  apply: (c) => { c.combat.dynamite++; },
});

function arms(markup: number): ItemDef[] {
  const p = (n: number) => Math.round(n * markup);
  return [
    gun('rifle', p(420)),
    gun('shotgun', p(560)),
    ammo('rifle', 32, p(34)),
    ammo('shotgun', 12, p(38)),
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
      id, name, group: t(group), swatch, price: sell ? price : 0, fixed: !sell,
      desc: sell ? t('shops.notes.keepOnceBought') : t('shops.notes.fromWardrobe'),
      state: () => (equipped ? 'equipped' : owns(id, free) ? 'owned' : sell ? 'buy' : 'locked'),
      note: () => (!sell && !owns(id, free) ? t('shops.notes.notOwned') : ''),
      apply: (cx) => {
        cx.progress.flags.add(`own:${id}`);
        wear();
        cx.player.setOutfit(cx.progress.outfit, cx.combat.current);
        cx.refreshLoadout();
      },
    });
  };
  if (kinds.hats) for (const [kind, name, price] of HATS) add(`hat:${kind}`, t(name), 'shops.groups.hats', price, o.hat === kind, () => { o.hat = kind; });
  if (kinds.coats) for (const [kind, name, price] of COATS) add(`coat:${kind}`, t(name), 'shops.groups.coats', price, o.coat === kind, () => { o.coat = kind; });
  if (kinds.colours) {
    for (const [name, hex] of CLOTH_COLOURS) add(`coatc:${hex}`, t(k('shops', 'cloth', 'coat', name)), 'shops.groups.coatColour', hex === 0xf1ede7 ? 0 : 22, o.coatColor === hex, () => { o.coatColor = hex; }, hex);
    for (const [name, hex] of CLOTH_COLOURS) add(`hatc:${hex}`, t(k('shops', 'cloth', 'hat', name)), 'shops.groups.hatColour', hex === 0x2d0a0d ? 0 : 16, o.hatColor === hex, () => { o.hatColor = hex; }, hex);
    for (const [name, hex] of CLOTH_COLOURS) add(`shirtc:${hex}`, t(k('shops', 'cloth', 'shirt', name)), 'shops.groups.shirtColour', hex === 0xd3b9b7 ? 0 : 14, o.shirtColor === hex, () => { o.shirtColor = hex; }, hex);
    add('bandana:on', t('shops.items.bandana'), 'shops.groups.extras', 0, o.bandana, () => { o.bandana = true; });
    add('bandana:off', t('shops.items.noBandana'), 'shops.groups.extras', 0, !o.bandana, () => { o.bandana = false; });
  }
  return items;
}

function garage(c: Ctx): ItemDef[] {
  const v = c.fleet.current;
  if (!v) return [];
  const up = c.progress.flags;
  const upgrade = (flag: string, price: number): ItemDef => ({
    id: flag, name: t(k('shops', 'tuning', flag, 'name')), desc: t(k('shops', 'tuning', flag, 'desc')), price, group: t('shops.groups.tuning'),
    state: () => (up.has(flag) ? 'owned' : 'buy'),
    apply: (cx) => { cx.progress.flags.add(flag); cx.fleet.applyUpgrades(); },
  });
  const items: ItemDef[] = [
    {
      id: 'repair', name: t('shops.items.repair.name'), desc: t('shops.items.repair.desc'), group: t('shops.groups.workshop'),
      price: Math.round(18 + (1 - v.healthFrac) * 120),
      state: () => (v.healthFrac > 0.98 ? 'full' : 'buy'),
      note: () => `${num(v.healthFrac * 100)}%`,
      apply: () => v.repair(),
    },
  ];
  for (const [name, hex] of PAINTS) {
    items.push({
      id: `paint:${hex}`, name: t('shops.items.respray.name', { colour: t(name) }), desc: t('shops.items.respray.desc'), price: 70, group: t('shops.groups.paint'), swatch: hex,
      state: () => (v.color === hex ? 'equipped' : 'buy'),
      apply: (cx) => {
        v.setPaint(hex);
        if (cx.wanted.level > 0 && cx.wanted.level <= 3) cx.wanted.clear();
      },
    });
  }
  items.push(
    upgrade('up_engine', 850),
    upgrade('up_armor', 650),
    upgrade('up_tyres', 480),
  );
  return items;
}

const SHOPS: Record<ShopId, ShopDef> = {
  gunsmith: { title: 'IRON & POWDER', keeper: 'Ada Brandt', blurb: 'shops.gunsmith.blurb', items: () => arms(1) },
  dealer: { title: 'shops.dealer.title', keeper: 'Whisper', blurb: 'shops.dealer.blurb', items: () => arms(1.22) },
  mercantile: {
    title: 'DUSTWATER MERCANTILE', keeper: 'Hollis Pratt', blurb: 'shops.mercantile.blurb',
    items: (c) => [tonic(28), vest(90), ...clothing(c, true, { hats: true, coats: true, colours: false })],
  },
  tailor: { title: 'LUMEN TAILORS', keeper: 'Madame Odile', blurb: 'shops.tailor.blurb', items: (c) => clothing(c, true, { hats: false, coats: false, colours: true }) },
  wardrobe: { title: 'shops.wardrobe.title', keeper: 'shops.wardrobe.keeper', blurb: 'shops.wardrobe.blurb', items: (c) => clothing(c, false, { hats: true, coats: true, colours: true }) },
  diner: {
    title: 'MIDNIGHT DINER', keeper: 'Big Lou', blurb: 'shops.diner.blurb',
    items: () => [heal('shops.items.bowlOfRed', 10, 60), heal('shops.items.pie', 6, 30), heal('shops.items.coffee', 4, 15)],
  },
  saloon: {
    title: 'THE CARVED MOON SALOON', keeper: 'Mama Orla', blurb: 'shops.saloon.blurb',
    items: (c) => [
      heal('shops.items.whiskey', 6, 25),
      heal('shops.items.chili', 10, 60),
      {
        id: 'rumour', name: t('shops.items.rumour.name'), desc: t('shops.items.rumour.desc'), price: 20, group: t('shops.groups.gossip'),
        state: () => (nextHint(c) < 0 ? 'full' : 'buy'),
        note: () => t('shops.notes.found', { n: frac(c.progress.shards.size, SHARDS.length) }),
        apply: (cx) => {
          const i = nextHint(cx);
          if (i >= 0) cx.progress.flags.add(`hint:${i}`);
        },
      },
      {
        id: 'round', name: t('shops.items.round.name'), desc: t('shops.items.round.desc'), price: 40, group: t('shops.groups.gossip'),
        state: () => 'buy',
        apply: (cx) => cx.progress.addHonor(5),
      },
    ],
  },
  gas: {
    title: 'LAST DROP FUEL', keeper: 'Eddie', blurb: 'shops.gas.blurb',
    items: (c) => [
      heal('shops.items.jerky', 4, 20),
      tonic(32),
      {
        id: 'kit', name: t('shops.items.kit.name'), desc: t('shops.items.kit.desc'), price: 60, group: t('shops.groups.supplies'),
        state: () => {
          const v = c.fleet.nearest(c.player.position.x, c.player.position.z, 16);
          return !v ? 'locked' : v.healthFrac > 0.98 ? 'full' : 'buy';
        },
        note: () => (c.fleet.nearest(c.player.position.x, c.player.position.z, 16) ? '' : t('shops.notes.noCar')),
        apply: (cx) => cx.fleet.nearest(cx.player.position.x, cx.player.position.z, 16)?.repair(),
      },
    ],
  },
  doc: {
    title: 'DOC VANE', keeper: 'Doc Hollis Vane', blurb: 'shops.doc.blurb',
    items: () => [heal('shops.items.patchUp', 35, 999, 'shops.groups.treatment'), tonic(30), vest(100)],
  },
  garage: { title: 'COYOTE CUSTOMS', keeper: 'Juno Reyes', blurb: 'shops.garage.blurb', items: garage },
  marshal: {
    title: 'shops.marshal.title', keeper: 'Marshal Ines Calder', blurb: 'shops.marshal.blurb',
    items: (c) => [{
      id: 'bribe', name: t('shops.items.bribe.name'), desc: t('shops.items.bribe.desc'), group: t('shops.groups.fines'), fixed: true,
      price: c.wanted.level * 140,
      state: () => (c.wanted.level === 0 ? 'full' : 'buy'),
      note: () => (c.wanted.level === 0 ? t('shops.notes.nothingOwed') : t('objectives.heat', { level: c.wanted.level })),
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
  // Shop names on signs (IRON & POWDER…) and keepers are proper names; anything descriptive is a key.
  return { id, title: tOr(def.title, def.title), keeper: tOr(def.keeper, def.keeper), blurb: t(def.blurb), cash: c.progress.cash, items };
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
