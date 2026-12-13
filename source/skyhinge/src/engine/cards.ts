/**
 * The card collection. Each card is data plus small effect hooks written
 * against the `Fx` interface, so a new card never needs an engine change.
 *
 * Bell effects pick their own targets by position (adjacent, opposite, the
 * next bell clockwise): where a bell hangs is the whole decision.
 */
import type { Bell, CardDef, CardId, Choir, GameState, PlayerId } from './types.ts';
import { HOURS, MIDNIGHT, adjacent, opposite } from './types.ts';

/** The first enemy bell clockwise of `from`, as an hour index, or -1. */
export function nextEnemyAhead(s: GameState, from: number, owner: PlayerId): number {
  for (let d = 1; d < HOURS; d++) {
    const h = (from + d) % HOURS;
    const b = s.dial[h];
    if (b && b.owner !== owner) return h;
  }
  return -1;
}

/** The first bell of any owner clockwise of `from`, or -1. */
export function nextBellAhead(s: GameState, from: number): number {
  for (let d = 1; d < HOURS; d++) {
    const h = (from + d) % HOURS;
    if (s.dial[h]) return h;
  }
  return -1;
}

const isFixed = (b: Bell): boolean => CARDS[b.card].keywords?.includes('fixed') ?? false;
const friend = (s: GameState, h: number, owner: PlayerId): Bell | null => {
  const b = s.dial[h];
  return b && b.owner === owner ? b : null;
};
const enemy = (s: GameState, h: number, owner: PlayerId): Bell | null => {
  const b = s.dial[h];
  return b && b.owner !== owner ? b : null;
};

type Draft = Omit<CardDef, 'kind' | 'weight' | 'tone' | 'temper'>;
const bell = (weight: number, tone: number, temper: number, d: Draft): CardDef => ({ ...d, kind: 'bell', weight, tone, temper });
const stroke = (d: Draft): CardDef => ({ ...d, kind: 'stroke', weight: 0, tone: 0, temper: 0 });

