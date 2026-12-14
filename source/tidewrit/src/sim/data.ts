import type { Agent, Firm, Good, GoodMap, Market, MarketId, Plot, SimState, Trait } from './types.ts';
import { Rng, clamp } from '../core/util.ts';
import { LONG_MOON, tideLevel } from './tide.ts';

/** Static definitions of the Shelf: goods, markets, enterprises, people and property. */

export const GOOD_INFO: Record<Good, { name: string; unit: string; base: number; blurb: string }> = {
  salt: { name: 'Brine salt', unit: 'sack', base: 5.5, blurb: 'Raked from the pans at ebb. The Shelf\'s oldest export.' },
  kelp: { name: 'Greenline kelp', unit: 'bale', base: 2.2, blurb: 'Cut on the low beds. Flour, fuel and glass-ash.' },
  fish: { name: 'Drift fish', unit: 'crate', base: 4.6, blurb: 'Netted on the flood. Spoils nobody\'s appetite.' },
  bread: { name: 'Kelp loaf', unit: 'loaf', base: 2.5, blurb: 'What the Low Rows actually eat.' },
  oil: { name: 'Lamp oil', unit: 'flask', base: 7, blurb: 'Rendered from the catch. Nights are long on the water.' },
  timber: { name: 'Stilt timber', unit: 'baulk', base: 9, blurb: 'Nothing grows here. Every post comes by ship.' },
  glass: { name: 'Brineglass', unit: 'pane', base: 28, blurb: 'Salt and kelp-ash, fired green. Ships sail in for it.' },
};

export const zeroGoods = (): GoodMap => ({ salt: 0, kelp: 0, fish: 0, glass: 0, timber: 0, oil: 0, bread: 0 });
const goods = (g: Partial<GoodMap>): GoodMap => ({ ...zeroGoods(), ...g });

/** Daily household needs per person. */
export const NEEDS: Partial<GoodMap> = { bread: 1, fish: 0.4, oil: 0.3, kelp: 0.15, salt: 0.1, timber: 0.05, glass: 0.02 };

/** Ground level of the causeway between Sluicegate and the Rakers' Yard. Water above it severs the road. */
export const CAUSEWAY_ELEV = 0.6;
/** Level of the kelp beds and the salt pans the player can work by hand. */
export const PAN_ELEV = -0.6;
export const KELP_ELEV = -1.5;
export const DROWNED_ELEV = -3.9;

function market(id: MarketId, name: string, site: string, target: Partial<GoodMap>, cash: number, tithed = true, spread = 0.03): Market {
  const t = goods(target);
  const hist = {} as Record<Good, number[]>;
  (Object.keys(t) as Good[]).forEach((g) => (hist[g] = []));
  return { id, name, site, stock: { ...t }, target: t, cash, float: cash, tithed, spread, hist };
}

interface FirmDef {
  id: string;
  name: string;
  blurb: string;
  site: string;
  market: MarketId;
  out: Good | null;
  inputs?: Partial<GoodMap>;
  /** Target output per day at full staff over an average week of tides. */
  daily: number;
  tide?: 'ebb' | 'flood' | 'none';
  tideElev?: number;
  faction?: Firm['faction'];
  cash: number;
  wage: number;
  shares: Record<string, number>;
  /** [name, role, home, trait, oldNote] */
  staff: [string, string, string, Trait, number?][];
}

