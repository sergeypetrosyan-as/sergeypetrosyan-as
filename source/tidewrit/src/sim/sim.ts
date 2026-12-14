import { Emitter, Rng, clamp, dayOf, lerp } from '../core/util.ts';
import { CAUSEWAY_ELEV, GOOD_INFO, NEEDS, WORK_START, createState } from './data.ts';
import { dryFraction, peakLevel, springness, tideLevel, tideRate } from './tide.ts';
import type { TideMods } from './tide.ts';
import { GOODS } from './types.ts';
import type { Agent, Firm, Good, Market, MarketId, News, Plot, SimEvents, SimState } from './types.ts';

interface Wallet {
  cash: number;
}

const POLICY_WAGE = [0.88, 1, 1.14];
const POLICY_BOOST = [0.94, 1, 1.07];

/**
 * The living economy of the Shelf. Advances in game hours; all rendering and UI read from it.
 * Money is conserved between wallets except where noted (bank credit, the trade ship).
 */
export class Sim {
  s: SimState;
  rng: Rng;
  events = new Emitter<SimEvents>();
  private rising = true;

  constructor(state: SimState) {
    this.s = state;
    this.rng = new Rng(state.rng);
    if (state.money0 === 1) {
      state.money0 = this.moneySupply();
      this.scheduleAgents(Math.floor(state.t) % 24);
      this.refreshContracts();
      for (const m of Object.values(state.markets)) this.recordPrices(m);
    }
    this.rising = tideRate(state.t, this.mods) > 0;
  }

  static create(seed: number): Sim {
    return new Sim(createState(seed));
  }

  serialize(): string {
    this.s.rng = this.rng.state;
    return JSON.stringify(this.s);
  }

  // ───────────────────────── tide & time ─────────────────────────

  get mods(): TideMods {
    return { weirGain: this.s.flags.weirGain ?? 1, surge: this.s.weather.storm * 1.1 };
  }
  level(t = this.s.t): number {
    return tideLevel(t, this.mods);
  }
  get hod(): number {
    return ((this.s.t % 24) + 24) % 24;
  }
  get day(): number {
    return dayOf(this.s.t);
  }

  /** Advance the world by `dt` game hours, running every hourly tick that falls inside. */
  advance(dt: number): void {
    const s = this.s;
    const w = s.weather;
    s.t += dt;
    w.storm += (w.stormTarget - w.storm) * (1 - Math.exp(-dt * 0.7));
    const rising = tideRate(s.t, this.mods) > 0;
    if (rising !== this.rising) {
      this.rising = rising;
      this.events.emit('tideTurn', { high: !rising, level: this.level() });
    }
    while (Math.floor(s.t) > s.lastHour) {
      s.lastHour++;
      this.hourTick(s.lastHour);
    }
  }

  // ───────────────────────── prices & markets ─────────────────────────

  market(id: MarketId): Market {
    return this.s.markets[id];
  }
  trades(mid: MarketId, g: Good): boolean {
    return this.s.markets[mid].target[g] > 0;
  }
  /** Mid price: a pure function of scarcity and the general price level. */
  price(mid: MarketId, g: Good): number {
    const m = this.s.markets[mid];
    const tg = m.target[g];
    if (!tg) return 0;
    const ratio = tg / Math.max(m.stock[g], 0.08 * tg);
    return GOOD_INFO[g].base * this.s.priceLevel * clamp(Math.pow(ratio, 0.8), 0.3, 5);
  }
  ask(mid: MarketId, g: Good): number {
    const m = this.s.markets[mid];
    return this.price(mid, g) * (1 + m.spread) * (1 + (m.tithed ? this.s.gov.tithe : 0));
  }
  bid(mid: MarketId, g: Good): number {
    return this.price(mid, g) * (1 - this.s.markets[mid].spread);
  }

  /** Buy from a market dealer unit by unit, so large orders move the price against the buyer. */
  marketBuy(mid: MarketId, g: Good, qty: number, payer: Wallet, tithe = true): { qty: number; cost: number } {
    const m = this.s.markets[mid];
    let got = 0;
    let cost = 0;
    if (!m.target[g]) return { qty: 0, cost: 0 };
    while (got < qty - 1e-6) {
      const step = Math.min(1, qty - got);
      if (m.stock[g] < step) break;
      const unit = this.price(mid, g) * (1 + m.spread);
      const tax = tithe && m.tithed ? unit * this.s.gov.tithe : 0;
      const c = (unit + tax) * step;
      if (payer.cash < c) break;
      payer.cash -= c;
      m.cash += unit * step;
      this.govIncome(tax * step);
      m.stock[g] -= step;
      got += step;
      cost += c;
    }
    return { qty: got, cost };
  }

  marketSell(mid: MarketId, g: Good, qty: number, seller: Wallet): { qty: number; revenue: number } {
    const m = this.s.markets[mid];
    let sold = 0;
    let revenue = 0;
    if (!m.target[g]) return { qty: 0, revenue: 0 };
    while (sold < qty - 1e-6) {
      const step = Math.min(1, qty - sold);
      const r = this.price(mid, g) * (1 - m.spread) * step;
      if (m.cash < r) break;
      m.cash -= r;
      seller.cash += r;
      m.stock[g] += step;
      sold += step;
      revenue += r;
    }
    return { qty: sold, revenue };
  }

  private recordPrices(m: Market): void {
    for (const g of GOODS) {
      if (!m.target[g]) continue;
      const h = m.hist[g];
      h.push(this.price(m.id, g));
      if (h.length > 120) h.shift();
    }
  }

  // ───────────────────────── lookups ─────────────────────────

