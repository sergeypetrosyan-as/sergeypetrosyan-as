import { clamp } from '../core/util.ts';
import { GOOD_INFO, zeroGoods } from './data.ts';
import type { Sim } from './sim.ts';
import { GOODS } from './types.ts';
import type { Faction, Good, MarketId, PayMethod, Result } from './types.ts';

/**
 * Everything the player can do to the economy. Each action validates, moves real balances
 * between real wallets, and returns a human-readable result for the interface.
 */

const ok = (msg: string, value?: number): Result => ({ ok: true, msg, value });
const no = (msg: string): Result => ({ ok: false, msg });

export function addStanding(sim: Sim, f: Faction, v: number): void {
  const st = sim.s.player.standing;
  st[f] = clamp(st[f] + v, -100, 100);
}

/** Quote for buying `qty` with a given tender, without executing. */
export function quoteBuy(sim: Sim, mid: MarketId, g: Good, qty: number, pay: PayMethod): number {
  const m = sim.s.markets[mid];
  const stock = m.stock[g];
  let cost = 0;
  for (let i = 0; i < qty && m.stock[g] >= 1; i++) {
    cost += sim.ask(mid, g);
    m.stock[g]--;
  }
  m.stock[g] = stock;
  return pay === 'scrip' ? cost / sim.s.bank.scripRate : pay === 'paper' ? cost / sim.paperRate() : cost;
}

export function buy(sim: Sim, mid: MarketId, g: Good, qty: number, pay: PayMethod): Result {
  const s = sim.s;
  const p = s.player;
  const m = s.markets[mid];
  if (!sim.trades(mid, g)) return no(`${m.name} does not deal in ${GOOD_INFO[g].name.toLowerCase()}.`);
  qty = Math.min(qty, Math.floor(m.stock[g]), p.cap - sim.invCount());
  if (qty <= 0) return no(sim.invCount() >= p.cap ? 'Your satchel is full.' : 'Nothing left on the boards.');
  if (pay === 'coin') {
    const r = sim.marketBuy(mid, g, qty, p);
    if (r.qty <= 0) return no('Not enough coin.');
    p.inv[g] += r.qty;
    return ok(`Bought ${r.qty} ${GOOD_INFO[g].unit}${r.qty > 1 ? 's' : ''} for ${r.cost.toFixed(1)} marks.`, r.cost);
  }
  // Scrip and paper are tendered at their going rate; the dealer is paid through a proxy purse.
  const rate = pay === 'scrip' ? s.bank.scripRate : sim.paperRate();
  const have = pay === 'scrip' ? p.scrip : sim.paperLimit();
  const purse = { cash: have * rate };
  const start = purse.cash;
  const r = sim.marketBuy(mid, g, qty, purse);
  if (r.qty <= 0) return no(pay === 'scrip' ? 'Not enough scrip at today\'s rate.' : 'The dealer will not take that much of your paper.');
  const nominal = (start - purse.cash) / rate;
  p.inv[g] += r.qty;
  if (pay === 'scrip') {
    p.scrip -= nominal;
    return ok(`Bought ${r.qty} for ${nominal.toFixed(1)} scrip (worth ${(nominal * rate).toFixed(1)}).`, r.cost);
  }
  // Paper: the dealer has not actually been paid yet. Reverse the coin and write a note instead.
  // The tithe was owed in coin on the spot, so the dealer is out of pocket for that too.
  m.cash -= r.cost;
  p.paper.push({ id: p.nextId++, holder: mid, amount: nominal, due: s.t + 72, defaulted: false });
  return ok(`Bought ${r.qty} against a note for ${nominal.toFixed(1)} marks, due in three days.`, r.cost);
}

export function sell(sim: Sim, mid: MarketId, g: Good, qty: number): Result {
  const p = sim.s.player;
  const m = sim.s.markets[mid];
  if (!sim.trades(mid, g)) return no(`${m.name} does not deal in ${GOOD_INFO[g].name.toLowerCase()}.`);
  qty = Math.min(qty, p.inv[g]);
  if (qty <= 0) return no('You have none to sell.');
  const r = sim.marketSell(mid, g, qty, p);
  if (r.qty <= 0) return no('The dealer is out of coin.');
  p.inv[g] -= r.qty;
  p.tradeProfit += r.revenue;
  if (mid === 'yard') addStanding(sim, 'combine', 0.3);
  if (mid === 'hulk') {
    addStanding(sim, 'undertow', 0.6);
    addStanding(sim, 'reeve', -0.3);
  }
  return ok(`Sold ${r.qty} for ${r.revenue.toFixed(1)} marks.`, r.revenue);
}

