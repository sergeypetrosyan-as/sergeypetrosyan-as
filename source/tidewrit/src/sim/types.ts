/** Plain-data state of the Shelf's economy and society. Everything here is JSON-serialisable. */

export type Good = 'salt' | 'kelp' | 'fish' | 'glass' | 'timber' | 'oil' | 'bread';
export const GOODS: Good[] = ['salt', 'kelp', 'fish', 'bread', 'oil', 'timber', 'glass'];
export type MarketId = 'exchange' | 'yard' | 'quay' | 'hulk';
export type GoodMap = Record<Good, number>;
export type Faction = 'bank' | 'combine' | 'undertow' | 'reeve';
export type Activity = 'sleep' | 'work' | 'market' | 'tavern' | 'home';
export type Trait = 'frugal' | 'proud' | 'warm' | 'sly' | 'anxious';
export type PayMethod = 'coin' | 'scrip' | 'paper';

export interface Market {
  id: MarketId;
  name: string;
  site: string;
  stock: GoodMap;
  target: GoodMap;
  cash: number;
  /** Working float; coin above this is paid out as market dues and the common dividend. */
  float: number;
  tithed: boolean;
  spread: number;
  /** Hourly mid prices, newest last (capped). */
  hist: Record<Good, number[]>;
}

export interface Firm {
  id: string;
  name: string;
  blurb: string;
  site: string;
  market: MarketId;
  out: Good | null;
  inputs: Partial<GoodMap>;
  /** Units of output per worker-hour at full tide factor. */
  prod: number;
  tide: 'ebb' | 'flood' | 'none';
  tideElev: number;
  faction: Faction | null;
  cash: number;
  wage: number;
  workers: number[];
  maxWorkers: number;
  inv: GoodMap;
  loan: number;
  /** Holder key → shares out of 100. Keys: 'player', 'bank', 'public', or 'a<agentId>'. */
  shares: Record<string, number>;
  dayStartCash: number;
  profitToday: number;
  profitAvg: number;
  lossDays: number;
  alive: boolean;
  /** 0 lean, 1 fair, 2 generous. Set by a majority owner. */
  wagePolicy: number;
  outToday: number;
}

export interface Memory {
  t: number;
  kind: string;
  v: number;
}

export interface Agent {
  id: number;
  name: string;
  role: string;
  firm: string | null;
  home: string;
  cash: number;
  savings: number;
  wellbeing: number;
  /** Opinion of the player, −100..100. */
  opinion: number;
  mem: Memory[];
  friends: number[];
  kin: number[];
  trait: Trait;
  activity: Activity;
  /** Site id the agent is at or heading to. */
  dest: string;
  /** Face value of the old Vask note this person still holds (0 if none). */
  oldNote: number;
  met: boolean;
  goal: string;
  /** Hour offset so that not everyone moves on the same tick. */
  jitter: number;
  arrears: number;
}

export interface Plot {
  id: string;
  name: string;
  site: string;
  kind: 'home' | 'shop' | 'works' | 'store';
  /** Floor elevation in metres; water above this is a flood. */
  elev: number;
  /** 'player', 'bank', 'reeve' or 'a<agentId>'. */
  owner: string;
  rent: number;
  condition: number;
  insured: boolean;
  wet: boolean;
  /** Storage capacity granted to an owning player (store plots). */
  storage: number;
  floodCount: number;
}

export interface Loan {
  id: number;
  principal: number;
  rate: number;
  due: number;
}

export interface Paper {
  id: number;
  /** Market id or 'a<agentId>'. */
  holder: string;
  amount: number;
  due: number;
  defaulted: boolean;
}

export interface NpcLoan {
  agent: number;
  amount: number;
  owed: number;
  due: number;
}

export interface Contract {
  id: number;
  agent: number;
  good: Good;
  qty: number;
  site: string;
  deadline: number;
  pay: number;
  taken: boolean;
}

export interface Bank {
  cash: number;
  scripOut: number;
  deposits: number;
  confidence: number;
  /** Weekly lending rate, e.g. 0.06. */
  rate: number;
  scripRate: number;
  run: boolean;
  failed: boolean;
  govDebt: number;
  writeOffs: number;
}

export interface Gov {
  cash: number;
  tithe: number;
  wageTax: number;
  propTax: number;
  seawall: boolean;
  debt: number;
  revToday: number;
  spendToday: number;
  lastRev: number;
  lastSpend: number;
}

export interface Player {
  cash: number;
  scrip: number;
  deposit: number;
  inv: GoodMap;
  cap: number;
  loans: Loan[];
  paper: Paper[];
  paperConf: number;
  npcLoans: NpcLoan[];
  shares: Record<string, number>;
  standing: Record<Faction, number>;
  store: Record<string, GoodMap>;
  lien: number;
  lienDue: number;
  home: string;
  nextId: number;
  harvested: number;
  tradeProfit: number;
}

export interface Weather {
  storm: number;
  stormTarget: number;
  stormLeft: number;
  rain: number;
  fog: number;
  wind: number;
}

export interface News {
  t: number;
  text: string;
  kind: 'tide' | 'market' | 'bank' | 'people' | 'reeve' | 'you';
}

export interface DayStat {
  day: number;
  cpi: number;
  money: number;
  unemployment: number;
  gini: number;
  scripRate: number;
  rate: number;
  paperRate: number;
  netWorth: number;
}

export interface SimState {
  version: number;
  seed: number;
  rng: number;
  /** Game hours since the first midnight. */
  t: number;
  lastHour: number;
  priceLevel: number;
  money0: number;
  markets: Record<MarketId, Market>;
  firms: Firm[];
  agents: Agent[];
  plots: Plot[];
  bank: Bank;
  gov: Gov;
  player: Player;
  weather: Weather;
  news: News[];
  stats: DayStat[];
  contracts: Contract[];
  /** Story- and event-driven switches the simulation reads (weirGain, strike, fair …). */
  flags: Record<string, number>;
}

export interface Result {
  ok: boolean;
  /** English text (logs, tests); the interface shows `key` translated when present. */
  msg: string;
  value?: number;
  /** i18n key under `results.` and its values. `good` holds a good id, `place` an English place name. */
  key?: string;
  params?: Record<string, string | number>;
}

export type SimEvents = {
  hour: { t: number };
  day: { day: number };
  news: News;
  flood: { plot: Plot };
  bankRun: { started: boolean };
  bankrupt: { firm: Firm };
  paperDue: { paper: Paper; paid: boolean };
  tideTurn: { high: boolean; level: number };
};
