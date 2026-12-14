/** Every screen outside a match, and the router between them. */
import { LEVELS, type Level } from '../ai/ai.ts';
import { audio } from '../audio/audio.ts';
import { CARDS, CHOIRS, COLLECTIBLE } from '../engine/cards.ts';
import { STARTER_DECKS, deckProblem, maxCopies } from '../engine/decks.ts';
import type { CardId, Choir } from '../engine/types.ts';
import { DECK_SIZE } from '../engine/types.ts';
import { NIGHTS, dailyFor, nightConfig } from '../meta/campaign.ts';
import {
  ACHIEVEMENTS, FINISHES, activeDeck, allDecks, buyFinish, castCard, castCost, collectionProgress, deckChoir, deleteDeck, rankOf, saveDeck,
} from '../meta/progression.ts';
import { store } from '../meta/store.ts';
import {
  achName, achText, cardName, choirName, dayText, deckBlurb, deckName, finishName, finishNote, levelName, messageText,
  mountLanguageSwitcher, nightIntro, nightRival, nightRule, nightTitle, num, omenName, onLangChange, percent, rankName, signed, t,
} from '../i18n.ts';
import { CHOIR_COLOR, glyph } from './art.ts';
import { cardEl, inspect, tilt } from './cardview.ts';
import { type Child, clear, confirmBox, h, toast } from './dom.ts';
import { MatchView, type MatchSetup } from './match.ts';
import { rulesBody, showRules, tutorialCoach, tutorialConfig } from './rules.ts';
import type { Sky } from './sky.ts';

const newSeed = (): number => (Math.random() * 2 ** 31) | 0;

export class App {
  private match: MatchView | null = null;
  /** Rebuilds the screen on show, for a language switch outside a match (null during a match). */
  private redraw: (() => void) | null = null;
  /** True while `redraw` runs: keep the scroll position and the focus where they are. */
  private relocalizing = false;
  /** Language switchers of the screen on show, and of the one being built. */
  private switchers: (() => void)[] = [];
  private pendingSwitchers: (() => void)[] = [];

  constructor(private host: HTMLElement, private sky: Sky) {
    onLangChange(() => this.relocalize());
    store.subscribe((s) => this.applySettings(s.settings));
    this.applySettings(store.get().settings);
    window.addEventListener('pointerdown', () => audio.unlock(), { once: true });
    window.addEventListener('keydown', () => audio.unlock(), { once: true });
  }

  private applySettings(st: ReturnType<typeof store.get>['settings']): void {
    audio.setVolumes(st);
    const reduce = st.reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.toggle('reduce-motion', reduce);
    this.sky.setStill(reduce);
  }

  /** Screens are plain DOM built from the save: on a language switch the open one is rebuilt in place. */
  private relocalize(): void {
    if (this.match || !this.redraw) return;
    const hadSwitcher = !!document.activeElement?.closest('.lsw');
    const y = window.scrollY;
    const top = this.host.scrollTop;
    this.relocalizing = true;
    try {
      this.redraw();
    } finally {
      this.relocalizing = false;
    }
    window.scrollTo(0, y);
    this.host.scrollTop = top;
    if (hadSwitcher) this.host.querySelector<HTMLElement>('.lsw-btn')?.focus({ preventScroll: true });
  }

  /** The language switcher, mounted into a screen (menu and settings; the pause dialog mounts its own). */
  private switcher(placement: 'up' | 'down' = 'down'): HTMLElement {
    const host = h('div', { class: 'lang-slot' });
    this.pendingSwitchers.push(mountLanguageSwitcher(host, { placement }));
    return host;
  }