/** Add harvested goods (raked, cut or salvaged by hand) to the satchel. */
export function harvest(sim: Sim, g: Good, qty: number): Result {
  const p = sim.s.player;
  const n = Math.min(qty, p.cap - sim.invCount());
  if (n <= 0) return no('Your satchel is full.');
  p.inv[g] += n;
  p.harvested += n;
  return ok(`+${n} ${GOOD_INFO[g].name.toLowerCase()}`, n);
}

// ───────────────────────── the bank ─────────────────────────

export function loanRate(sim: Sim): number {
  return clamp(sim.s.bank.rate + 0.03 - sim.s.player.standing.bank / 1500, 0.02, 0.5);
}

export function borrow(sim: Sim, amount: number, days: number): Result {
  const s = sim.s;
  const b = s.bank;
  if (b.run || b.failed) return no('The Bank is not lending while there is a queue at the window.');
  if (amount > sim.creditLimit() + 0.01) return no(`The Bank will advance you ${sim.creditLimit().toFixed(0)} at most.`);
  if (amount < 5) return no('Too small to be worth the ink.');
  const p = s.player;
  p.loans.push({ id: p.nextId++, principal: amount, rate: loanRate(sim), due: s.t + days * 24 });
  p.scrip += amount;
  b.scripOut += amount;
  return ok(`The clerk counts out ${amount.toFixed(0)} in Sluice scrip, due in ${days} days.`);
}

export function repay(sim: Sim, loanId: number, amount: number): Result {
  const p = sim.s.player;
  const l = p.loans.find((x) => x.id === loanId);
  if (!l) return no('No such loan.');
  const x = Math.min(amount, l.principal, p.scrip);
  if (x <= 0) return no('Loans are repaid in scrip. Buy some at the window first.');
  p.scrip -= x;
  l.principal -= x;
  sim.s.bank.scripOut = Math.max(0, sim.s.bank.scripOut - x);
  if (l.principal < 0.5) {
    p.loans = p.loans.filter((y) => y !== l);
    addStanding(sim, 'bank', 4);
    return ok('Loan cleared. The clerk strikes your name from the page.');
  }
  return ok(`Repaid ${x.toFixed(1)} scrip.`);
}

/** Convert between coin and scrip at the window. Selling scrip drains the bank's reserves. */
export function exchangeScrip(sim: Sim, toCoin: boolean, amount: number): Result {
  const p = sim.s.player;
  const b = sim.s.bank;
  const rate = b.scripRate;
  if (toCoin) {
    const x = Math.min(amount, p.scrip);
    if (x <= 0) return no('You hold no scrip.');
    const coin = x * rate * 0.99;
    if (b.cash < coin || b.failed) {
      b.confidence = clamp(b.confidence - 0.03, 0, 1);
      return no('"The window is shut for today." Word of that will travel.');
    }
    p.scrip -= x;
    p.cash += coin;
    b.cash -= coin;
    b.scripOut = Math.max(0, b.scripOut - x);
    return ok(`${x.toFixed(0)} scrip → ${coin.toFixed(1)} marks.`);
  }
  const coin = Math.min(amount, p.cash);
  if (coin <= 0) return no('You have no coin.');
  const scrip = (coin / rate) * 0.99;
  p.cash -= coin;
  p.scrip += scrip;
  b.cash += coin;
  b.scripOut += scrip;
  return ok(`${coin.toFixed(0)} marks → ${scrip.toFixed(1)} scrip.`);
}

export function deposit(sim: Sim, amount: number): Result {
  const p = sim.s.player;
  const x = Math.min(amount, p.cash);
  if (x <= 0) return no('You have no coin to deposit.');
  if (sim.s.bank.failed) return no('The window is shut.');
  p.cash -= x;
  p.deposit += x;
  sim.s.bank.cash += x;
  return ok(`Deposited ${x.toFixed(0)} marks.`);
}

export function withdraw(sim: Sim, amount: number): Result {
  const p = sim.s.player;
  const b = sim.s.bank;
  const x = Math.min(amount, p.deposit);
  if (x <= 0) return no('Nothing on deposit.');
  if (b.cash < x || b.failed) return no('The Bank cannot pay you out today.');
  p.deposit -= x;
  p.cash += x;
  b.cash -= x;
  return ok(`Withdrew ${x.toFixed(0)} marks.`);
}

