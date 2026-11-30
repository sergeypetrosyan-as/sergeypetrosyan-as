import type { ContextPanel, GameApi } from '../game/api.ts';
import * as act from '../sim/actions.ts';
import { CAUSEWAY_ELEV, GOOD_INFO } from '../sim/data.ts';
import { dryFraction, hoursUntilCrossing, peakLevel, tideLevel, tideRate } from '../sim/tide.ts';
import { GOODS } from '../sim/types.ts';
import type { Good, MarketId, PayMethod, Result } from '../sim/types.ts';
import { SITE } from '../world/layout.ts';
import { sparkline } from './charts.ts';
import { btn, clear, clock, h, meter, metres, mk, pct, section, sfx, span, stat, table, when } from './dom.ts';

/** Panels the world opens when the player uses something: a market stall, the bank counter, a deed post, a bed, the notice board. */

export interface Context {
  readonly open: boolean;
  close(): void;
}

const SHORT: Record<MarketId, string> = { exchange: 'Exch.', yard: 'Yard', quay: 'Quay', hulk: 'Hulk' };

export function createContext(api: GameApi, root: HTMLElement, onOpenChange: () => void): Context {
  const title = h('h2');
  const sub = h('p', { class: 'ctx-sub muted' });
  const body = h('div', { class: 'ctx-body' });
  const sheet = h('div', { class: 'sheet ctx-sheet', role: 'dialog', 'aria-modal': 'true' }, h('header', { class: 'sheet-head' }, h('div', null, title, sub), btn('Close', () => close(), { cls: 'ghost', quiet: true })), body);
  const overlay = h('div', { class: 'overlay ctx' }, sheet);
  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay) close();
  });
  root.append(overlay);

  let panel: ContextPanel | null = null;
  let tender: PayMethod = 'coin';
  let borrowAmt = 50;
  let borrowDays = 5;
  let moveAmt = 50;
  let restHours = 6;

  const close = (): void => {
    if (!panel) return;
    panel = null;
    overlay.classList.remove('on');
    sfx('ui_close');
    onOpenChange();
  };

  const run = (r: Result): void => {
    api.report(r);
    render();
  };

  // ───────────── market ─────────────
  const market = (mid: MarketId): void => {
    const sim = api.sim;
    const s = sim.s;
    const m = s.markets[mid];
    const p = s.player;
    title.textContent = m.name;
    sub.textContent = m.tithed ? `Tithe ${pct(s.gov.tithe, 1)} to the Reeve on every purchase · dealer's turn ${pct(m.spread, 0)}` : `No tithe, no receipts · dealer's turn ${pct(m.spread, 0)}`;

    const tenders: [PayMethod, string, string][] = [
      ['coin', 'Coin', `${mk(p.cash)} marks`],
      ['scrip', 'Sluice scrip', `${mk(p.scrip)} @ ${s.bank.scripRate.toFixed(2)}`],
      ['paper', 'Your own note', `${sim.paperRate().toFixed(2)} on the mark · up to ${mk(sim.paperLimit())}`],
    ];
    const tenderSeg = h('div', { class: 'seg tender', role: 'group', 'aria-label': 'Pay with' }, tenders.map(([id, label, note]) =>
      h('button', { type: 'button', class: 'seg-b' + (tender === id ? ' on' : ''), onclick: () => { sfx('ui_tab'); tender = id; render(); } }, h('strong', { text: label }), h('span', { class: 'num', text: note }))));

    const others = (Object.keys(s.markets) as MarketId[]).filter((k) => k !== mid);
    const rows: (Node | string | number)[][] = [];
    for (const g of GOODS) {
      if (!sim.trades(mid, g)) continue;
      const here = sim.price(mid, g);
      const stockRatio = m.stock[g] / m.target[g];
      const elsewhere = h('span', { class: 'else' }, others.filter((k) => sim.trades(k, g)).map((k) => {
        const pr = sim.price(k, g);
        const tone = pr > here * 1.1 ? 'is-good' : pr < here * 0.9 ? 'is-bad' : '';
        return h('span', { class: 'else-i ' + tone, title: `${s.markets[k].name}: ${pr.toFixed(1)}` }, h('em', { text: SHORT[k] }), ' ', pr.toFixed(1));
      }));
      const q1 = act.quoteBuy(sim, mid, g, 1, tender);
      const room = p.cap - sim.invCount();
      const canBuy = m.stock[g] >= 1 && room > 0;
      rows.push([
        h('span', { class: 'good', title: GOOD_INFO[g].blurb }, h('strong', { text: GOOD_INFO[g].name }), h('span', { class: 'muted', text: ' / ' + GOOD_INFO[g].unit })),
        h('span', { class: 'stockcell', title: `${m.stock[g].toFixed(0)} on the boards, ${m.target[g]} is usual` }, meter(Math.min(1, stockRatio / 2), { tone: stockRatio < 0.5 ? 'is-bad' : stockRatio > 1.4 ? 'is-good' : '' }), h('span', { class: 'num', text: m.stock[g].toFixed(0) })),
        sparkline(m.hist[g] ?? []),
        sim.bid(mid, g).toFixed(1),
        sim.ask(mid, g).toFixed(1),
        elsewhere,
        String(p.inv[g]),
        h('span', { class: 'acts' },
          btn('Buy', () => run(act.buy(sim, mid, g, 1, tender)), { cls: 'sm', disabled: !canBuy, title: `1 for ${q1.toFixed(1)} ${tender}` }),
          btn('5', () => run(act.buy(sim, mid, g, 5, tender)), { cls: 'sm', disabled: !canBuy, title: `5 for ${act.quoteBuy(sim, mid, g, 5, tender).toFixed(1)} ${tender}` }),
          btn('Max', () => run(act.buy(sim, mid, g, 99, tender)), { cls: 'sm', disabled: !canBuy }),
          h('i', { class: 'gap' }),
          btn('Sell', () => run(act.sell(sim, mid, g, 1)), { cls: 'sm alt', disabled: p.inv[g] < 1 }),
          btn('5', () => run(act.sell(sim, mid, g, 5)), { cls: 'sm alt', disabled: p.inv[g] < 1 }),
          btn('All', () => run(act.sell(sim, mid, g, p.inv[g])), { cls: 'sm alt', disabled: p.inv[g] < 1 })),
      ]);
    }
    const lvl = sim.level();
    const cw = sim.causewayOpen();
    const cwDt = hoursUntilCrossing(s.t, CAUSEWAY_ELEV - 0.1, sim.mods);
    body.append(
      h('div', { class: 'statrow' },
        stat('Satchel', `${sim.invCount()} / ${p.cap}`, sim.invCount() >= p.cap ? 'warn' : undefined),
        stat('Dealer\'s coin', mk(m.cash), m.cash < 80 ? 'bad' : undefined),
        stat('Sea', metres(lvl)),
        stat('Causeway', cw ? `open · shuts in ${span(cwDt)}` : `under water · ${span(cwDt)}`, cw ? 'good' : 'bad')),
      h('div', { class: 'tender-row' }, h('span', { class: 'cap', text: 'Pay with' }), tenderSeg),
      table(['Good', 'On the boards', 'Trend', 'They pay', 'They ask', 'Elsewhere', 'You hold', ''], rows, { cls: 'market', numericFrom: 3, empty: 'Nothing is traded here today.' }),
      h('p', { class: 'muted fine', text: 'Prices move with every sack bought or sold. Green elsewhere means dearer there — carry it. A note in your own name falls due in three days, in coin.' }),
    );
  };

  // ───────────── bank ─────────────
  const slider = (label: string, value: number, max: number, onInput: (v: number) => void): HTMLElement => {
    const hi = Math.max(1, Math.floor(max));
    const v0 = Math.min(value, hi);
    const out = h('span', { class: 'num set-v', text: mk(v0) });
    return h('label', { class: 'set-row' }, h('span', { class: 'set-l', text: label }), h('input', {
      type: 'range', min: 0, max: hi, step: hi > 200 ? 10 : 5, value: String(v0), disabled: max < 1,
      oninput: (e: Event) => {
        const v = Number((e.target as HTMLInputElement).value);
        out.textContent = mk(v);
        onInput(v);
      },
    }), out);
  };

  const bank = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const b = s.bank;
    const p = s.player;
    title.textContent = 'The Sluice Bank';
    sub.textContent = 'Keeper of the Weir, issuer of scrip. Loans are written and repaid in scrip; liens are paid in coin.';
    if (b.failed) body.append(h('div', { class: 'banner bad', text: 'The window is shut. The Bank has failed; deposits are cut and nothing is being paid out.' }));
    else if (b.run) body.append(h('div', { class: 'banner warn', text: 'There is a queue at the window. Holders are turning scrip into coin and the Bank is not lending.' }));
    const ratio = sim.reserveRatio();
    body.append(h('div', { class: 'statrow' },
      stat('Scrip passes at', b.scripRate.toFixed(2), b.scripRate < 0.7 ? 'bad' : b.scripRate > 0.95 ? 'good' : undefined),
      stat('Reserves', pct(ratio, 0), ratio < 0.15 ? 'bad' : undefined),
      stat('Confidence', pct(b.confidence, 0), b.confidence < 0.45 ? 'bad' : undefined),
      stat('Lending rate', pct(b.rate, 1) + ' /wk'),
      stat('Your coin', mk(p.cash)), stat('Your scrip', mk(p.scrip)), stat('On deposit', mk(p.deposit))));

    // Lien
    if (p.lien > 0) {
      const left = p.lienDue - s.t;
      body.append(section('The lien on the Vask house',
        h('div', { class: 'line' },
          h('span', null, 'Owed in coin: ', h('strong', { class: 'num', text: mk(p.lien) }), ` · due ${when(p.lienDue)} `, h('span', { class: left < 24 ? 'is-bad' : 'muted', text: left > 0 ? `(${span(left)} left)` : '(past due)' })),
          btn('Pay the lien', () => run(act.payLien(sim)), { cls: 'primary', disabled: p.cash < p.lien }))));
    }

    // Borrow
    const limit = sim.creditLimit();
    borrowAmt = Math.min(borrowAmt, Math.floor(limit));
    const rate = act.loanRate(sim);
    const daySeg = h('div', { class: 'seg' }, [3, 5, 7].map((d) => h('button', { type: 'button', class: 'seg-b' + (borrowDays === d ? ' on' : ''), text: `${d} days`, onclick: () => { sfx('ui_tab'); borrowDays = d; render(); } })));
    const quote = h('span', { class: 'num muted' });
    const setQuote = (): void => {
      quote.textContent = borrowAmt >= 5 ? `≈ ${mk(borrowAmt * Math.pow(1 + rate / 7, borrowDays))} scrip to repay` : '';
    };
    setQuote();
    body.append(section('Borrow',
      h('p', { class: 'muted', text: `The Bank will advance you up to ${mk(limit)} in scrip at ${pct(rate, 1)} a week, against your deeds, shares, deposit and standing.` }),
      slider('Amount', borrowAmt, limit, (v) => { borrowAmt = v; setQuote(); }),
      h('div', { class: 'line' }, daySeg, quote, btn('Take the loan', () => run(act.borrow(sim, borrowAmt, borrowDays)), { cls: 'primary', disabled: limit < 5 || b.run || b.failed }))));

    // Loans
    body.append(section('What you owe the Bank', table(['Loan', 'Owed (scrip)', 'In marks today', 'Rate /wk', 'Due', ''],
      p.loans.map((l) => [
        `No. ${l.id}`, mk(l.principal), mk(l.principal * b.scripRate), pct(l.rate, 1),
        h('span', { class: s.t > l.due ? 'is-bad' : '', text: when(l.due) }),
        h('span', { class: 'acts' },
          btn('Repay 20', () => run(act.repay(sim, l.id, 20)), { cls: 'sm', disabled: p.scrip < 1 }),
          btn('Repay all', () => run(act.repay(sim, l.id, l.principal)), { cls: 'sm', disabled: p.scrip < 1 })),
      ]), { empty: 'You owe the Bank nothing.' })));

    // Window: deposit, withdraw, exchange
    moveAmt = Math.max(5, moveAmt);
    body.append(section('At the window',
      slider('Amount', moveAmt, Math.max(p.cash, p.deposit, p.scrip, 10), (v) => { moveAmt = v; }),
      h('div', { class: 'line wrap' },
        btn('Deposit coin', () => run(act.deposit(sim, moveAmt)), { disabled: p.cash < 1 || b.failed, title: `Earns ${pct(b.rate * 0.35, 1)} a week — while the Bank stands` }),
        btn('Withdraw', () => run(act.withdraw(sim, moveAmt)), { disabled: p.deposit < 1 }),
        h('i', { class: 'gap' }),
        btn('Coin → scrip', () => run(act.exchangeScrip(sim, false, moveAmt)), { disabled: p.cash < 1, title: `1 mark buys ${(0.99 / b.scripRate).toFixed(2)} scrip` }),
        btn('Scrip → coin', () => run(act.exchangeScrip(sim, true, moveAmt)), { disabled: p.scrip < 1, title: `1 scrip pays ${(0.99 * b.scripRate).toFixed(2)} marks — out of the Bank's reserves` })),
      h('p', { class: 'muted fine', text: 'Every scrip you cash drains the Bank\'s reserves. Enough of that, from enough people, is a run.' })));

    // Paper
    body.append(section('Notes in your name', table(['Held by', 'Face', 'Due', ''],
      p.paper.map((n) => [
        sim.ownerName(n.holder), mk(n.amount),
        h('span', { class: n.defaulted ? 'is-bad' : '', text: n.defaulted ? 'dishonoured — growing' : when(n.due) }),
        btn('Redeem now', () => run(act.redeemPaper(sim, n.id)), { cls: 'sm', disabled: p.cash < n.amount }),
      ]), { empty: 'No paper of yours is out.' }),
      h('p', { class: 'muted fine', text: `Your name passes at ${sim.paperRate().toFixed(2)} on the mark. Notes honoured — early, especially — raise it. One dishonoured undoes five paid.` })));
  };

  // ───────────── plot ─────────────
  const plot = (pid: string): void => {
    const sim = api.sim;
    const s = sim.s;
    const pl = sim.plot(pid);
    const p = s.player;
    if (!pl) {
      title.textContent = 'Deed post';
      sub.textContent = '';
      body.append(h('p', { class: 'muted', text: 'The post is bare. No deed is registered here.' }));
      return;
    }
    title.textContent = pl.name;
    const mine = pl.owner === 'player';
    sub.textContent = `${{ home: 'Dwelling', shop: 'Shop', works: 'Works', store: 'Store-loft' }[pl.kind]} · deed held by ${sim.ownerName(pl.owner)}`;
    const mods = sim.mods;
    const dry = dryFraction(s.t, pl.elev, mods, 72);
    const cross = hoursUntilCrossing(s.t, pl.elev, mods);
    const peak = peakLevel(s.t, mods, 24);
    const value = sim.plotValue(pl);
    const tenants = s.agents.filter((a) => a.home === pl.id);
    const firm = s.firms.find((f) => f.site === pl.site);
    body.append(
      h('div', { class: 'statrow' },
        stat('Sill stands at', metres(pl.elev)),
        stat('Sea now', metres(sim.level())),
        stat('Peak in 24 h', metres(peak), peak > pl.elev ? 'bad' : peak > pl.elev - 0.5 ? 'warn' : 'good'),
        stat('Dry, next 3 days', pct(dry, 0), dry < 0.9 ? 'warn' : undefined),
        stat(pl.wet ? 'Water leaves in' : 'Next flood', Number.isFinite(cross) ? span(cross) : 'not this moon', pl.wet ? 'bad' : undefined)),
      h('div', { class: 'statrow' },
        stat('Condition', pct(pl.condition, 0), pl.condition < 0.5 ? 'bad' : pl.condition < 0.8 ? 'warn' : 'good'),
        stat('Value', mk(value)),
        stat('Rent / day', pl.rent > 0 ? pl.rent.toFixed(1) : '—'),
        stat('Times flooded', String(pl.floodCount)),
        stat('Flood cover', pl.insured ? 'written' : 'none', pl.insured ? 'good' : undefined)),
    );
    if (pl.wet) body.append(h('div', { class: 'banner bad', text: 'The sea is over the sill. Every hour of this costs the house.' }));
    body.append(section(pl.kind === 'home' ? 'Who lives here' : 'Who works here',
      tenants.length || firm
        ? h('ul', { class: 'plain' }, firm ? h('li', null, h('strong', { text: firm.name }), firm.alive ? ` — ${firm.workers.length} hands` : ' — bankrupt') : null,
            tenants.map((a) => h('li', null, a.met ? a.name : 'Someone you have not met', h('span', { class: 'muted', text: a.met ? ` — ${a.role}${a.arrears > 1 ? ', behind on rent' : ''}` : '' }))))
        : h('p', { class: 'muted', text: 'Nobody. The boards are swelling.' })));

    const acts = h('div', { class: 'line wrap' });
    if (!mine) {
      const price = act.plotPrice(sim, pid);
      acts.append(h('span', null, 'Asking ', h('strong', { class: 'num', text: mk(price) }), ' marks in coin'), btn('Buy the deed', () => run(act.buyPlot(sim, pid)), { cls: 'primary', disabled: p.cash < price }));
    } else {
      const rc = sim.repairCost(pl);
      acts.append(
        btn(pl.condition > 0.97 ? 'Sound' : `Repair · ${rc.timber} timber + ${rc.marks} marks`, () => run(act.repair(sim, pid)), { disabled: pl.condition > 0.97 || pl.wet }),
        btn(pl.insured ? 'Cancel flood cover' : `Write flood cover · ${sim.premium(pl).toFixed(1)} /day`, () => run(act.setInsured(sim, pid, !pl.insured)), { title: 'Priced each midnight on the coming day\'s odds. Pays for repairs when the water leaves.' }),
        btn(`Sell to the Bank · ${mk(value * 0.9)}`, () => run(act.sellPlot(sim, pid)), { cls: 'danger' }));
      if (pl.kind !== 'store') {
        acts.append(h('span', { class: 'rentctl' }, h('span', { class: 'cap', text: 'Rent' }),
          btn('−', () => run(act.setRent(sim, pid, pl.rent - 0.5)), { cls: 'sm', disabled: pl.rent <= 0 }),
          h('span', { class: 'num', text: pl.rent.toFixed(1) }),
          btn('+', () => run(act.setRent(sim, pid, pl.rent + 0.5)), { cls: 'sm', disabled: pl.rent >= 12 })));
      }
    }
    body.append(section('The deed', acts, mine && pl.id === 'vask' && p.lien > 0 ? h('p', { class: 'is-bad fine', text: `The Bank holds a lien of ${mk(p.lien)} on this house, due ${when(p.lienDue)}.` }) : null));

    const store = p.store[pid];
    if (mine && store) {
      const used = GOODS.reduce((x, g) => x + store[g], 0);
      const rows = GOODS.filter((g) => store[g] > 0 || p.inv[g] > 0).map((g): (Node | string | number)[] => [
        GOOD_INFO[g].name, String(p.inv[g]), String(store[g]),
        h('span', { class: 'acts' },
          btn('Store 1', () => run(act.storeMove(sim, pid, g, 1)), { cls: 'sm', disabled: p.inv[g] < 1 }),
          btn('Store all', () => run(act.storeMove(sim, pid, g, p.inv[g])), { cls: 'sm', disabled: p.inv[g] < 1 }),
          h('i', { class: 'gap' }),
          btn('Take 1', () => run(act.storeMove(sim, pid, g, -1)), { cls: 'sm alt', disabled: store[g] < 1 }),
          btn('Take all', () => run(act.storeMove(sim, pid, g, -store[g])), { cls: 'sm alt', disabled: store[g] < 1 })),
      ]);
      body.append(section(`The loft · ${used} / ${pl.storage}`, table(['Good', 'Satchel', 'In the loft', ''], rows, { empty: 'Empty loft, empty satchel.' }),
        h('p', { class: 'muted fine', text: 'Goods in a flooded loft spoil by the hour. Buy when the boards are full, sell when the causeway is shut.' })));
    }
  };

  // ───────────── rest ─────────────
  const rest = (where: string, cost: number): void => {
    const sim = api.sim;
    const s = sim.s;
    title.textContent = 'Rest';
    sub.textContent = `${where}${cost > 0 ? ` · ${mk(cost)} marks for the bed` : ''}`;
    const preview = h('div', { class: 'statrow' });
    const paint = (): void => {
      clear(preview);
      const t = s.t + restHours;
      const mods = sim.mods;
      const lvl = tideLevel(t, mods);
      const r = tideRate(t, mods);
      preview.append(
        stat('You wake', when(t)),
        stat('The sea then', `${metres(lvl)} ${Math.abs(r) < 0.25 ? 'slack' : r > 0 ? '▲' : '▼'}`),
        stat('Causeway', lvl < CAUSEWAY_ELEV - 0.1 ? 'open' : 'under water', lvl < CAUSEWAY_ELEV - 0.1 ? 'good' : 'bad'),
        stat('Light', (t % 24) >= 6 && (t % 24) < 19 ? 'day' : 'dark'));
    };
    paint();
    const out = h('span', { class: 'num set-v', text: `${restHours} h` });
    body.append(
      h('p', { text: 'The world does not wait while you sleep. Tides turn, wages are paid, notes fall due.' }),
      h('label', { class: 'set-row' }, h('span', { class: 'set-l', text: 'Hours' }), h('input', {
        type: 'range', min: 1, max: 12, step: 1, value: String(restHours),
        oninput: (e: Event) => {
          restHours = Number((e.target as HTMLInputElement).value);
          out.textContent = `${restHours} h`;
          paint();
        },
      }), out),
      preview,
      h('div', { class: 'line' }, btn('Sleep', () => {
        const r = api.rest(restHours);
        api.report(r);
        if (r.ok) close();
        else render();
      }, { cls: 'primary', disabled: s.player.cash < cost })),
    );
  };

  // ───────────── notices ─────────────
  const notices = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const p = s.player;
    title.textContent = 'The Notice Board';
    sub.textContent = 'Carrying work, by the tide. And what the Shelf is saying.';
    const rows = s.contracts.map((c): (Node | string | number)[] => {
      const a = s.agents[c.agent];
      const left = c.deadline - s.t;
      const have = p.inv[c.good] >= c.qty;
      return [
        h('span', null, h('strong', { text: `${c.qty} × ${GOOD_INFO[c.good as Good].name}` }), h('span', { class: 'muted', text: ` for ${a?.name ?? 'someone'}` })),
        SITE[c.site]?.label ?? c.site,
        h('span', { class: left < 6 ? 'is-bad' : '', text: `${when(c.deadline)} (${span(left)})` }),
        mk(c.pay),
        c.taken
          ? btn(have ? 'Hand over' : `Need ${c.qty}`, () => run(act.deliverContract(sim, c.id)), { cls: 'sm primary', disabled: !have })
          : btn('Take the job', () => { c.taken = true; run({ ok: true, msg: `Taken: ${c.qty} ${GOOD_INFO[c.good as Good].name.toLowerCase()} to ${SITE[c.site]?.label ?? c.site}.` }); }, { cls: 'sm' }),
      ];
    });
    body.append(
      section('Carrying work', table(['Wanted', 'Deliver to', 'By', 'Pays', ''], rows, { numericFrom: 3, empty: 'No work posted. Come back after midnight.' }),
        h('p', { class: 'muted fine', text: 'A job taken and missed is remembered by the one who posted it.' })),
      section('Heard on the Shelf', s.news.length
        ? h('ul', { class: 'news' }, [...s.news].reverse().slice(0, 24).map((n) => h('li', { class: 'n-' + n.kind }, h('span', { class: 'num muted', text: `d${Math.floor(n.t / 24) + 1} ${clock(n.t)}` }), h('span', { text: n.text }))))
        : h('p', { class: 'muted', text: 'Quiet. Give it a day.' })),
    );
  };

  const render = (): void => {
    if (!panel) return;
    const top = body.scrollTop;
    clear(body);
    try {
      if (panel.kind === 'market') market(panel.market);
      else if (panel.kind === 'bank') bank();
      else if (panel.kind === 'plot') plot(panel.plot);
      else if (panel.kind === 'rest') rest(panel.where, panel.cost);
      else notices();
    } catch (err) {
      body.append(h('p', { class: 'is-bad', text: 'This page of the ledger could not be read.' }));
      console.error(err);
    }
    body.scrollTop = top;
  };

  api.events.on('context', ({ panel: next }) => {
    if (!next) {
      close();
      return;
    }
    const was = !!panel;
    panel = next;
    overlay.classList.add('on');
    overlay.dataset.kind = next.kind;
    body.scrollTop = 0;
    render();
    sfx('ui_open');
    if (!was) onOpenChange();
  });
  api.events.on('simReplaced', () => close());

  return {
    get open(): boolean {
      return !!panel;
    },
    close,
  };
}
