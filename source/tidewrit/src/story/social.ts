import { fmtClock } from '../core/util.ts';
import { GOOD_INFO } from '../sim/data.ts';
import type { Sim } from '../sim/sim.ts';
import { nextExtremes } from '../sim/tide.ts';
import type { Agent } from '../sim/types.ts';

/**
 * What people say when nothing in particular is being asked of them. Every line is assembled
 * from the speaker's real circumstances in the simulation: their purse, their employer's books,
 * the tide, the bank, and what they remember of you.
 */

const pick = <T>(arr: T[], seed: number): T => arr[Math.abs(Math.floor(seed)) % arr.length];

const MEMORY_LINES: Record<string, string[]> = {
  'honoured old note': ['I kept that note of your mother\'s eleven years. You paid it at face. I have told everyone.', 'Tamsin\'s paper, paid by Tamsin\'s girl. I did not expect to live to see it.'],
  honoured: ['Your note came due and the coin was there. That is rarer than you would think.'],
  dishonoured: ['My note. Your name on it. Unpaid. I have not forgotten and I will not.', 'I took your paper in good faith. Do not ask me to take it again.'],
  delivered: ['That delivery came when it was needed. I remember who brought it.'],
  'let down': ['You said you would bring it. You did not bring it.'],
  'lent money': ['I have not forgotten the loan. Nor when it falls due.'],
  repaid: ['We are square, you and I. I like being square.'],
  gift: ['You did not have to do that. I noticed that you did.'],
  'raised rent': ['The rent went up. We noticed whose name is on the deed.'],
  'eased rent': ['You eased the rent. There is a candle in the window for you, if you want it.'],
  'mended roof': ['The roof is sound and the floor is dry. First time in three winters.'],
  damp: ['The floor has been wet since the last spring tide. Landlords are all one landlord.'],
  'raised wages': ['The wage went up when you took the house over. People work differently for that.'],
  'cut wages': ['You cut the wage. I know the sum to the half-mark.'],
  'gave work': ['I had no place anywhere until you opened the doors again.'],
  'heard well of you': ['My people speak well of you. On the Shelf that is most of what there is.'],
  'bought deed': ['You paid a fair price for the deed. I have no complaint.'],
};

export function greeting(sim: Sim, a: Agent): string {
  const first = !a.met;
  const rising = sim.level(sim.s.t + 0.2) > sim.level();
  if (first) {
    const intro: Record<string, string> = {
      proud: `${a.role}. ${a.name.split(' ')[0]} will do. And you are the Vask girl — it is in the jaw.`,
      warm: `You will be Tamsin Vask's daughter. I am ${a.name.split(' ')[0]}. Mind the boards, they are slick after the ebb.`,
      frugal: `${a.name}. If this is about money, I have none; if it is about work, ask the tide.`,
      sly: `Well. A Vask, walking about in daylight. ${a.name.split(' ')[0]}. I hear things, if you ever need things heard.`,
      anxious: `Oh — you are her. The daughter. I am ${a.name.split(' ')[0]}. Is it true about the lien? No. Not my business.`,
    };
    return intro[a.trait];
  }
  const last = a.mem[a.mem.length - 1];
  if (last && MEMORY_LINES[last.kind] && sim.s.t - last.t < 24 * 9) return pick(MEMORY_LINES[last.kind], a.id + last.t);
  if (a.opinion > 45) return pick(['Ione. Good. Sit a moment, the sea is not going anywhere it has not been.', 'There she is. A Vask who pays. Say it quietly or everyone will want one.'], a.id + sim.day);
  if (a.opinion < -35) return pick(['I have nothing for you.', 'Vask. Keep walking.'], a.id);
  if (a.wellbeing < 0.5) return pick(['You find me on a thin day. Say what you need.', 'I have eaten better. What is it?'], a.id + sim.day);
  return rising ? pick(['Water is making. Say it quick or say it walking.', 'Flood is on its way. What do you need?'], a.id + sim.day) : pick(['Ebb is running. Good hour for talking.', 'Low water soon. What can I do for you?'], a.id + sim.day);
}