  wallet(key: string): Wallet {
    const s = this.s;
    if (key === 'player') return s.player;
    if (key === 'bank') return s.bank;
    if (key === 'reeve') return s.gov;
    if (key === 'public') return s.markets.exchange;
    if (key in s.markets) return s.markets[key as MarketId];
    return s.agents[Number(key.slice(1))];
  }
  ownerName(key: string): string {
    if (key === 'player') return 'You';
    if (key === 'bank') return 'The Sluice Bank';
    if (key === 'reeve') return 'The Tide-Reeve';
    if (key === 'public') return 'Small holders';
    if (key in this.s.markets) return this.s.markets[key as MarketId].name;
    return this.s.agents[Number(key.slice(1))].name;
  }
  firm(id: string | null): Firm | undefined {
    return this.s.firms.find((f) => f.id === id);
  }
  plot(id: string): Plot | undefined {
    return this.s.plots.find((p) => p.id === id);
  }
  agentByName(name: string): Agent {
    return this.s.agents.find((a) => a.name === name)!;
  }
  homeMarket(a: Agent): MarketId {
    if (a.home.startsWith('row') || a.home === 'tavern') return 'quay';
    if (a.home.startsWith('cot')) return 'yard';
    if (a.home === 'hulk') return 'hulk';
    return 'exchange';
  }
  unemployed(): Agent[] {
    return this.s.agents.filter((a) => !a.firm);
  }
  causewayOpen(): boolean {
    return this.level() < CAUSEWAY_ELEV - 0.1;
  }

  news(text: string, kind: News['kind']): void {
    const n: News = { t: this.s.t, text, kind };
    this.s.news.push(n);
    if (this.s.news.length > 40) this.s.news.shift();
    this.events.emit('news', n);
  }

  remember(a: Agent, kind: string, v: number): void {
    a.mem.push({ t: this.s.t, kind, v });
    if (a.mem.length > 8) a.mem.shift();
    a.opinion = clamp(a.opinion + v, -100, 100);
  }

  private govIncome(v: number): void {
    this.s.gov.cash += v;
    this.s.gov.revToday += v;
  }
  private govSpend(v: number, to: Wallet): number {
    const g = this.s.gov;
    const pay = Math.max(0, Math.min(v, g.cash));
    g.cash -= pay;
    g.spendToday += pay;
    to.cash += pay;
    return pay;
  }

  // ───────────────────────── valuations ─────────────────────────

  /** Capitalised rent, discounted by the bank rate, by condition, and by how often the sea visits. */
  plotValue(p: Plot): number {
    const rent = p.rent > 0 ? p.rent : p.kind === 'home' ? 4.5 : 5;
    const dailyYield = this.s.bank.rate / 7 + 0.016;
    const peak = peakLevel(this.s.t, this.mods, 72);
    const floodRisk = clamp((peak - p.elev + 0.6) / 1.6, 0, 1);
    const dry = 0.45 + 0.55 * dryFraction(this.s.t, p.elev, this.mods, 72) * (1 - 0.5 * floodRisk);
    return (rent * (0.35 + 0.65 * p.condition) * dry) / dailyYield;
  }
  /** Chance-weighted flood exposure over the next day, used to price insurance. */
  floodOdds(p: Plot): number {
    const peak = peakLevel(this.s.t, { weirGain: this.mods.weirGain, surge: 0 }, 24);
    return clamp((peak + 1.1 * Math.max(this.s.weather.storm, 0.25) - p.elev + 0.35) / 1.2, 0.02, 1);
  }
  premium(p: Plot): number {
    return this.plotValue(p) * 0.012 * this.floodOdds(p) * 1.4 + 0.2;
  }
  repairCost(p: Plot): { timber: number; marks: number } {
    const d = 1 - p.condition;
    return { timber: Math.ceil(d * 6), marks: Math.round(d * 24 * this.s.priceLevel) };
  }
  firmValue(f: Firm): number {
    if (!f.alive) return 60;
    return Math.max(60, f.cash - f.loan + 22 * Math.max(0, f.profitAvg));
  }
  sharePrice(f: Firm): number {
    return this.firmValue(f) / 100;
  }
  agentWorth(a: Agent): number {
    let w = a.cash + a.savings;
    for (const f of this.s.firms) w += ((f.shares['a' + a.id] ?? 0) * this.firmValue(f)) / 100;
    return w;
  }
  moneySupply(): number {
    const s = this.s;
    let m = s.gov.cash + s.player.cash + s.player.deposit + s.player.scrip * s.bank.scripRate;
    for (const a of s.agents) m += a.cash + a.savings;
    for (const f of s.firms) m += f.cash;
    for (const k of Object.values(s.markets)) m += k.cash;
    return m;
  }
  cpi(): number {
    let now = 0;
    let base = 0;
    for (const g of GOODS) {
      const n = NEEDS[g] ?? 0;
      now += n * this.price('exchange', g);
      base += n * GOOD_INFO[g].base;
    }
    return now / base;
  }
  gini(): number {
    const w = this.s.agents.map((a) => Math.max(0, this.agentWorth(a))).sort((a, b) => a - b);
    const n = w.length;
    const total = w.reduce((x, y) => x + y, 0) || 1;
    let acc = 0;
    w.forEach((v, i) => (acc += (2 * (i + 1) - n - 1) * v));
    return acc / (n * total);
  }
  reserveRatio(): number {
    const b = this.s.bank;
    return b.cash / (b.scripOut + b.deposits + this.s.player.deposit + 1);
  }

  // ───────────────────────── the hourly tick ─────────────────────────

  private hourTick(hour: number): void {
    const s = this.s;
    const hod = hour % 24;
    const lvl = this.level(hour);
    this.weatherTick(hod);
    if (s.flags.strike > 0) s.flags.strike--;
    if (s.flags.fair > 0) s.flags.fair--;
    if (hod === 5) this.firmsBuyInputs();
    this.production(hod, lvl);
    if (hod >= 6 && hod <= 20) this.carriers(lvl);
    this.floods(lvl);
    this.bankTick();
    this.scheduleAgents(hod);
    if (hod === 17) this.payWages();
    if (hod === 18) this.households();
    if (hod === 9 && this.day % 2 === 0) this.tradeShip();
    for (const m of Object.values(s.markets)) this.recordPrices(m);
    if (hod === 0) this.dailyClose();
    this.events.emit('hour', { t: s.t });
  }