const FIRMS: FirmDef[] = [
  {
    id: 'combine', name: "Rakers' Combine", blurb: 'A cooperative of salt rakers who own their pans in common.', site: 'saltworks', market: 'yard',
    out: 'salt', daily: 17, tide: 'ebb', tideElev: PAN_ELEV, faction: 'combine', cash: 420, wage: 11, shares: { public: 70, a0: 20, bank: 10 },
    staff: [
      ['Harrow Tem', 'Combine foreman', 'cot1', 'proud', 30], ['Bly Morrow', 'Raker', 'cot1', 'warm'], ['Neve Ashlock', 'Raker', 'cot1', 'anxious'],
      ['Corin Vael', 'Raker', 'cot2', 'frugal'], ['Dunna Pike', 'Pan-boiler', 'cot2', 'warm', 20], ['Osk Hallet', 'Raker', 'cot2', 'sly'],
    ],
  },
  {
    id: 'mott', name: 'Mott Pans', blurb: 'The bank\'s own saltworks, leased pan by pan.', site: 'mottpans', market: 'yard',
    out: 'salt', daily: 10.5, tide: 'ebb', tideElev: PAN_ELEV, faction: 'bank', cash: 380, wage: 10, shares: { bank: 80, public: 20 },
    staff: [['Jessamy Roke', 'Pan overseer', 'row1', 'sly'], ['Pim Starling', 'Raker', 'row1', 'anxious'], ['Uda Fenn', 'Raker', 'row1', 'frugal'], ['Garrick Low', 'Raker', 'row2', 'proud']],
  },
  {
    id: 'kelpers', name: 'Greenline Cutters', blurb: 'They walk out with the ebb and cut until the water takes their knees.', site: 'kelpbeds', market: 'quay',
    out: 'kelp', daily: 29, tide: 'ebb', tideElev: KELP_ELEV, cash: 300, wage: 10.5, shares: { a10: 50, bank: 30, public: 20 },
    staff: [['Sorrel Wick', 'Kelp-master', 'row2', 'warm', 25], ['Tam Underhay', 'Cutter', 'row2', 'frugal'], ['Lio Marsh', 'Cutter', 'row3', 'anxious'], ['Brida Coyle', 'Cutter', 'row3', 'proud']],
  },
  {
    id: 'drifters', name: 'Low Rows Drift Fleet', blurb: 'Flat boats that sit on the mud until the sea comes to fetch them.', site: 'driftquay', market: 'quay',
    out: 'fish', daily: 17, tide: 'flood', tideElev: 0, cash: 320, wage: 11, shares: { a14: 40, public: 40, bank: 20 },
    staff: [['Cass Rowan', 'Fleet skipper', 'row3', 'proud'], ['Emeric Shoal', 'Netter', 'row4', 'warm'], ['Nan Tolliver', 'Netter', 'row4', 'frugal', 35], ['Jory Keel', 'Deckhand', 'row4', 'anxious']],
  },
  {
    id: 'halloran', name: 'Halloran Deepwater', blurb: 'A family boat with a keel, which is to say, ambitions.', site: 'deepdock', market: 'exchange',
    out: 'fish', daily: 13, tide: 'none', cash: 340, wage: 11.5, shares: { a18: 70, bank: 30 },
    staff: [['Petra Halloran', 'Boat owner', 'town1', 'frugal'], ['Dov Halloran', 'Mate', 'town1', 'warm'], ['Miro Sands', 'Deckhand', 'town1', 'sly']],
  },
  {
    id: 'glass', name: 'Emberwell Glassworks', blurb: 'The kilns that turn the Shelf\'s salt into something the world will pay for.', site: 'glassworks', market: 'exchange',
    out: 'glass', inputs: { salt: 2, kelp: 1 }, daily: 5.8, cash: 520, wage: 12.5, shares: { a21: 55, bank: 25, public: 20 },
    staff: [['Isolde Ferrow', 'Glassmaster', 'town2', 'proud'], ['Kit Emberwell', 'Blower', 'town2', 'warm'], ['Anselm Gray', 'Kiln-hand', 'town2', 'frugal'], ['Rue Calder', 'Ash-burner', 'town3', 'anxious']],
  },
  {
    id: 'bakery', name: 'Tallow & Crumb', blurb: 'Kelp-flour loaves, out of the oven before the first bell.', site: 'bakery', market: 'exchange',
    out: 'bread', inputs: { kelp: 0.34, fish: 0.03 }, daily: 47, cash: 260, wage: 10.5, shares: { a25: 60, bank: 40 },
    staff: [['Maud Kettering', 'Baker', 'row5', 'warm', 40], ['Ffion Dray', 'Oven-hand', 'row5', 'anxious'], ['Olly Crumb', 'Delivery boy', 'row5', 'sly']],
  },
  {
    id: 'chandlery', name: 'Wick & Render', blurb: 'Lamp oil, tallow, and the smell that comes with them.', site: 'chandlery', market: 'exchange',
    out: 'oil', inputs: { fish: 0.83 }, daily: 15.6, cash: 240, wage: 11, shares: { a28: 70, bank: 30 },
    staff: [['Silas Wick', 'Chandler', 'row6', 'frugal'], ['Marta Render', 'Renderer', 'row6', 'proud']],
  },
  {
    id: 'carriers', name: 'Causeway Carriers', blurb: 'They buy where it is cheap and arrive where it is dear — tide permitting.', site: 'carriers', market: 'exchange',
    out: null, daily: 0, cash: 360, wage: 11, shares: { a30: 45, bank: 35, public: 20 },
    staff: [['Tobin Kettering', 'Head carrier', 'row7', 'warm'], ['Hesper Lund', 'Carrier', 'row7', 'sly'], ['Joss Barrow', 'Carrier', 'row6', 'frugal']],
  },
  {
    id: 'tavern', name: 'The Slack Water', blurb: 'Named for the quarter hour when the sea does nothing at all.', site: 'tavern', market: 'exchange',
    out: null, inputs: { bread: 2, fish: 1.5, oil: 0.6 }, daily: 0, cash: 220, wage: 10, shares: { a33: 100 },
    staff: [['Brannoch Sile', 'Tavern-keeper', 'tavern', 'warm', 30], ['Ivy Sile', 'Pot-girl', 'tavern', 'sly']],
  },
  {
    id: 'bank', name: 'The Sluice Bank', blurb: 'Keeper of the Weir, issuer of scrip, landlord of half the Low Rows.', site: 'bank', market: 'exchange',
    out: null, daily: 0, faction: 'bank', cash: 0, wage: 14, shares: { a35: 60, public: 40 },
    staff: [['Aurel Mott', 'Governor of the Bank', 'manor', 'proud'], ['Odalys Brenn', 'Ledger clerk', 'town3', 'frugal'], ['Fenwick Stace', 'Teller', 'town3', 'anxious']],
  },
  {
    id: 'reeve', name: 'The Tide-Reeve\'s Hall', blurb: 'Tithes, tide tables, and the keeping of the sea wall.', site: 'reevehall', market: 'exchange',
    out: null, daily: 0, faction: 'reeve', cash: 0, wage: 13, shares: {},
    staff: [['Pell Arrow', 'Tide-Reeve', 'town4', 'anxious'], ['Wren Dask', 'Lightkeeper', 'light', 'warm']],
  },
  {
    id: 'undertow', name: 'The Undertow', blurb: 'No tithe, no questions, no receipts. Reachable when the sea allows.', site: 'hulk', market: 'hulk',
    out: null, daily: 0, faction: 'undertow', cash: 200, wage: 9, shares: { a40: 100 },
    staff: [['Sabe Quill', 'Broker of the Hulk', 'hulk', 'sly'], ['Little Agnes', 'Lookout', 'hulk', 'proud']],
  },
];