export function payLien(sim: Sim): Result {
  const p = sim.s.player;
  if (p.lien <= 0) return no('The lien is already cleared.');
  if (p.cash < p.lien) return no(`You need ${p.lien.toFixed(0)} marks in coin. The Bank does not take its own scrip for this.`);
  p.cash -= p.lien;
  sim.s.bank.cash += p.lien;
  p.lien = 0;
  const home = sim.plot('vask')!;
  home.owner = 'player';
  home.rent = 0;
  addStanding(sim, 'bank', 10);
  sim.news('The lien on the Vask house is paid in full. The deed is yours, clean.', 'you');
  return ok('The lien is cleared.');
}

// ───────────────────────── shares & deeds ─────────────────────────

export function buyShares(sim: Sim, fid: string, n: number): Result {
  const f = sim.firm(fid);
  const p = sim.s.player;
  if (!f) return no('No such house.');
  const src = (f.shares.public ?? 0) >= n ? 'public' : (f.shares.bank ?? 0) >= n ? 'bank' : null;
  if (!src) return no('Nobody is selling that many.');
  const cost = n * sim.sharePrice(f) * 1.04;
  if (p.cash < cost) return no(`You need ${cost.toFixed(0)} marks.`);
  p.cash -= cost;
  sim.wallet(src).cash += cost;
  f.shares[src] -= n;
  p.shares[fid] = (p.shares[fid] ?? 0) + n;
  f.shares.player = p.shares[fid];
  if (f.faction) addStanding(sim, f.faction, 1);
  return ok(`You now hold ${p.shares[fid]}% of ${f.name}.`);
}

export function sellShares(sim: Sim, fid: string, n: number): Result {
  const f = sim.firm(fid);
  const p = sim.s.player;
  if (!f || (p.shares[fid] ?? 0) < n) return no('You do not hold that many.');
  const value = n * sim.sharePrice(f) * 0.96;
  const buyer = sim.s.markets.exchange;
  if (buyer.cash < value) return no('No buyers on the floor today.');
  buyer.cash -= value;
  p.cash += value;
  p.shares[fid] -= n;
  f.shares.player = p.shares[fid];
  f.shares.public = (f.shares.public ?? 0) + n;
  if (!p.shares[fid]) {
    delete p.shares[fid];
    delete f.shares.player;
  }
  return ok(`Sold ${n}% for ${value.toFixed(0)} marks.`);
}

export function setWagePolicy(sim: Sim, fid: string, policy: number): Result {
  const f = sim.firm(fid);
  if (!f || (sim.s.player.shares[fid] ?? 0) <= 50) return no('You need a majority to set the wage.');
  const delta = policy - f.wagePolicy;
  f.wagePolicy = policy;
  for (const id of f.workers) sim.remember(sim.s.agents[id], delta > 0 ? 'raised wages' : 'cut wages', delta * 12);
  if (f.faction === 'combine') addStanding(sim, 'combine', delta * 8);
  return ok(`${f.name} now pays ${['lean', 'fair', 'generous'][policy]} wages.`);
}

export function recapitalise(sim: Sim, fid: string): Result {
  const f = sim.firm(fid);
  const p = sim.s.player;
  if (!f || f.alive) return no('That house is still trading.');
  const cost = 240 * sim.s.priceLevel;
  if (p.cash < cost) return no(`Reopening ${f.name} takes ${cost.toFixed(0)} marks of working capital.`);
  p.cash -= cost;
  sim.s.bank.cash += 60;
  f.cash = cost - 60;
  f.dayStartCash = f.cash;
  f.alive = true;
  f.lossDays = 0;
  f.profitAvg = 0;
  f.shares = { player: 70, bank: 30 };
  p.shares[fid] = 70;
  for (const a of sim.unemployed().slice(0, Math.max(2, f.maxWorkers - 2))) {
    a.firm = f.id;
    f.workers.push(a.id);
    sim.remember(a, 'gave work', 18);
  }
  sim.news(`${f.name} reopens under new ownership: yours.`, 'you');
  return ok(`You own 70% of ${f.name}.`);
}

export function plotPrice(sim: Sim, pid: string): number {
  const p = sim.plot(pid)!;
  return sim.plotValue(p) * (p.owner === 'bank' || p.owner === 'reeve' ? 1.08 : 1.35);
}