  private weatherTick(hod: number): void {
    const w = this.s.weather;
    if (w.stormLeft > 0) {
      w.stormLeft--;
      if (w.stormLeft === 0) {
        w.stormTarget = 0;
        this.news('The weather is breaking. The surge is going out of the water.', 'tide');
      }
    } else if (this.day > 2 && this.rng.chance(0.011 + 0.01 * springness(this.s.t))) {
      w.stormTarget = this.rng.range(0.55, 1);
      w.stormLeft = this.rng.int(7, 15);
      this.news(`Storm glass is falling. The Reeve warns of a surge of ${(w.stormTarget * 1.1).toFixed(1)} m on top of the tide.`, 'tide');
    }
    const dawn = hod >= 4 && hod <= 8 ? 1 : 0;
    w.fog = clamp(lerp(w.fog, dawn * (0.35 + 0.5 * (1 - springness(this.s.t))) + this.rng.range(0, 0.12), 0.25), 0, 1);
    w.rain = clamp(lerp(w.rain, w.storm > 0.3 ? w.storm : this.rng.chance(0.04) ? 0.4 : 0, 0.3), 0, 1);
    w.wind = clamp(0.2 + w.storm * 0.75 + this.rng.range(-0.08, 0.12), 0, 1);
  }

  private morale(f: Firm): number {
    if (!f.workers.length) return 0;
    let w = 0;
    for (const id of f.workers) w += this.s.agents[id].wellbeing;
    return 0.55 + 0.45 * (w / f.workers.length);
  }

  /** How strongly the present tide lets this enterprise work, 0..1. */
  tideFactor(f: Firm, lvl = this.level()): number {
    let tf = 1;
    if (f.tide === 'ebb') tf = clamp((f.tideElev - lvl) / 0.6, 0, 1);
    else if (f.tide === 'flood') tf = clamp((lvl - f.tideElev) / 0.6, 0, 1);
    if (f.out === 'fish') tf *= 1 - 0.9 * this.s.weather.storm;
    if (f.id === 'combine' && this.s.flags.strike > 0) tf = 0;
    return tf;
  }

  private production(hod: number, lvl: number): void {
    for (const f of this.s.firms) {
      if (!f.alive || !f.out) continue;
      const start = WORK_START[f.id] ?? 6;
      if (hod < start || hod >= start + 12) continue;
      let q = f.workers.length * f.prod * this.tideFactor(f, lvl) * this.morale(f) * POLICY_BOOST[f.wagePolicy];
      for (const g of GOODS) {
        const per = f.inputs[g];
        if (per) q = Math.min(q, f.inv[g] / per);
      }
      if (q <= 0) continue;
      for (const g of GOODS) {
        const per = f.inputs[g];
        if (per) f.inv[g] -= q * per;
      }
      f.inv[f.out] += q;
      f.outToday += q;
      const whole = Math.floor(f.inv[f.out]);
      if (whole >= 1) f.inv[f.out] -= this.marketSell(f.market, f.out, whole, f).qty;
    }
  }

  private firmsBuyInputs(): void {
    for (const f of this.s.firms) {
      if (!f.alive) continue;
      for (const g of GOODS) {
        const per = f.inputs[g];
        if (!per) continue;
        const want = f.out ? f.workers.length * f.prod * 12 * per * 1.15 - f.inv[g] : per;
        if (want > 0) f.inv[g] += this.marketBuy(this.cheapest(g, want), g, want, f).qty;
      }
      // Salt air eats everything: a little timber for upkeep, every day.
      if (f.site !== 'hulk') this.marketBuy(f.market, 'timber', 0.3, f);
    }
  }

  /** The cheapest reachable market that can fill an order: firms send their own people to fetch inputs. */
  private cheapest(g: Good, qty: number): MarketId {
    const reach: MarketId[] = this.causewayOpen() ? ['exchange', 'quay', 'yard'] : ['exchange', 'quay'];
    let best: MarketId = 'exchange';
    let bestPrice = Infinity;
    for (const mid of reach) {
      const m = this.s.markets[mid];
      if (!m.target[g] || m.stock[g] < Math.min(qty, 2)) continue;
      const p = this.price(mid, g);
      if (p < bestPrice) {
        bestPrice = p;
        best = mid;
      }
    }
    return best;
  }

  private carriers(lvl: number): void {
    const f = this.firm('carriers');
    if (!f || !f.alive || !f.workers.length) return;
    let budget = f.workers.length * 6;
    const links: [MarketId, MarketId, boolean][] = [
      ['exchange', 'quay', true],
      ['exchange', 'yard', lvl < CAUSEWAY_ELEV - 0.1],
    ];
    for (const [a, b, open] of links) {
      if (!open) continue;
      for (const g of GOODS) {
        if (budget <= 0) return;
        if (!this.trades(a, g) || !this.trades(b, g)) continue;
        const pa = this.price(a, g);
        const pb = this.price(b, g);
        const [src, dst] = pb > pa * 1.11 ? [a, b] : pa > pb * 1.11 ? [b, a] : [null, null];
        if (!src || !dst) continue;
        const n = Math.min(4, budget);
        const got = this.marketBuy(src, g, n, f, false);
        if (got.qty > 0) {
          this.marketSell(dst, g, got.qty, f);
          budget -= got.qty;
        }
      }
    }
  }

