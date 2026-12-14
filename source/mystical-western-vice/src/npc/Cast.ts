import type { HumanoidLook } from '../characters/Humanoid';
import type { AnchorId } from '../world/WorldMap';
import { k, t } from '../i18n';

/** A named character with a post in the world. */
export interface CastDef {
  id: string;
  name: string;
  role: string;
  look: HumanoidLook;
  /** Where they stand, which may depend on story progress. */
  anchor(flags: ReadonlySet<string>): AnchorId;
  /** Present only between these hours (wraps past midnight); always present when omitted. */
  hours?: readonly [number, number];
  seated?: boolean;
  /** Voice pitch multiplier for dialogue blips. */
  pitch: number;
  smallTalk: readonly string[];
}

const base = (o: Partial<HumanoidLook>): HumanoidLook => ({
  skin: 0xc49796, jacket: 0x480e13, shirt: 0xd3b9b7, pants: 0x150607, shoes: 0x030303, hair: 0x150607,
  mysticalWestern: 0x2d0a0d, bulk: 1, height: 1, visor: false, weapon: 'none', ...o,
});

export const CAST: readonly CastDef[] = [
  {
    id: 'juno', name: 'Juno Reyes', role: 'Mechanic, Coyote Customs', pitch: 1.25,
    look: base({ skin: 0x8f6263, jacket: 0x6e6c6a, shirt: 0xe6dfd8, pants: 0x2d0a0d, hair: 0x030303, hat: 'cap', hatColor: 0xab0b1a, coat: 'vest', coatColor: 0x6e6c6a, longHair: true, bulk: 0.9, height: 0.96 }),
    anchor: (f) => (f.has('safehouse') ? 'cityGarage' : 'juno'),
    smallTalk: ["Bring her back in one piece. Or don't — I charge by the dent.", 'Sand in the intake again. Everybody drives the basin like they are immortal.', "Engine, armour, tyres. Pick two if you're poor."],
  },
  {
    id: 'cook', name: 'Big Lou', role: 'Midnight Diner', pitch: 0.75,
    look: base({ skin: 0xaf7d7e, jacket: 0xe6dfd8, shirt: 0xe6dfd8, pants: 0x150607, hair: 0x6e6c6a, hat: 'cap', hatColor: 0xe6dfd8, coat: 'none', bulk: 1.3, height: 1.02, beard: true }),
    anchor: () => 'dinerCook',
    smallTalk: ['Chili is hot, coffee is hotter.', 'Open all night. Somebody has to feed this town.', 'You look like you have been driving.'],
  },
  {
    id: 'doc', name: 'Doc Hollis Vane', role: 'Physician, of a kind', pitch: 0.9,
    look: base({ skin: 0xd9b3ab, jacket: 0x150607, shirt: 0xe6dfd8, pants: 0x150607, hair: 0xd3b9b7, hat: 'bowler', hatColor: 0x150607, coat: 'duster', coatColor: 0x150607, bulk: 0.9, height: 1.04, beard: true }),
    anchor: () => 'docVane',
    smallTalk: ['I stitch. I do not ask.', 'Tonic for the road? It is mostly medicine.', 'Lead poisoning is going around.'],
  },
  {
    id: 'dealer', name: 'Whisper', role: 'Back-alley dealer', pitch: 1.1, hours: [19, 6],
    look: base({ skin: 0x6b4a48, jacket: 0x2d0a0d, shirt: 0x150607, pants: 0x030303, hair: 0x030303, hat: 'hood', hatColor: 0x2d0a0d, coat: 'poncho', coatColor: 0x2d0a0d, bandana: true }),
    anchor: () => 'alleyDealer',
    smallTalk: ['You did not see me.', 'Prices are high. So is the risk.', 'Sunrise and I am gone.'],
  },
  {
    id: 'tailor', name: 'Madame Odile', role: 'Lumen Tailors', pitch: 1.4, hours: [8, 22],
    look: base({ skin: 0xd9b3ab, jacket: 0x72151d, shirt: 0xeeb9b9, pants: 0x72151d, hair: 0x480e13, hat: 'none', coat: 'vest', coatColor: 0x480e13, skirt: true, longHair: true, bulk: 0.88, height: 0.97 }),
    anchor: () => 'tailor',
    smallTalk: ['A good coat changes how a town looks at you.', 'Dust never comes out of bone white. Wear it anyway.', 'Hats are half the person.'],
  },
  {
    id: 'clerk', name: 'Eddie', role: 'Last Drop Fuel', pitch: 1.3,
    look: base({ skin: 0xc49796, jacket: 0xaf7d7e, shirt: 0xe6dfd8, pants: 0x2d0a0d, hair: 0x480e13, hat: 'cap', hatColor: 0x72151d, coat: 'none', bulk: 0.9 }),
    anchor: () => 'gasClerk',
    smallTalk: ['Last pumps before the basin.', 'Mind the crossing. Freight comes through like judgement.', 'Coffee is a dollar. It is not good.'],
  },
  {
    id: 'bartender', name: 'Mama Orla', role: 'The Carved Moon Saloon', pitch: 0.95,
    look: base({ skin: 0x8f6263, jacket: 0x480e13, shirt: 0xe6dfd8, pants: 0x480e13, hair: 0x6e6c6a, hat: 'none', coat: 'vest', coatColor: 0x2d0a0d, skirt: true, longHair: true, bulk: 1.15 }),
    anchor: () => 'saloonBartender',
    smallTalk: ['Whiskey, chili, or gossip. I sell all three.', 'No shooting indoors. The piano man is sensitive.', 'Everything in the basin passes my bar eventually.'],
  },
  {
    id: 'pianist', name: 'Fingers', role: 'Piano player', pitch: 1.2, hours: [16, 3], seated: true,
    look: base({ skin: 0x6b4a48, jacket: 0xe6dfd8, shirt: 0xe6dfd8, pants: 0x150607, hair: 0x030303, hat: 'bowler', hatColor: 0x480e13, coat: 'vest', coatColor: 0x72151d, bulk: 0.86 }),
    anchor: () => 'saloonPianist',
    smallTalk: ['Requests cost a dollar. Silence costs two.', 'I play. I do not look up.'],
  },
  {
    id: 'keeper', name: 'Hollis Pratt', role: 'Dustwater Mercantile', pitch: 0.85, hours: [6, 21],
    look: base({ skin: 0xc49796, jacket: 0xaf7d7e, shirt: 0xe6dfd8, pants: 0x2d0a0d, hair: 0xd3b9b7, hat: 'none', coat: 'vest', coatColor: 0x8f6263, bulk: 1.1, beard: true }),
    anchor: () => 'mercantileKeeper',
    smallTalk: ['Everything a body needs and nothing it wants.', 'Tonic, vests, hats. Cash only.', 'Closed at nine. The dust keeps its own hours.'],
  },
  {
    id: 'gunsmith', name: 'Ada Brandt', role: 'Iron & Powder', pitch: 1.05, hours: [7, 21],
    look: base({ skin: 0xaf7d7e, jacket: 0x2d0a0d, shirt: 0xd3b9b7, pants: 0x150607, hair: 0x150607, hat: 'cowboy', hatColor: 0x480e13, coat: 'vest', coatColor: 0x2d0a0d, longHair: true }),
    anchor: () => 'gunsmithKeeper',
    smallTalk: ['A repeater for distance, a coach gun for doors.', 'Bottles out back if you want to prove something.', 'Dynamite is not a toy. It is a tool. Mostly.'],
  },
  {
    id: 'marshal', name: 'Marshal Ines Calder', role: 'Law in Dustwater', pitch: 0.9,
    look: base({ skin: 0x8f6263, jacket: 0x150607, shirt: 0xd3b9b7, pants: 0x2d0a0d, hair: 0x030303, hat: 'cowboy', hatColor: 0xd3b9b7, coat: 'duster', coatColor: 0x150607, badge: true, longHair: true, height: 1.03 }),
    anchor: () => 'marshalDesk',
    smallTalk: ['The board outside pays for Red Hand, alive or otherwise.', 'I have six deputies and four hundred square miles.', 'Keep it clean in my town.'],
  },
  {
    id: 'rosa', name: 'Rosa Calloway', role: 'Calloway Ranch', pitch: 1.15,
    look: base({ skin: 0xaf7d7e, jacket: 0xaf7d7e, shirt: 0xe6dfd8, pants: 0x2d0a0d, hair: 0x480e13, hat: 'cowboy', hatColor: 0xd3b9b7, coat: 'poncho', coatColor: 0x72151d, longHair: true, bulk: 0.92 }),
    anchor: () => 'rosa',
    smallTalk: ['Four generations on this dirt.', 'Kane wants the water rights. He can want.', 'Mind the fence on your way out.'],
  },
  {
    id: 'preacher', name: 'Ezekiel Marrow', role: 'Keeper of Hollow Rest', pitch: 0.7,
    look: base({ skin: 0xd9b3ab, jacket: 0x030303, shirt: 0xe6dfd8, pants: 0x030303, hair: 0xe6dfd8, hat: 'cowboy', hatColor: 0x030303, coat: 'duster', coatColor: 0x030303, beard: true, height: 1.06, bulk: 0.88 }),
    anchor: () => 'preacher',
    smallTalk: ['The dead here are restless, not wicked.', 'The carved moon keeps its own ledger.', 'Light a candle on your way out.'],
  },
];

/** A cast member's job / place line in the active language (names stay as they are). */
export function castRole(def: CastDef): string {
  return t(k('cast', def.id, 'role'));
}

/** Translation key of one of a cast member's small-talk lines. */
export function smallTalkKey(def: CastDef, index: number): string {
  return k('cast', def.id, 'smallTalk', index);
}

export function castDef(id: string): CastDef {
  const def = CAST.find((c) => c.id === id);
  if (!def) throw new Error(`Unknown cast member: ${id}`);
  return def;
}

/** True when `hour` falls inside a window that may wrap past midnight. */
export function withinHours(hour: number, hours: readonly [number, number] | undefined): boolean {
  if (!hours) return true;
  const [a, b] = hours;
  return a <= b ? hour >= a && hour < b : hour >= a || hour < b;
}