/** [id, name, site, kind, elev, owner, rent, storage] */
const PLOTS: [string, string, string, Plot['kind'], number, string, number, number?][] = [
  ['vask', 'The Vask House', 'vask', 'home', 3.6, 'player', 0],
  ['row1', 'No. 1 Low Rows', 'row1', 'home', 3.5, 'bank', 4.4],
  ['row2', 'No. 2 Low Rows', 'row2', 'home', 3.7, 'bank', 4.4],
  ['row3', 'No. 3 Low Rows', 'row3', 'home', 3.9, 'bank', 4.6],
  ['row4', 'No. 4 Low Rows', 'row4', 'home', 4.1, 'a33', 4.6],
  ['row5', 'No. 5 Low Rows', 'row5', 'home', 4.0, 'a18', 4.6],
  ['row6', 'No. 6 Low Rows', 'row6', 'home', 3.6, 'bank', 4.4],
  ['row7', 'No. 7 Low Rows', 'row7', 'home', 4.3, 'a30', 4.2],
  ['row8', 'No. 8 Low Rows (empty)', 'row8', 'home', 3.4, 'bank', 4.2],
  ['cot1', 'Raker Cottage East', 'cot1', 'home', 3.2, 'a0', 3.6],
  ['cot2', 'Raker Cottage West', 'cot2', 'home', 3.0, 'a0', 3.6],
  ['town1', 'Halloran House', 'town1', 'home', 9, 'a18', 5.4],
  ['town2', 'Kiln Row', 'town2', 'home', 10, 'a21', 5.4],
  ['town3', 'Clerks\' Lodging', 'town3', 'home', 11, 'bank', 5.4],
  ['town4', 'Reeve\'s House', 'town4', 'home', 12, 'reeve', 3],
  ['manor', 'Mott Manor', 'manor', 'home', 30, 'a35', 0],
  ['light', 'The Drycrown Light', 'light', 'home', 26, 'reeve', 0],
  ['saltworks', 'Combine Pans', 'saltworks', 'works', 3.1, 'reeve', 7],
  ['mottpans', 'Mott Pans', 'mottpans', 'works', 3.1, 'bank', 6],
  ['kelpbeds', 'Greenline Sheds', 'kelpbeds', 'works', 3.4, 'reeve', 4],
  ['driftquay', 'Drift Quay', 'driftquay', 'works', 3.3, 'reeve', 4],
  ['deepdock', 'Halloran Dock', 'deepdock', 'works', 6, 'a18', 0],
  ['glassworks', 'Emberwell Kilns', 'glassworks', 'works', 9, 'a21', 0],
  ['bakery', 'Tallow & Crumb', 'bakery', 'shop', 8.5, 'bank', 5],
  ['chandlery', 'Wick & Render', 'chandlery', 'shop', 8.5, 'a28', 0],
  ['carriers', 'Carriers\' Yard', 'carriers', 'works', 8, 'bank', 5],
  ['tavern', 'The Slack Water', 'tavern', 'shop', 5, 'a33', 0],
  ['bank', 'The Sluice Bank', 'bank', 'shop', 12, 'bank', 0],
  ['reevehall', 'Tide-Reeve\'s Hall', 'reevehall', 'shop', 11, 'reeve', 0],
  ['hulk', 'The Hulk', 'hulk', 'shop', 2.5, 'a40', 0],
  ['quayshed', 'Quay Shed', 'quayshed', 'store', 3.2, 'bank', 2.5, 40],
  ['yardshed', 'Yard Salt-Loft', 'yardshed', 'store', 3.4, 'reeve', 2.5, 60],
  ['cellar', 'Exchange Cellar', 'cellar', 'store', 8, 'bank', 4, 50],
];

