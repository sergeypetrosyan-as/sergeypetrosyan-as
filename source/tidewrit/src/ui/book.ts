import type { GameApi } from '../game/api.ts';
import * as act from '../sim/actions.ts';
import { CAUSEWAY_ELEV, GOALS } from '../sim/data.ts';
import { bindText, firmBlurb, firmName, goalText, goodAmount, goodBlurb, goodName, memoryName, num, onLangChange, ownerName, placeName, roleName, t } from '../i18n.ts';
import { nextExtremes, peakLevel, springness, tideLevel } from '../sim/tide.ts';
import { GOODS } from '../sim/types.ts';
import type { Firm, MarketId, Result } from '../sim/types.ts';
import { GLASS, INK, RUST, lineChart, tideChart } from './charts.ts';
import { btn, clear, clock, h, meter, metres, mk, pct, section, sfx, span, stat, table, when } from './dom.ts';
import { createMap } from './map.ts';

/** `t` is shadowed by time loops in some pages. */
const tr = (k: string, p?: Record<string, string | number>): string => t(k, p);

/** The Book: the player's almanac — ledger, tides, markets, houses, people, map, journal, satchel. */

export type BookTab = 'ledger' | 'almanac' | 'markets' | 'houses' | 'people' | 'map' | 'journal' | 'satchel';
/** [tab, hotkey]; the label is `book.tabs.<tab>`. */
const TABS: [BookTab, string][] = [
  ['ledger', 'L'], ['almanac', ''], ['markets', ''], ['houses', ''],
  ['people', ''], ['map', 'M'], ['journal', 'J'], ['satchel', ''],
];

export interface Book {
  readonly open: boolean;
  /** Open at a tab, or close if already showing it. With no tab: plain toggle. */
  toggle(tab?: BookTab): void;
  close(): void;
}

