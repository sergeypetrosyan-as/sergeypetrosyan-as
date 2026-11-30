import type { GameApi } from '../game/api.ts';
import * as act from '../sim/actions.ts';
import { CAUSEWAY_ELEV, GOOD_INFO } from '../sim/data.ts';
import { nextExtremes, peakLevel, springness, tideLevel } from '../sim/tide.ts';
import { GOODS } from '../sim/types.ts';
import type { Firm, MarketId, Result } from '../sim/types.ts';
import { GLASS, INK, RUST, lineChart, tideChart } from './charts.ts';
import { btn, clear, clock, h, meter, metres, mk, pct, section, sfx, span, stat, table, when } from './dom.ts';
import { createMap } from './map.ts';

/** The Book: the player's almanac — ledger, tides, markets, houses, people, map, journal, satchel. */

export type BookTab = 'ledger' | 'almanac' | 'markets' | 'houses' | 'people' | 'map' | 'journal' | 'satchel';
const TABS: [BookTab, string, string][] = [
  ['ledger', 'Ledger', 'L'], ['almanac', 'Almanac', ''], ['markets', 'Markets', ''], ['houses', 'Houses', ''],
  ['people', 'People', ''], ['map', 'Map', 'M'], ['journal', 'Journal', 'J'], ['satchel', 'Satchel', ''],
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
    h('header', { class: 'sheet-head' }, h('div', null, h('h2', { text: 'The Book of Ione Vask' }), stamp), btn('Close', () => close(), { cls: 'ghost', quiet: true })),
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
    const side = (titleText: string, rows: { label: string; value: number }[], total: number, cls: string): HTMLElement =>
      h('div', { class: 'bs-side ' + cls }, h('h3', { class: 'sec-t', text: titleText }),
        h('table', { class: 'tbl' }, h('tbody', null, rows.map((r) => h('tr', { class: r.value < 0.05 ? 'dim' : '' }, h('td', { text: r.label }), h('td', { class: 'r num', text: mk(r.value) }))),
          h('tr', { class: 'total' }, h('td', { text: 'Total' }), h('td', { class: 'r num', text: mk(total) })))));
    const worth = ta - tl;
    page.append(
      h('div', { class: 'statrow' },
        stat('Net worth', mk(worth), worth < 0 ? 'bad' : 'good'),
        stat('Your name passes at', sim.paperRate().toFixed(2), sim.paperRate() < 0.3 ? 'bad' : sim.paperRate() > 0.7 ? 'good' : undefined),
        stat('Dealers will take', mk(sim.paperLimit()) + ' more'),
        stat('Bank would lend', mk(sim.creditLimit())),
        stat('Standing', `Bank ${p.standing.bank.toFixed(0)} · Combine ${p.standing.combine.toFixed(0)} · Reeve ${p.standing.reeve.toFixed(0)} · Undertow ${p.standing.undertow.toFixed(0)}`)),
      h('div', { class: 'bs' }, side('What you have', assets, ta, 'bs-a'), side('What you owe', liabs, tl, 'bs-l'),
        lineChart(s.stats.map((d) => d.netWorth), 300, 130, { title: 'Net worth, by day', color: GLASS, fmt: mk })),
    );
    if (p.lien > 0) page.append(h('div', { class: 'banner ' + (p.lienDue - s.t < 48 ? 'bad' : 'warn'), text: `Lien on the Vask house: ${mk(p.lien)} marks in coin, due ${when(p.lienDue)} (${p.lienDue > s.t ? span(p.lienDue - s.t) + ' left' : 'past due'}). Pay it at the Bank.` }));
    page.append(
      section('Bank loans', table(['Loan', 'Owed (scrip)', 'Rate /wk', 'Due'], p.loans.map((l) => [`No. ${l.id}`, mk(l.principal), pct(l.rate, 1), h('span', { class: s.t > l.due ? 'is-bad' : '', text: when(l.due) })]), { empty: 'None.' })),
      section('Notes in your name', table(['Held by', 'Face', 'Due', ''], p.paper.map((n) => [
        sim.ownerName(n.holder), mk(n.amount), h('span', { class: n.defaulted ? 'is-bad' : '', text: n.defaulted ? 'dishonoured' : when(n.due) }),
        btn('Redeem', () => run(act.redeemPaper(sim, n.id)), { cls: 'sm', disabled: p.cash < n.amount }),
      ]), { empty: 'No paper of yours is out.' })),
      section('Owed to you', table(['By', 'Lent', 'To come back', 'Due'], p.npcLoans.map((l) => [s.agents[l.agent]?.name ?? '—', mk(l.amount), mk(l.owed), when(l.due)]), { empty: 'Nobody owes you.' })),
      section('Shares', table(['House', 'You hold', 'Worth', 'Its profit /day', 'Your cut /day'], Object.entries(p.shares).map(([fid, n]) => {
        const f = sim.firm(fid);
        return [f?.name ?? fid, n + '%', mk(f ? n * sim.sharePrice(f) : 0), f ? mk(f.profitAvg) : '—', f ? mk((Math.max(0, f.profitAvg) * 0.5 * n) / 100) : '—'];
      }), { empty: 'You hold no shares. See Houses.' })),
      section('Deeds', table(['Property', 'Sill', 'Value', 'Rent /day', 'Condition', 'Cover'], s.plots.filter((x) => x.owner === 'player').map((pl) => [
        h('span', { class: pl.wet ? 'is-bad' : '', text: pl.name + (pl.wet ? ' — flooded' : '') }), metres(pl.elev), mk(sim.plotValue(pl)), pl.rent.toFixed(1), pct(pl.condition, 0), pl.insured ? `${sim.premium(pl).toFixed(1)}/d` : '—',
      ]), { empty: 'You hold no deeds.' })),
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
        windows.push(`${start <= s.t + 0.05 ? 'now' : when(start)} → ${clock(t)}`);
        start = null;
      }
    }
    if (start !== null) windows.push(`${when(start)} → beyond`);
    page.append(
      h('div', { class: 'statrow' },
        stat('Sea now', metres(sim.level())),
        stat('Long moon', `${sp > 0.8 ? 'Springs' : sp < 0.2 ? 'Neaps' : springness(s.t + 6) > sp ? 'Making' : 'Taking off'} · ${pct(sp, 0)}`),
        stat('Weather', w.storm > 0.3 ? 'Storm' : w.rain > 0.3 ? 'Rain' : w.fog > 0.5 ? 'Sea mist' : 'Fair', w.storm > 0.3 ? 'bad' : undefined),
        stat('Surge on the tide', metres(mods.surge), mods.surge > 0.3 ? 'bad' : undefined),
        stat('Wind', pct(w.wind, 0)),
        stat('Weir gates', (mods.weirGain >= 1 ? 'as the Bank sets them' : 'opened') + ` · ×${mods.weirGain.toFixed(2)}`)),
      section('The coming three days', tideChart(sim, width, 250, { hours: 72, ground: pv.ground })),
      h('div', { class: 'cols' },
        section('High and low water', table(['', 'When', 'Height'], nextExtremes(s.t, mods, 8).map((e) => [e.high ? 'High water' : 'Low water', `${when(e.t)} (${span(e.t - s.t)})`, metres(e.level)]))),
        h('div', null,
          section('Causeway to the Yard', windows.length ? h('ul', { class: 'plain num' }, windows.slice(0, 5).map((t) => h('li', { text: t }))) : h('p', { class: 'is-bad', text: 'Under water for the next two days.' })),
          section(`Over the sill at the next peak (${metres(peak)})`, flooding.length
            ? h('ul', { class: 'plain' }, flooding.map((pl) => h('li', { class: pl.owner === 'player' ? 'is-bad' : '' }, pl.name, h('span', { class: 'num muted', text: ` · sill ${metres(pl.elev)} · by ${(peak - pl.elev).toFixed(1)} m` }))))
            : h('p', { class: 'muted', text: 'Nothing. Every sill stays dry through the next day.' })))),
      h('p', { class: 'muted fine', text: 'The forecast assumes the present weather holds. A falling storm-glass adds its surge to every figure here.' }),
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
        ? h('span', { class: real.length > 1 && hi > lo * 1.05 ? (pr === lo ? 'is-good tag' : pr === hi ? 'is-bad tag' : '') : '', text: pr.toFixed(1) })
        : h('span', { class: 'muted', text: '·' })));
      return [h('span', { title: GOOD_INFO[g].blurb }, h('strong', { text: GOOD_INFO[g].name })), ...cells, real.length > 1 ? pct(hi / lo - 1, 0) : '—', String(s.player.inv[g])];
    });
    const st = s.stats;
    const unemployed = sim.unemployed().length / Math.max(1, s.agents.length);
    page.append(
      h('div', { class: 'statrow' },
        stat('Cost of living', sim.cpi().toFixed(2) + '×', sim.cpi() > 1.5 ? 'bad' : undefined),
        stat('Money on the Shelf', mk(sim.moneySupply())),
        stat('Tithe', pct(s.gov.tithe, 1)),
        stat('Reeve\'s chest', mk(s.gov.cash), s.gov.cash < 60 ? 'bad' : undefined),
        stat('Out of work', pct(unemployed, 0), unemployed > 0.15 ? 'bad' : undefined),
        stat('Causeway', sim.causewayOpen() ? 'open' : 'under water', sim.causewayOpen() ? 'good' : 'bad')),
      section('Mid prices, all four boards', table(['Good', ...mids.map((m) => s.markets[m].name), 'Gap', 'You hold'], rows, { cls: 'matrix' }),
        h('p', { class: 'muted fine', text: 'Green is the cheapest board, red the dearest. The Hulk pays no tithe and asks no questions.' })),
      section('The Shelf, day by day', h('div', { class: 'charts' },
        lineChart(st.map((d) => d.cpi), 230, 110, { title: 'Cost of living', color: INK }),
        lineChart(st.map((d) => d.scripRate), 230, 110, { title: 'Scrip rate', color: GLASS }),
        lineChart(st.map((d) => d.unemployment * 100), 230, 110, { title: 'Out of work %', color: RUST, fmt: (v) => v.toFixed(0), zero: true }),
        lineChart(st.map((d) => d.gini), 230, 110, { title: 'Inequality (Gini)', color: INK }),
        lineChart(st.map((d) => d.rate * 100), 230, 110, { title: 'Bank rate % /wk', color: RUST, fmt: (v) => v.toFixed(1) }),
        lineChart(st.map((d) => d.paperRate), 230, 110, { title: 'Your name', color: GLASS }))),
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
    const makes = f.out ? GOOD_INFO[f.out].name : f.id === 'carriers' ? 'carriage between boards' : f.id === 'tavern' ? 'drink and talk' : f.id === 'bank' ? 'credit' : f.id === 'reeve' ? 'order, of a kind' : 'what the tithe misses';
    const card = h('article', { class: 'house' + (f.alive ? '' : ' dead') },
      h('header', null, h('h4', { text: f.name }), f.alive ? (mine > 50 ? h('span', { class: 'tag is-good', text: 'yours' }) : null) : h('span', { class: 'tag is-bad', text: 'bankrupt' })),
      h('p', { class: 'muted', text: f.blurb }),
      h('div', { class: 'statrow tight' },
        stat('Makes', makes),
        stat('Hands', `${f.workers.length}/${f.maxWorkers}`),
        stat('Wage', f.wage.toFixed(1) + ['  lean', '', '  generous'][f.wagePolicy]),
        stat('Profit /day', mk(f.profitAvg), f.profitAvg < 0 ? 'bad' : 'good'),
        stat('Coin', mk(f.cash)), stat('Owes the Bank', mk(f.loan), f.loan > 300 ? 'bad' : undefined),
        f.tide !== 'none' ? stat(f.tide === 'ebb' ? 'Works at ebb' : 'Works on the flood', pct(tf, 0), tf < 0.1 ? 'bad' : tf > 0.8 ? 'good' : undefined) : null),
      owners.length ? h('div', { class: 'owners' }, owners.map(([k, n]) => h('span', { class: 'own' + (k === 'player' ? ' me' : ''), style: `flex:${n}`, title: `${sim.ownerName(k)} — ${n}%` }, h('em', { text: `${sim.ownerName(k)} ${n}%` })))) : null,
    );
    const acts = h('div', { class: 'line wrap' });
    if (!f.alive) acts.append(btn(`Reopen it · ${mk(240 * sim.s.priceLevel)} marks`, () => run(act.recapitalise(sim, f.id)), { cls: 'primary', disabled: f.id === 'bank' || f.id === 'reeve' }));
    else if (owners.length) {
      acts.append(h('span', { class: 'num muted', text: `1% = ${price.toFixed(1)}` }),
        btn('Buy 5%', () => run(act.buyShares(sim, f.id, 5)), { cls: 'sm', disabled: forSale < 5 || p.cash < price * 5 * 1.04 }),
        btn('Buy 1%', () => run(act.buyShares(sim, f.id, 1)), { cls: 'sm', disabled: forSale < 1 || p.cash < price * 1.04 }),
        btn('Sell 5%', () => run(act.sellShares(sim, f.id, 5)), { cls: 'sm alt', disabled: mine < 5 }),
        btn('Sell 1%', () => run(act.sellShares(sim, f.id, 1)), { cls: 'sm alt', disabled: mine < 1 }));
      if (mine > 50) {
        acts.append(h('span', { class: 'seg' }, ['Lean', 'Fair', 'Generous'].map((t, i) =>
          h('button', { type: 'button', class: 'seg-b' + (f.wagePolicy === i ? ' on' : ''), text: t, onclick: () => { sfx('ui_tab'); if (f.wagePolicy !== i) run(act.setWagePolicy(sim, f.id, i)); } }))));
      }
    }
    card.append(acts);
    return card;
  };
  const houses = (): void => {
    page.append(
      h('p', { class: 'muted', text: 'Every house on the Shelf keeps books. Half of a day\'s profit is paid out to its owners; a majority sets the wage.' }),
      h('div', { class: 'houses' }, api.sim.s.firms.map(houseCard)),
    );
  };

  // ───────────── people ─────────────
  const people = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const met = s.agents.filter((a) => a.met).sort((a, b) => b.opinion - a.opinion);
    if (!met.length) {
      page.append(h('p', { class: 'muted', text: 'You have met nobody yet. Walk the boardwalks; people here talk to those who stop.' }));
      return;
    }
    page.append(h('p', { class: 'muted', text: `${met.length} of ${s.agents.length} people on the Shelf know your face. What one thinks of you leaks, slowly, to friends and kin.` }),
      h('div', { class: 'people' }, met.map((a) => {
        const f = sim.firm(a.firm);
        const owes = s.player.npcLoans.find((l) => l.agent === a.id);
        return h('article', { class: 'person' },
          h('header', null, h('h4', { text: a.name }), a.oldNote ? h('span', { class: 'tag is-bad', title: 'Still holds one of your mother\'s dead notes', text: `Vask note ${a.oldNote}` }) : null, owes ? h('span', { class: 'tag', text: `owes you ${mk(owes.owed)}` }) : null),
          h('p', { class: 'muted', text: `${a.role} · ${f ? f.name : 'out of work'} · ${a.trait} · wants ${a.goal}` }),
          h('div', { class: 'pmeters' },
            h('span', { class: 'cap', text: 'Thinks of you' }), meter(a.opinion / 100, { centred: true }), h('span', { class: 'num', text: a.opinion.toFixed(0) }),
            h('span', { class: 'cap', text: 'Getting by' }), meter(a.wellbeing, { tone: a.wellbeing < 0.5 ? 'is-bad' : 'is-good' }), h('span', { class: 'num', text: pct(a.wellbeing, 0) })),
          a.mem.length ? h('ul', { class: 'mem' }, [...a.mem].reverse().slice(0, 4).map((m) => h('li', { class: m.v < 0 ? 'is-bad' : 'is-good' }, h('span', { class: 'num', text: `d${Math.floor(m.t / 24) + 1}` }), ` remembers: ${m.kind}`))) : h('p', { class: 'muted fine', text: 'Has nothing particular to remember you by.' }));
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
      section('What is in hand', ms.length ? h('div', { class: 'missions' }, [...ms].sort((a, b) => order[a.state] - order[b.state] || Number(b.main) - Number(a.main)).map((m) =>
        h('article', { class: `ms ms-${m.state}` + (m.main ? ' ms-main' : '') },
          h('header', null, h('h4', { text: m.title }), h('span', { class: 'tag ' + (m.state === 'failed' ? 'is-bad' : m.state === 'done' ? 'is-good' : ''), text: m.state === 'active' ? (m.main ? 'the ledger' : 'a favour') : m.state })),
          h('p', { text: m.summary }),
          h('ul', { class: 'objs' }, m.objectives.map((o) => h('li', { class: o.done ? 'done' : '' }, h('i'), o.text)))))) : h('p', { class: 'muted', text: 'Nothing written here yet.' })),
      section(`Pages of the Vask ledger · ${found.length} of ${pages.length}`,
        found.length ? h('div', { class: 'pagelist' }, found.map((p) => h('button', { type: 'button', class: 'pg' + (reading?.id === p.id ? ' on' : ''), text: p.title, onclick: () => { sfx('page'); readPage = p.id; render(); } }))) : null,
        reading ? h('article', { class: 'leaf' }, h('h4', { text: reading.title }), h('p', { class: 'muted fine', text: reading.where }), ...reading.text.split(/\n+/).map((t) => h('p', { text: t })))
          : h('p', { class: 'muted', text: 'Your mother\'s ledger came to you with pages cut out. They are somewhere on the Shelf — some of them only when the sea allows.' }))));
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
      return [h('span', null, h('strong', { text: GOOD_INFO[g].name }), h('span', { class: 'muted', text: ' — ' + GOOD_INFO[g].blurb })), String(p.inv[g]), sim.bid('exchange', g).toFixed(1), mk(v)];
    });
    page.append(
      h('div', { class: 'statrow' },
        stat('Carrying', `${sim.invCount()} / ${p.cap}`, sim.invCount() >= p.cap ? 'warn' : undefined),
        stat('Worth at the Exchange', mk(total)),
        stat('Coin', mk(p.cash)), stat('Scrip', mk(p.scrip)),
        stat('Gleaning left this ebb', String(pv.gleanLeft)),
        stat('Raked and cut, all told', String(p.harvested))),
      section('In the satchel', table(['Good', 'Count', 'Exchange pays', 'Worth'], rows, { empty: 'Empty. The flats are free to anyone who can read a tide table.' })),
    );
    const stores = Object.entries(p.store);
    if (stores.length) {
      page.append(section('In your lofts', table(['Loft', 'Holding', 'Sill', 'State'], stores.map(([pid, st]) => {
        const pl = sim.plot(pid);
        const held = GOODS.filter((g) => st[g] > 0).map((g) => `${st[g]} ${GOOD_INFO[g].name.toLowerCase()}`).join(', ') || 'empty';
        return [pl?.name ?? pid, held, pl ? metres(pl.elev) : '—', h('span', { class: pl?.wet ? 'is-bad' : '', text: pl?.wet ? 'flooded — spoiling' : 'dry' })];
      }), { numericFrom: 2 })));
    }
  };

  const render = (): void => {
    if (!open) return;
    const sim = api.sim;
    stamp.textContent = `day ${sim.day} · ${clock(sim.s.t)} · sea ${metres(sim.level())}`;
    clear(tabs);
    for (const [id, label, key] of TABS) {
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
      page.append(h('p', { class: 'is-bad', text: 'This page of the book could not be read.' }));
      console.error(err);
    }
    page.scrollTop = top;
  };

  api.events.on('simReplaced', () => close());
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
