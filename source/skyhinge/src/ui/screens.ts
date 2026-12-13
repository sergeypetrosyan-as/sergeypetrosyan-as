/** Every screen outside a match, and the router between them. */
import { LEVELS, LEVEL_NAMES, type Level } from '../ai/ai.ts';
import { audio } from '../audio/audio.ts';
import { CARDS, CHOIRS, CHOIR_INFO, COLLECTIBLE } from '../engine/cards.ts';
import { STARTER_DECKS, deckProblem, maxCopies } from '../engine/decks.ts';
import { OMENS } from '../engine/omens.ts';
import type { CardId, Choir } from '../engine/types.ts';
import { DECK_SIZE } from '../engine/types.ts';
import { NIGHTS, dailyFor, nightConfig } from '../meta/campaign.ts';
import {
  ACHIEVEMENTS, FINISHES, RANKS, activeDeck, allDecks, buyFinish, castCard, castCost, collectionProgress, deckChoir, deleteDeck, rankOf, saveDeck,
} from '../meta/progression.ts';
import { store } from '../meta/store.ts';
import { CHOIR_COLOR, glyph } from './art.ts';
import { cardEl, inspect, tilt } from './cardview.ts';
import { type Child, clear, confirmBox, h, toast } from './dom.ts';
import { MatchView, type MatchSetup } from './match.ts';
import { rulesBody, showRules, tutorialCoach, tutorialConfig } from './rules.ts';
import type { Sky } from './sky.ts';

const newSeed = (): number => (Math.random() * 2 ** 31) | 0;

export class App {
  private match: MatchView | null = null;

  constructor(private host: HTMLElement, private sky: Sky) {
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

  private show(el: HTMLElement): void {
    this.match?.destroy();
    this.match = null;
    clear(this.host);
    this.host.append(el);
    el.classList.add('enter');
    window.scrollTo(0, 0);
    this.host.scrollTop = 0;
    const focus = el.querySelector<HTMLElement>('h1, h2, .btn.primary');
    focus?.setAttribute('tabindex', focus.tagName.startsWith('H') ? '-1' : '0');
    focus?.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------ frame */

  private page(title: string, sub: string, ...body: Child[]): HTMLElement {
    const back = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back to the menu' }, '←');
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
      { class: 'chip', title: r.next ? `${r.next - s.xp} XP to the next rank` : 'Highest rank' },
      h('span', { class: 'rank' }, r.name, h('i', { class: 'bar' }, h('i', { style: `width:${pct}%` }))),
      h('span', { class: 'filings', title: 'Filings: brass shavings, spent at the foundry' }, h('span', { html: glyph('gear') }), String(s.filings)),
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
        h('p', { class: 'eyebrow' }, 'Bells of the Stalled Dusk'),
        h('h1', { class: 'logo' }, 'SKY', h('span', { class: 'hinge', html: glyph('pendulum') }), 'HINGE'),
        h('p', { class: 'tag' }, 'The sky stopped at dusk nine hundred years ago. Hang bells on the great Dial, ride the Hand, and pull it toward morning.'),
      ),
      h(
        'nav',
        { class: 'menu-list', 'aria-label': 'Main menu' },
        !s.tutorialDone ? item('First lesson', 'Learn to ring in one short night', () => this.tutorial(), true) : null,
        item('The Long Vigil', next ? `Night ${s.vigil + 1} of ${NIGHTS.length}: ${next.rival}` : 'All eight nights cleared', () => this.vigil(), s.tutorialDone),
        item('Open Ringing', 'Any deck against any rival, three levels', () => this.open()),
        item('Daily Toll', `${CHOIR_INFO[today.playerChoir].name} vs ${CHOIR_INFO[today.rivalChoir].name}`, () => this.daily(), false, daily?.won ? 'Answered' : 'New'),
        item('Two Ringers', 'Pass-and-play on one device', () => this.hotseat()),
        item('Foundry', 'Your cards, decks and casting', () => this.collection()),
        item('Almanac', 'Records, honours and dial finishes', () => this.almanac()),
        h('div', { class: 'menu-small' },
          s.tutorialDone ? h('button', { class: 'link', type: 'button', onclick: () => this.tutorial() }, 'Replay lesson') : null,
          h('button', { class: 'link', type: 'button', onclick: () => showRules() }, 'How to ring'),
          h('button', { class: 'link', type: 'button', onclick: () => this.settings() }, 'Settings')),
      ),
      h('div', { class: 'menu-foot' }, this.chip(), h('span', {}, `Deck: ${activeDeck(s).name}`)),
    );
    this.show(el);
  }