export function createBook(api: GameApi, root: HTMLElement, onOpenChange: () => void): Book {
  const tabs = h('nav', { class: 'book-tabs', role: 'tablist' });
  const page = h('div', { class: 'book-page' });
  const stamp = h('span', { class: 'book-stamp num' });
  const sheet = h('div', { class: 'sheet book-sheet', role: 'dialog', 'aria-modal': 'true' },
    h('header', { class: 'sheet-head' }, h('div', null, bindText(h('h2'), 'tidewrit:book.title'), stamp), bindText(btn('', () => close(), { cls: 'ghost', quiet: true }), 'common:actions.close')),
    tabs, page);
  const overlay = h('div', { class: 'overlay book' }, sheet);
  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay) close();
  });
  root.append(overlay);

  const map = createMap(api);
  let open = false;
  let tab: BookTab = 'ledger';
  let readPage: string | null = null;

  const close = (): void => {
    if (!open) return;
    open = false;
    overlay.classList.remove('on');
    sfx('ui_close');
    onOpenChange();
  };

  const run = (r: Result): void => {
    api.report(r);
    render();
  };

  // ───────────── ledger ─────────────
  const ledger = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const p = s.player;
    const assets = sim.playerAssets();
    const liabs = sim.playerLiabilities();
    const ta = assets.reduce((x, a) => x + a.value, 0);
    const tl = liabs.reduce((x, a) => x + a.value, 0);
    const side = (titleText: string, rows: { id: string; label: string; value: number }[], total: number, cls: string): HTMLElement =>
      h('div', { class: 'bs-side ' + cls }, h('h3', { class: 'sec-t', text: titleText }),
        h('table', { class: 'tbl' }, h('tbody', null, rows.map((r) => h('tr', { class: r.value < 0.05 ? 'dim' : '' }, h('td', { text: t(`ledger.lines.${r.id}`) }), h('td', { class: 'r num', text: mk(r.value) }))),
          h('tr', { class: 'total' }, h('td', { text: t('ledger.total') }), h('td', { class: 'r num', text: mk(total) })))));
    const worth = ta - tl;
    page.append(
      h('div', { class: 'statrow' },
        stat(t('ledger.netWorth'), mk(worth), worth < 0 ? 'bad' : 'good'),
        stat(t('ledger.namePasses'), num(sim.paperRate(), 2), sim.paperRate() < 0.3 ? 'bad' : sim.paperRate() > 0.7 ? 'good' : undefined),
        stat(t('ledger.dealersTake'), t('ledger.more', { amount: mk(sim.paperLimit()) })),
        stat(t('ledger.bankLend'), mk(sim.creditLimit())),
        stat(t('ledger.standing'), t('ledger.standingLine', { bank: num(p.standing.bank), combine: num(p.standing.combine), reeve: num(p.standing.reeve), undertow: num(p.standing.undertow) }))),
      h('div', { class: 'bs' }, side(t('ledger.have'), assets, ta, 'bs-a'), side(t('ledger.owe'), liabs, tl, 'bs-l'),
        lineChart(s.stats.map((d) => d.netWorth), 300, 130, { title: t('ledger.netWorthChart'), color: GLASS, fmt: mk })),
    );
    if (p.lien > 0) page.append(h('div', { class: 'banner ' + (p.lienDue - s.t < 48 ? 'bad' : 'warn'), text: t('ledger.lienBanner', { amount: mk(p.lien), due: when(p.lienDue), left: p.lienDue > s.t ? t('ledger.left', { span: span(p.lienDue - s.t) }) : t('ledger.pastDue') }) }));
    page.append(
      section(t('ledger.bankLoans'), table([t('ledger.col.loan'), t('ledger.col.owedScrip'), t('ledger.col.ratePerWeek'), t('ledger.col.due')], p.loans.map((l) => [t('ledger.loanNo', { n: l.id }), mk(l.principal), pct(l.rate, 1), h('span', { class: s.t > l.due ? 'is-bad' : '', text: when(l.due) })]), { empty: t('ledger.none') })),
      section(t('ledger.notes'), table([t('ledger.col.heldBy'), t('ledger.col.face'), t('ledger.col.due'), ''], p.paper.map((n) => [
        ownerName(sim, n.holder), mk(n.amount), h('span', { class: n.defaulted ? 'is-bad' : '', text: n.defaulted ? t('ledger.dishonoured') : when(n.due) }),
        btn(t('ledger.redeem'), () => run(act.redeemPaper(sim, n.id)), { cls: 'sm', disabled: p.cash < n.amount }),
      ]), { empty: t('ledger.noPaper') })),
      section(t('ledger.owedToYou'), table([t('ledger.col.by'), t('ledger.col.lent'), t('ledger.col.toComeBack'), t('ledger.col.due')], p.npcLoans.map((l) => [s.agents[l.agent]?.name ?? '—', mk(l.amount), mk(l.owed), when(l.due)]), { empty: t('ledger.nobodyOwes') })),
      section(t('ledger.shares'), table([t('ledger.col.house'), t('ledger.col.youHold'), t('ledger.col.worth'), t('ledger.col.itsProfit'), t('ledger.col.yourCut')], Object.entries(p.shares).map(([fid, n]) => {
        const f = sim.firm(fid);
        return [f ? firmName(f) : fid, pct(n / 100, 0), mk(f ? n * sim.sharePrice(f) : 0), f ? mk(f.profitAvg) : '—', f ? mk((Math.max(0, f.profitAvg) * 0.5 * n) / 100) : '—'];
      }), { empty: t('ledger.noShares') })),
      section(t('ledger.deeds'), table([t('ledger.col.property'), t('ledger.col.sill'), t('ledger.col.value'), t('ledger.col.rentPerDay'), t('ledger.col.condition'), t('ledger.col.cover')], s.plots.filter((x) => x.owner === 'player').map((pl) => [
        h('span', { class: pl.wet ? 'is-bad' : '', text: placeName(pl.name) + (pl.wet ? t('ledger.flooded') : '') }), metres(pl.elev), mk(sim.plotValue(pl)), num(pl.rent, 1), pct(pl.condition, 0), pl.insured ? t('ledger.perDay', { amount: num(sim.premium(pl), 1) }) : '—',
      ]), { empty: t('ledger.noDeeds') })),
    );
  };

  // ───────────── almanac ─────────────
  const almanac = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const mods = sim.mods;
    const w = s.weather;
    const sp = springness(s.t);
    const pv = api.player();
    const width = Math.max(520, Math.min(980, page.clientWidth - 8));
    const peak = peakLevel(s.t, mods, 24);
    const flooding = s.plots.filter((pl) => pl.elev < peak).sort((a, b) => a.elev - b.elev);
    // Causeway windows over two days.
    const windows: string[] = [];
    let start: number | null = tideLevel(s.t, mods) < CAUSEWAY_ELEV - 0.1 ? s.t : null;
    for (let t = s.t; t <= s.t + 48; t += 0.1) {
      const isOpen = tideLevel(t, mods) < CAUSEWAY_ELEV - 0.1;
      if (isOpen && start === null) start = t;
      if (!isOpen && start !== null) {
        windows.push(`${start <= s.t + 0.05 ? tr('almanac.now') : when(start)} → ${clock(t)}`);
        start = null;
      }
    }
    if (start !== null) windows.push(`${when(start)} → ${tr('almanac.beyond')}`);
    page.append(
      h('div', { class: 'statrow' },
        stat(tr('almanac.seaNow'), metres(sim.level())),
        stat(tr('almanac.longMoon'), `${tr(sp > 0.8 ? 'moon.springs' : sp < 0.2 ? 'moon.neaps' : springness(s.t + 6) > sp ? 'moon.making' : 'moon.takingOff')} · ${pct(sp, 0)}`),
        stat(tr('almanac.weather'), tr(w.storm > 0.3 ? 'weather.storm' : w.rain > 0.3 ? 'weather.rain' : w.fog > 0.5 ? 'weather.mist' : 'weather.fair'), w.storm > 0.3 ? 'bad' : undefined),
        stat(tr('almanac.surge'), metres(mods.surge), mods.surge > 0.3 ? 'bad' : undefined),
        stat(tr('almanac.wind'), pct(w.wind, 0)),
        stat(tr('almanac.gates'), tr(mods.weirGain >= 1 ? 'almanac.gatesBank' : 'almanac.gatesOpened') + ` · ×${num(mods.weirGain, 2)}`)),
      section(tr('almanac.coming'), tideChart(sim, width, 250, { hours: 72, ground: pv.ground })),
      h('div', { class: 'cols' },
        section(tr('almanac.highLow'), table(['', tr('almanac.col.when'), tr('almanac.col.height')], nextExtremes(s.t, mods, 8).map((e) => [tr(e.high ? 'almanac.highWater' : 'almanac.lowWater'), `${when(e.t)} (${span(e.t - s.t)})`, metres(e.level)]))),
        h('div', null,
          section(tr('almanac.causeway'), windows.length ? h('ul', { class: 'plain num' }, windows.slice(0, 5).map((x) => h('li', { text: x }))) : h('p', { class: 'is-bad', text: tr('almanac.underTwoDays') })),
          section(tr('almanac.overSill', { peak: metres(peak) }), flooding.length
            ? h('ul', { class: 'plain' }, flooding.map((pl) => h('li', { class: pl.owner === 'player' ? 'is-bad' : '' }, placeName(pl.name), h('span', { class: 'num muted', text: tr('almanac.sillBy', { sill: metres(pl.elev), by: tr('units.metres', { n: num(peak - pl.elev, 1) }) }) }))))
            : h('p', { class: 'muted', text: tr('almanac.allDry') })))),
      h('p', { class: 'muted fine', text: tr('almanac.forecastNote') }),
    );
  };

  // ───────────── markets ─────────────
  const markets = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const mids = Object.keys(s.markets) as MarketId[];
    const rows = GOODS.map((g) => {
      const prices = mids.map((m) => (sim.trades(m, g) ? sim.price(m, g) : NaN));
      const real = prices.filter((x) => Number.isFinite(x));
      const lo = Math.min(...real);
      const hi = Math.max(...real);
      const cells: (Node | string)[] = prices.map((pr) => (Number.isFinite(pr)
        ? h('span', { class: real.length > 1 && hi > lo * 1.05 ? (pr === lo ? 'is-good tag' : pr === hi ? 'is-bad tag' : '') : '', text: num(pr, 1) })
        : h('span', { class: 'muted', text: '·' })));
      return [h('span', { title: goodBlurb(g) }, h('strong', { text: goodName(g) })), ...cells, real.length > 1 ? pct(hi / lo - 1, 0) : '—', num(s.player.inv[g])];
    });
    const st = s.stats;
    const unemployed = sim.unemployed().length / Math.max(1, s.agents.length);
    page.append(
      h('div', { class: 'statrow' },
        stat(t('markets.costOfLiving'), num(sim.cpi(), 2) + '×', sim.cpi() > 1.5 ? 'bad' : undefined),
        stat(t('markets.money'), mk(sim.moneySupply())),
        stat(t('markets.tithe'), pct(s.gov.tithe, 1)),
        stat(t('markets.chest'), mk(s.gov.cash), s.gov.cash < 60 ? 'bad' : undefined),
        stat(t('markets.outOfWork'), pct(unemployed, 0), unemployed > 0.15 ? 'bad' : undefined),
        stat(t('markets.causeway'), t(sim.causewayOpen() ? 'markets.open' : 'markets.underWater'), sim.causewayOpen() ? 'good' : 'bad')),
      section(t('markets.midPrices'), table([t('markets.col.good'), ...mids.map((m) => placeName(s.markets[m].name)), t('markets.col.gap'), t('markets.col.youHold')], rows, { cls: 'matrix' }),
        h('p', { class: 'muted fine', text: t('markets.legend') })),
      section(t('markets.dayByDay'), h('div', { class: 'charts' },
        lineChart(st.map((d) => d.cpi), 230, 110, { title: t('markets.costOfLiving'), color: INK }),
        lineChart(st.map((d) => d.scripRate), 230, 110, { title: t('markets.scripRate'), color: GLASS }),
        lineChart(st.map((d) => d.unemployment * 100), 230, 110, { title: t('markets.outOfWorkPct'), color: RUST, fmt: (v) => num(v), zero: true }),
        lineChart(st.map((d) => d.gini), 230, 110, { title: t('markets.gini'), color: INK }),
        lineChart(st.map((d) => d.rate * 100), 230, 110, { title: t('markets.bankRate'), color: RUST, fmt: (v) => num(v, 1) }),
        lineChart(st.map((d) => d.paperRate), 230, 110, { title: t('markets.yourName'), color: GLASS }))),
    );
  };

  // ───────────── houses ─────────────
  const houseCard = (f: Firm): HTMLElement => {
    const sim = api.sim;
    const p = sim.s.player;
    const mine = p.shares[f.id] ?? 0;
    const price = sim.sharePrice(f);
    const forSale = Math.max(f.shares.public ?? 0, f.shares.bank ?? 0);
    const tf = sim.tideFactor(f);
    const owners = Object.entries(f.shares).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
    const makes = f.out ? goodName(f.out) : t(f.id === 'carriers' ? 'houses.makes.carriers' : f.id === 'tavern' ? 'houses.makes.tavern' : f.id === 'bank' ? 'houses.makes.bank' : f.id === 'reeve' ? 'houses.makes.reeve' : 'houses.makes.undertow');
    const policy = ['houses.lean', '', 'houses.generous'][f.wagePolicy];
    const card = h('article', { class: 'house' + (f.alive ? '' : ' dead') },
      h('header', null, h('h4', { text: firmName(f) }), f.alive ? (mine > 50 ? h('span', { class: 'tag is-good', text: t('houses.yours') }) : null) : h('span', { class: 'tag is-bad', text: t('houses.bankrupt') })),
      h('p', { class: 'muted', text: firmBlurb(f) }),
      h('div', { class: 'statrow tight' },
        stat(t('houses.makesLabel'), makes),
        stat(t('houses.hands'), `${num(f.workers.length)}/${num(f.maxWorkers)}`),
        stat(t('houses.wage'), num(f.wage, 1) + (policy ? '  ' + t(policy) : '')),
        stat(t('houses.profit'), mk(f.profitAvg), f.profitAvg < 0 ? 'bad' : 'good'),
        stat(t('houses.coin'), mk(f.cash)), stat(t('houses.owesBank'), mk(f.loan), f.loan > 300 ? 'bad' : undefined),
        f.tide !== 'none' ? stat(t(f.tide === 'ebb' ? 'houses.worksEbb' : 'houses.worksFlood'), pct(tf, 0), tf < 0.1 ? 'bad' : tf > 0.8 ? 'good' : undefined) : null),
      owners.length ? h('div', { class: 'owners' }, owners.map(([k, n]) => h('span', { class: 'own' + (k === 'player' ? ' me' : ''), style: `flex:${n}`, title: `${ownerName(sim, k)} — ${pct(n / 100, 0)}` }, h('em', { text: `${ownerName(sim, k)} ${pct(n / 100, 0)}` })))) : null,
    );
    const acts = h('div', { class: 'line wrap' });
    if (!f.alive) acts.append(btn(t('houses.reopen', { amount: mk(240 * sim.s.priceLevel) }), () => run(act.recapitalise(sim, f.id)), { cls: 'primary', disabled: f.id === 'bank' || f.id === 'reeve' }));
    else if (owners.length) {
      acts.append(h('span', { class: 'num muted', text: `${pct(0.01, 0)} = ${num(price, 1)}` }),
        btn(t('houses.buy', { pct: pct(0.05, 0) }), () => run(act.buyShares(sim, f.id, 5)), { cls: 'sm', disabled: forSale < 5 || p.cash < price * 5 * 1.04 }),
        btn(t('houses.buy', { pct: pct(0.01, 0) }), () => run(act.buyShares(sim, f.id, 1)), { cls: 'sm', disabled: forSale < 1 || p.cash < price * 1.04 }),
        btn(t('houses.sell', { pct: pct(0.05, 0) }), () => run(act.sellShares(sim, f.id, 5)), { cls: 'sm alt', disabled: mine < 5 }),
        btn(t('houses.sell', { pct: pct(0.01, 0) }), () => run(act.sellShares(sim, f.id, 1)), { cls: 'sm alt', disabled: mine < 1 }));
      if (mine > 50) {
        acts.append(h('span', { class: 'seg' }, ['houses.policyLean', 'houses.policyFair', 'houses.policyGenerous'].map((k, i) =>
          h('button', { type: 'button', class: 'seg-b' + (f.wagePolicy === i ? ' on' : ''), text: t(k), onclick: () => { sfx('ui_tab'); if (f.wagePolicy !== i) run(act.setWagePolicy(sim, f.id, i)); } }))));
      }
    }
    card.append(acts);
    return card;
  };
  const houses = (): void => {
    page.append(
      h('p', { class: 'muted', text: t('houses.intro') }),
      h('div', { class: 'houses' }, api.sim.s.firms.map(houseCard)),
    );
  };

  // ───────────── people ─────────────
  const people = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const met = s.agents.filter((a) => a.met).sort((a, b) => b.opinion - a.opinion);
    if (!met.length) {
      page.append(h('p', { class: 'muted', text: t('people.nobody') }));
      return;
    }
    page.append(h('p', { class: 'muted', text: t('people.known', { met: met.length, count: s.agents.length }) }),
      h('div', { class: 'people' }, met.map((a) => {
        const f = sim.firm(a.firm);
        const owes = s.player.npcLoans.find((l) => l.agent === a.id);
        return h('article', { class: 'person' },
          h('header', null, h('h4', { text: a.name }), a.oldNote ? h('span', { class: 'tag is-bad', title: t('people.oldNoteTitle'), text: t('people.oldNote', { amount: num(a.oldNote) }) }) : null, owes ? h('span', { class: 'tag', text: t('people.owesYou', { amount: mk(owes.owed) }) }) : null),
          h('p', { class: 'muted', text: t('people.line', { role: roleName(a.role), house: f ? firmName(f) : t('people.outOfWorkLower'), trait: t(`traits.${a.trait}`), goal: goalText(GOALS, a.goal) }) }),
          h('div', { class: 'pmeters' },
            h('span', { class: 'cap', text: t('people.thinksOfYou') }), meter(a.opinion / 100, { centred: true }), h('span', { class: 'num', text: num(Math.round(a.opinion)) }),
            h('span', { class: 'cap', text: t('people.gettingBy') }), meter(a.wellbeing, { tone: a.wellbeing < 0.5 ? 'is-bad' : 'is-good' }), h('span', { class: 'num', text: pct(a.wellbeing, 0) })),
          a.mem.length ? h('ul', { class: 'mem' }, [...a.mem].reverse().slice(0, 4).map((m) => h('li', { class: m.v < 0 ? 'is-bad' : 'is-good' }, h('span', { class: 'num', text: t('people.dayShort', { day: Math.floor(m.t / 24) + 1 }) }), ' ' + t('people.remembers', { what: memoryName(m.kind) })))) : h('p', { class: 'muted fine', text: t('people.noMemory') }));
      })));
  };

  // ───────────── journal ─────────────
  const journal = (): void => {
    const ms = api.missions();
    const pages = api.pages();
    const order = { active: 0, done: 1, failed: 2 } as const;
    const found = pages.filter((p) => p.found);
    if (readPage && !found.some((p) => p.id === readPage)) readPage = null;
    const reading = found.find((p) => p.id === readPage) ?? found[found.length - 1];
    page.append(h('div', { class: 'cols' },
      section(t('journal.inHand'), ms.length ? h('div', { class: 'missions' }, [...ms].sort((a, b) => order[a.state] - order[b.state] || Number(b.main) - Number(a.main)).map((m) =>
        h('article', { class: `ms ms-${m.state}` + (m.main ? ' ms-main' : '') },
          h('header', null, h('h4', { text: m.title }), h('span', { class: 'tag ' + (m.state === 'failed' ? 'is-bad' : m.state === 'done' ? 'is-good' : ''), text: m.state === 'active' ? t(m.main ? 'journal.theLedger' : 'journal.aFavour') : t(`journal.state_${m.state}`) })),
          h('p', { text: m.summary }),
          h('ul', { class: 'objs' }, m.objectives.map((o) => h('li', { class: o.done ? 'done' : '' }, h('i'), o.text)))))) : h('p', { class: 'muted', text: t('journal.nothing') })),
      section(t('journal.pages', { found: found.length, count: pages.length }),
        found.length ? h('div', { class: 'pagelist' }, found.map((p) => h('button', { type: 'button', class: 'pg' + (reading?.id === p.id ? ' on' : ''), text: p.title, onclick: () => { sfx('page'); readPage = p.id; render(); } }))) : null,
        reading ? h('article', { class: 'leaf' }, h('h4', { text: reading.title }), h('p', { class: 'muted fine', text: reading.where }), ...reading.text.split(/\n+/).map((t) => h('p', { text: t })))
          : h('p', { class: 'muted', text: t('journal.pagesHint') }))));
  };

  // ───────────── satchel ─────────────
  const satchel = (): void => {
    const sim = api.sim;
    const p = sim.s.player;
    const pv = api.player();
    let total = 0;
    const rows = GOODS.filter((g) => p.inv[g] > 0).map((g) => {
      const v = p.inv[g] * sim.bid('exchange', g);
      total += v;
      return [h('span', null, h('strong', { text: goodName(g) }), h('span', { class: 'muted', text: ' — ' + goodBlurb(g) })), num(p.inv[g]), num(sim.bid('exchange', g), 1), mk(v)];
    });
    page.append(
      h('div', { class: 'statrow' },
        stat(t('satchel.carrying'), `${num(sim.invCount())} / ${num(p.cap)}`, sim.invCount() >= p.cap ? 'warn' : undefined),
        stat(t('satchel.worth'), mk(total)),
        stat(t('hud.coin'), mk(p.cash)), stat(t('hud.scrip'), mk(p.scrip)),
        stat(t('satchel.gleanLeft'), num(pv.gleanLeft)),
        stat(t('satchel.harvested'), num(p.harvested))),
      section(t('satchel.inSatchel'), table([t('markets.col.good'), t('satchel.col.count'), t('satchel.col.exchangePays'), t('satchel.col.worth')], rows, { empty: t('satchel.empty') })),
    );
    const stores = Object.entries(p.store);
    if (stores.length) {
      page.append(section(t('satchel.lofts'), table([t('satchel.col.loft'), t('satchel.col.holding'), t('satchel.col.sill'), t('satchel.col.state')], stores.map(([pid, st]) => {
        const pl = sim.plot(pid);
        const held = GOODS.filter((g) => st[g] > 0).map((g) => goodAmount(g, st[g])).join(', ') || t('satchel.loftEmpty');
        return [pl ? placeName(pl.name) : pid, held, pl ? metres(pl.elev) : '—', h('span', { class: pl?.wet ? 'is-bad' : '', text: t(pl?.wet ? 'satchel.spoiling' : 'satchel.dry') })];
      }), { numericFrom: 2 })));
    }
  };

  const render = (): void => {
    if (!open) return;
    const sim = api.sim;
    stamp.textContent = t('book.stamp', { day: sim.day, clock: clock(sim.s.t), sea: metres(sim.level()) });
    clear(tabs);
    for (const [id, key] of TABS) {
      const label = t(`book.tabs.${id}`);
      tabs.append(h('button', {
        type: 'button', role: 'tab', class: 'book-tab' + (tab === id ? ' on' : ''), 'aria-selected': String(tab === id),
        onclick: () => {
          if (tab === id) return;
          tab = id;
          sfx('ui_tab');
          page.scrollTop = 0;
          render();
        },
      }, label, key ? h('kbd', { class: 'key', text: key }) : null));
    }
    const top = page.scrollTop;
    clear(page);
    page.dataset.tab = tab;
    try {
      if (tab === 'ledger') ledger();
      else if (tab === 'almanac') almanac();
      else if (tab === 'markets') markets();
      else if (tab === 'houses') houses();
      else if (tab === 'people') people();
      else if (tab === 'journal') journal();
      else if (tab === 'satchel') satchel();
      else {
        page.append(map.el);
        map.refresh();
      }
    } catch (err) {
      page.append(h('p', { class: 'is-bad', text: t('ui.unreadable') }));
      console.error(err);
    }
    page.scrollTop = top;
  };

  api.events.on('simReplaced', () => close());
  // A language switch re-renders the open page in place (same tab, same scroll).
  onLangChange(() => render());
  api.events.on('missions', () => {
    if (open && tab === 'journal') render();
  });

  return {
    get open(): boolean {
      return open;
    },
    toggle(t?: BookTab): void {
      if (open && (!t || t === tab)) {
        close();
        return;
      }
      if (t) tab = t;
      const was = open;
      open = true;
      overlay.classList.add('on');
      page.scrollTop = 0;
      render();
      sfx(was ? 'ui_tab' : 'ui_open');
      if (!was) onOpenChange();
    },
    close,
  };
}