const LIST: CardDef[] = [
  /* ------------------------------------------------------------ Unsung */
  bell(1, 1, 2, {
    id: 'tin', name: 'Tin Vesper', choir: 'unsung', rarity: 'common', emblem: 'plain',
    text: '',
    lore: 'Every ringer starts with tin. Most never admit how long they kept it.',
  }),
  bell(2, 2, 2, {
    id: 'bronze', name: 'Bronze Compline', choir: 'unsung', rarity: 'common', emblem: 'cups',
    text: '',
    lore: 'An honest bell. It says one thing and says it twice.',
  }),
  bell(5, 4, 2, {
    id: 'bourdon', name: 'Great Bourdon', choir: 'unsung', rarity: 'uncommon', emblem: 'crown',
    text: '',
    lore: 'It takes five hours to raise and the whole city hears who raised it.',
  }),
  bell(1, 0, 1, {
    id: 'handbell', name: "Sexton's Handbell", choir: 'unsung', rarity: 'common', emblem: 'hand',
    text: 'Hang: draw 2 cards.',
    lore: 'Rung in corridors, to wake the people who ring the real ones.',
    onHang: (fx, self) => fx.draw(self.owner, 2),
  }),
  bell(3, 1, 2, {
    id: 'tocsin', name: 'Tocsin', choir: 'unsung', rarity: 'uncommon', emblem: 'alarm',
    text: '+1 Tone for each friendly bell beside it.',
    lore: 'Alarm is a chord. Alone it is only a noise.',
    toneBonus: (s, self, hour) => adjacent(hour).filter((h) => friend(s, h, self.owner)).length,
  }),
  bell(3, 1, 3, {
    id: 'twelfth', name: 'Twelfth Bell', choir: 'unsung', rarity: 'uncommon', emblem: 'moon',
    text: '+3 Tone when it strikes at XII.',
    lore: 'Cast for one seat on the Dial and sullen in every other.',
    toneBonus: (_s, _self, hour) => (hour === MIDNIGHT ? 3 : 0),
  }),
  bell(2, 2, 1, {
    id: 'scrap', name: 'Scrapmetal Chime', choir: 'unsung', rarity: 'common', emblem: 'scrap',
    text: 'Silence: draw a card.',
    lore: 'Nothing in the foundry is thrown away. It is only waiting.',
    onSilence: (fx, self) => fx.draw(self.owner, 1),
  }),
  stroke({
    id: 'retune', name: 'Retune', choir: 'unsung', rarity: 'masterwork', emblem: 'fork',
    text: 'Take an enemy bell with Temper 2 or less. It rings for you now.',
    lore: 'A bell has no loyalty. It has a pitch, and a pitch can be argued with.',
    target: 'enemyBell',
    canTarget: (_s, _p, b) => b.temper <= 2,
    onStroke: (fx, player, target) => fx.convert(target!, player),
  }),
  stroke({
    id: 'sleight', name: 'Sleight of Hours', choir: 'unsung', rarity: 'common', emblem: 'swap',
    text: 'Swap a bell with the next bell clockwise. Fixed bells stay put.',
    lore: 'Nobody saw the seats change. Everybody heard it.',
    target: 'anyBell',
    canTarget: (s, _p, b, hour) => {
      const n = nextBellAhead(s, hour);
      return !isFixed(b) && n >= 0 && !isFixed(s.dial[n]!);
    },
    onStroke: (fx, _player, target) => {
      const n = nextBellAhead(fx.s, target!);
      if (n >= 0) fx.swap(target!, n);
    },
  }),

  /* ------------------------------------------------------------- Ember */
  bell(1, 1, 1, {
    id: 'cinder', name: 'Cinder Chime', choir: 'ember', rarity: 'common', emblem: 'spark',
    text: 'Strike: Crack 1 the next enemy bell clockwise.',
    lore: 'Small, hot, and aimed.',
    onStrike: (fx, self, hour) => {
      const h = nextEnemyAhead(fx.s, hour, self.owner);
      if (h >= 0) fx.crack(h, 1, self.owner);
    },
  }),
  bell(2, 1, 1, {
    id: 'ashen', name: 'Ashen Herald', choir: 'ember', rarity: 'common', emblem: 'ash',
    text: 'Hang: Crack 1 each enemy bell beside it.',
    lore: 'It announces itself to the neighbours first.',
    onHang: (fx, self, hour) => {
      for (const h of adjacent(hour)) if (enemy(fx.s, h, self.owner)) fx.crack(h, 1, self.owner);
    },
  }),
  bell(3, 1, 2, {
    id: 'forge', name: 'Forge Gong', choir: 'ember', rarity: 'uncommon', emblem: 'flame',
    text: 'Strike: Crack 1 each enemy bell beside it.',
    lore: 'The Emberfoundry does not tune its bells. It tunes everyone else’s.',
    onStrike: (fx, self, hour) => {
      for (const h of adjacent(hour)) if (enemy(fx.s, h, self.owner)) fx.crack(h, 1, self.owner);
    },
  }),
  bell(2, 2, 1, {
    id: 'slag', name: 'Slagbell', choir: 'ember', rarity: 'common', emblem: 'drop',
    text: 'Silence: Crack 1 every bell beside it, friend or foe.',
    lore: 'Poured badly on purpose.',
    onSilence: (fx, self, hour) => {
      for (const h of adjacent(hour)) if (fx.bellAt(h)) fx.crack(h, 1, self.owner);
    },
  }),
  bell(1, 0, 2, {
    id: 'bellows', name: 'Bellows Votary', choir: 'ember', rarity: 'common', emblem: 'bellows',
    text: 'Friendly bells beside it strike with +1 Tone.',
    lore: 'She has never rung a note. She has made a hundred louder.',
    aura: (_s, self, hour, o, oh) => (o.owner === self.owner && adjacent(hour).includes(oh) ? 1 : 0),
  }),
  bell(5, 3, 2, {
    id: 'kiln', name: 'Kiln Maw', choir: 'ember', rarity: 'uncommon', emblem: 'maw',
    text: 'Hang: Crack 2 the enemy bell opposite.',
    lore: 'It opens toward whatever faces it.',
    onHang: (fx, self, hour) => {
      if (enemy(fx.s, opposite(hour), self.owner)) fx.crack(opposite(hour), 2, self.owner);
    },
  }),
  bell(5, 1, 2, {
    id: 'pyre', name: 'Pyre Carillon', choir: 'ember', rarity: 'masterwork', emblem: 'pyre',
    text: 'Strike: Crack 1 every enemy bell.',
    lore: 'Forty throats, one fire. The Dial remembers the night it was first rung.',
    onStrike: (fx, self) => {
      for (let h = 0; h < HOURS; h++) if (enemy(fx.s, h, self.owner)) fx.crack(h, 1, self.owner);
    },
  }),
  stroke({
    id: 'hammerfall', name: 'Hammerfall', choir: 'ember', rarity: 'common', emblem: 'hammer',
    text: 'Crack 2 a bell.',
    lore: 'The quickest argument in bellfounding.',
    target: 'anyBell',
    onStroke: (fx, player, target) => fx.crack(target!, 2, player),
  }),
  stroke({
    id: 'second', name: 'Second Strike', choir: 'ember', rarity: 'uncommon', emblem: 'bolt',
    text: 'One of your bells Echoes: it strikes right now.',
    lore: 'Why wait for the Hand when you have one of your own?',
    target: 'ownBell',
    onStroke: (fx, _player, target) => fx.echo(target!),
  }),

  /* ------------------------------------------------------------- Lumen */
  bell(1, 3, 1, {
    id: 'wren', name: 'Glass Wren', choir: 'lumen', rarity: 'common', emblem: 'wing',
    text: '',
    lore: 'One clear note, and then a sound like frost underfoot.',
  }),
  bell(2, 2, 2, {
    id: 'mirror', name: 'Mirror Bell', choir: 'lumen', rarity: 'uncommon', emblem: 'mirror',
    text: 'Strike: your bell opposite Echoes.',
    lore: 'Hang two across the Dial and neither one is ever alone.',
    onStrike: (fx, self, hour) => {
      if (friend(fx.s, opposite(hour), self.owner)) fx.echo(opposite(hour));
    },
  }),
  bell(3, 2, 2, {
    id: 'prism', name: 'Prism Spire', choir: 'lumen', rarity: 'uncommon', emblem: 'prism',
    text: '+2 Tone while the hour opposite is empty.',
    lore: 'It needs a clear line across the sky. Deny it one.',
    toneBonus: (s, _self, hour) => (s.dial[opposite(hour)] ? 0 : 2),
  }),
  bell(2, 4, 1, {
    id: 'votive', name: 'Veiled Votive', choir: 'lumen', rarity: 'common', emblem: 'veil', keywords: ['veil'],
    text: 'Veil.',
    lore: 'The cloth comes off when the Hand arrives, and not one hour sooner.',
  }),
  bell(3, 2, 2, {
    id: 'hush', name: 'Hush Lantern', choir: 'lumen', rarity: 'uncommon', emblem: 'lantern', keywords: ['veil'],
    text: 'Veil. Strike: Muffle each enemy bell beside it.',
    lore: 'A light that makes the room quieter.',
    onStrike: (fx, self, hour) => {
      for (const h of adjacent(hour)) if (enemy(fx.s, h, self.owner)) fx.muffle(h);
    },
  }),
  bell(1, 1, 3, {
    id: 'halo', name: 'Halo Glass', choir: 'lumen', rarity: 'common', emblem: 'halo',
    text: 'Strike: Mend 1 your bell opposite.',
    lore: 'Light spent on one side of the Dial is owed to the other.',
    onStrike: (fx, self, hour) => {
      if (friend(fx.s, opposite(hour), self.owner)) fx.mend(opposite(hour), 1);
    },
  }),
  bell(6, 3, 1, {
    id: 'daystar', name: 'Daystar Lens', choir: 'lumen', rarity: 'masterwork', emblem: 'star', keywords: ['veil'],
    text: 'Veil. +3 Tone if the Sky favours your rival when it strikes.',
    lore: 'Ground for the darkest hour. In daylight it is only glass.',
    toneBonus: (s, self) => ((self.owner === 0 ? s.sky < 0 : s.sky > 0) ? 3 : 0),
  }),
  stroke({
    id: 'refract', name: 'Refract', choir: 'lumen', rarity: 'common', emblem: 'swap',
    text: 'Swap one of your bells with whatever is opposite it, bell or empty hour.',
    lore: 'The shortest road on the Dial runs straight through the middle.',
    target: 'ownBell',
    canTarget: (s, _p, b, hour) => {
      const o = s.dial[opposite(hour)];
      return !isFixed(b) && !(o && isFixed(o));
    },
    onStroke: (fx, _player, target) => {
      const o = opposite(target!);
      if (fx.bellAt(o)) fx.swap(target!, o);
      else fx.move(target!, o);
    },
  }),
  stroke({
    id: 'afterimage', name: 'Afterimage', choir: 'lumen', rarity: 'uncommon', emblem: 'ghost',
    text: 'Return one of your bells to your hand, good as new. Draw a card.',
    lore: 'The bell was there. You are almost sure of it.',
    target: 'ownBell',
    onStroke: (fx, player, target) => {
      fx.recall(target!);
      fx.draw(player, 1);
    },
  }),

  /* ----------------------------------------------------------- Ballast */
  bell(2, 1, 3, {
    id: 'anchor', name: 'Anchor Bell', choir: 'ballast', rarity: 'common', emblem: 'anchor', keywords: ['fixed'],
    text: 'Fixed.',
    lore: 'Bolted to the hour. The hour is welcome to try leaving.',
  }),
  bell(3, 2, 3, {
    id: 'mooring', name: 'Mooring Knell', choir: 'ballast', rarity: 'common', emblem: 'knot',
    text: '',
    lore: 'Three slow notes, each one exactly where the last one was.',
  }),
  bell(2, 1, 2, {
    id: 'rustwarden', name: 'Rustwarden', choir: 'ballast', rarity: 'common', emblem: 'shield',
    text: 'Strike: Mend 1 each friendly bell beside it.',
    lore: 'He oils the hinges of bells that are not his. Somebody has to.',
    onStrike: (fx, self, hour) => {
      for (const h of adjacent(hour)) if (friend(fx.s, h, self.owner)) fx.mend(h, 1);
    },
  }),
  bell(1, 1, 1, {
    id: 'drag', name: 'Drag Chain', choir: 'ballast', rarity: 'uncommon', emblem: 'chain',
    text: 'Hang: Stall. The Hand does not advance this turn.',
    lore: 'Time is a wheel. Wheels can be chocked.',
    onHang: (fx) => fx.stallHand(),
  }),
  bell(3, 0, 3, {
    id: 'deadweight', name: 'Deadweight', choir: 'ballast', rarity: 'uncommon', emblem: 'weight',
    text: 'Enemy bells beside it strike with −1 Tone.',
    lore: 'It does not ring so much as lean.',
    aura: (_s, self, hour, o, oh) => (o.owner !== self.owner && adjacent(hour).includes(oh) ? -1 : 0),
  }),
  bell(2, 1, 2, {
    id: 'fog', name: 'Fog Bell', choir: 'ballast', rarity: 'common', emblem: 'fog',
    text: 'Strike: Muffle the next enemy bell clockwise.',
    lore: 'It was made to warn ships. It learned other uses.',
    onStrike: (fx, self, hour) => {
      const h = nextEnemyAhead(fx.s, hour, self.owner);
      if (h >= 0) fx.muffle(h);
    },
  }),
  bell(5, 2, 3, {
    id: 'keel', name: 'Keelstone', choir: 'ballast', rarity: 'masterwork', emblem: 'keel', keywords: ['fixed', 'ageless'],
    text: 'Fixed. Ageless: striking costs it no Temper.',
    lore: 'The Harbour Chapter did not cast it. They found it, already ringing.',
  }),
  stroke({
    id: 'quench', name: 'Quench', choir: 'ballast', rarity: 'common', emblem: 'drop',
    text: 'One of your bells gains +2 Temper and +1 Tone.',
    lore: 'Plunged hot into cold water, a bell decides what it will be.',
    target: 'ownBell',
    onStroke: (fx, _player, target) => {
      fx.mend(target!, 2);
      fx.tune(target!, 1);
    },
  }),
  stroke({
    id: 'damp', name: 'Damp', choir: 'ballast', rarity: 'common', emblem: 'cloth',
    text: 'Muffle a bell. Draw a card.',
    lore: 'A wet cloth, a firm hand, and an apology nobody means.',
    target: 'anyBell',
    canTarget: (_s, _p, b) => !b.muffled,
    onStroke: (fx, player, target) => {
      fx.muffle(target!);
      fx.draw(player, 1);
    },
  }),

  /* ------------------------------------------------------------- Quick */
  bell(1, 2, 1, {
    id: 'quickchime', name: 'Quickchime', choir: 'quick', rarity: 'common', emblem: 'bolt',
    text: 'Hang: draw a card.',
    lore: 'Gone before the echo knows it was there.',
    onHang: (fx, self) => fx.draw(self.owner, 1),
  }),
  bell(2, 2, 2, {
    id: 'pendulum', name: 'Pendulum', choir: 'quick', rarity: 'uncommon', emblem: 'pendulum',
    text: 'Strike: Recoil 1. The Hand swings back an hour.',
    lore: 'Forward is a habit. It can be broken.',
    onStrike: (fx) => fx.recoil(1),
  }),
  bell(2, 2, 2, {
    id: 'skipjack', name: 'Skipjack', choir: 'quick', rarity: 'common', emblem: 'leap',
    text: 'Strike: Skip 1. The Hand leaps the next hour without striking it.',
    lore: 'Whatever hangs behind it had better be yours, or patient.',
    onStrike: (fx) => fx.skip(1),
  }),
  bell(1, 2, 2, {
    id: 'slipgear', name: 'Slipgear', choir: 'quick', rarity: 'common', emblem: 'gear',
    text: 'Hang: the next enemy bell clockwise slides one hour further away.',
    lore: 'One tooth filed short, and the whole evening runs late.',
    onHang: (fx, self, hour) => {
      const h = nextEnemyAhead(fx.s, hour, self.owner);
      if (h < 0 || isFixed(fx.s.dial[h]!)) return;
      const to = (h + 1) % HOURS;
      if (!fx.bellAt(to) && to !== fx.s.hand) fx.move(h, to);
    },
  }),
  bell(3, 2, 3, {
    id: 'vagrant', name: 'Vagrant Bell', choir: 'quick', rarity: 'uncommon', emblem: 'boot',
    text: 'After it strikes, it leaps to the first empty hour 4 or more ahead of the Hand.',
    lore: 'It has rung in every seat on the Dial and paid rent in none.',
    afterStrike: (fx, _self, hour) => {
      for (let d = 4; d < HOURS; d++) {
        const to = (fx.s.hand + d) % HOURS;
        if (!fx.bellAt(to)) {
          fx.move(hour, to);
          return;
        }
      }
    },
  }),
  bell(2, 2, 2, {
    id: 'twins', name: 'Mercury Twins', choir: 'quick', rarity: 'common', emblem: 'twins',
    text: 'Hang: a Twin (Tone 2, Temper 1) appears on the hour opposite, if it is empty.',
    lore: 'Pell rings here. Pell rings there. Neither is sure which is which.',
    onHang: (fx, self, hour) => {
      if (!fx.bellAt(opposite(hour))) fx.hangToken('twin', self.owner, opposite(hour));
    },
  }),
  bell(4, 1, 3, {
    id: 'escapement', name: 'Escapement', choir: 'quick', rarity: 'masterwork', emblem: 'escapement',
    text: 'Your Weights are 1 lighter. Strike: draw a card.',
    lore: 'The part of a clock that decides how much time to let through.',
    weightAura: (_s, self, player) => (player === self.owner ? -1 : 0),
    onStrike: (fx, self) => fx.draw(self.owner, 1),
  }),
  stroke({
    id: 'rewind', name: 'Rewind', choir: 'quick', rarity: 'uncommon', emblem: 'rewind',
    text: 'Recoil 2. The Hand swings back two hours, and will strike them again.',
    lore: 'The hour you enjoyed, twice. The hour they dreaded, twice.',
    target: 'none',
    canPlay: (s) => s.hand !== MIDNIGHT,
    onStroke: (fx) => fx.recoil(2),
  }),
  stroke({
    id: 'lurch', name: 'Lurch', choir: 'quick', rarity: 'common', emblem: 'lurch',
    text: 'Sweep: the Hand advances an hour and strikes it now. Draw a card.',
    lore: 'A shove between the shoulders of the evening.',
    target: 'none',
    onStroke: (fx, player) => {
      fx.sweep();
      fx.draw(player, 1);
    },
  }),

  /* ------------------------------------------------------------ Tokens */
  bell(1, 2, 1, {
    id: 'twin', name: 'Twin', choir: 'quick', rarity: 'common', emblem: 'twins', token: true,
    text: 'Vanishes when it falls silent.',
    lore: 'The other one.',
  }),
];