export const GOALS = [
  'to buy the house out from under the landlord', 'a keel boat, one day', 'to see the daughter apprenticed at the glassworks',
  'to owe nobody by the next long moon', 'a stall at the Exchange', 'a dry floor, mostly', 'to leave the Shelf before the knees go',
  'to out-earn the neighbours and have them know it', 'a quiet winter', 'to pay off the boat', 'to get the brother out of the bank\'s books',
];

export const WORK_START: Record<string, number> = { drifters: 4, halloran: 5, bakery: 4 };

/** Mean tide factor over working hours across one long moon: what share of a shift the sea actually allows. */
function meanTideFactor(tide: 'ebb' | 'flood' | 'none', elev: number, start: number): number {
  if (tide === 'none') return 1;
  let sum = 0;
  let n = 0;
  for (let t = 0; t < LONG_MOON; t += 0.25) {
    const hod = t % 24;
    if (hod < start || hod >= start + 12) continue;
    const lvl = tideLevel(t, { weirGain: 1, surge: 0 });
    sum += tide === 'ebb' ? clamp((elev - lvl) / 0.6, 0, 1) : clamp((lvl - elev) / 0.6, 0, 1);
    n++;
  }
  return sum / n;
}

export function createState(seed: number): SimState {
  const rng = new Rng(seed);
  const agents: Agent[] = [];
  const firms: Firm[] = FIRMS.map((d) => {
    const workers: number[] = [];
    for (const [name, role, home, trait, oldNote] of d.staff) {
      const id = agents.length;
      workers.push(id);
      agents.push({
        id, name, role, firm: d.id, home, cash: Math.round(rng.range(18, 70)), savings: Math.round(rng.range(0, 60)), wellbeing: 0.8,
        opinion: -4, mem: [], friends: [], kin: [], trait, activity: 'home', dest: home, oldNote: oldNote ?? 0, met: false,
        goal: rng.pick(GOALS), jitter: rng.range(-0.6, 0.6), arrears: 0,
      });
    }
    const tf = meanTideFactor(d.tide ?? 'none', d.tideElev ?? 0, WORK_START[d.id] ?? 6);
    const prod = d.daily ? d.daily / (workers.length * 12 * tf * 0.93) : 0;
    const loan = d.out ? 140 : 0;
    return {
      id: d.id, name: d.name, blurb: d.blurb, site: d.site, market: d.market, out: d.out, inputs: d.inputs ?? {}, prod, tide: d.tide ?? 'none',
      tideElev: d.tideElev ?? 0, faction: d.faction ?? null, cash: d.cash, wage: d.wage, workers, maxWorkers: workers.length + 1, inv: zeroGoods(), loan,
      shares: { ...d.shares }, dayStartCash: d.cash, profitToday: 0, profitAvg: 0, lossDays: 0, alive: true, wagePolicy: 1, outToday: 0,
    };
  });
  // Wealthy few: the Shelf is not an equal place.
  const rich: Record<string, number> = { 'Aurel Mott': 900, 'Isolde Ferrow': 320, 'Petra Halloran': 280, 'Brannoch Sile': 190, 'Sabe Quill': 260, 'Odalys Brenn': 150 };
  for (const a of agents) if (rich[a.name]) a.savings = rich[a.name];
  // Kin share a surname; friends are workmates and housemates.
  for (const a of agents) {
    const sur = a.name.split(' ').pop();
    for (const b of agents) {
      if (a === b) continue;
      if (b.name.split(' ').pop() === sur && sur !== 'Agnes') a.kin.push(b.id);
      else if ((b.firm === a.firm || b.home === a.home) && a.friends.length < 3 && rng.chance(0.6)) a.friends.push(b.id);
    }
  }
  const plots: Plot[] = PLOTS.map(([id, name, site, kind, elev, owner, rent, storage]) => ({
    id, name, site, kind, elev, owner, rent, condition: id === 'vask' ? 0.55 : id === 'row8' ? 0.5 : 0.95, insured: false, wet: false, storage: storage ?? 0, floodCount: 0,
  }));
  const markets = {
    exchange: market('exchange', 'Sluicegate Exchange', 'exchange', { salt: 60, kelp: 70, fish: 60, glass: 20, timber: 40, oil: 40, bread: 90 }, 2200),
    yard: market('yard', "Rakers' Yard", 'yard', { salt: 110, kelp: 18, fish: 14, timber: 18, bread: 16, oil: 8 }, 1300),
    quay: market('quay', 'Low Rows Quay', 'quay', { kelp: 80, fish: 60, bread: 40, oil: 18, salt: 16, timber: 14 }, 1300),
    hulk: market('hulk', 'The Hulk', 'hulk', { glass: 8, oil: 10, salt: 22, timber: 10, fish: 10 }, 700, false, 0.08),
  };
  const state: SimState = {
    version: 1, seed, rng: rng.state, t: 7.5, lastHour: 7, priceLevel: 1, money0: 1, markets, firms, agents, plots,
    bank: { cash: 2600, scripOut: 3200, deposits: 0, confidence: 0.82, rate: 0.06, scripRate: 1, run: false, failed: false, govDebt: 0, writeOffs: 0 },
    gov: { cash: 500, tithe: 0.04, wageTax: 0.1, propTax: 0.0012, seawall: true, debt: 0, revToday: 0, spendToday: 0, lastRev: 0, lastSpend: 0 },
    player: {
      cash: 22, scrip: 0, deposit: 0, inv: zeroGoods(), cap: 12, loans: [], paper: [], paperConf: 0.12, npcLoans: [], shares: {},
      standing: { bank: -10, combine: 0, undertow: 0, reeve: 0 }, store: {}, lien: 400, lienDue: 24 * 8, home: 'vask', nextId: 1, harvested: 0, tradeProfit: 0,
    },
    weather: { storm: 0, stormTarget: 0, stormLeft: 0, rain: 0, fog: 0.25, wind: 0.3 },
    news: [], stats: [], contracts: [], flags: { weirGain: 1 },
  };
  state.bank.deposits = agents.reduce((s, a) => s + a.savings, 0);
  return state;
}