export function buyPlot(sim: Sim, pid: string): Result {
  const pl = sim.plot(pid);
  const p = sim.s.player;
  if (!pl || pl.owner === 'player') return no('Not for sale.');
  if (['bank', 'reevehall', 'manor', 'light', 'hulk'].includes(pl.id)) return no('That is not for sale at any price you can name.');
  const price = plotPrice(sim, pid);
  if (p.cash < price) return no(`The deed costs ${price.toFixed(0)} marks in coin.`);
  p.cash -= price;
  sim.wallet(pl.owner).cash += price;
  if (pl.owner.startsWith('a')) sim.remember(sim.s.agents[Number(pl.owner.slice(1))], 'bought deed', 3);
  pl.owner = 'player';
  if (pl.storage) p.store[pl.id] = zeroGoods();
  sim.news(`You hold the deed to ${pl.name}.`, 'you');
  return ok(`Deed signed: ${pl.name}.`);
}

export function sellPlot(sim: Sim, pid: string): Result {
  const pl = sim.plot(pid);
  const p = sim.s.player;
  const b = sim.s.bank;
  if (!pl || pl.owner !== 'player') return no('That deed is not yours.');
  if (pl.id === 'vask' && p.lien > 0) return no('The Bank holds a lien on this house. Clear it first.');
  const price = sim.plotValue(pl) * 0.9;
  if (b.cash < price + 200 || b.failed) return no('The Bank is not buying property today.');
  b.cash -= price;
  p.cash += price;
  pl.owner = 'bank';
  pl.insured = false;
  const st = p.store[pl.id];
  if (st) {
    for (const g of GOODS) p.inv[g] += st[g];
    delete p.store[pl.id];
  }
  return ok(`Sold ${pl.name} to the Bank for ${price.toFixed(0)} marks.`);
}

export function repair(sim: Sim, pid: string): Result {
  const pl = sim.plot(pid);
  const p = sim.s.player;
  if (!pl || pl.owner !== 'player') return no('That deed is not yours.');
  if (pl.condition > 0.97) return no('Sound as the day it was raised.');
  if (pl.wet) return no('Wait for the water to leave.');
  const c = sim.repairCost(pl);
  if (p.inv.timber < c.timber) return no(`Repairs need ${c.timber} baulks of timber in your satchel.`);
  if (p.cash < c.marks) return no(`Labour will cost ${c.marks} marks.`);
  p.inv.timber -= c.timber;
  p.cash -= c.marks;
  const carriers = sim.firm('carriers');
  (carriers?.alive ? carriers : sim.s.markets.exchange).cash += c.marks;
  pl.condition = 1;
  for (const a of sim.s.agents) if (a.home === pl.id) sim.remember(a, 'mended roof', 9);
  return ok(`${pl.name} is sound again.`);
}

export function setInsured(sim: Sim, pid: string, on: boolean): Result {
  const pl = sim.plot(pid);
  if (!pl || pl.owner !== 'player') return no('That deed is not yours.');
  if (on && pl.wet) return no('The Bank does not insure a house that is already under water.');
  if (on && sim.s.bank.failed) return no('The Bank is writing no cover.');
  pl.insured = on;
  return ok(on ? `Flood cover written: ${sim.premium(pl).toFixed(1)} marks a day at present odds.` : 'Cover cancelled.');
}

export function setRent(sim: Sim, pid: string, rent: number): Result {
  const pl = sim.plot(pid);
  if (!pl || pl.owner !== 'player' || pl.kind === 'store') return no('You cannot set rent there.');
  const delta = rent - pl.rent;
  pl.rent = clamp(rent, 0, 12);
  for (const a of sim.s.agents) if (a.home === pl.id) sim.remember(a, delta > 0 ? 'raised rent' : 'eased rent', -delta * 6);
  return ok(`Rent at ${pl.name} is now ${pl.rent.toFixed(1)} a day.`);
}

export function storeMove(sim: Sim, pid: string, g: Good, qty: number): Result {
  const p = sim.s.player;
  const st = p.store[pid];
  const pl = sim.plot(pid);
  if (!st || !pl) return no('You have no store there.');
  if (qty > 0) {
    const used = GOODS.reduce((x, k) => x + st[k], 0);
    const n = Math.min(qty, p.inv[g], pl.storage - used);
    if (n <= 0) return no('Nothing to put in, or the loft is full.');
    p.inv[g] -= n;
    st[g] += n;
    return ok(`Stored ${n}.`);
  }
  const n = Math.min(-qty, st[g], p.cap - sim.invCount());
  if (n <= 0) return no('Nothing to take, or your satchel is full.');
  st[g] -= n;
  p.inv[g] += n;
  return ok(`Took ${n}.`);
}