  private floods(lvl: number): void {
    const s = this.s;
    for (const p of s.plots) {
      const depth = lvl - p.elev;
      if (depth > 0) {
        if (!p.wet) {
          p.wet = true;
          p.floodCount++;
          this.events.emit('flood', { plot: p });
          if (p.owner === 'player' || p.id === 'row3') this.news(`The sea is over the sill at ${p.name}.`, 'tide');
        }
        p.condition = clamp(p.condition - 0.035 * (depth + 0.3) * (s.gov.seawall ? 0.6 : 1), 0.05, 1);
        const store = s.player.store[p.id];
        if (store) for (const g of GOODS) store[g] = Math.floor(store[g] * 0.88);
      } else if (p.wet) {
        p.wet = false;
        if (p.insured && p.owner === 'player' && p.condition < 0.9) {
          const pay = Math.min(s.bank.cash, this.repairCost(p).marks + this.repairCost(p).timber * this.price('exchange', 'timber'));
          s.bank.cash -= pay;
          s.player.cash += pay;
          s.bank.confidence = clamp(s.bank.confidence - pay / 4000, 0, 1);
          this.news(`Flood cover on ${p.name} pays out ${pay.toFixed(0)} marks.`, 'you');
        }
        // Tenants and landlords patch what they can afford once the water leaves.
        if (p.owner !== 'player' && p.condition < 0.8) {
          const w = this.wallet(p.owner);
          const cost = (0.9 - p.condition) * 30;
          if (w.cash > cost + 50 && this.marketBuy('exchange', 'timber', 2, w).qty > 0) {
            w.cash -= cost * 0.5;
            s.markets.exchange.cash += cost * 0.5;
            p.condition = 0.9;
          }
        }
      }
    }
  }

  private bankTick(): void {
    const s = this.s;
    const b = s.bank;
    const ratio = this.reserveRatio();
    const target = clamp(0.1 + 2.0 * ratio - b.writeOffs / 1500, 0, 1);
    b.confidence += (target - b.confidence) * 0.025;
    b.writeOffs *= 0.995;
    if (!b.run && b.confidence < 0.34) {
      b.run = true;
      this.news('There is a queue at the Sluice Bank window. People want coin for their scrip.', 'bank');
      this.events.emit('bankRun', { started: true });
    } else if (b.run && b.confidence > 0.5) {
      b.run = false;
      this.news('The queue at the Bank has gone home. Scrip is passing again.', 'bank');
      this.events.emit('bankRun', { started: false });
    }
    if (b.run) {
      // Holders redeem scrip for coin: a liability is extinguished, a reserve is spent.
      const x = Math.min(b.scripOut * 0.03, b.cash * 0.6);
      b.scripOut -= x;
      b.cash -= x;
      if (!b.failed && b.cash < 60) {
        b.failed = true;
        const p = s.player;
        const lost = p.deposit * 0.5;
        p.deposit -= lost;
        for (const a of s.agents) {
          const cut = a.savings * 0.4;
          a.savings -= cut;
          b.deposits -= cut;
          a.wellbeing *= 0.85;
        }
        this.news(`The Sluice Bank has shut its window. Deposits are cut${lost > 1 ? `; you lose ${lost.toFixed(0)} marks` : ''}.`, 'bank');
      }
    }
    const rateTarget = clamp(0.3 + 0.7 * b.confidence * Math.min(1, ratio / 0.2), 0.2, 1) * (b.failed ? 0.6 : 1);
    b.scripRate += (rateTarget - b.scripRate) * 0.12;
    if (b.failed && b.cash > 600 && b.confidence > 0.45) {
      b.failed = false;
      this.news('The Sluice Bank reopens under the Reeve\'s seal.', 'bank');
    }
  }

  private scheduleAgents(hod: number): void {
    const day = this.day;
    for (const a of this.s.agents) {
      const f = this.firm(a.firm);
      const start = f ? (WORK_START[f.id] ?? 6) : 6;
      let act: Agent['activity'];
      if (a.role === 'Lightkeeper') act = hod >= 15 || hod < 9 ? 'work' : 'sleep';
      else if (hod >= 22 || hod < start - 1) act = 'sleep';
      else if (f && f.alive && hod >= start && hod < start + 11) act = 'work';
      else if (!f && hod >= 9 && hod < 13) act = 'market';
      else if (hod === 17 || (hod === 18 && a.id % 2 === 0)) act = 'market';
      else if (hod >= 19 && a.cash > 20 && (a.trait !== 'frugal' || (day + a.id) % 3 === 0)) act = 'tavern';
      else act = 'home';
      a.activity = act;
      a.dest = act === 'work' && f ? f.site : act === 'market' ? this.s.markets[this.homeMarket(a)].site : act === 'tavern' ? 'tavern' : a.home;
      // Carriers and rakers who cannot cross the causeway wait it out in town.
      if (act === 'work' && f && (f.site === 'saltworks' || f.site === 'mottpans') && !a.home.startsWith('cot') && !this.causewayOpen()) a.dest = 'exchange';
    }
  }

  private payWages(): void {
    const s = this.s;
    for (const f of s.firms) {
      if (!f.alive || !f.workers.length) continue;
      const payer: Wallet = f.id === 'bank' ? s.bank : f.id === 'reeve' ? s.gov : f;
      const wage = f.wage * POLICY_WAGE[f.wagePolicy] * s.priceLevel ** 0.5;
      const bill = wage * f.workers.length;
      const frac = clamp(payer.cash / bill, 0, 1);
      for (const id of f.workers) {
        const a = s.agents[id];
        const gross = wage * frac;
        const tax = gross * s.gov.wageTax;
        payer.cash -= gross;
        if (f.id === 'reeve') s.gov.spendToday += gross;
        a.cash += gross - tax;
        this.govIncome(tax);
        if (frac < 0.95) a.wellbeing *= 0.93;
      }
    }
  }

