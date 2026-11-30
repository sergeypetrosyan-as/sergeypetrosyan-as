/**
 * Headless check of the economy: `npm run test:sim`.
 * Runs the Shelf for 60 days with a scripted player and asserts the books stay sane.
 */
import { Sim } from '../src/sim/sim.ts';
import * as act from '../src/sim/actions.ts';
import { GOODS } from '../src/sim/types.ts';
import { nextExtremes, tideLevel } from '../src/sim/tide.ts';

let failures = 0;
const check = (cond: boolean, msg: string): void => {
  if (!cond) {
    failures++;
    console.error('  FAIL: ' + msg);
  }
};
const finite = (v: number): boolean => Number.isFinite(v);

const sim = Sim.create(20261130);
const s = sim.s;
const verbose = process.argv.includes('-v');

// Tide sanity.
const ex = nextExtremes(6, sim.mods, 4);
check(ex[0].high !== ex[1].high, 'extremes alternate');
check(Math.abs(tideLevel(60, { weirGain: 1, surge: 0 })) < 5, 'spring tide bounded');

const m0 = sim.moneySupply();
let raked = 0;
for (let day = 1; day <= 60; day++) {
  raked = 0;
  for (let h = 0; h < 24; h++) {
    sim.advance(1);
    // A scripted player: rake at ebb, sell at the yard, bank the proceeds, borrow once.
    if (sim.level() < -1.2 && raked < 8 && sim.invCount() < s.player.cap) raked += act.harvest(sim, 'salt', 2).value ?? 0;
    if (Math.floor(sim.hod) === 16 && s.player.inv.salt > 0) act.sell(sim, 'exchange', 'salt', s.player.inv.salt);
  }
  if (day === 4) check(act.borrow(sim, 50, 5).ok, 'can borrow 50');
  if (day === 5) check(act.buy(sim, 'exchange', 'bread', 3, 'scrip').ok, 'can buy with scrip');
  if (day === 6) check(act.buy(sim, 'quay', 'fish', 2, 'paper').ok, 'can buy with own paper');
  if (day === 12 && s.player.cash > 120) act.buyShares(sim, 'glass', 5);
  const st = s.stats[s.stats.length - 1];
  if (verbose || day % 10 === 0) {
    console.log(
      `d${String(day).padStart(2)} cpi ${st.cpi.toFixed(2)} M ${st.money.toFixed(0)} unemp ${(st.unemployment * 100).toFixed(0)}% gini ${st.gini.toFixed(2)} ` +
        `scrip ${st.scripRate.toFixed(2)} rate ${(st.rate * 100).toFixed(1)}% bank ${s.bank.cash.toFixed(0)} conf ${s.bank.confidence.toFixed(2)} gov ${s.gov.cash.toFixed(0)} tithe ${(s.gov.tithe * 100).toFixed(1)} ` +
        `you ${s.player.cash.toFixed(0)} paper ${st.paperRate.toFixed(2)}`,
    );
    if (verbose) {
      const sum = (xs: number[]): string => xs.reduce((x, y) => x + y, 0).toFixed(0);
      console.log(`   cash: agents ${sum(s.agents.map((a) => a.cash))} savings ${sum(s.agents.map((a) => a.savings))} firms ${sum(s.firms.map((f) => f.cash))} loans ${sum(s.firms.map((f) => f.loan))} markets ${sum(Object.values(s.markets).map((k) => k.cash))} wellbeing ${(s.agents.reduce((x, a) => x + a.wellbeing, 0) / 42).toFixed(2)}`);
      console.log('   prices ex: ' + GOODS.map((g) => `${g} ${sim.price('exchange', g).toFixed(1)}(${s.markets.exchange.stock[g].toFixed(0)})`).join(' '));
      console.log('   firms: ' + s.firms.filter((f) => f.out || f.id === 'carriers' || f.id === 'tavern').map((f) => `${f.id}${f.alive ? '' : '†'} ${f.cash.toFixed(0)}/${f.profitAvg.toFixed(0)}/w${f.workers.length}`).join(' '));
    }
  }
  for (const a of s.agents) check(finite(a.cash) && a.cash >= -0.01, `agent ${a.name} cash ${a.cash}`);
  for (const f of s.firms) check(finite(f.cash) && f.cash >= -0.01, `firm ${f.id} cash ${f.cash}`);
  for (const k of Object.values(s.markets)) {
    check(finite(k.cash) && k.cash >= -40, `market ${k.id} cash ${k.cash}`);
    for (const g of GOODS) check(finite(k.stock[g]) && k.stock[g] >= -0.01, `stock ${k.id}.${g}`);
  }
  check(finite(s.priceLevel) && s.priceLevel > 0.3 && s.priceLevel < 4, `price level ${s.priceLevel}`);
  check(finite(s.bank.cash) && s.bank.cash >= -0.01, `bank cash ${s.bank.cash}`);
}

const last = s.stats[s.stats.length - 1];
check(last.cpi > 0.5 && last.cpi < 3, `cpi in range after 60 days: ${last.cpi}`);
check(last.unemployment < 0.5, `unemployment not catastrophic: ${last.unemployment}`);
check(s.firms.filter((f) => f.alive).length >= 9, 'most firms survive');
const wb = s.agents.reduce((x, a) => x + a.wellbeing, 0) / s.agents.length;
check(wb > 0.5, `average wellbeing ${wb.toFixed(2)}`);
check(sim.moneySupply() / m0 > 0.5 && sim.moneySupply() / m0 < 2.5, 'money supply within bounds');

// Save / load round trip must reproduce the same future.
const snap = sim.serialize();
const twin = new Sim(JSON.parse(snap));
sim.advance(48);
twin.advance(48);
check(Math.abs(sim.moneySupply() - twin.moneySupply()) < 1e-6, 'save/load is deterministic');

console.log(`wellbeing ${wb.toFixed(2)}, news items ${s.news.length}, net worth ${sim.playerNetWorth().toFixed(0)}`);
console.log(failures ? `${failures} check(s) failed` : 'simulation checks passed');
process.exit(failures ? 1 : 0);