// ───────────────────────── people ─────────────────────────

/** Redeem one of your mother's dead notes at face value. Costs coin; buys back the name. */
export function redeemOldNote(sim: Sim, agentId: number): Result {
  const a = sim.s.agents[agentId];
  const p = sim.s.player;
  if (!a.oldNote) return no('They hold no Vask paper.');
  if (p.cash < a.oldNote) return no(`The note is for ${a.oldNote} marks. You do not have it.`);
  p.cash -= a.oldNote;
  a.cash += a.oldNote;
  p.paperConf = clamp(p.paperConf + 0.07, 0, 1);
  sim.remember(a, 'honoured old note', 30);
  for (const id of [...a.friends, ...a.kin]) sim.remember(sim.s.agents[id], 'heard well of you', 6);
  sim.news(`You honoured a dead Vask note held by ${a.name}. People are talking about it.`, 'you');
  a.oldNote = 0;
  sim.s.flags.oldNotesPaid = (sim.s.flags.oldNotesPaid ?? 0) + 1;
  return ok('The note is paid. They fold it once and hand it back to you.');
}

export function redeemPaper(sim: Sim, id: number): Result {
  const p = sim.s.player;
  const n = p.paper.find((x) => x.id === id);
  if (!n) return no('No such note.');
  if (p.cash < n.amount) return no('Not enough coin.');
  p.cash -= n.amount;
  sim.wallet(n.holder).cash += n.amount;
  p.paperConf = clamp(p.paperConf + (n.defaulted ? 0.01 : 0.035) + n.amount / 2500, 0, 1);
  p.paper = p.paper.filter((x) => x !== n);
  return ok('Note redeemed early. That gets noticed.');
}

/** Would this person ask you for a loan right now? Returns the amount, or 0. */
export function loanAsk(sim: Sim, agentId: number): number {
  const a = sim.s.agents[agentId];
  if (a.cash + a.savings > 14 || a.opinion < -20) return 0;
  if (sim.s.player.npcLoans.some((l) => l.agent === agentId)) return 0;
  return 20 + (agentId % 3) * 10;
}

export function lendTo(sim: Sim, agentId: number, amount: number): Result {
  const a = sim.s.agents[agentId];
  const p = sim.s.player;
  if (p.cash < amount) return no('You do not have that much coin.');
  p.cash -= amount;
  a.cash += amount;
  p.npcLoans.push({ agent: agentId, amount, owed: amount * 1.12, due: sim.s.t + 72 });
  sim.remember(a, 'lent money', 12);
  return ok(`Lent ${amount} marks to ${a.name}; ${(amount * 1.12).toFixed(0)} due in three days.`);
}

export function gift(sim: Sim, agentId: number, g: Good): Result {
  const a = sim.s.agents[agentId];
  const p = sim.s.player;
  if (p.inv[g] < 1) return no('You have none to give.');
  p.inv[g]--;
  a.wellbeing = clamp(a.wellbeing + 0.08, 0, 1);
  sim.remember(a, 'gift', a.trait === 'proud' ? 2 : 6);
  return ok(`${a.name} takes the ${GOOD_INFO[g].name.toLowerCase()}.`);
}

export function deliverContract(sim: Sim, id: number): Result {
  const s = sim.s;
  const c = s.contracts.find((x) => x.id === id);
  const p = s.player;
  if (!c) return no('That job is gone.');
  if (p.inv[c.good] < c.qty) return no(`You need ${c.qty} ${GOOD_INFO[c.good].name.toLowerCase()}.`);
  const a = s.agents[c.agent];
  const f = sim.firm(a.firm);
  const payer = f && f.alive && f.cash > c.pay ? f : a;
  const pay = Math.min(c.pay, Math.max(0, payer.cash));
  p.inv[c.good] -= c.qty;
  if (f) f.inv[c.good] += c.qty;
  payer.cash -= pay;
  p.cash += pay;
  sim.remember(a, 'delivered', 10);
  if (f?.faction) addStanding(sim, f.faction, 3);
  s.contracts = s.contracts.filter((x) => x !== c);
  return ok(`Delivered. ${a.name} pays ${pay.toFixed(0)} marks.`, pay);
}
