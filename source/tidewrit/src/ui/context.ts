import type { ContextPanel, GameApi } from '../game/api.ts';
import * as act from '../sim/actions.ts';
import { CAUSEWAY_ELEV } from '../sim/data.ts';
import { bindText, goodBlurb, goodName, goodUnit, firmName, newsText, num, onLangChange, ownerName, placeName, roleName, siteName, t } from '../i18n.ts';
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

/** Short board names for the narrow "elsewhere" column: `ctx.short.<market>`. */
const short = (m: MarketId): string => t(`ctx.short.${m}`);
/** `t` is shadowed by a time variable in the rest panel. */
const tr = (k: string, p?: Record<string, string | number>): string => t(k, p);

export function createContext(api: GameApi, root: HTMLElement, onOpenChange: () => void): Context {
  const title = h('h2');
  const sub = h('p', { class: 'ctx-sub muted' });
  const body = h('div', { class: 'ctx-body' });
  const sheet = h('div', { class: 'sheet ctx-sheet', role: 'dialog', 'aria-modal': 'true' }, h('header', { class: 'sheet-head' }, h('div', null, title, sub), bindText(btn('', () => close(), { cls: 'ghost', quiet: true }), 'common:actions.close')), body);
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
    title.textContent = placeName(m.name);
    sub.textContent = m.tithed ? t('ctx.market.tithed', { tithe: pct(s.gov.tithe, 1), turn: pct(m.spread, 0) }) : t('ctx.market.untithed', { turn: pct(m.spread, 0) });

    const tenders: [PayMethod, string, string][] = [
      ['coin', t('ctx.tender.coin'), t('ctx.tender.coinNote', { amount: mk(p.cash) })],
      ['scrip', t('ctx.tender.scrip'), `${mk(p.scrip)} @ ${num(s.bank.scripRate, 2)}`],
      ['paper', t('ctx.tender.paper'), t('ctx.tender.paperNote', { rate: num(sim.paperRate(), 2), limit: mk(sim.paperLimit()) })],
    ];
    const tenderSeg = h('div', { class: 'seg tender', role: 'group', 'aria-label': t('ctx.market.payWith') }, tenders.map(([id, label, note]) =>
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
        return h('span', { class: 'else-i ' + tone, title: `${placeName(s.markets[k].name)}: ${num(pr, 1)}` }, h('em', { text: short(k) }), ' ', num(pr, 1));
      }));
      const q1 = act.quoteBuy(sim, mid, g, 1, tender);
      const room = p.cap - sim.invCount();
      const canBuy = m.stock[g] >= 1 && room > 0;
      rows.push([
        h('span', { class: 'good', title: goodBlurb(g) }, h('strong', { text: goodName(g) }), h('span', { class: 'muted', text: ' / ' + goodUnit(g) })),
        h('span', { class: 'stockcell', title: t('ctx.market.stockTitle', { stock: num(m.stock[g]), usual: num(m.target[g]) }) }, meter(Math.min(1, stockRatio / 2), { tone: stockRatio < 0.5 ? 'is-bad' : stockRatio > 1.4 ? 'is-good' : '' }), h('span', { class: 'num', text: num(m.stock[g]) })),
        sparkline(m.hist[g] ?? []),
        num(sim.bid(mid, g), 1),
        num(sim.ask(mid, g), 1),
        elsewhere,
        num(p.inv[g]),
        h('span', { class: 'acts' },
          btn(t('ctx.market.buy'), () => run(act.buy(sim, mid, g, 1, tender)), { cls: 'sm', disabled: !canBuy, title: t('ctx.market.quote', { n: 1, price: num(q1, 1), tender: t(`ctx.tender.${tender}Short`) }) }),
          btn(num(5), () => run(act.buy(sim, mid, g, 5, tender)), { cls: 'sm', disabled: !canBuy, title: t('ctx.market.quote', { n: 5, price: num(act.quoteBuy(sim, mid, g, 5, tender), 1), tender: t(`ctx.tender.${tender}Short`) }) }),
          btn(t('ctx.market.max'), () => run(act.buy(sim, mid, g, 99, tender)), { cls: 'sm', disabled: !canBuy }),
          h('i', { class: 'gap' }),
          btn(t('ctx.market.sell'), () => run(act.sell(sim, mid, g, 1)), { cls: 'sm alt', disabled: p.inv[g] < 1 }),
          btn(num(5), () => run(act.sell(sim, mid, g, 5)), { cls: 'sm alt', disabled: p.inv[g] < 1 }),
          btn(t('ctx.market.all'), () => run(act.sell(sim, mid, g, p.inv[g])), { cls: 'sm alt', disabled: p.inv[g] < 1 })),
      ]);
    }
    const lvl = sim.level();
    const cw = sim.causewayOpen();
    const cwDt = hoursUntilCrossing(s.t, CAUSEWAY_ELEV - 0.1, sim.mods);
    body.append(
      h('div', { class: 'statrow' },
        stat(t('ctx.market.satchel'), `${num(sim.invCount())} / ${num(p.cap)}`, sim.invCount() >= p.cap ? 'warn' : undefined),
        stat(t('ctx.market.dealerCoin'), mk(m.cash), m.cash < 80 ? 'bad' : undefined),
        stat(t('ctx.market.sea'), metres(lvl)),
        stat(t('markets.causeway'), cw ? t('ctx.market.cwOpen', { span: span(cwDt) }) : t('ctx.market.cwUnder', { span: span(cwDt) }), cw ? 'good' : 'bad')),
      h('div', { class: 'tender-row' }, h('span', { class: 'cap', text: t('ctx.market.payWith') }), tenderSeg),
      table([t('markets.col.good'), t('ctx.market.col.onBoards'), t('ctx.market.col.trend'), t('ctx.market.col.theyPay'), t('ctx.market.col.theyAsk'), t('ctx.market.col.elsewhere'), t('markets.col.youHold'), ''], rows, { cls: 'market', numericFrom: 3, empty: t('ctx.market.nothing') }),
      h('p', { class: 'muted fine', text: t('ctx.market.note') }),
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
    title.textContent = t('places.bank');
    sub.textContent = t('ctx.bank.sub');
    if (b.failed) body.append(h('div', { class: 'banner bad', text: t('ctx.bank.failed') }));
    else if (b.run) body.append(h('div', { class: 'banner warn', text: t('ctx.bank.run') }));
    const ratio = sim.reserveRatio();
    body.append(h('div', { class: 'statrow' },
      stat(t('ctx.bank.scripPasses'), num(b.scripRate, 2), b.scripRate < 0.7 ? 'bad' : b.scripRate > 0.95 ? 'good' : undefined),
      stat(t('ctx.bank.reserves'), pct(ratio, 0), ratio < 0.15 ? 'bad' : undefined),
      stat(t('ctx.bank.confidence'), pct(b.confidence, 0), b.confidence < 0.45 ? 'bad' : undefined),
      stat(t('ctx.bank.lendingRate'), t('ctx.bank.perWeek', { rate: pct(b.rate, 1) })),
      stat(t('ctx.bank.yourCoin'), mk(p.cash)), stat(t('ctx.bank.yourScrip'), mk(p.scrip)), stat(t('ctx.bank.onDeposit'), mk(p.deposit))));

    // Lien
    if (p.lien > 0) {
      const left = p.lienDue - s.t;
      body.append(section(t('ctx.bank.lienTitle'),
        h('div', { class: 'line' },
          h('span', null, t('ctx.bank.owedInCoin') + ' ', h('strong', { class: 'num', text: mk(p.lien) }), ` · ${t('ctx.bank.due', { when: when(p.lienDue) })} `, h('span', { class: left < 24 ? 'is-bad' : 'muted', text: `(${left > 0 ? t('ledger.left', { span: span(left) }) : t('ledger.pastDue')})` })),
          btn(t('ctx.bank.payLien'), () => run(act.payLien(sim)), { cls: 'primary', disabled: p.cash < p.lien }))));
    }

    // Borrow
    const limit = sim.creditLimit();
    borrowAmt = Math.min(borrowAmt, Math.floor(limit));
    const rate = act.loanRate(sim);
    const daySeg = h('div', { class: 'seg' }, [3, 5, 7].map((d) => h('button', { type: 'button', class: 'seg-b' + (borrowDays === d ? ' on' : ''), text: t('ctx.bank.days', { count: d }), onclick: () => { sfx('ui_tab'); borrowDays = d; render(); } })));
    const quote = h('span', { class: 'num muted' });
    const setQuote = (): void => {
      quote.textContent = borrowAmt >= 5 ? t('ctx.bank.toRepay', { amount: mk(borrowAmt * Math.pow(1 + rate / 7, borrowDays)) }) : '';
    };
    setQuote();
    body.append(section(t('ctx.bank.borrow'),
      h('p', { class: 'muted', text: t('ctx.bank.advance', { limit: mk(limit), rate: pct(rate, 1) }) }),
      slider(t('ctx.bank.amount'), borrowAmt, limit, (v) => { borrowAmt = v; setQuote(); }),
      h('div', { class: 'line' }, daySeg, quote, btn(t('ctx.bank.takeLoan'), () => run(act.borrow(sim, borrowAmt, borrowDays)), { cls: 'primary', disabled: limit < 5 || b.run || b.failed }))));

    // Loans
    body.append(section(t('ctx.bank.owe'), table([t('ledger.col.loan'), t('ledger.col.owedScrip'), t('ctx.bank.inMarks'), t('ledger.col.ratePerWeek'), t('ledger.col.due'), ''],
      p.loans.map((l) => [
        t('ledger.loanNo', { n: l.id }), mk(l.principal), mk(l.principal * b.scripRate), pct(l.rate, 1),
        h('span', { class: s.t > l.due ? 'is-bad' : '', text: when(l.due) }),
        h('span', { class: 'acts' },
          btn(t('ctx.bank.repaySome', { amount: num(20) }), () => run(act.repay(sim, l.id, 20)), { cls: 'sm', disabled: p.scrip < 1 }),
          btn(t('ctx.bank.repayAll'), () => run(act.repay(sim, l.id, l.principal)), { cls: 'sm', disabled: p.scrip < 1 })),
      ]), { empty: t('ctx.bank.oweNothing') })));

    // Window: deposit, withdraw, exchange
    moveAmt = Math.max(5, moveAmt);
    body.append(section(t('ctx.bank.window'),
      slider(t('ctx.bank.amount'), moveAmt, Math.max(p.cash, p.deposit, p.scrip, 10), (v) => { moveAmt = v; }),
      h('div', { class: 'line wrap' },
        btn(t('ctx.bank.deposit'), () => run(act.deposit(sim, moveAmt)), { disabled: p.cash < 1 || b.failed, title: t('ctx.bank.depositTitle', { rate: pct(b.rate * 0.35, 1) }) }),
        btn(t('ctx.bank.withdraw'), () => run(act.withdraw(sim, moveAmt)), { disabled: p.deposit < 1 }),
        h('i', { class: 'gap' }),
        btn(t('ctx.bank.coinToScrip'), () => run(act.exchangeScrip(sim, false, moveAmt)), { disabled: p.cash < 1, title: t('ctx.bank.coinToScripTitle', { amount: num(0.99 / b.scripRate, 2) }) }),
        btn(t('ctx.bank.scripToCoin'), () => run(act.exchangeScrip(sim, true, moveAmt)), { disabled: p.scrip < 1, title: t('ctx.bank.scripToCoinTitle', { amount: num(0.99 * b.scripRate, 2) }) })),
      h('p', { class: 'muted fine', text: t('ctx.bank.drainNote') })));

    // Paper
    body.append(section(t('ledger.notes'), table([t('ledger.col.heldBy'), t('ledger.col.face'), t('ledger.col.due'), ''],
      p.paper.map((n) => [
        ownerName(sim, n.holder), mk(n.amount),
        h('span', { class: n.defaulted ? 'is-bad' : '', text: n.defaulted ? t('ctx.bank.dishonouredGrowing') : when(n.due) }),
        btn(t('ctx.bank.redeemNow'), () => run(act.redeemPaper(sim, n.id)), { cls: 'sm', disabled: p.cash < n.amount }),
      ]), { empty: t('ledger.noPaper') }),
      h('p', { class: 'muted fine', text: t('ctx.bank.nameNote', { rate: num(sim.paperRate(), 2) }) })));
  };

  // ───────────── plot ─────────────
  const plot = (pid: string): void => {
    const sim = api.sim;
    const s = sim.s;
    const pl = sim.plot(pid);
    const p = s.player;
    if (!pl) {
      title.textContent = t('ctx.plot.post');
      sub.textContent = '';
      body.append(h('p', { class: 'muted', text: t('ctx.plot.bare') }));
      return;
    }
    title.textContent = placeName(pl.name);
    const mine = pl.owner === 'player';
    sub.textContent = t('ctx.plot.sub', { kind: t(`ctx.plot.kind.${pl.kind}`), owner: ownerName(sim, pl.owner) });
    const mods = sim.mods;
    const dry = dryFraction(s.t, pl.elev, mods, 72);
    const cross = hoursUntilCrossing(s.t, pl.elev, mods);
    const peak = peakLevel(s.t, mods, 24);
    const value = sim.plotValue(pl);
    const tenants = s.agents.filter((a) => a.home === pl.id);
    const firm = s.firms.find((f) => f.site === pl.site);
    body.append(
      h('div', { class: 'statrow' },
        stat(t('ctx.plot.sill'), metres(pl.elev)),
        stat(t('almanac.seaNow'), metres(sim.level())),
        stat(t('ctx.plot.peak'), metres(peak), peak > pl.elev ? 'bad' : peak > pl.elev - 0.5 ? 'warn' : 'good'),
        stat(t('ctx.plot.dry'), pct(dry, 0), dry < 0.9 ? 'warn' : undefined),
        stat(t(pl.wet ? 'ctx.plot.waterLeaves' : 'ctx.plot.nextFlood'), Number.isFinite(cross) ? span(cross) : t('ctx.plot.notThisMoon'), pl.wet ? 'bad' : undefined)),
      h('div', { class: 'statrow' },
        stat(t('ledger.col.condition'), pct(pl.condition, 0), pl.condition < 0.5 ? 'bad' : pl.condition < 0.8 ? 'warn' : 'good'),
        stat(t('ledger.col.value'), mk(value)),
        stat(t('ledger.col.rentPerDay'), pl.rent > 0 ? num(pl.rent, 1) : '—'),
        stat(t('ctx.plot.timesFlooded'), num(pl.floodCount)),
        stat(t('ctx.plot.cover'), t(pl.insured ? 'ctx.plot.coverWritten' : 'ctx.plot.coverNone'), pl.insured ? 'good' : undefined)),
    );
    if (pl.wet) body.append(h('div', { class: 'banner bad', text: t('ctx.plot.wetBanner') }));
    body.append(section(t(pl.kind === 'home' ? 'ctx.plot.livesHere' : 'ctx.plot.worksHere'),
      tenants.length || firm
        ? h('ul', { class: 'plain' }, firm ? h('li', null, h('strong', { text: firmName(firm) }), ' — ' + (firm.alive ? t('ctx.plot.hands', { count: firm.workers.length }) : t('houses.bankrupt'))) : null,
            tenants.map((a) => h('li', null, a.met ? a.name : t('ctx.plot.notMet'), h('span', { class: 'muted', text: a.met ? ` — ${roleName(a.role)}${a.arrears > 1 ? t('ctx.plot.behindRent') : ''}` : '' }))))
        : h('p', { class: 'muted', text: t('ctx.plot.nobody') })));

    const acts = h('div', { class: 'line wrap' });
    if (!mine) {
      const price = act.plotPrice(sim, pid);
      acts.append(h('span', null, t('ctx.plot.asking') + ' ', h('strong', { class: 'num', text: mk(price) }), ' ' + t('ctx.plot.marksInCoin')), btn(t('ctx.plot.buyDeed'), () => run(act.buyPlot(sim, pid)), { cls: 'primary', disabled: p.cash < price }));
    } else {
      const rc = sim.repairCost(pl);
      acts.append(
        btn(pl.condition > 0.97 ? t('ctx.plot.sound') : t('ctx.plot.repair', { timber: num(rc.timber), marks: num(rc.marks) }), () => run(act.repair(sim, pid)), { disabled: pl.condition > 0.97 || pl.wet }),
        btn(pl.insured ? t('ctx.plot.cancelCover') : t('ctx.plot.writeCover', { amount: num(sim.premium(pl), 1) }), () => run(act.setInsured(sim, pid, !pl.insured)), { title: t('ctx.plot.coverTitle') }),
        btn(t('ctx.plot.sellBank', { amount: mk(value * 0.9) }), () => run(act.sellPlot(sim, pid)), { cls: 'danger' }));
      if (pl.kind !== 'store') {
        acts.append(h('span', { class: 'rentctl' }, h('span', { class: 'cap', text: t('ctx.plot.rent') }),
          btn('−', () => run(act.setRent(sim, pid, pl.rent - 0.5)), { cls: 'sm', disabled: pl.rent <= 0 }),
          h('span', { class: 'num', text: num(pl.rent, 1) }),
          btn('+', () => run(act.setRent(sim, pid, pl.rent + 0.5)), { cls: 'sm', disabled: pl.rent >= 12 })));
      }
    }
    body.append(section(t('ctx.plot.deed'), acts, mine && pl.id === 'vask' && p.lien > 0 ? h('p', { class: 'is-bad fine', text: t('ctx.plot.lienNote', { amount: mk(p.lien), due: when(p.lienDue) }) }) : null));

    const store = p.store[pid];
    if (mine && store) {
      const used = GOODS.reduce((x, g) => x + store[g], 0);
      const rows = GOODS.filter((g) => store[g] > 0 || p.inv[g] > 0).map((g): (Node | string | number)[] => [
        goodName(g), num(p.inv[g]), num(store[g]),
        h('span', { class: 'acts' },
          btn(t('ctx.loft.store1'), () => run(act.storeMove(sim, pid, g, 1)), { cls: 'sm', disabled: p.inv[g] < 1 }),
          btn(t('ctx.loft.storeAll'), () => run(act.storeMove(sim, pid, g, p.inv[g])), { cls: 'sm', disabled: p.inv[g] < 1 }),
          h('i', { class: 'gap' }),
          btn(t('ctx.loft.take1'), () => run(act.storeMove(sim, pid, g, -1)), { cls: 'sm alt', disabled: store[g] < 1 }),
          btn(t('ctx.loft.takeAll'), () => run(act.storeMove(sim, pid, g, -store[g])), { cls: 'sm alt', disabled: store[g] < 1 })),
      ]);
      body.append(section(t('ctx.loft.title', { used: num(used), cap: num(pl.storage) }), table([t('markets.col.good'), t('ctx.market.satchel'), t('ctx.loft.inLoft'), ''], rows, { empty: t('ctx.loft.empty') }),
        h('p', { class: 'muted fine', text: t('ctx.loft.note') })));
    }
  };

  // ───────────── rest ─────────────
  const rest = (where: string, cost: number): void => {
    const sim = api.sim;
    const s = sim.s;
    title.textContent = tr('ctx.rest.title');
    sub.textContent = siteName(where, where) + (cost > 0 ? ' · ' + tr('ctx.rest.bedCost', { amount: mk(cost) }) : '');
    const preview = h('div', { class: 'statrow' });
    const paint = (): void => {
      clear(preview);
      const t = s.t + restHours;
      const mods = sim.mods;
      const lvl = tideLevel(t, mods);
      const r = tideRate(t, mods);
      preview.append(
        stat(tr('ctx.rest.wake'), when(t)),
        stat(tr('ctx.rest.seaThen'), `${metres(lvl)} ${Math.abs(r) < 0.25 ? tr('ctx.rest.slack') : r > 0 ? '▲' : '▼'}`),
        stat(tr('markets.causeway'), tr(lvl < CAUSEWAY_ELEV - 0.1 ? 'markets.open' : 'markets.underWater'), lvl < CAUSEWAY_ELEV - 0.1 ? 'good' : 'bad'),
        stat(tr('ctx.rest.light'), tr((t % 24) >= 6 && (t % 24) < 19 ? 'ctx.rest.day' : 'ctx.rest.dark')));
    };
    paint();
    const out = h('span', { class: 'num set-v', text: tr('ctx.rest.hoursShort', { h: restHours }) });
    body.append(
      h('p', { text: tr('ctx.rest.intro') }),
      h('label', { class: 'set-row' }, h('span', { class: 'set-l', text: tr('ctx.rest.hours') }), h('input', {
        type: 'range', min: 1, max: 12, step: 1, value: String(restHours),
        oninput: (e: Event) => {
          restHours = Number((e.target as HTMLInputElement).value);
          out.textContent = tr('ctx.rest.hoursShort', { h: restHours });
          paint();
        },
      }), out),
      preview,
      h('div', { class: 'line' }, btn(tr('ctx.rest.sleep'), () => {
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
    title.textContent = t('ctx.notices.title');
    sub.textContent = t('ctx.notices.sub');
    const rows = s.contracts.map((c): (Node | string | number)[] => {
      const a = s.agents[c.agent];
      const left = c.deadline - s.t;
      const have = p.inv[c.good] >= c.qty;
      return [
        h('span', null, h('strong', { text: `${num(c.qty)} × ${goodName(c.good as Good)}` }), h('span', { class: 'muted', text: ' ' + t('ctx.notices.for', { who: a?.name ?? t('ctx.notices.someone') }) })),
        siteName(c.site, SITE[c.site]?.label ?? c.site),
        h('span', { class: left < 6 ? 'is-bad' : '', text: `${when(c.deadline)} (${span(left)})` }),
        mk(c.pay),
        c.taken
          ? btn(have ? t('ctx.notices.handOver') : t('ctx.notices.need', { n: num(c.qty) }), () => run(act.deliverContract(sim, c.id)), { cls: 'sm primary', disabled: !have })
          : btn(t('ctx.notices.take'), () => {
            c.taken = true;
            const place = SITE[c.site]?.label ?? c.site;
            run({ ok: true, msg: `Taken: ${c.qty} ${c.good} to ${place}.`, key: 'jobTaken', params: { good: c.good, qty: c.qty, place } });
          }, { cls: 'sm' }),
      ];
    });
    body.append(
      section(t('ctx.notices.work'), table([t('ctx.notices.col.wanted'), t('ctx.notices.col.deliverTo'), t('ctx.notices.col.by'), t('ctx.notices.col.pays'), ''], rows, { numericFrom: 3, empty: t('ctx.notices.noWork') }),
        h('p', { class: 'muted fine', text: t('ctx.notices.missed') })),
      section(t('ctx.notices.heard'), s.news.length
        ? h('ul', { class: 'news' }, [...s.news].reverse().slice(0, 24).map((n) => h('li', { class: 'n-' + n.kind }, h('span', { class: 'num muted', text: `${t('people.dayShort', { day: Math.floor(n.t / 24) + 1 })} ${clock(n.t)}` }), h('span', { text: newsText(n.text) }))))
        : h('p', { class: 'muted', text: t('ctx.notices.quiet') })),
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
      body.append(h('p', { class: 'is-bad', text: t('ui.unreadableLedger') }));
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
  // A language switch repaints the open panel in place.
  onLangChange(() => render());

  return {
    get open(): boolean {
      return !!panel;
    },
    close,
  };
}