  private households(): void {
    const s = this.s;
    const fair = s.flags.fair > 0 ? 1.4 : 1;
    const tavern = this.firm('tavern');
    for (const a of s.agents) {
      const mid = this.homeMarket(a);
      if (!a.firm) this.govSpend(5.5 * s.priceLevel, a);
      if (a.cash < 12 && a.savings > 0) {
        const x = Math.min(a.savings, 25, s.bank.cash);
        a.savings -= x;
        s.bank.deposits -= x;
        s.bank.cash -= x;
        a.cash += x;
      }
      let need = 0;
      let got = 0;
      for (const g of GOODS) {
        const n = (NEEDS[g] ?? 0) * (g === 'bread' || g === 'oil' ? fair : 1);
        if (!n) continue;
        const where: MarketId = this.trades(mid, g) && s.markets[mid].stock[g] >= n ? mid : 'exchange';
        const weight = g === 'bread' ? 3 : g === 'fish' || g === 'oil' ? 1.5 : 0.5;
        need += weight;
        got += (weight * this.marketBuy(where, g, n, a).qty) / n;
      }
      a.wellbeing = clamp(lerp(a.wellbeing, got / need, 0.3), 0.05, 1);
      // Rent to whoever holds the deed.
      const home = this.plot(a.home);
      if (home && home.rent > 0) {
        const housemates = s.agents.filter((x) => x.home === a.home).length;
        const due = (home.rent * (0.4 + 0.6 * home.condition) * s.priceLevel ** 0.5) / housemates + a.arrears;
        const pay = Math.min(due, Math.max(0, a.cash - 2));
        a.cash -= pay;
        this.wallet(home.owner).cash += pay;
        a.arrears = Math.min(30, due - pay);
        if (a.arrears > 1) a.wellbeing *= 0.96;
        if (home.owner === 'player' && home.condition < 0.5 && this.rng.chance(0.3)) this.remember(a, 'damp', -2);
      }
      // Discretionary spending: comfortable people drink, and buy glass for their windows.
      if (a.savings > 180 && s.bank.cash > 200) {
        const x = (a.savings - 180) * 0.015;
        a.savings -= x;
        s.bank.deposits -= x;
        s.bank.cash -= x;
        a.cash += x;
      }
      const spare = Math.max(0, a.cash - 32) * 0.09 * fair + (a.activity === 'tavern' ? Math.min(1.4, Math.max(0, a.cash - 10)) : 0);
      if (spare > 0) {
        const toGlass = spare * 0.35;
        const spent = this.marketBuy('exchange', 'glass', toGlass / this.ask('exchange', 'glass'), a).cost;
        const drink = spare - toGlass + (toGlass - spent) * 0.5;
        if (tavern?.alive) {
          a.cash -= drink;
          tavern.cash += drink;
          a.wellbeing = clamp(a.wellbeing + 0.015, 0, 1);
        }
      }
      if (a.cash > 150) {
        const x = Math.min(30, a.cash - 120);
        a.cash -= x;
        a.savings += x;
        s.bank.deposits += x;
        s.bank.cash += x;
      }
    }
  }

  /** The only door to the outside world: coin comes in for glass and salt, goes out for timber. */
  private tradeShip(): void {
    const s = this.s;
    const ex = s.markets.exchange;
    let bought = 0;
    let spent = 0;
    const want = Math.min(36, ex.target.timber * 1.45 - ex.stock.timber);
    if (want > 0) {
      const pay = Math.min(want * 7.4, ex.cash * 0.4);
      ex.cash -= pay;
      ex.stock.timber += pay / 7.4;
    }
    const caps: [Good, number, number][] = [['glass', 42, 12], ['salt', 9, 30]];
    for (const [g, foreign, max] of caps) {
      let n = 0;
      while (n < max && ex.stock[g] > 0.4 * ex.target[g] && this.price('exchange', g) * (1 + ex.spread) < foreign) {
        const unit = this.price('exchange', g) * (1 + ex.spread);
        ex.cash += unit;
        ex.stock[g]--;
        spent += unit;
        n++;
      }
      bought += n;
    }
    this.news(bought > 4
      ? `A trade ship clears the Weir: timber landed, ${spent.toFixed(0)} marks of glass and salt taken aboard.`
      : 'A trade ship lands timber but finds Shelf prices too dear and sails half empty.', 'market');
  }

  // ───────────────────────── the daily close ─────────────────────────