export const CARDS: Record<CardId, CardDef> = Object.fromEntries(LIST.map((c) => [c.id, c]));
export const COLLECTIBLE: CardDef[] = LIST.filter((c) => !c.token);
export const CHOIRS: Choir[] = ['unsung', 'ember', 'lumen', 'ballast', 'quick'];

export const CHOIR_INFO: Record<Choir, { name: string; creed: string }> = {
  unsung: { name: 'The Unsung', creed: 'Plain bells that belong to no foundry and serve every one.' },
  ember: { name: 'Emberfoundry', creed: 'Crack what your rival hangs. A broken bell pulls nothing.' },
  lumen: { name: 'Lanternglass', creed: 'Fragile, bright, and veiled. Light answers light across the Dial.' },
  ballast: { name: 'Harbour Chapter', creed: 'Hang it heavy and keep it hanging. Time is on the side of iron.' },
  quick: { name: 'Quickchime', creed: 'The Hand is a suggestion. Push it, pull it, leap it.' },
};

export const card = (id: CardId): CardDef => {
  const c = CARDS[id];
  if (!c) throw new Error(`Unknown card: ${id}`);
  return c;
};
export const hasKeyword = (b: Bell, k: 'veil' | 'fixed' | 'ageless'): boolean => CARDS[b.card].keywords?.includes(k) ?? false;
