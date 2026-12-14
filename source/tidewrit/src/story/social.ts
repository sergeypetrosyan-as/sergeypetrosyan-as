import { N, T, clockOf, goalText, goodName, goodUnits, join, memoryKey, newsText, placeName, roleName, t } from '../i18n.ts';
import type { Txt } from '../i18n.ts';
import { GOALS } from '../sim/data.ts';
import type { Sim } from '../sim/sim.ts';
import { nextExtremes } from '../sim/tide.ts';
import type { Agent, Good } from '../sim/types.ts';

/**
 * What people say when nothing in particular is being asked of them. Every line is assembled
 * from the speaker's real circumstances in the simulation: their purse, their employer's books,
 * the tide, the bank, and what they remember of you. Lines are returned as lazy text so an open
 * conversation follows a language switch; the facts in them are fixed when the line is chosen.
 */

const pick = <T>(arr: T[], seed: number): T => arr[Math.abs(Math.floor(seed)) % arr.length];

/** How many lines each memory kind has under `social.memory.<kind>.<i>`. */
const MEMORY_LINES: Record<string, number> = {
  honouredOldNote: 2, honoured: 1, dishonoured: 2, delivered: 1, letDown: 1, lentMoney: 1, repaid: 1, gift: 1, raisedRent: 1, easedRent: 1,
  mendedRoof: 1, damp: 1, raisedWages: 1, cutWages: 1, gaveWork: 1, heardWell: 1, boughtDeed: 1,
};

export function greeting(sim: Sim, a: Agent): Txt {
  const first = !a.met;
  const rising = sim.level(sim.s.t + 0.2) > sim.level();
  if (first) {
    return T(`social.intro.${a.trait}`, { role: () => roleName(a.role), name: a.name, first: a.name.split(' ')[0] });
  }
  const last = a.mem[a.mem.length - 1];
  const mk = last ? memoryKey(last.kind) : undefined;
  if (last && mk && MEMORY_LINES[mk] && sim.s.t - last.t < 24 * 9) return T(`social.memory.${mk}.${pick([...Array(MEMORY_LINES[mk]).keys()], a.id + last.t)}`);
  if (a.opinion > 45) return T(pick(['social.greet.fond1', 'social.greet.fond2'], a.id + sim.day));
  if (a.opinion < -35) return T(pick(['social.greet.cold1', 'social.greet.cold2'], a.id));
  if (a.wellbeing < 0.5) return T(pick(['social.greet.thin1', 'social.greet.thin2'], a.id + sim.day));
  return rising
    ? T(pick(['social.greet.rising1', 'social.greet.rising2'], a.id + sim.day))
    : T(pick(['social.greet.falling1', 'social.greet.falling2'], a.id + sim.day));
}