  private dailyClose(): void {
    const s = this.s;
    const b = s.bank;
    const day = this.day;

    for (const f of s.firms) {
      if (!f.alive) continue;
      // Ground rent, then the day's profit and what follows from it.
      const prem = this.plot(f.site);
      if (prem && prem.rent > 0 && f.id !== 'bank' && f.id !== 'reeve') {
        const r = Math.min(f.cash, prem.rent * s.priceLevel ** 0.5);
        f.cash -= r;
        const w = this.wallet(prem.owner);
        w.cash += r;
        if (prem.owner === 'reeve') s.gov.revToday += r;
      }
      if (f.id === 'tavern') for (const g of GOODS) f.inv[g] = 0;
      if (f.loan > 0) {
        const interest = Math.min(f.cash, (f.loan * b.rate) / 7);
        f.cash -= interest;
        b.cash += interest;
      }
      f.profitToday = f.cash - f.dayStartCash;
      f.profitAvg = lerp(f.profitAvg, f.profitToday, 0.25);
      f.lossDays = f.profitToday < -1 ? f.lossDays + 1 : Math.max(0, f.lossDays - 1);
      if (f.id === 'bank' || f.id === 'reeve') {
        f.outToday = 0;
        continue;
      }
      const bill = f.wage * Math.max(1, f.workers.length);
      // Credit: the bank lends by writing scrip into existence.
      if (f.cash < bill && f.loan < 420 && !b.run && !b.failed) {
        f.loan += 70;
        f.cash += 70;
        b.scripOut += 70;
      } else if (f.loan > 0 && (f.cash > bill * 5 || b.failed)) {
        const pay = Math.min(f.loan, b.failed ? f.cash * 0.2 : 40);
        f.loan -= pay;
        f.cash -= pay;
        b.scripOut = Math.max(0, b.scripOut - pay);
      }
      if (f.profitToday > 0 && f.cash > bill * 3.5) {
        const div = Math.min(f.profitToday * 0.5, f.cash - bill * 3.5);
        for (const [k, n] of Object.entries(f.shares)) this.wallet(k).cash += (div * n) / 100;
        f.cash -= div;
      }
      // A house sitting on idle coin pays it out to its owners.
      if (f.cash > bill * 9) {
        const extra = (f.cash - bill * 9) * 0.12;
        for (const [k, n] of Object.entries(f.shares)) this.wallet(k).cash += (extra * n) / 100;
        f.cash -= extra;
      }
      // Hiring, firing, and wages.
      const idle = this.unemployed();
      if (f.lossDays >= 4 && f.profitAvg < -f.wage * 0.4 && f.cash < bill * 6 && f.workers.length > 1) {
        const out = s.agents[f.workers.pop()!];
        out.firm = null;
        out.wellbeing *= 0.8;
        f.lossDays = 1;
        this.news(`${f.name} lets ${out.name} go.`, 'people');
      } else if (f.profitAvg > f.wage * 0.7 && f.workers.length < f.maxWorkers && idle.length) {
        const hire = idle.sort((x, y) => y.wellbeing - x.wellbeing)[0];
        hire.firm = f.id;
        f.workers.push(hire.id);
        this.news(`${hire.name} takes a place at ${f.name}.`, 'people');
      } else if (f.profitAvg > f.wage * 2 && f.workers.length < f.maxWorkers && !idle.length) {
        // Nobody idle: a thriving house bids a hand away from the one doing worst.
        const donor = s.firms
          .filter((x) => x.alive && x !== f && x.out && x.workers.length > 1 && x.profitAvg < f.profitAvg * 0.25)
          .sort((x, y) => x.profitAvg / x.workers.length - y.profitAvg / y.workers.length)[0];
        if (donor) {
          const mover = s.agents[donor.workers.pop()!];
          mover.firm = f.id;
          f.workers.push(mover.id);
          f.wage *= 1.03;
          this.news(`${mover.name} leaves ${donor.name} for better pay at ${f.name}.`, 'people');
        }
      } else if (f.profitAvg > bill * 0.3) f.wage *= 1.012;
      else if (f.lossDays >= 2 && f.wage > 7.5) f.wage *= 0.988;
      if (f.lossDays >= 7 && f.loan >= 420 && f.cash < bill) this.bankrupt(f);
      f.dayStartCash = f.cash;
      f.outToday = 0;
    }

    // The bank: rate policy and the cost of deposits.
    const ratio = this.reserveRatio();
    b.rate = clamp(lerp(b.rate, 0.06 + 0.5 * (0.4 - ratio) + (b.run ? 0.12 : 0), 0.35), 0.02, 0.4);
    // Reserves beyond what prudence asks are paid out to the Bank's owners: it runs as thin as it dares.
    const liabilities = b.scripOut + b.deposits + s.player.deposit;
    if (!b.run && !b.failed && b.cash > liabilities * 0.38) {
      const div = (b.cash - liabilities * 0.38) * 0.25;
      const bf = this.firm('bank')!;
      for (const [k, n] of Object.entries(bf.shares)) this.wallet(k).cash += (div * n) / 100;
      b.cash -= div;
    }
    for (const a of s.agents) {
      const i = Math.min(b.cash, (a.savings * b.rate * 0.35) / 7);
      a.savings += i;
      b.deposits += i;
    }

    // Dealers keep a working float; the rest is market dues to the Hall and a common dividend to every household.
    for (const m of Object.values(s.markets)) {
      const surplus = m.cash - m.float * s.priceLevel;
      if (surplus <= 0) continue;
      m.cash -= surplus;
      if (m.tithed) {
        this.govIncome(surplus * 0.4);
        for (const a of s.agents) a.cash += (surplus * 0.6) / s.agents.length;
      } else this.firm('undertow')!.cash += surplus;
    }

    this.govClose();
    this.playerClose();

    // Gossip: what your friends think of someone leaks into what you think.
    for (const a of s.agents) {
      const circle = [...a.friends, ...a.kin];
      if (!circle.length) continue;
      const avg = circle.reduce((x, id) => x + s.agents[id].opinion, 0) / circle.length;
      a.opinion += (avg - a.opinion) * 0.1;
    }

    // Events of the day.
    if (this.rng.chance(0.1)) {
      s.markets.quay.stock.fish += 34;
      this.news('A shoal runs into the bay. The Quay is knee-deep in fish.', 'market');
    }
    const combine = this.firm('combine');
    if (combine?.alive && !s.flags.strike && this.morale(combine) < 0.82 && this.rng.chance(0.35)) {
      s.flags.strike = 30;
      this.news("The Rakers' Combine downs rakes. No salt from the common pans until tomorrow night.", 'people');
    }
    if ((day - 3) % 7 === 0) {
      s.flags.fair = 24;
      this.news('Springtide Fair: lamps on every boardwalk, and nobody is counting loaves.', 'people');
    }
    this.refreshContracts();

    const m = this.moneySupply();
    s.priceLevel += (Math.pow(m / s.money0, 0.5) - s.priceLevel) * 0.15;
    s.stats.push({
      day, cpi: this.cpi(), money: m, unemployment: this.unemployed().length / s.agents.length, gini: this.gini(),
      scripRate: b.scripRate, rate: b.rate, paperRate: this.paperRate(), netWorth: this.playerNetWorth(),
    });
    if (s.stats.length > 60) s.stats.shift();
    this.events.emit('day', { day });
  }

  private bankrupt(f: Firm): void {
    const s = this.s;
    f.alive = false;
    for (const id of f.workers) {
      s.agents[id].firm = null;
      s.agents[id].wellbeing *= 0.75;
    }
    f.workers = [];
    s.bank.writeOffs += f.loan;
    s.bank.scripOut = Math.max(0, s.bank.scripOut - f.loan * 0.3);
    f.loan = 0;
    f.shares = { bank: 100 };
    if (s.player.shares[f.id]) delete s.player.shares[f.id];
    this.news(`${f.name} is bankrupt. The Bank holds what is left.`, 'market');
    this.events.emit('bankrupt', { firm: f });
  }