  private show(el: HTMLElement, redraw: (() => void) | null = null): void {
    this.match?.destroy();
    this.match = null;
    this.redraw = redraw;
    for (const off of this.switchers) off();
    this.switchers = this.pendingSwitchers;
    this.pendingSwitchers = [];
    clear(this.host);
    this.host.append(el);
    if (this.relocalizing) return;
    el.classList.add('enter');
    window.scrollTo(0, 0);
    this.host.scrollTop = 0;
    const focus = el.querySelector<HTMLElement>('h1, h2, .btn.primary');
    focus?.setAttribute('tabindex', focus.tagName.startsWith('H') ? '-1' : '0');
    focus?.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------ frame */

  private page(title: string, sub: string, ...body: Child[]): HTMLElement {
    const back = h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('page.back') }, '←');
    back.addEventListener('click', () => this.menu());
    this.sky.set(0);
    return h('div', { class: 'page' }, h('header', { class: 'page-top' }, back, h('div', {}, h('h1', {}, title), h('p', {}, sub)), this.chip()), h('div', { class: 'page-body' }, ...body));
  }

  private chip(): HTMLElement {
    const s = store.get();
    const r = rankOf(s.xp);
    const pct = r.next ? ((s.xp - r.floor) / (r.next - r.floor)) * 100 : 100;
    return h(
      'div',
      { class: 'chip', title: r.next ? t('chip.toNext', { count: r.next - s.xp }) : t('chip.highest') },
      h('span', { class: 'rank' }, rankName(r.index), h('i', { class: 'bar' }, h('i', { style: `width:${pct}%` }))),
      h('span', { class: 'filings', title: t('chip.filings') }, h('span', { html: glyph('gear') }), num(s.filings)),
    );
  }

  /* ------------------------------------------------------------- menu */

  menu(): void {
    const s = store.get();
    this.sky.set(-0.05);
    const next = NIGHTS[s.vigil];
    const item = (label: string, sub: string, fn: () => void, primary = false, badge?: string): HTMLElement =>
      h('button', { class: `menu-item${primary ? ' primary' : ''}`, type: 'button', onclick: () => { audio.pick(); fn(); } }, h('b', {}, label), h('span', {}, sub), badge ? h('em', {}, badge) : null);
    const today = dailyFor(new Date());
    const daily = s.daily[today.key];
    const el = h(
      'div',
      { class: 'menu' },
      h(
        'div',
        { class: 'brand' },
        h('p', { class: 'eyebrow' }, t('menu.eyebrow')),
        h('h1', { class: 'logo', 'aria-label': 'SKYHINGE' }, 'SKY', h('span', { class: 'hinge', html: glyph('pendulum') }), 'HINGE'),
        h('p', { class: 'tag' }, t('menu.tagline')),
      ),
      h(
        'nav',
        { class: 'menu-list', 'aria-label': t('menu.navLabel') },
        !s.tutorialDone ? item(t('menu.lesson.label'), t('menu.lesson.sub'), () => this.tutorial(), true) : null,
        item(t('menu.vigil.label'), next ? t('menu.vigil.next', { n: s.vigil + 1, total: NIGHTS.length, rival: nightRival(next.id) }) : t('menu.vigil.done'), () => this.vigil(), s.tutorialDone),
        item(t('menu.open.label'), t('menu.open.sub'), () => this.open()),
        item(t('menu.daily.label'), t('menu.daily.sub', { a: choirName(today.playerChoir), b: choirName(today.rivalChoir) }), () => this.daily(), false, daily?.won ? t('menu.daily.answered') : t('menu.daily.new')),
        item(t('menu.hotseat.label'), t('menu.hotseat.sub'), () => this.hotseat()),
        item(t('menu.foundry.label'), t('menu.foundry.sub'), () => this.collection()),
        item(t('menu.almanac.label'), t('menu.almanac.sub'), () => this.almanac()),
        h('div', { class: 'menu-small' },
          s.tutorialDone ? h('button', { class: 'link', type: 'button', onclick: () => this.tutorial() }, t('menu.replayLesson')) : null,
          h('button', { class: 'link', type: 'button', onclick: () => showRules() }, t('menu.howTo')),
          h('button', { class: 'link', type: 'button', onclick: () => this.settings() }, t('common:actions.settings'))),
      ),
      h('div', { class: 'menu-foot' }, this.chip(), this.switcher('up'), h('span', {}, t('menu.deck', { name: deckName(activeDeck(s)) }))),
    );
    this.show(el, () => this.menu());
  }

  /* ----------------------------------------------------------- matches */

  private play(setup: Omit<MatchSetup, 'onMenu'> & { onMenu?: () => void }): void {
    const full: MatchSetup = { onMenu: () => this.menu(), ...setup };
    const m = new MatchView(full, this.sky);
    this.show(m.root);
    this.match = m;
  }

  tutorial(): void {
    const lesson = tutorialConfig();
    this.play({
      mode: 'tutorial', config: lesson.config, prepare: lesson.prepare, seats: ['human', 'easy'], level: 'easy',
      title: () => t('menu.lesson.label'), rivalName: () => nightRival('tamsin'), coach: tutorialCoach,
      onAgain: () => this.tutorial(),
    });
  }

  private playNight(i: number): void {
    const n = NIGHTS[i];
    const deck = activeDeck(store.get()).cards;
    this.play({
      mode: 'vigil', config: nightConfig(n, deck, newSeed()), seats: ['human', n.level], level: n.level,
      title: () => t('vigil.matchTitle', { n: i + 1, title: nightTitle(n.id) }), rivalName: () => nightRival(n.id), night: i,
      onAgain: () => this.playNight(i),
      onNext: i + 1 < NIGHTS.length ? () => this.vigil() : undefined,
      onMenu: () => this.vigil(),
    });
  }

  vigil(): void {
    const s = store.get();
    const list = h('ol', { class: 'nights' });
    NIGHTS.forEach((n, i) => {
      const done = i < s.vigil;
      const open = i <= s.vigil;
      const c = CHOIR_COLOR[n.choir];
      const reward = n.reward.card ? cardName(n.reward.card) : '';
      list.append(
        h(
          'li',
          { class: `night${done ? ' done' : ''}${open ? '' : ' locked'}${i === s.vigil ? ' current' : ''}`, style: `--c:${c.main}` },
          h('span', { class: 'num' }, num(i + 1)),
          h('div', { class: 'who' },
            h('b', {}, nightRival(n.id)),
            h('span', {}, nightTitle(n.id)),
            open ? h('p', {}, nightIntro(n.id)) : h('p', {}, t('vigil.locked')),
            open ? h('p', { class: 'house' }, h('b', {}, t('vigil.houseRule')), ' ', nightRule(n.id)) : null),
          h('div', { class: 'side' },
            h('span', { class: 'lvl' }, `${choirName(n.choir)} · ${levelName(n.level)}`),
            h('span', { class: 'prize' }, done ? t('vigil.cleared') : reward ? t('vigil.prizeCard', { count: n.reward.filings, card: reward }) : t('vigil.prize', { count: n.reward.filings })),
            open ? h('button', { class: `btn${i === s.vigil ? ' primary' : ''}`, type: 'button', onclick: () => this.playNight(i) }, done ? t('vigil.ringAgain') : t('vigil.ring')) : h('span', { class: 'lock', html: glyph('chain') })),
        ),
      );
    });
    this.show(this.page(t('menu.vigil.label'), t('vigil.sub'), this.deckPicker(), list), () => this.vigil());
  }

  /** A row for choosing the deck you take into a match. */
  private deckPicker(onChange?: () => void): HTMLElement {
    const s = store.get();
    const sel = h('select', { 'aria-label': t('deckPick.label') }, ...allDecks(s).map((d) => h('option', { value: d.id, selected: d.id === s.activeDeck }, t('deckPick.option', { name: deckName(d), choir: choirName(deckChoir(d.cards)) }))));
    sel.addEventListener('change', () => {
      store.update((x) => ({ ...x, activeDeck: sel.value }));
      onChange?.();
    });
    return h('label', { class: 'deck-pick' }, h('span', {}, t('deckPick.label')), sel, h('button', { class: 'link', type: 'button', onclick: () => this.decks() }, t('deckPick.edit')));
  }

  open(picked: { level: Level; rival: string } = { level: 'medium', rival: 'random' }): void {
    let level: Level = picked.level;
    let rival = picked.rival;
    const levels = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': t('open.levelGroup') });
    const note = h('p', { class: 'hint' });
    const drawLevels = (): void => {
      clear(levels);
      for (const l of LEVELS) levels.append(h('button', { class: `seg-btn${l === level ? ' on' : ''}`, type: 'button', role: 'radio', 'aria-checked': String(l === level), onclick: () => { level = l; drawLevels(); } }, levelName(l)));
      note.textContent = t(`open.notes.${level}`);
    };
    drawLevels();
    const rivals = h('div', { class: 'rival-grid' });
    const drawRivals = (): void => {
      clear(rivals);
      const opts = [{ id: 'random', name: t('open.anyName'), blurb: t('open.anyBlurb'), choir: 'unsung' as Choir }, ...STARTER_DECKS.map((d) => ({ ...d, name: deckName(d), blurb: deckBlurb(d.id) }))];
      for (const d of opts) {
        const c = CHOIR_COLOR[d.choir];
        rivals.append(h('button', { class: `rival-opt${rival === d.id ? ' on' : ''}`, type: 'button', style: `--c:${c.main}`, onclick: () => { rival = d.id; drawRivals(); } }, h('b', {}, d.name), h('span', {}, d.blurb)));
      }
    };
    drawRivals();
    const start = (): void => {
      const pick = rival === 'random' ? STARTER_DECKS[Math.floor(Math.random() * STARTER_DECKS.length)] : STARTER_DECKS.find((d) => d.id === rival)!;
      const go = (): void => {
        this.play({
          mode: 'open', config: { seed: newSeed(), decks: [activeDeck(store.get()).cards, pick.cards] }, seats: ['human', level], level,
          title: () => t('menu.open.label'), rivalName: () => t('open.rivalName', { choir: choirName(pick.choir) }), onAgain: go, onMenu: () => this.open({ level, rival }),
        });
      };
      go();
    };
    this.show(this.page(t('menu.open.label'), t('open.sub'),
      h('div', { class: 'panel' }, this.deckPicker(), h('h3', {}, t('open.rival')), rivals, h('h3', {}, t('open.level')), levels, note, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: start }, t('vigil.ring'))))),
    () => this.open({ level, rival }));
  }

  daily(): void {
    const d = dailyFor(new Date());
    const rec = store.get().daily[d.key];
    const run = (): void => this.play({
      mode: 'daily', config: { seed: d.seed, decks: [d.playerDeck, d.rivalDeck], omens: d.omens, first: 0 }, seats: ['human', d.level], level: d.level,
      title: () => t('daily.matchTitle', { date: dayText(d.key) }), rivalName: () => t('open.rivalName', { choir: choirName(d.rivalChoir) }), dailyKey: d.key, onAgain: run, onMenu: () => this.daily(),
    });
    const preview = h('div', { class: 'mini-deck' }, ...[...new Set(d.playerDeck)].map((id) => {
      const el = cardEl(id, { size: 'sm', count: `×${num(d.playerDeck.filter((x) => x === id).length)}` });
      el.addEventListener('click', () => inspect(id));
      return el;
    }));
    this.show(this.page(t('menu.daily.label'), t('daily.sub'),
      h('div', { class: 'panel' },
        h('p', { class: 'eyebrow' }, dayText(d.key)),
        h('h2', {}, t('daily.vs', { a: choirName(d.playerChoir), b: choirName(d.rivalChoir) })),
        h('p', {}, t('daily.omens'), ' ', ...d.omens.map((o, i) => h('span', { class: 'omen-tag' }, `${num(i + 1)}. ${omenName(o)}`))),
        h('p', { class: 'hint' }, rec ? (rec.won ? t('daily.answered', { sky: signed(rec.sky) }) : t('daily.tried', { sky: signed(rec.sky), count: 50 })) : t('daily.firstWin', { count: 50 })),
        h('p', {}, t('daily.streak', { count: store.get().dailyStreak })),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: run }, rec ? t('vigil.ringAgain') : t('daily.ring'))),
        h('h3', {}, t('daily.borrowed')),
        preview)), () => this.daily());
  }

  hotseat(chosen?: [string, string]): void {
    const s = store.get();
    const pickers = [0, 1].map((p) => h('select', { 'aria-label': p === 0 ? t('hotseat.dawnDeck') : t('hotseat.duskDeck') }, ...allDecks(s).map((d, i) => h('option', { value: d.id, selected: chosen ? d.id === chosen[p] : i === p }, deckName(d)))));
    const go = (): void => {
      const decks = allDecks(store.get());
      const a = decks.find((d) => d.id === pickers[0].value)!.cards;
      const b = decks.find((d) => d.id === pickers[1].value)!.cards;
      const run = (): void => this.play({ mode: 'hotseat', config: { seed: newSeed(), decks: [a, b] }, seats: ['human', 'human'], level: 'medium', title: () => t('menu.hotseat.label'), rivalName: () => t('match.dusk'), onAgain: run, onMenu: () => this.hotseat() });
      run();
    };
    this.show(this.page(t('menu.hotseat.label'), t('hotseat.sub'),
      h('div', { class: 'panel' },
        h('label', { class: 'deck-pick' }, h('span', {}, t('hotseat.dawnWith')), pickers[0]),
        h('label', { class: 'deck-pick' }, h('span', {}, t('hotseat.duskWith')), pickers[1]),
        h('p', { class: 'hint' }, t('hotseat.note')),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: go }, t('hotseat.begin'))))),
    () => this.hotseat([pickers[0].value, pickers[1].value]));
  }

  /* -------------------------------------------------------- collection */

  collection(filter: Choir | 'all' = 'all'): void {
    const s = store.get();
    const prog = collectionProgress(s);
    const tabs = h('div', { class: 'seg' }, ...(['all', ...CHOIRS] as (Choir | 'all')[]).map((c) => h('button', { class: `seg-btn${c === filter ? ' on' : ''}`, type: 'button', onclick: () => this.collection(c) }, c === 'all' ? t('foundry.all') : choirName(c))));
    const grid = h('div', { class: 'card-grid' });
    for (const def of COLLECTIBLE) {
      if (filter !== 'all' && def.choir !== filter) continue;
      const have = s.owned[def.id] ?? 0;
      const max = maxCopies(def.id);
      const el = cardEl(def.id, { size: 'sm', dim: have === 0, count: `${num(have)}/${num(max)}` });
      tilt(el, 10);
      el.tabIndex = 0;
      el.addEventListener('click', () => inspect(def.id));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') inspect(def.id); });
      const cost = castCost(def.id);
      const cast = h('button', { class: 'btn small', type: 'button', disabled: have >= max || s.filings < cost }, have >= max ? t('foundry.complete') : t('foundry.cast', { cost }));
      cast.addEventListener('click', () => {
        const r = castCard(store.get(), def.id);
        if (typeof r === 'string') { toast(messageText(r), 'warn'); audio.deny(); return; }
        store.set(r);
        audio.strike(def.choir, 3, false);
        toast(t('foundry.castDone', { card: cardName(def.id), count: r.owned[def.id] }), 'good');
        this.collection(filter);
      });
      grid.append(h('div', { class: 'grid-cell' }, el, cast));
    }
    this.show(this.page(t('menu.foundry.label'), t('foundry.sub', { owned: prog.owned, total: prog.total }),
      h('div', { class: 'row spread' }, tabs, h('button', { class: 'btn', type: 'button', onclick: () => this.decks() }, t('decks.title'))), grid), () => this.collection(filter));
  }

  decks(): void {
    const s = store.get();
    const list = h('div', { class: 'deck-list' });
    for (const d of allDecks(s)) {
      const starter = STARTER_DECKS.some((x) => x.id === d.id);
      const choir = deckChoir(d.cards);
      const c = CHOIR_COLOR[choir];
      list.append(
        h('div', { class: `deck-row${d.id === s.activeDeck ? ' active' : ''}`, style: `--c:${c.main}` },
          h('span', { class: 'sigil', html: glyph(starter ? CARDS[d.cards[0]].emblem : 'cups') }),
          h('div', {}, h('b', {}, deckName(d)), h('span', {}, starter ? t('decks.foundryDeck', { choir: choirName(choir) }) : choirName(choir))),
          h('div', { class: 'row' },
            d.id === s.activeDeck ? h('span', { class: 'tag' }, t('decks.inUse')) : h('button', { class: 'btn small', type: 'button', onclick: () => { store.update((x) => ({ ...x, activeDeck: d.id })); this.decks(); } }, t('decks.use')),
            h('button', { class: 'btn small ghost', type: 'button', onclick: () => this.builder(starter ? { id: `d${Date.now()}`, name: t('decks.copyName', { name: deckName(d) }).slice(0, 24), cards: [...d.cards] } : d) }, starter ? t('decks.copy') : t('decks.edit')),
            starter ? null : h('button', { class: 'btn small danger', type: 'button', onclick: () => confirmBox(t('decks.deleteTitle'), t('decks.deleteText', { name: d.name }), t('decks.delete'), () => { store.set(deleteDeck(store.get(), d.id)); this.decks(); }) }, t('decks.delete')))),
      );
    }
    this.show(this.page(t('decks.title'), t('decks.sub'),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => this.builder({ id: `d${Date.now()}`, name: t('decks.newName'), cards: [] }) }, t('decks.newDeck')), h('button', { class: 'btn', type: 'button', onclick: () => this.collection() }, t('menu.foundry.label'))),
      list), () => this.decks());
  }

  private builder(deck: { id: string; name: string; cards: CardId[] }, startFilter: Choir | 'all' = 'all'): void {
    const cards = [...deck.cards];
    let filter: Choir | 'all' = startFilter;
    const owned = store.get().owned;
    const name = h('input', { type: 'text', value: deck.name, maxlength: 24, 'aria-label': t('builder.nameLabel') }) as HTMLInputElement;
    const pool = h('div', { class: 'card-grid compact' });
    const listEl = h('ol', { class: 'deck-cards' });
    const problemEl = h('p', { class: 'hint' });
    const curve = h('div', { class: 'curve', 'aria-label': t('builder.curveLabel') });
    const save = h('button', { class: 'btn primary', type: 'button' }, t('builder.save'));
    const tabs = h('div', { class: 'seg' });
    const count = (id: CardId): number => cards.filter((x) => x === id).length;
    const draw = (): void => {
      clear(tabs);
      for (const c of ['all', ...CHOIRS] as (Choir | 'all')[]) tabs.append(h('button', { class: `seg-btn${c === filter ? ' on' : ''}`, type: 'button', onclick: () => { filter = c; draw(); } }, c === 'all' ? t('foundry.all') : choirName(c)));
      clear(pool);
      for (const def of COLLECTIBLE) {
        if ((owned[def.id] ?? 0) === 0 || (filter !== 'all' && def.choir !== filter)) continue;
        const left = Math.min(owned[def.id], maxCopies(def.id)) - count(def.id);
        const el = cardEl(def.id, { size: 'sm', dim: left <= 0, count: `${num(count(def.id))}/${num(Math.min(owned[def.id], maxCopies(def.id)))}` });
        el.tabIndex = 0;
        const add = (): void => {
          if (left <= 0) { toast(t('builder.noMore', { card: cardName(def.id) }), 'warn'); return; }
          if (cards.length >= DECK_SIZE) { toast(t('builder.full', { count: DECK_SIZE }), 'warn'); return; }
          cards.push(def.id);
          audio.pick();
          draw();
        };
        el.addEventListener('click', add);
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter') add(); });
        el.addEventListener('contextmenu', (e) => { e.preventDefault(); inspect(def.id); });
        pool.append(el);
      }
      clear(listEl);
      const ids = [...new Set(cards)].sort((a, b) => CARDS[a].weight - CARDS[b].weight || cardName(a).localeCompare(cardName(b)));
      for (const id of ids) {
        const def = CARDS[id];
        const c = CHOIR_COLOR[def.choir];
        listEl.append(h('li', { style: `--c:${c.main}` },
          h('span', { class: 'w' }, def.kind === 'bell' ? num(def.weight) : '•'),
          h('button', { class: 'link', type: 'button', onclick: () => inspect(id) }, cardName(id)),
          h('span', { class: 'n' }, `×${num(count(id))}`),
          h('button', { class: 'icon-btn small', type: 'button', 'aria-label': t('builder.removeOne', { card: cardName(id) }), onclick: () => { cards.splice(cards.indexOf(id), 1); draw(); } }, '−')));
      }
      clear(curve);
      const bins = [1, 2, 3, 4, 5, 6].map((w) => cards.filter((id) => CARDS[id].kind === 'bell' && CARDS[id].weight === w).length);
      const strokes = cards.filter((id) => CARDS[id].kind === 'stroke').length;
      const max = Math.max(1, ...bins, strokes);
      bins.forEach((n, i) => curve.append(h('div', { class: 'col' }, h('i', { style: `height:${(n / max) * 100}%` }), h('span', {}, num(i + 1)))));
      curve.append(h('div', { class: 'col stroke' }, h('i', { style: `height:${(strokes / max) * 100}%` }), h('span', {}, t('builder.strokeMark'))));
      const problem = deckProblem(cards, owned);
      problemEl.textContent = problem ? messageText(problem) : t('builder.ready', { count: cards.length });
      problemEl.classList.toggle('ok', !problem);
      save.disabled = !!problem;
      save.textContent = t('builder.saveCount', { n: cards.length, size: DECK_SIZE });
    };
    save.addEventListener('click', () => {
      // An empty name falls back to one in the player's language (the save code's own fallback is English).
      const r = saveDeck(store.get(), { id: deck.id, name: name.value.trim() ? name.value : t('builder.unnamed'), cards });
      if (typeof r === 'string') { toast(messageText(r), 'warn'); return; }
      store.set(r);
      toast(t('builder.saved'), 'good');
      this.decks();
    });
    draw();
    this.show(this.page(t('builder.title'), t('builder.sub'),
      h('div', { class: 'builder' },
        h('div', { class: 'pool' }, tabs, pool),
        h('aside', { class: 'deck-side panel' }, name, curve, h('p', { class: 'eyebrow' }, t('builder.curveNote')), listEl, problemEl,
          h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => this.decks() }, t('ui.cancel')), save)))),
    // Unsaved work survives a language switch: the builder is rebuilt from what is on screen.
    () => this.builder({ id: deck.id, name: name.value, cards }, filter));
  }

  /* ------------------------------------------------------------ almanac */

  almanac(): void {
    const s = store.get();
    const r = s.records;
    const rate = (w: number, p: number): string => (p ? percent(Math.round((w / p) * 100) / 100) : '—');
    const r0 = rankOf(s.xp);
    const finishes = h('div', { class: 'finishes' }, ...FINISHES.map((f) => {
      const have = s.finishes.includes(f.id);
      const on = s.finish === f.id;
      const b = h('button', { class: `finish-opt finish-${f.id}${on ? ' on' : ''}`, type: 'button', disabled: !have && s.filings < f.cost },
        h('span', { class: 'swatch' }), h('b', {}, finishName(f.id)), h('span', {}, finishNote(f.id)), h('em', {}, on ? t('decks.inUse') : have ? t('decks.use') : t('almanac.cost', { count: f.cost })));
      b.addEventListener('click', () => {
        const res = buyFinish(store.get(), f.id);
        if (typeof res === 'string') { toast(messageText(res), 'warn'); return; }
        store.set(res);
        this.almanac();
      });
      return b;
    }));
    this.show(this.page(t('menu.almanac.label'), r0.next ? t('almanac.toNext', { rank: rankName(r0.index), count: r0.next - s.xp, next: rankName(r0.index + 1) }) : rankName(r0.index),
      h('div', { class: 'almanac' },
        h('section', { class: 'panel' }, h('h3', {}, t('almanac.records')),
          h('dl', { class: 'records' },
            h('dt', {}, t('almanac.played')), h('dd', {}, num(r.played)),
            h('dt', {}, t('almanac.wld')), h('dd', {}, `${num(r.won)} / ${num(r.lost)} / ${num(r.drawn)}`),
            h('dt', {}, t('almanac.winRate')), h('dd', {}, rate(r.won, r.played)),
            h('dt', {}, t('almanac.daybreaks')), h('dd', {}, num(r.daybreaks)),
            h('dt', {}, t('almanac.bestStreak')), h('dd', {}, num(r.bestStreak)),
            h('dt', {}, t('almanac.loudest')), h('dd', {}, num(r.bestStrike)),
            h('dt', {}, t('almanac.pulled')), h('dd', {}, num(r.pulled)),
            h('dt', {}, t('almanac.silenced')), h('dd', {}, num(r.silenced)),
            h('dt', {}, t('menu.vigil.label')), h('dd', {}, t('almanac.vigilValue', { n: s.vigil, total: NIGHTS.length })),
            h('dt', {}, t('almanac.dailyStreak')), h('dd', {}, num(s.dailyStreak)),
            ...LEVELS.flatMap((l) => [h('dt', {}, t('almanac.vsLevel', { level: levelName(l) })), h('dd', {}, `${num(r.byLevel[l].won)}/${num(r.byLevel[l].played)} (${rate(r.byLevel[l].won, r.byLevel[l].played)})`)]))),
        h('section', { class: 'panel' }, h('h3', {}, t('almanac.honours', { n: Object.keys(s.achievements).length, total: ACHIEVEMENTS.length })),
          h('ul', { class: 'honours' }, ...ACHIEVEMENTS.map((a) => h('li', { class: s.achievements[a.id] ? 'got' : '' }, h('span', { html: glyph(s.achievements[a.id] ? 'star' : 'plain') }), h('div', {}, h('b', {}, achName(a.id)), h('span', {}, achText(a.id))))))),
        h('section', { class: 'panel' }, h('h3', {}, t('almanac.finishes')), h('p', { class: 'hint' }, t('almanac.finishesNote')), finishes))), () => this.almanac());
  }

  /* ----------------------------------------------------------- settings */

  settings(): void {
    const s = store.get().settings;
    const slider = (label: string, key: 'master' | 'music' | 'sfx'): HTMLElement => {
      const input = h('input', { type: 'range', min: 0, max: 1, step: 0.05, value: s[key], 'aria-label': label }) as HTMLInputElement;
      input.addEventListener('input', () => store.update((x) => { x.settings[key] = Number(input.value); return x; }));
      input.addEventListener('change', () => audio.strike('unsung', 2, false));
      return h('label', { class: 'set-row' }, h('span', {}, label), input);
    };
    const toggle = (label: string, key: 'reduceMotion' | 'hints', note: string): HTMLElement => {
      const input = h('input', { type: 'checkbox', checked: s[key] }) as HTMLInputElement;
      input.addEventListener('change', () => store.update((x) => { x.settings[key] = input.checked; return x; }));
      return h('label', { class: 'set-row check' }, input, h('span', {}, h('b', {}, label), h('small', {}, note)));
    };
    const speed = h('div', { class: 'seg' });
    const drawSpeed = (): void => {
      clear(speed);
      for (const v of ['calm', 'brisk', 'swift'] as const) speed.append(h('button', { class: `seg-btn${store.get().settings.speed === v ? ' on' : ''}`, type: 'button', onclick: () => { store.update((x) => { x.settings.speed = v; return x; }); drawSpeed(); } }, t(`settings.speeds.${v}`)));
    };
    drawSpeed();
    this.show(this.page(t('common:actions.settings'), t('settings.sub'),
      h('div', { class: 'panel settings' },
        h('h3', {}, t('common:language.label')), h('div', { class: 'set-row' }, h('span', {}, t('settings.languageNote')), this.switcher('down')),
        h('h3', {}, t('common:sound.label')), slider(t('settings.master'), 'master'), slider(t('settings.music'), 'music'), slider(t('settings.sfx'), 'sfx'),
        h('h3', {}, t('settings.play')), h('div', { class: 'set-row' }, h('span', {}, t('settings.speed')), speed),
        toggle(t('settings.reduceMotion'), 'reduceMotion', t('settings.reduceMotionNote')),
        toggle(t('settings.hints'), 'hints', t('settings.hintsNote')),
        h('h3', {}, t('settings.progress')),
        h('div', { class: 'row' }, h('button', { class: 'btn danger', type: 'button', onclick: () => confirmBox(t('settings.eraseTitle'), t('settings.eraseText'), t('settings.eraseYes'), () => { store.reset(); toast(t('settings.erased')); this.menu(); }) }, t('settings.erase'))),
        h('details', {}, h('summary', {}, t('settings.fullRules')), rulesBody()))), () => this.settings());
  }
}