export function workLine(sim: Sim, a: Agent): Txt {
  const s = sim.s;
  const f = sim.firm(a.firm);
  const loaf = sim.ask(sim.homeMarket(a), 'bread') || sim.ask('exchange', 'bread');
  if (!f || !f.alive) return T('social.work.noPlace', { dole: N(5.5 * s.priceLevel, 1), loaf: N(loaf, 1) });
  const wage = f.wage * [0.88, 1, 1.14][f.wagePolicy] * Math.sqrt(s.priceLevel);
  const parts: Txt[] = [];
  if (f.tide !== 'none') {
    const tf = sim.tideFactor(f);
    const next = nextExtremes(s.t, sim.mods, 2).find((e) => e.high === (f.tide === 'flood'));
    if (f.id === 'combine' && s.flags.strike > 0) parts.push(T('social.work.strike'));
    else if (tf > 0.5) {
      const out = Math.round(f.outToday);
      parts.push(f.tide === 'ebb' ? T('social.work.bareGround', { units: () => goodUnits(f.out!, out) }) : T('social.work.boatsOut', { count: out }));
    } else {
      const wait = T(f.tide === 'ebb' ? 'social.work.waitEbb' : 'social.work.waitFlood');
      const when = next ? T(f.tide === 'ebb' ? 'social.work.lowAt' : 'social.work.highAt', { time: () => clockOf(next.t) }) : '';
      parts.push(() => t('social.work.idle', { wait: wait(), when: typeof when === 'function' ? when() : when }));
    }
  } else if (f.out) {
    const short = Object.keys(f.inputs).find((g) => f.inv[g as Good] < 1) as Good | undefined;
    const out = Math.round(f.outToday);
    const good = f.out;
    parts.push(short
      ? T('social.work.idleFor', { good: () => goodName(short).toLocaleLowerCase() })
      : T('social.work.turningOut', { place: () => placeName(f.name), units: () => goodUnits(good, out) }));
  } else if (f.id === 'carriers') parts.push(T(sim.causewayOpen() ? 'social.work.hauling' : 'social.work.causewayUnder'));
  else if (f.id === 'bank') parts.push(T('social.work.bank', { scrip: N(s.bank.scripRate, 2), rate: N(s.bank.rate * 100, 1) }));
  else if (f.id === 'reeve') parts.push(T(s.gov.seawall ? 'social.work.reeveKept' : 'social.work.reeveNotKept', { tithe: N(s.gov.tithe * 100, 1), chest: N(s.gov.cash) }));
  else parts.push(T('social.work.living'));
  parts.push(T('social.work.wage', { wage: N(wage, 1), loaf: N(loaf, 1) }));
  if (f.lossDays >= 3) parts.push(T('social.work.red'));
  else if (f.profitAvg > f.wage * 2) parts.push(T('social.work.doingWell'));
  return join(...parts);
}

export function gossipLine(sim: Sim, a: Agent): Txt {
  const s = sim.s;
  const options: Txt[] = [];
  const b = s.bank;
  if (b.failed) options.push(T('social.gossip.bankShut'));
  else if (b.run) options.push(T('social.gossip.bankRun'));
  else if (b.scripRate < 0.86) options.push(T('social.gossip.scripFalling', { rate: N(b.scripRate, 2) }));
  const paper = sim.paperRate();
  if (paper > 0.55) options.push(T('social.gossip.paperGood'));
  else if (sim.paperOutstanding() > 0 && paper < 0.2) options.push(T('social.gossip.paperBad'));
  const wet = s.plots.filter((p) => p.floodCount > 0 && p.condition < 0.6 && p.kind === 'home');
  if (wet.length) {
    const name = pick(wet, a.id + sim.day).name;
    options.push(T('social.gossip.wetHouse', { place: () => placeName(name) }));
  }
  if (s.weather.stormTarget > 0.4) options.push(T('social.gossip.storm'));
  if (!sim.causewayOpen()) options.push(T('social.gossip.causewayShut', { town: N(sim.price('exchange', 'salt'), 1), yard: N(sim.price('yard', 'salt'), 1) }));
  const friend = [...a.kin, ...a.friends].map((id) => s.agents[id])[0];
  if (friend) {
    if (!friend.firm) options.push(T('social.gossip.friendJobless', { name: friend.name }));
    else if (friend.wellbeing < 0.55) options.push(T('social.gossip.friendHungry', { name: friend.name }));
    else if (friend.opinion > 40) options.push(T('social.gossip.friendLikes', { name: friend.name }));
    else if (friend.opinion < -30) options.push(T('social.gossip.friendDislikes', { name: friend.name }));
  }
  const news = s.news.filter((n) => n.kind !== 'you').slice(-4);
  if (news.length) {
    const text = pick(news, a.id + sim.hod).text;
    options.push(T('social.gossip.heard', { news: () => newsText(text) }));
  }
  const dead = s.firms.find((f) => !f.alive);
  if (dead) options.push(T('social.gossip.deadHouse', { place: () => placeName(dead.name) }));
  options.push(T('social.gossip.want', { goal: () => capital(goalText(GOALS, a.goal)), amount: N(Math.round(a.cash + a.savings)) }));
  return pick(options, a.id * 3 + sim.hod + sim.day * 5);
}

const capital = (s: string): string => s.charAt(0).toLocaleUpperCase() + s.slice(1);