  /* ----------------------------------------------------------- matches */

  private play(setup: Omit<MatchSetup, 'onMenu'> & { onMenu?: () => void }): void {
    const full: MatchSetup = { onMenu: () => this.menu(), ...setup };
    const m = new MatchView(full, this.sky);
    this.show(m.root);
    this.match = m;
  }

  tutorial(): void {
    const t = tutorialConfig();
    this.play({
      mode: 'tutorial', config: t.config, prepare: t.prepare, seats: ['human', 'easy'], level: 'easy',
      title: 'First lesson', rivalName: 'Brother Tamsin', coach: tutorialCoach,
      onAgain: () => this.tutorial(),
    });
  }

  private playNight(i: number): void {
    const n = NIGHTS[i];
    const deck = activeDeck(store.get()).cards;
    this.play({
      mode: 'vigil', config: nightConfig(n, deck, newSeed()), seats: ['human', n.level], level: n.level,
      title: `Night ${i + 1}: ${n.title}`, rivalName: n.rival, night: i,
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
      const reward = n.reward.card ? CARDS[n.reward.card].name : '';
      list.append(
        h(
          'li',
          { class: `night${done ? ' done' : ''}${open ? '' : ' locked'}${i === s.vigil ? ' current' : ''}`, style: `--c:${c.main}` },
          h('span', { class: 'num' }, String(i + 1)),
          h('div', { class: 'who' },
            h('b', {}, n.rival),
            h('span', {}, n.title),
            open ? h('p', {}, n.intro) : h('p', {}, 'Clear the night before to face this ringer.'),
            open ? h('p', { class: 'house' }, h('b', {}, 'House rule: '), n.rule) : null),
          h('div', { class: 'side' },
            h('span', { class: 'lvl' }, `${CHOIR_INFO[n.choir].name} · ${LEVEL_NAMES[n.level]}`),
            h('span', { class: 'prize' }, done ? 'Cleared' : `Prize: ${n.reward.filings} filings${reward ? ` + ${reward}` : ''}`),
            open ? h('button', { class: `btn${i === s.vigil ? ' primary' : ''}`, type: 'button', onclick: () => this.playNight(i) }, done ? 'Ring again' : 'Ring') : h('span', { class: 'lock', html: glyph('chain') })),
        ),
      );
    });
    this.show(this.page('The Long Vigil', 'Eight ringers who keep the sky where it is. Beat them in order.', this.deckPicker(), list));
  }

  /** A row for choosing the deck you take into a match. */
  private deckPicker(onChange?: () => void): HTMLElement {
    const s = store.get();
    const sel = h('select', { 'aria-label': 'Your deck' }, ...allDecks(s).map((d) => h('option', { value: d.id, selected: d.id === s.activeDeck }, `${d.name} (${CHOIR_INFO[deckChoir(d.cards)].name})`)));
    sel.addEventListener('change', () => {
      store.update((x) => ({ ...x, activeDeck: sel.value }));
      onChange?.();
    });
    return h('label', { class: 'deck-pick' }, h('span', {}, 'Your deck'), sel, h('button', { class: 'link', type: 'button', onclick: () => this.decks() }, 'Edit decks'));
  }