  private govClose(): void {
    const s = this.s;
    const g = s.gov;
    const b = s.bank;
    // Property tax from every deed that is not the Reeve's own.
    for (const p of s.plots) {
      if (p.owner === 'reeve') continue;
      const w = this.wallet(p.owner);
      const tax = Math.min(Math.max(0, w.cash), this.plotValue(p) * g.propTax);
      w.cash -= tax;
      this.govIncome(tax);
    }
    // The sea wall is kept by paid labour and bought timber, when the Hall can afford it.
    g.seawall = g.cash > 60;
    if (g.seawall) {
      this.govSpend(9 * s.priceLevel, s.markets.exchange);
      const carriers = this.firm('carriers');
      if (carriers?.alive) this.govSpend(6 * s.priceLevel, carriers);
    }
    if (g.cash < 40 && !b.failed) {
      g.cash += 90;
      g.debt += 90;
      b.govDebt += 90;
      b.scripOut += 90;
      g.tithe = Math.min(0.09, g.tithe + 0.005);
      this.news(`The Reeve borrows from the Bank and raises the tithe to ${(g.tithe * 100).toFixed(1)}%.`, 'reeve');
    } else if (g.cash > 450) {
      if (g.debt > 0) {
        const pay = Math.min(g.debt, 90);
        g.cash -= pay;
        g.debt -= pay;
        b.govDebt -= pay;
        b.scripOut = Math.max(0, b.scripOut - pay);
      } else if (g.tithe > 0.025) {
        g.tithe -= 0.005;
        this.news(`The Hall is flush. The tithe eases to ${(g.tithe * 100).toFixed(1)}%.`, 'reeve');
      }
    }
    // A flush Hall spends: mending the worst-kept houses and paying a tide-dividend to every household.
    if (g.cash > 600 && g.debt <= 0) {
      const budget = (g.cash - 600) * 0.1;
      const worst = s.plots.filter((p) => p.owner !== 'player' && !p.wet).sort((x, y) => x.condition - y.condition)[0];
      if (worst && worst.condition < 0.85) {
        worst.condition = Math.min(1, worst.condition + 0.2);
        this.govSpend(budget * 0.4, this.firm('carriers')?.alive ? this.firm('carriers')! : s.markets.exchange);
      }
      const each = (budget * 0.6) / s.agents.length;
      for (const a of s.agents) this.govSpend(each, a);
    }
    if (g.debt > 0) {
      const i = Math.min(g.cash, (g.debt * b.rate) / 7);
      g.cash -= i;
      b.cash += i;
    }
    g.lastRev = g.revToday;
    g.lastSpend = g.spendToday;
    g.revToday = 0;
    g.spendToday = 0;
  }

  // ───────────────────────── the player's books ─────────────────────────

  paperOutstanding(): number {
    return this.s.player.paper.reduce((x, p) => x + p.amount, 0);
  }
  liquid(): number {
    const p = this.s.player;
    return p.cash + p.deposit * 0.9 + p.scrip * this.s.bank.scripRate;
  }
  /** What a mark of your name is worth: trust, discounted by how thinly your notes are covered. */
  paperRate(): number {
    const out = this.paperOutstanding();
    const cover = clamp((this.liquid() * 1.5) / (out + 1), 0.4, 1);
    return clamp(this.s.player.paperConf * cover + (this.s.flags.weirHeld ? 0.25 : 0), 0.05, 1);
  }
  paperLimit(): number {
    return Math.max(0, 30 + 420 * this.s.player.paperConf - this.paperOutstanding());
  }
  invCount(): number {
    return GOODS.reduce((x, g) => x + this.s.player.inv[g], 0);
  }
  debtTotal(): number {
    return this.s.player.loans.reduce((x, l) => x + l.principal, 0);
  }
  creditLimit(): number {
    const p = this.s.player;
    let c = 60 + p.standing.bank * 2.5 + p.deposit * 0.8;
    for (const pl of this.s.plots) if (pl.owner === 'player') c += this.plotValue(pl) * 0.55;
    for (const [fid, n] of Object.entries(p.shares)) c += n * this.sharePrice(this.firm(fid)!) * 0.4;
    return Math.max(0, c - this.debtTotal());
  }
  /** `id` names the line for the interface (it translates `ledger.lines.<id>`); `label` is the English text. */
  playerAssets(): { id: string; label: string; value: number }[] {
    const s = this.s;
    const p = s.player;
    const out = [
      { id: 'coin', label: 'Coin', value: p.cash },
      { id: 'scrip', label: 'Sluice scrip', value: p.scrip * s.bank.scripRate },
      { id: 'deposit', label: 'On deposit', value: p.deposit },
    ];
    let cargo = 0;
    for (const g of GOODS) {
      let n = p.inv[g];
      for (const st of Object.values(p.store)) n += st[g];
      cargo += n * this.bid('exchange', g);
    }
    out.push({ id: 'goods', label: 'Goods', value: cargo });
    out.push({ id: 'deeds', label: 'Deeds', value: s.plots.filter((x) => x.owner === 'player').reduce((x, pl) => x + this.plotValue(pl), 0) });
    out.push({ id: 'shares', label: 'Shares', value: Object.entries(p.shares).reduce((x, [fid, n]) => x + n * this.sharePrice(this.firm(fid)!), 0) });
    out.push({ id: 'owedToYou', label: 'Owed to you', value: p.npcLoans.reduce((x, l) => x + l.owed, 0) });
    return out;
  }
  playerLiabilities(): { id: string; label: string; value: number }[] {
    const p = this.s.player;
    return [
      { id: 'bankLoans', label: 'Bank loans (scrip)', value: this.debtTotal() * this.s.bank.scripRate },
      { id: 'notesOut', label: 'Your notes outstanding', value: this.paperOutstanding() },
      { id: 'lien', label: 'Lien on the Vask house', value: p.lien },
    ];
  }
  playerNetWorth(): number {
    return this.playerAssets().reduce((x, a) => x + a.value, 0) - this.playerLiabilities().reduce((x, a) => x + a.value, 0);
  }