export function workLine(sim: Sim, a: Agent): string {
  const s = sim.s;
  const f = sim.firm(a.firm);
  const loaf = sim.ask(sim.homeMarket(a), 'bread') || sim.ask('exchange', 'bread');
  if (!f || !f.alive) return `No place anywhere. The Hall gives ${(5.5 * s.priceLevel).toFixed(1)} a day and a loaf is ${loaf.toFixed(1)}. Work that sum out.`;
  const wage = f.wage * [0.88, 1, 1.14][f.wagePolicy] * Math.sqrt(s.priceLevel);
  const parts: string[] = [];
  if (f.tide !== 'none') {
    const tf = sim.tideFactor(f);
    const next = nextExtremes(s.t, sim.mods, 2).find((e) => e.high === (f.tide === 'flood'));
    if (f.id === 'combine' && s.flags.strike > 0) parts.push('Rakes are down. Nobody touches the common pans until the Combine says so.');
    else if (tf > 0.5) parts.push(f.tide === 'ebb' ? `The ground is bare and we are on it. ${f.outToday.toFixed(0)} ${GOOD_INFO[f.out!].unit}s so far today.` : `The water is in and the boats are out. ${f.outToday.toFixed(0)} crates landed.`);
    else parts.push(`Nothing to do until the ${f.tide === 'ebb' ? 'water goes' : 'water comes'}${next ? ` — ${f.tide === 'ebb' ? 'low' : 'high'} is at ${fmtClock(next.t)}` : ''}. We are paid by the day and worked by the sea.`);
  } else if (f.out) {
    const short = Object.keys(f.inputs).find((g) => f.inv[g as keyof typeof f.inv] < 1);
    parts.push(short ? `We are standing idle for want of ${GOOD_INFO[short as keyof typeof GOOD_INFO].name.toLowerCase()}. The Causeway has a lot to answer for.` : `${f.name} is turning out ${f.outToday.toFixed(0)} ${GOOD_INFO[f.out].unit}s today.`);
  } else if (f.id === 'carriers') parts.push(sim.causewayOpen() ? 'Causeway is dry, so we are hauling. Buy at the Yard, sell in town, back before the water.' : 'Causeway is under. Salt stays at the Yard and the town pays for the privilege.');
  else if (f.id === 'bank') parts.push(`Scrip stands at ${s.bank.scripRate.toFixed(2)} to the mark and money costs ${(s.bank.rate * 100).toFixed(1)} in the hundred by the week.`);
  else if (f.id === 'reeve') parts.push(`The tithe is ${(s.gov.tithe * 100).toFixed(1)} in the hundred and the Hall holds ${s.gov.cash.toFixed(0)} marks. The sea wall is ${s.gov.seawall ? 'kept' : 'not being kept, and I would not sleep low this spring'}.`);
  else parts.push('It is a living. Most days.');
  parts.push(`Wage is ${wage.toFixed(1)} a day; a loaf is ${loaf.toFixed(1)}.`);
  if (f.lossDays >= 3) parts.push('The books have been red all week. Someone will be let go, and we all know how to count.');
  else if (f.profitAvg > f.wage * 2) parts.push('The house is doing well. Not that it reaches us quickly.');
  return parts.join(' ');
}

export function gossipLine(sim: Sim, a: Agent): string {
  const s = sim.s;
  const options: string[] = [];
  const b = s.bank;
  if (b.failed) options.push('The Bank window is shut. My sister had forty marks in there. Had.');
  else if (b.run) options.push('There is a queue at the Bank and I intend to be in it. Coin is coin; scrip is a promise from Aurel Mott.');
  else if (b.scripRate < 0.86) options.push(`Nobody takes scrip at par any more. ${b.scripRate.toFixed(2)} to the mark at the Exchange this morning, and falling.`);
  const paper = sim.paperRate();
  if (paper > 0.55) options.push('They are taking Vask paper at the Quay again. Your mother would have laughed.');
  else if (sim.paperOutstanding() > 0 && paper < 0.2) options.push('I heard a dealer took a note of yours. I hope he likes it; he will have it a long time.');
  const wet = s.plots.filter((p) => p.floodCount > 0 && p.condition < 0.6 && p.kind === 'home');
  if (wet.length) options.push(`${pick(wet, a.id + sim.day).name} had the sea in over the sill again. It is always the same houses, and always the Bank's.`);
  if (s.weather.stormTarget > 0.4) options.push('Storm glass is falling. Surge on a spring tide is how people lose floors.');
  if (!sim.causewayOpen()) options.push(`Causeway is shut. Salt is ${sim.price('exchange', 'salt').toFixed(1)} in town and ${sim.price('yard', 'salt').toFixed(1)} at the Yard, for anyone with a boat and a spine.`);
  const friend = [...a.kin, ...a.friends].map((id) => s.agents[id])[0];
  if (friend) {
    if (!friend.firm) options.push(`${friend.name} has no place since they were let go. Proud, though. Will not take a loaf from me.`);
    else if (friend.wellbeing < 0.55) options.push(`${friend.name} is not eating right. Wage does not stretch the way it did.`);
    else if (friend.opinion > 40) options.push(`${friend.name} speaks well of you. I am making up my own mind.`);
    else if (friend.opinion < -30) options.push(`${friend.name} says you are not to be trusted. I am making up my own mind.`);
  }
  const news = s.news.filter((n) => n.kind !== 'you').slice(-4);
  if (news.length) options.push(`Have you heard? ${pick(news, a.id + sim.hod).text}`);
  const dead = s.firms.find((f) => !f.alive);
  if (dead) options.push(`${dead.name} is shut and the Bank holds the keys. Someone with coin could open it again. Not me.`);
  options.push(`What I want? ${a.goal.charAt(0).toUpperCase() + a.goal.slice(1)}. I have ${Math.round(a.cash + a.savings)} marks toward it.`);
  return pick(options, a.id * 3 + sim.hod + sim.day * 5);
}