  open(): void {
    let level: Level = 'medium';
    let rival = 'random';
    const levels = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Rival level' });
    const notes: Record<Level, string> = {
      easy: 'Looks four hours ahead and often misjudges. Good for learning a deck.',
      medium: 'Reads the whole Dial a revolution ahead and plays the best move it sees.',
      hard: 'Also imagines your likely hands and replies, and avoids moves you could punish.',
    };
    const note = h('p', { class: 'hint' });
    const drawLevels = (): void => {
      clear(levels);
      for (const l of LEVELS) levels.append(h('button', { class: `seg-btn${l === level ? ' on' : ''}`, type: 'button', role: 'radio', 'aria-checked': String(l === level), onclick: () => { level = l; drawLevels(); } }, LEVEL_NAMES[l]));
      note.textContent = notes[level];
    };
    drawLevels();
    const rivals = h('div', { class: 'rival-grid' });
    const drawRivals = (): void => {
      clear(rivals);
      const opts = [{ id: 'random', name: 'Any foundry', blurb: 'A foundry deck chosen at random.', choir: 'unsung' as Choir }, ...STARTER_DECKS];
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
          title: 'Open Ringing', rivalName: `${CHOIR_INFO[pick.choir].name} ringer`, onAgain: go, onMenu: () => this.open(),
        });
      };
      go();
    };
    this.show(this.page('Open Ringing', 'A casual night. Wins pay filings; harder rivals pay more.',
      h('div', { class: 'panel' }, this.deckPicker(), h('h3', {}, 'Rival'), rivals, h('h3', {}, 'Level'), levels, note, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: start }, 'Ring')))));
  }

  daily(): void {
    const d = dailyFor(new Date());
    const rec = store.get().daily[d.key];
    const run = (): void => this.play({
      mode: 'daily', config: { seed: d.seed, decks: [d.playerDeck, d.rivalDeck], omens: d.omens, first: 0 }, seats: ['human', d.level], level: d.level,
      title: `Daily Toll · ${d.key}`, rivalName: `${CHOIR_INFO[d.rivalChoir].name} ringer`, dailyKey: d.key, onAgain: run, onMenu: () => this.daily(),
    });
    const preview = h('div', { class: 'mini-deck' }, ...[...new Set(d.playerDeck)].map((id) => {
      const el = cardEl(id, { size: 'sm', count: `×${d.playerDeck.filter((x) => x === id).length}` });
      el.addEventListener('click', () => inspect(id));
      return el;
    }));
    this.show(this.page('Daily Toll', 'The same borrowed deck, rival, deal and omens for every ringer today.',
      h('div', { class: 'panel' },
        h('p', { class: 'eyebrow' }, d.key),
        h('h2', {}, `${CHOIR_INFO[d.playerChoir].name} against ${CHOIR_INFO[d.rivalChoir].name}`),
        h('p', {}, 'Omens tonight: ', ...d.omens.map((o, i) => h('span', { class: 'omen-tag' }, `${i + 1}. ${OMENS[o].name}`))),
        h('p', { class: 'hint' }, rec ? (rec.won ? `Answered today (best Sky ${rec.sky > 0 ? '+' : ''}${rec.sky}). Replays are for the record only.` : `Tried today (best Sky ${rec.sky}). A win still pays 50 filings.`) : 'The first win today pays 50 extra filings. Win on consecutive days to build a streak.'),
        h('p', {}, `Current streak: ${store.get().dailyStreak} day${store.get().dailyStreak === 1 ? '' : 's'}.`),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: run }, rec ? 'Ring again' : 'Ring the Toll')),
        h('h3', {}, 'Your borrowed deck'),
        preview)));
  }

  hotseat(): void {
    const s = store.get();
    const pickers = [0, 1].map((p) => h('select', { 'aria-label': p === 0 ? 'Dawn deck' : 'Dusk deck' }, ...allDecks(s).map((d, i) => h('option', { value: d.id, selected: i === p }, d.name))));
    const go = (): void => {
      const decks = allDecks(store.get());
      const a = decks.find((d) => d.id === pickers[0].value)!.cards;
      const b = decks.find((d) => d.id === pickers[1].value)!.cards;
      const run = (): void => this.play({ mode: 'hotseat', config: { seed: newSeed(), decks: [a, b] }, seats: ['human', 'human'], level: 'medium', title: 'Two Ringers', rivalName: 'Dusk', onAgain: run, onMenu: () => this.hotseat() });
      run();
    };
    this.show(this.page('Two Ringers', 'Two people, one device. Hands are hidden between turns.',
      h('div', { class: 'panel' },
        h('label', { class: 'deck-pick' }, h('span', {}, 'Dawn rings with'), pickers[0]),
        h('label', { class: 'deck-pick' }, h('span', {}, 'Dusk rings with'), pickers[1]),
        h('p', { class: 'hint' }, 'Pass-and-play nights pay no filings and do not count toward records.'),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: go }, 'Begin')))));
  }

  /* -------------------------------------------------------- collection */

  collection(filter: Choir | 'all' = 'all'): void {
    const s = store.get();
    const prog = collectionProgress(s);
    const tabs = h('div', { class: 'seg' }, ...(['all', ...CHOIRS] as (Choir | 'all')[]).map((c) => h('button', { class: `seg-btn${c === filter ? ' on' : ''}`, type: 'button', onclick: () => this.collection(c) }, c === 'all' ? 'All' : CHOIR_INFO[c].name)));
    const grid = h('div', { class: 'card-grid' });
    for (const def of COLLECTIBLE) {
      if (filter !== 'all' && def.choir !== filter) continue;
      const have = s.owned[def.id] ?? 0;
      const max = maxCopies(def.id);
      const el = cardEl(def.id, { size: 'sm', dim: have === 0, count: `${have}/${max}` });
      tilt(el, 10);
      el.tabIndex = 0;
      el.addEventListener('click', () => inspect(def.id));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') inspect(def.id); });
      const cost = castCost(def.id);
      const cast = h('button', { class: 'btn small', type: 'button', disabled: have >= max || s.filings < cost }, have >= max ? 'Complete' : `Cast · ${cost}`);
      cast.addEventListener('click', () => {
        const r = castCard(store.get(), def.id);
        if (typeof r === 'string') { toast(r, 'warn'); audio.deny(); return; }
        store.set(r);
        audio.strike(def.choir, 3, false);
        toast(`${def.name} cast. You own ${r.owned[def.id]}.`, 'good');
        this.collection(filter);
      });
      grid.append(h('div', { class: 'grid-cell' }, el, cast));
    }
    this.show(this.page('Foundry', `${prog.owned} of ${prog.total} cards cast. Filings come only from ringing; every card is also won in the Vigil or by casting.`,
      h('div', { class: 'row spread' }, tabs, h('button', { class: 'btn', type: 'button', onclick: () => this.decks() }, 'Decks')), grid));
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
          h('div', {}, h('b', {}, d.name), h('span', {}, `${CHOIR_INFO[choir].name}${starter ? ' · foundry deck' : ''}`)),
          h('div', { class: 'row' },
            d.id === s.activeDeck ? h('span', { class: 'tag' }, 'In use') : h('button', { class: 'btn small', type: 'button', onclick: () => { store.update((x) => ({ ...x, activeDeck: d.id })); this.decks(); } }, 'Use'),
            h('button', { class: 'btn small ghost', type: 'button', onclick: () => this.builder(starter ? { id: `d${Date.now()}`, name: `${d.name} II`, cards: [...d.cards] } : d) }, starter ? 'Copy' : 'Edit'),
            starter ? null : h('button', { class: 'btn small danger', type: 'button', onclick: () => confirmBox('Delete deck?', `${d.name} will be gone for good.`, 'Delete', () => { store.set(deleteDeck(store.get(), d.id)); this.decks(); }) }, 'Delete'))),
      );
    }
    this.show(this.page('Decks', 'Sixteen cards. Two copies of a card at most, one of a masterwork.',
      h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => this.builder({ id: `d${Date.now()}`, name: 'New deck', cards: [] }) }, 'New deck'), h('button', { class: 'btn', type: 'button', onclick: () => this.collection() }, 'Foundry')),
      list));
  }

  private builder(deck: { id: string; name: string; cards: CardId[] }): void {
    const cards = [...deck.cards];
    let filter: Choir | 'all' = 'all';
    const owned = store.get().owned;
    const name = h('input', { type: 'text', value: deck.name, maxlength: 24, 'aria-label': 'Deck name' }) as HTMLInputElement;
    const pool = h('div', { class: 'card-grid compact' });
    const listEl = h('ol', { class: 'deck-cards' });
    const problemEl = h('p', { class: 'hint' });
    const curve = h('div', { class: 'curve', 'aria-label': 'Weights in this deck' });
    const save = h('button', { class: 'btn primary', type: 'button' }, 'Save deck');
    const tabs = h('div', { class: 'seg' });
    const count = (id: CardId): number => cards.filter((x) => x === id).length;
    const draw = (): void => {
      clear(tabs);
      for (const c of ['all', ...CHOIRS] as (Choir | 'all')[]) tabs.append(h('button', { class: `seg-btn${c === filter ? ' on' : ''}`, type: 'button', onclick: () => { filter = c; draw(); } }, c === 'all' ? 'All' : CHOIR_INFO[c].name));
      clear(pool);
      for (const def of COLLECTIBLE) {
        if ((owned[def.id] ?? 0) === 0 || (filter !== 'all' && def.choir !== filter)) continue;
        const left = Math.min(owned[def.id], maxCopies(def.id)) - count(def.id);
        const el = cardEl(def.id, { size: 'sm', dim: left <= 0, count: `${count(def.id)}/${Math.min(owned[def.id], maxCopies(def.id))}` });
        el.tabIndex = 0;
        const add = (): void => {
          if (left <= 0) { toast(`No more copies of ${def.name} to add.`, 'warn'); return; }
          if (cards.length >= DECK_SIZE) { toast(`A deck holds ${DECK_SIZE} cards.`, 'warn'); return; }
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
      const ids = [...new Set(cards)].sort((a, b) => CARDS[a].weight - CARDS[b].weight || CARDS[a].name.localeCompare(CARDS[b].name));
      for (const id of ids) {
        const def = CARDS[id];
        const c = CHOIR_COLOR[def.choir];
        listEl.append(h('li', { style: `--c:${c.main}` },
          h('span', { class: 'w' }, def.kind === 'bell' ? String(def.weight) : '•'),
          h('button', { class: 'link', type: 'button', onclick: () => inspect(id) }, def.name),
          h('span', { class: 'n' }, `×${count(id)}`),
          h('button', { class: 'icon-btn small', type: 'button', 'aria-label': `Remove one ${def.name}`, onclick: () => { cards.splice(cards.indexOf(id), 1); draw(); } }, '−')));
      }
      clear(curve);
      const bins = [1, 2, 3, 4, 5, 6].map((w) => cards.filter((id) => CARDS[id].kind === 'bell' && CARDS[id].weight === w).length);
      const strokes = cards.filter((id) => CARDS[id].kind === 'stroke').length;
      const max = Math.max(1, ...bins, strokes);
      bins.forEach((n, i) => curve.append(h('div', { class: 'col' }, h('i', { style: `height:${(n / max) * 100}%` }), h('span', {}, String(i + 1)))));
      curve.append(h('div', { class: 'col stroke' }, h('i', { style: `height:${(strokes / max) * 100}%` }), h('span', {}, 'S')));
      const problem = deckProblem(cards, owned);
      problemEl.textContent = problem ?? `Ready: ${cards.length} cards.`;
      problemEl.classList.toggle('ok', !problem);
      save.disabled = !!problem;
      save.textContent = `Save deck (${cards.length}/${DECK_SIZE})`;
    };
    save.addEventListener('click', () => {
      const r = saveDeck(store.get(), { id: deck.id, name: name.value, cards });
      if (typeof r === 'string') { toast(r, 'warn'); return; }
      store.set(r);
      toast('Deck saved and set to use.', 'good');
      this.decks();
    });
    draw();
    this.show(this.page('Deck builder', 'Click a card to add it. Right-click to inspect.',
      h('div', { class: 'builder' },
        h('div', { class: 'pool' }, tabs, pool),
        h('aside', { class: 'deck-side panel' }, name, curve, h('p', { class: 'eyebrow' }, 'Weight curve (S = strokes)'), listEl, problemEl,
          h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => this.decks() }, 'Cancel'), save)))));
  }

  /* ------------------------------------------------------------ almanac */

  almanac(): void {
    const s = store.get();
    const r = s.records;
    const rate = (w: number, p: number): string => (p ? `${Math.round((w / p) * 100)}%` : '—');
    const r0 = rankOf(s.xp);
    const finishes = h('div', { class: 'finishes' }, ...FINISHES.map((f) => {
      const have = s.finishes.includes(f.id);
      const on = s.finish === f.id;
      const b = h('button', { class: `finish-opt finish-${f.id}${on ? ' on' : ''}`, type: 'button', disabled: !have && s.filings < f.cost },
        h('span', { class: 'swatch' }), h('b', {}, f.name), h('span', {}, f.note), h('em', {}, on ? 'In use' : have ? 'Use' : `${f.cost} filings`));
      b.addEventListener('click', () => {
        const res = buyFinish(store.get(), f.id);
        if (typeof res === 'string') { toast(res, 'warn'); return; }
        store.set(res);
        this.almanac();
      });
      return b;
    }));
    this.show(this.page('Almanac', `${r0.name}${r0.next ? ` · ${r0.next - s.xp} XP to ${RANKS[r0.index + 1].name}` : ''}`,
      h('div', { class: 'almanac' },
        h('section', { class: 'panel' }, h('h3', {}, 'Records'),
          h('dl', { class: 'records' },
            h('dt', {}, 'Nights rung'), h('dd', {}, String(r.played)),
            h('dt', {}, 'Won / lost / level'), h('dd', {}, `${r.won} / ${r.lost} / ${r.drawn}`),
            h('dt', {}, 'Win rate'), h('dd', {}, rate(r.won, r.played)),
            h('dt', {}, 'Won outright (Daybreak)'), h('dd', {}, String(r.daybreaks)),
            h('dt', {}, 'Best streak'), h('dd', {}, String(r.bestStreak)),
            h('dt', {}, 'Loudest strike'), h('dd', {}, String(r.bestStrike)),
            h('dt', {}, 'Sky pulled, all time'), h('dd', {}, String(r.pulled)),
            h('dt', {}, 'Rival bells silenced'), h('dd', {}, String(r.silenced)),
            h('dt', {}, 'Vigil'), h('dd', {}, `${s.vigil} of ${NIGHTS.length}`),
            h('dt', {}, 'Daily streak'), h('dd', {}, String(s.dailyStreak)),
            ...LEVELS.flatMap((l) => [h('dt', {}, `vs ${LEVEL_NAMES[l]}`), h('dd', {}, `${r.byLevel[l].won}/${r.byLevel[l].played} (${rate(r.byLevel[l].won, r.byLevel[l].played)})`)]))),
        h('section', { class: 'panel' }, h('h3', {}, `Honours · ${Object.keys(s.achievements).length} of ${ACHIEVEMENTS.length}`),
          h('ul', { class: 'honours' }, ...ACHIEVEMENTS.map((a) => h('li', { class: s.achievements[a.id] ? 'got' : '' }, h('span', { html: glyph(s.achievements[a.id] ? 'star' : 'plain') }), h('div', {}, h('b', {}, a.name), h('span', {}, a.text)))))),
        h('section', { class: 'panel' }, h('h3', {}, 'Dial finishes'), h('p', { class: 'hint' }, 'Cosmetic only. Bought with filings.'), finishes))));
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
      for (const v of ['calm', 'brisk', 'swift'] as const) speed.append(h('button', { class: `seg-btn${store.get().settings.speed === v ? ' on' : ''}`, type: 'button', onclick: () => { store.update((x) => { x.settings.speed = v; return x; }); drawSpeed(); } }, v));
    };
    drawSpeed();
    this.show(this.page('Settings', 'Saved on this device.',
      h('div', { class: 'panel settings' },
        h('h3', {}, 'Sound'), slider('Master', 'master'), slider('Music and wind', 'music'), slider('Bells and effects', 'sfx'),
        h('h3', {}, 'Play'), h('div', { class: 'set-row' }, h('span', {}, 'Animation speed'), speed),
        toggle('Reduce motion', 'reduceMotion', 'Stills the sky, shortens movement. Also follows your system setting.'),
        toggle('Hints', 'hints', 'Show what to do next in the status line.'),
        h('h3', {}, 'Progress'),
        h('div', { class: 'row' }, h('button', { class: 'btn danger', type: 'button', onclick: () => confirmBox('Erase all progress?', 'Your cards, decks, filings, records and honours on this device will be reset. This cannot be undone.', 'Erase', () => { store.reset(); toast('Progress erased.'); this.menu(); }) }, 'Erase progress')),
        h('details', {}, h('summary', {}, 'Full rules'), rulesBody()))));
  }
}