  private playerClose(): void {
    const s = this.s;
    const p = s.player;
    const b = s.bank;
    for (const l of p.loans) {
      l.principal *= 1 + l.rate / 7;
      if (s.t > l.due) {
        // Past due: the bank helps itself, then adds a penalty to what remains.
        const take = Math.min(l.principal, p.scrip);
        p.scrip -= take;
        l.principal -= take;
        b.scripOut = Math.max(0, b.scripOut - take);
        if (l.principal > 0.5) {
          const coin = Math.min(l.principal * b.scripRate, p.cash + p.deposit);
          const fromDep = Math.min(coin, p.deposit);
          p.deposit -= fromDep;
          p.cash -= coin - fromDep;
          b.cash += coin - fromDep;
          l.principal -= coin / Math.max(0.2, b.scripRate);
        }
        if (l.principal > 0.5) {
          l.principal *= 1.05;
          l.due += 24;
          p.standing.bank = clamp(p.standing.bank - 6, -100, 100);
          this.news('A loan of yours is past due. The Bank adds its penalty and makes a note of you.', 'you');
        }
      }
    }
    p.loans = p.loans.filter((l) => l.principal > 0.5);
    if (p.deposit > 0 && !b.failed) {
      const i = Math.min(b.cash, (p.deposit * b.rate * 0.35) / 7);
      p.deposit += i;
    }
    // Your own notes come home.
    for (const n of p.paper) {
      if (s.t < n.due) continue;
      if (p.cash >= n.amount) {
        p.cash -= n.amount;
        this.wallet(n.holder).cash += n.amount;
        p.paperConf = clamp(p.paperConf + 0.025 + n.amount / 2500, 0, 1);
        if (n.holder.startsWith('a')) this.remember(s.agents[Number(n.holder.slice(1))], 'honoured', 8);
        this.events.emit('paperDue', { paper: n, paid: true });
        n.amount = 0;
      } else {
        if (!n.defaulted) {
          p.paperConf = clamp(p.paperConf - 0.12, 0.02, 1);
          if (n.holder.startsWith('a')) this.remember(s.agents[Number(n.holder.slice(1))], 'dishonoured', -28);
          else for (const a of s.agents) if (this.rng.chance(0.3)) a.opinion = clamp(a.opinion - 5, -100, 100);
          this.news('A note with your name on it was presented and not paid. People will hear.', 'you');
        }
        n.defaulted = true;
        n.amount *= 1.04;
        this.events.emit('paperDue', { paper: n, paid: false });
      }
    }
    p.paper = p.paper.filter((n) => n.amount > 0.01);
    // People who borrowed from you.
    for (const l of p.npcLoans) {
      if (s.t < l.due) continue;
      const a = s.agents[l.agent];
      const pay = Math.min(l.owed, Math.max(0, a.cash - 6));
      a.cash -= pay;
      p.cash += pay;
      l.owed -= pay;
      if (l.owed > 0.5) {
        l.due += 48;
        this.news(`${a.name} could only pay ${pay.toFixed(0)} of what they owe you, and asks for two more days.`, 'you');
      } else {
        this.remember(a, 'repaid', 6);
        this.news(`${a.name} has paid you back in full.`, 'you');
      }
    }
    p.npcLoans = p.npcLoans.filter((l) => l.owed > 0.5);
    for (const pl of s.plots) {
      if (pl.owner !== 'player' || !pl.insured) continue;
      const prem = this.premium(pl);
      if (p.cash >= prem) {
        p.cash -= prem;
        b.cash += prem;
      } else {
        pl.insured = false;
        this.news(`Flood cover on ${pl.name} lapses: the premium went unpaid.`, 'you');
      }
    }
    if (p.lien > 0 && s.t > p.lienDue && !s.flags.lienForeclosed) {
      s.flags.lienForeclosed = 1;
      const home = this.plot('vask')!;
      home.owner = 'bank';
      home.rent = 4.2;
      this.news('The lien has fallen due unpaid. The Vask house is the Bank\'s now, and you are its tenant.', 'you');
    }
    if (s.flags.lienForeclosed && this.plot('vask')!.owner === 'bank') {
      const rent = Math.min(p.cash, 4.2);
      p.cash -= rent;
      b.cash += rent;
    }
    if (s.flags.weirHeld) p.cash += 14;
  }

  private refreshContracts(): void {
    const s = this.s;
    for (const c of s.contracts) {
      if (s.t > c.deadline && c.taken) {
        this.remember(s.agents[c.agent], 'let down', -10);
        this.news(`You missed the delivery for ${s.agents[c.agent].name}.`, 'you');
      }
    }
    s.contracts = s.contracts.filter((c) => s.t <= c.deadline);
    let guard = 0;
    while (s.contracts.length < 3 && guard++ < 10) {
      const a = this.rng.pick(s.agents);
      const f = this.firm(a.firm);
      if (!f || !f.alive || f.id === 'bank' || s.contracts.some((c) => c.agent === a.id)) continue;
      const good = this.rng.pick<Good>(['timber', 'oil', 'bread', 'salt', 'fish', 'kelp']);
      const qty = this.rng.int(3, 7);
      const pay = Math.round(qty * this.price('exchange', good) * 1.55 + 8);
      s.contracts.push({ id: s.player.nextId++, agent: a.id, good, qty, site: f.site, deadline: s.t + this.rng.int(22, 44), pay, taken: false });
    }
  }
}
