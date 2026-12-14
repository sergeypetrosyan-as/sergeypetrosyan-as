/**
 * The match screen. The engine decides; this file only shows. Every action
 * goes through `applyAction(..., record = true)`, and the returned frames are
 * played back one event at a time, each with the state as it stood right
 * after that event, so what you see is always exactly what the rules did.
 */
import { ai } from '../ai/client.ts';
import type { Level } from '../ai/ai.ts';
import { audio } from '../audio/audio.ts';
import { card } from '../engine/cards.ts';
import {
  applyAction, canPlayStroke, createMatch, effectiveTone, effectiveWeight, legalHours, legalTargets, validate,
} from '../engine/engine.ts';
import type { Action, Bell, CardDef, Frame, GameEvent, GameState, MatchConfig, PlayerId } from '../engine/types.ts';
import { HOURS, MIDNIGHT, ROMAN, ahead } from '../engine/types.ts';
import type { Mode, Rewards } from '../meta/progression.ts';
import { settleMatch } from '../meta/progression.ts';
import { store } from '../meta/store.ts';
import {
  type Txt, achName, achText, bindAttr, bindText, cardName, levelName, messageText, mountLanguageSwitcher, num, omenName, omenText,
  onLangChange, rankByName, signed, t, txt,
} from '../i18n.ts';
import { CHOIR_COLOR, glyph } from './art.ts';
import { cardEl, inspect, tilt } from './cardview.ts';
import { append, clear, confirmBox, h, modal, svg, toast, wait } from './dom.ts';
import { showRules } from './rules.ts';
import type { Sky } from './sky.ts';

export type Seat = 'human' | Level;

export type CoachTrigger =
  | 'start' | 'select-bell' | 'select-stroke' | 'hang' | 'strike-own' | 'strike-rival' | 'crack' | 'midnight' | 'turn-2' | 'recast';

export interface MatchSetup {
  mode: Mode;
  config: MatchConfig;
  seats: [Seat, Seat];
  /** The rival's level, for rewards and records. */
  level: Level;
  /** Evaluated when shown, so the header follows a language switch. */
  title: Txt;
  rivalName: Txt;
  night?: number;
  dailyKey?: string;
  /** Adjusts the opening state (tutorial: a stacked hand). */
  prepare?: (s: GameState) => void;
  /** Returns the locale key of a tip (trusted markup), or null. */
  coach?: (trigger: CoachTrigger, s: GameState) => string | null;
  onMenu: () => void;
  onAgain?: () => void;
  onNext?: () => void;
}

const DELAY: Partial<Record<GameEvent['t'], number>> = {
  turn: 120, draw: 90, hang: 420, stroke: 760, recast: 320, pass: 80, hand: 430, stall: 600, strike: 520, pull: 260,
  muffled: 480, reveal: 420, crack: 400, mend: 320, muffle: 340, silence: 520, move: 420, swap: 460, convert: 520,
  recall: 380, midnight: 1500, omen: 1700, end: 300,
};
const SPEED: Record<string, number> = { calm: 1.4, brisk: 1, swift: 0.5 };

/** Upper-cases the first letter of a composed sentence ("your bell…" → "Your bell…"). */
const cap = (s: string): string => (s ? s[0].toLocaleUpperCase() + s.slice(1) : s);

const pos = (hour: number, r = 39): { x: number; y: number } => {
  const a = ((hour + 1) * 30 * Math.PI) / 180;
  return { x: 50 + r * Math.sin(a), y: 50 - r * Math.cos(a) };
};

export class MatchView {
  readonly root: HTMLElement;
  private s: GameState;
  /** What is on screen: equal to `s` except while frames are playing. */
  private view: GameState;
  private busy = false;
  private ff = false;
  private over = false;
  private selected: number | null = null;
  private recasting: number[] | null = null;
  private handDeg = 0;
  private worstSky = 0;
  private aiSeed: number;
  private curtain = false;
  private log: HTMLElement;
  private dial!: HTMLElement;
  private sockets: HTMLButtonElement[] = [];
  private handEl!: HTMLElement;
  private handPtr!: HTMLElement;
  private hub!: HTMLButtonElement;
  private fx!: HTMLElement;
  private status!: HTMLElement;
  private peek!: HTMLElement;
  private rivalEl!: HTMLElement;
  private horizon!: HTMLElement;
  private omenEl!: HTMLElement;
  private passBtn!: HTMLButtonElement;
  private recastBtn!: HTMLButtonElement;
  private coachEl!: HTMLElement;
  private titleEl!: HTMLElement;
  private subEl!: HTMLElement;
  private seen = new Set<CoachTrigger>();
  /** Queued tip keys, and the one on screen. */
  private tips: string[] = [];
  private tip: string | null = null;
  /** Bell log lines, re-translated on a language switch. */
  private lines: { li: HTMLElement; text: () => string }[] = [];
  /** Open dialogs that rebuild themselves on a language switch. */
  private relocalizers = new Set<() => void>();
  private offLang: () => void = () => {};
  private keyHandler = (e: KeyboardEvent): void => this.onKey(e);
  private alive = true;

  constructor(private setup: MatchSetup, private sky: Sky) {
    this.s = createMatch(setup.config);
    setup.prepare?.(this.s);
    this.view = this.s;
    this.aiSeed = setup.config.seed ^ 0x2c1b3c6d;
    this.log = h('ol', { class: 'log', 'aria-live': 'polite' });
    this.root = this.build();
    document.addEventListener('keydown', this.keyHandler);
    this.offLang = onLangChange(() => this.relocalize());
    this.render();
    this.sky.set(0, true);
    requestAnimationFrame(() => this.begin());
  }

  destroy(): void {
    this.alive = false;
    document.removeEventListener('keydown', this.keyHandler);
    this.offLang();
  }

  /** A language switch: redraw every text in place. The match itself is untouched. */
  private relocalize(): void {
    if (!this.alive) return;
    this.titleEl.textContent = txt(this.setup.title);
    this.subEl.textContent = this.subtitle();
    for (const l of this.lines) l.li.textContent = l.text();
    if (this.tip) this.showTip();
    for (const fn of this.relocalizers) fn();
    this.render();
    if (this.peek.classList.contains('show')) this.peek.classList.remove('show');
  }

  private subtitle(): string {
    return this.hotseat ? t('match.twoRingers') : t('match.subtitle', { rival: txt(this.setup.rivalName), level: levelName(this.setup.level) });
  }

  /* ------------------------------------------------------------- seats */

  private get hotseat(): boolean {
    return this.setup.seats[0] === 'human' && this.setup.seats[1] === 'human';
  }
  /** Whose eyes the screen is drawn for. */
  private get viewer(): PlayerId {
    if (this.hotseat) return this.view.active;
    return this.setup.seats[0] === 'human' ? 0 : 1;
  }
  private name(p: PlayerId): string {
    if (this.hotseat) return p === 0 ? t('match.dawn') : t('match.dusk');
    return p === this.viewer ? t('match.you') : txt(this.setup.rivalName);
  }
  /** Whose bell, as the locale phrases it ("your", "Odile Varr’s", "Dawn’s"). */
  private owner(p: PlayerId): string {
    if (this.hotseat) return p === 0 ? t('owner.dawn') : t('owner.dusk');
    return p === this.viewer ? t('owner.mine') : t('owner.named', { name: txt(this.setup.rivalName) });
  }
  /** A sentence about what a seat does: `<key>.you` for the player, `<key>.other` with {name} otherwise. */
  private act(p: PlayerId, key: string, params: Record<string, string | number> = {}): string {
    if (!this.hotseat && p === this.viewer) return t(`${key}.you`, params);
    return t(`${key}.other`, { name: this.name(p), ...params });
  }
  private humanTurn(): boolean {
    return !this.over && !this.busy && !this.curtain && this.setup.seats[this.s.active] === 'human';
  }

  /* ------------------------------------------------------------- build */

  private build(): HTMLElement {
    const ring = svg('svg', { class: 'dial-svg', viewBox: '0 0 100 100', 'aria-hidden': 'true' });
    ring.append(
      svg('circle', { cx: 50, cy: 50, r: 49, class: 'rim' }),
      svg('circle', { cx: 50, cy: 50, r: 46.5, class: 'rim-in' }),
      svg('circle', { cx: 50, cy: 50, r: 30, class: 'inner' }),
      svg('circle', { cx: 50, cy: 50, r: 13, class: 'boss' }),
    );
    for (let i = 0; i < 60; i++) {
      const a = (i * 6 * Math.PI) / 180;
      const long = i % 5 === 0;
      ring.append(svg('line', { x1: 50 + Math.sin(a) * 46.5, y1: 50 - Math.cos(a) * 46.5, x2: 50 + Math.sin(a) * (long ? 44.2 : 45.4), y2: 50 - Math.cos(a) * (long ? 44.2 : 45.4), class: long ? 'tick long' : 'tick' }));
    }
    for (let hr = 0; hr < HOURS; hr++) {
      const p = pos(hr, 26.6);
      const t = svg('text', { x: p.x, y: p.y + 1.1, class: `numeral${hr === MIDNIGHT ? ' xii' : ''}`, 'text-anchor': 'middle' });
      t.textContent = ROMAN[hr];
      ring.append(t);
    }
    this.handPtr = h('div', { class: 'hand-ptr', 'aria-hidden': 'true' }, h('i'));
    this.hub = bindAttr(h('button', { class: 'hub', type: 'button' }), 'aria-label', 'match.hubAria');
    this.hub.addEventListener('click', () => this.onHub());
    this.fx = h('div', { class: 'fx-layer', 'aria-hidden': 'true' });
    this.sockets = Array.from({ length: HOURS }, (_, hr) => {
      const p = pos(hr);
      const b = h('button', { class: 'socket', type: 'button', style: `left:${p.x}%;top:${p.y}%`, 'data-hour': hr });
      b.addEventListener('click', () => this.onSocket(hr));
      b.addEventListener('pointerenter', () => this.onSocketHover(hr));
      b.addEventListener('pointerleave', () => this.onSocketLeave());
      b.addEventListener('focus', () => this.onSocketHover(hr));
      b.addEventListener('blur', () => this.onSocketLeave());
      b.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const bell = this.view.dial[hr];
        if (bell && this.visible(bell)) inspect(bell.card, cap(this.bellLine(bell, hr)));
      });
      return b;
    });
    this.dial = h('div', { class: `dial finish-${store.get().finish}` }, ring, this.handPtr, ...this.sockets, this.hub, this.fx);

    this.horizon = h('div', { class: 'horizon' });
    this.omenEl = h('div', { class: 'omen' });
    this.rivalEl = h('div', { class: 'rival' });
    this.status = h('p', { class: 'status', 'aria-live': 'polite' });
    this.peek = h('div', { class: 'peek', 'aria-hidden': 'true' });
    this.handEl = bindAttr(h('div', { class: 'hand', role: 'list' }), 'aria-label', 'match.handAria');
    this.passBtn = bindAttr(h('button', { class: 'btn primary pass', type: 'button' }, h('span', { html: glyph('pendulum') }), bindText(h('span'), 'match.pass')), 'title', 'match.passTitle');
    this.passBtn.addEventListener('click', () => this.onPass());
    this.recastBtn = bindAttr(h('button', { class: 'btn ghost', type: 'button' }, t('match.recast')), 'title', 'match.recastTitle');
    this.recastBtn.addEventListener('click', () => this.toggleRecast());
    this.coachEl = h('div', { class: 'coach hidden', role: 'note' });

    const pause = bindAttr(bindAttr(h('button', { class: 'icon-btn', type: 'button' }, '❙❙'), 'aria-label', 'common:actions.pause'), 'title', 'match.pauseTitle');
    pause.addEventListener('click', () => this.pauseMenu());
    const logToggle = bindAttr(h('button', { class: 'icon-btn log-toggle', type: 'button' }, '☰'), 'aria-label', 'match.logShow');
    const side = h('aside', { class: 'm-side' }, bindText(h('h3'), 'match.log'), this.log);
    this.titleEl = h('b', {}, txt(this.setup.title));
    this.subEl = h('span', {}, this.subtitle());
    logToggle.addEventListener('click', () => side.classList.toggle('open'));

    const root = h(
      'div',
      { class: 'match' },
      h('header', { class: 'm-top' }, pause, h('div', { class: 'm-title' }, this.titleEl, this.subEl), logToggle),
      this.horizon,
      h('div', { class: 'm-left' }, this.rivalEl, this.omenEl),
      h('div', { class: 'dial-wrap' }, this.dial, this.peek),
      side,
      h('footer', { class: 'm-bottom' }, h('div', { class: 'bar' }, this.status, h('div', { class: 'actions' }, this.recastBtn, this.passBtn)), this.handEl),
      this.coachEl,
    );
    root.addEventListener('pointerdown', () => {
      audio.unlock();
      if (this.busy) this.ff = true;
    });
    return root;
  }

  /* ------------------------------------------------------------ render */

  /** Pass-and-play: while the Hand moves both ringers are watching, so nothing private is shown. */
  private get shared(): boolean {
    return this.hotseat && (this.busy || this.curtain);
  }

  private visible(b: Bell): boolean {
    return !b.veiled || (b.owner === this.viewer && !this.shared);
  }

  private bellLine(b: Bell, hr: number): string {
    const turns = ahead(this.view.hand, hr) || HOURS;
    const line = t('bell.line', { owner: this.owner(b.owner), hour: ROMAN[hr], temper: b.temper, tone: effectiveTone(this.view, hr), count: turns });
    return b.muffled ? `${line} ${t('bell.muffledNote')}` : line;
  }

  private render(): void {
    if (!this.alive) return;
    this.renderDial();
    this.renderHorizon();
    this.renderRival();
    this.renderOmen();
    this.renderHand();
    this.renderStatus();
  }

  private renderDial(): void {
    const s = this.view;
    const target = (s.hand + 1) * 30;
    let delta = (target - this.handDeg) % 360;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    this.handDeg += delta;
    this.handPtr.style.transform = `rotate(${this.handDeg}deg)`;
    const sel = this.selectedDef();
    const legal = new Set<number>();
    const targets = new Set<number>();
    if (sel && this.humanTurn()) {
      if (sel.kind === 'bell') for (const x of legalHours(this.s, this.s.active, sel.id)) legal.add(x);
      else for (const x of legalTargets(this.s, this.s.active, sel.id)) targets.add(x);
    }
    const next = (s.hand + 1) % HOURS;
    this.sockets.forEach((el, hr) => {
      const b = s.dial[hr];
      const cls = ['socket'];
      if (hr === next && !s.stall) cls.push('next');
      if (legal.has(hr)) cls.push('legal');
      if (targets.has(hr)) cls.push('target');
      if (sel && !legal.has(hr) && !targets.has(hr)) cls.push('dim');
      if (hr === s.hand) cls.push('under');
      clear(el);
      if (b) {
        const def = card(b.card);
        const shown = this.visible(b);
        cls.push('filled', `owner-${b.owner}`, b.owner === this.viewer ? 'mine' : 'theirs');
        if (shown) cls.push(`choir-${def.choir}`);
        if (b.veiled) cls.push('veiled');
        if (b.muffled) cls.push('muffled');
        const c = CHOIR_COLOR[def.choir];
        el.style.setProperty('--c', shown ? c.main : '#6d6480');
        el.style.setProperty('--cd', shown ? c.deep : '#221d31');
        append(el, [
          h('span', { class: 'token', html: shown ? glyph(def.emblem) : glyph('veil') }),
          h('span', { class: 'tone' }, shown ? String(effectiveTone(s, hr)) : '?'),
          h('span', { class: 'pips' }, ...Array.from({ length: Math.max(0, Math.min(b.temper, 6)) }, () => h('i'))),
          b.muffled ? h('span', { class: 'flag', html: glyph('cloth') }) : null,
          shown && def.keywords?.includes('fixed') ? h('span', { class: 'flag fixed', html: glyph('anchor') }) : null,
        ]);
        el.setAttribute('aria-label', shown ? `${cardName(def.id)}. ${cap(this.bellLine(b, hr))}` : cap(t('bell.veiledAria', { hour: ROMAN[hr], owner: this.owner(b.owner) })));
      } else {
        el.style.removeProperty('--c');
        el.style.removeProperty('--cd');
        const turns = ahead(s.hand, hr) || HOURS;
        el.append(h('span', { class: 'eta' }, legal.has(hr) ? num(turns) : ''));
        const empty = t('bell.emptyAria', { hour: ROMAN[hr], count: turns });
        el.setAttribute('aria-label', legal.has(hr) ? `${empty} ${t('bell.canHang')}` : empty);
      }
      el.className = cls.join(' ');
      el.disabled = false;
    });
    const noTarget = sel && sel.kind === 'stroke' && (!sel.target || sel.target === 'none') && this.humanTurn();
    this.hub.className = `hub${noTarget ? ' armed' : ''}`;
    clear(this.hub);
    this.hub.append(
      noTarget
        ? h('span', { class: 'hub-ring' }, t('match.hubRing'))
        : h('span', { class: 'hub-rev' }, h('b', {}, num(Math.min(s.revolution + 1, s.revolutions))), h('small', {}, t('match.hubOf', { n: s.revolutions }))),
    );
    this.hub.tabIndex = noTarget ? 0 : -1;
    bindAttr(this.hub, 'aria-label', noTarget ? 'match.hubRingAria' : 'match.hubRevAria', noTarget ? { card: cardName(sel!.id) } : { n: s.revolution + 1, total: s.revolutions });
  }

  private renderHorizon(): void {
    const s = this.view;
    const lim = s.skyLimit;
    clear(this.horizon);
    const pct = ((s.sky + lim) / (2 * lim)) * 100;
    const ticks = Array.from({ length: lim * 2 + 1 }, (_, i) => h('i', { class: i === lim ? 'zero' : '' }));
    this.horizon.append(
      h('span', { class: 'pole dusk' }, h('b', {}, this.hotseat ? t('match.dusk') : this.name(1)), h('small', {}, t('match.nightfall'))),
      h(
        'div',
        { class: 'track', role: 'meter', 'aria-valuemin': -lim, 'aria-valuemax': lim, 'aria-valuenow': s.sky, 'aria-label': s.sky > 0 ? t('match.skyAria.dawn', { n: s.sky }) : s.sky < 0 ? t('match.skyAria.dusk', { n: -s.sky }) : t('match.skyAria.level') },
        h('div', { class: 'fill', style: `left:${Math.min(50, pct)}%;right:${100 - Math.max(50, pct)}%` }),
        h('div', { class: 'ticks' }, ...ticks),
        h('div', { class: `marker${s.sky > 0 ? ' dawnward' : s.sky < 0 ? ' duskward' : ''}`, style: `left:${pct}%` }, h('b', {}, signed(s.sky))),
      ),
      h('span', { class: 'pole dawn' }, h('b', {}, this.hotseat ? t('match.dawn') : t('match.you')), h('small', {}, t('match.daybreak'))),
    );
    this.sky.set(s.sky / lim);
    audio.setMood(s.sky / lim);
  }

  private renderRival(): void {
    const s = this.view;
    clear(this.rivalEl);
    const seats: PlayerId[] = this.hotseat ? [0, 1] : [this.viewer === 0 ? 1 : 0];
    for (const p of seats) {
      const pl = s.players[p];
      const thinking = this.busy && s.active === p && this.setup.seats[p] !== 'human';
      this.rivalEl.append(
        h(
          'div',
          { class: `seat seat-${p}${s.active === p && !this.over ? ' active' : ''}${thinking ? ' thinking' : ''}` },
          h('div', { class: 'seat-name' }, h('b', {}, this.name(p)), h('small', {}, p === 0 ? t('match.ringsDawn') : t('match.ringsDusk'))),
          h(
            'div',
            { class: 'seat-cards' },
            h('span', { class: 'backs', title: t('match.handCount', { count: pl.hand.length }) }, ...pl.hand.map(() => h('i')), h('em', {}, num(pl.hand.length))),
            h('span', { title: t('match.deckTitle') }, t('match.deck', { n: pl.deck.length })),
            h('span', { title: t('match.discardTitle') }, t('match.discard', { n: pl.discard.length })),
          ),
          thinking ? h('div', { class: 'thinking-dots' }, h('i'), h('i'), h('i')) : null,
        ),
      );
    }
    if (!this.hotseat) {
      const me = s.players[this.viewer];
      this.rivalEl.append(h('div', { class: 'seat mine-counts' }, h('small', {}, t('match.mineCounts', { deck: me.deck.length, discard: me.discard.length }))));
    }
  }

  private renderOmen(): void {
    const s = this.view;
    clear(this.omenEl);
    this.omenEl.append(
      h('p', { class: 'eyebrow' }, t('match.omenEyebrow', { n: Math.min(s.revolution + 1, s.revolutions) })),
      h('h4', {}, omenName(s.omen)),
      h('p', {}, omenText(s.omen)),
      s.omens[0] ? h('p', { class: 'next-omen' }, t('match.nextOmen'), ' ', h('b', {}, omenName(s.omens[0]))) : h('p', { class: 'next-omen' }, t('match.reckoningNext')),
    );
  }

  private renderHand(): void {
    clear(this.handEl);
    const s = this.view;
    const me = this.viewer;
    if (this.shared || this.setup.seats[me] !== 'human') return;
    const mine = this.humanTurn() && s.active === me;
    s.players[me].hand.forEach((id, i) => {
      const def = card(id);
      const playable = this.playable(i);
      const opts = def.kind === 'bell' ? { weight: effectiveWeight(s, me, def) } : {};
      const el = cardEl(id, opts);
      el.classList.add('in-hand');
      if (this.selected === i) el.classList.add('selected');
      if (this.recasting?.includes(i)) el.classList.add('marked');
      el.dataset.recastLabel = t('match.recastMark');
      if (mine && !playable && !this.recasting) el.classList.add('unplayable');
      if (!mine) el.classList.add('waiting');
      el.style.setProperty('--i', String(i - (s.players[me].hand.length - 1) / 2));
      el.tabIndex = 0;
      el.setAttribute('role', 'listitem');
      tilt(el, 8);
      this.wireCard(el, i);
      this.handEl.append(el);
    });
  }

  private renderStatus(): void {
    this.passBtn.disabled = !this.humanTurn() || !!this.recasting;
    this.recastBtn.disabled = !this.humanTurn();
    this.recastBtn.textContent = this.recasting ? (this.recasting.length ? t('match.recastN', { n: this.recasting.length }) : t('match.recastCancel')) : t('match.recast');
    this.recastBtn.classList.toggle('on', !!this.recasting);
    this.status.textContent = this.statusText();
  }

  private statusText(): string {
    const s = this.view;
    if (this.over) return t('status.over');
    if (this.busy) return this.setup.seats[s.active] === 'human' ? t('status.handMoves') : t('status.ringing', { name: this.name(s.active) });
    if (this.recasting) return t('status.recasting');
    const sel = this.selectedDef();
    if (sel) {
      if (sel.kind === 'bell') return t('status.hangBell', { card: cardName(sel.id), count: effectiveWeight(this.s, this.s.active, sel) });
      if (!sel.target || sel.target === 'none') return t('status.pressRing', { card: cardName(sel.id) });
      return t('status.chooseTarget', { card: cardName(sel.id) });
    }
    const next = (s.hand + 1) % HOURS;
    const b = s.dial[next];
    const nextLine = b
      ? this.visible(b)
        ? b.muffled
          ? t('status.nextMuffled', { hour: ROMAN[next], owner: this.owner(b.owner), card: cardName(b.card) })
          : t('status.nextBell', { hour: ROMAN[next], owner: this.owner(b.owner), card: cardName(b.card), n: effectiveTone(s, next) })
        : t('status.nextVeiled', { hour: ROMAN[next] })
      : t('status.nextEmpty', { hour: ROMAN[next] });
    if (s.stall) return `${t('status.held')} ${nextLine}`;
    return store.get().settings.hints ? `${t('status.hint')} ${nextLine}` : nextLine;
  }

  /* ------------------------------------------------------- interaction */

  private selectedDef(): CardDef | null {
    if (this.selected === null) return null;
    const id = this.s.players[this.s.active].hand[this.selected];
    return id ? card(id) : null;
  }

  private playable(i: number): boolean {
    const s = this.s;
    const id = s.players[s.active].hand[i];
    if (!id) return false;
    const def = card(id);
    return def.kind === 'bell' ? legalHours(s, s.active, id).length > 0 : canPlayStroke(s, s.active, id);
  }

  private wireCard(el: HTMLElement, i: number): void {
    let start: { x: number; y: number; id: number } | null = null;
    let ghost: HTMLElement | null = null;
    let press = 0;
    el.addEventListener('pointerenter', () => audio.hover());
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      inspect(this.view.players[this.viewer].hand[i]);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        this.clickCard(i);
      } else if (e.key.toLowerCase() === 'i') inspect(this.view.players[this.viewer].hand[i]);
    });
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      press = window.setTimeout(() => {
        if (start && !ghost) {
          start = null;
          inspect(this.view.players[this.viewer].hand[i]);
        }
      }, 550);
    });
    el.addEventListener('pointermove', (e) => {
      if (!start || e.pointerId !== start.id) return;
      if (!ghost && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) {
        clearTimeout(press);
        if (!this.humanTurn() || this.recasting || !this.playable(i)) {
          start = null;
          return;
        }
        el.setPointerCapture(e.pointerId);
        if (this.selected !== i) this.select(i);
        ghost = cardEl(this.s.players[this.s.active].hand[i], { size: 'sm' });
        ghost.classList.add('drag-ghost');
        document.body.append(ghost);
        el.classList.add('lifted');
      }
      if (ghost) {
        ghost.style.left = `${e.clientX}px`;
        ghost.style.top = `${e.clientY}px`;
        const under = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('.socket, .hub');
        this.sockets.forEach((s) => s.classList.remove('drop-hover'));
        if (under?.classList.contains('socket')) {
          under.classList.add('drop-hover');
          this.onSocketHover(Number(under.dataset.hour));
        }
      }
    });
    const end = (e: PointerEvent): void => {
      clearTimeout(press);
      if (!start) return;
      const wasDrag = !!ghost;
      start = null;
      if (ghost) {
        ghost.remove();
        ghost = null;
        el.classList.remove('lifted');
        this.sockets.forEach((s) => s.classList.remove('drop-hover'));
        if (e.type === 'pointercancel') return;
        const under = document.elementFromPoint(e.clientX, e.clientY);
        const sock = under?.closest<HTMLElement>('.socket');
        if (sock) this.onSocket(Number(sock.dataset.hour));
        else if (under?.closest('.dial')) this.onHub();
        else this.onSocketLeave();
      }
      if (!wasDrag && e.type === 'pointerup') this.clickCard(i);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }

  private clickCard(i: number): void {
    audio.unlock();
    if (!this.humanTurn()) {
      inspect(this.view.players[this.viewer].hand[i]);
      return;
    }
    if (this.recasting) {
      const at = this.recasting.indexOf(i);
      if (at >= 0) this.recasting.splice(at, 1);
      else if (this.recasting.length < 3) this.recasting.push(i);
      else toast(t('toast.recastMax', { count: 3 }), 'warn');
      audio.pick();
      this.render();
      return;
    }
    if (this.selected === i) {
      this.selected = null;
      this.render();
      return;
    }
    if (!this.playable(i)) {
      audio.deny();
      const def = card(this.s.players[this.s.active].hand[i]);
      toast(def.kind === 'bell' ? t('toast.noHour', { card: cardName(def.id) }) : t('toast.noTargetYet', { card: cardName(def.id) }), 'warn');
      return;
    }
    this.select(i);
  }

  private select(i: number): void {
    this.selected = i;
    audio.pick();
    const def = this.selectedDef();
    if (def) this.coach(def.kind === 'bell' ? 'select-bell' : 'select-stroke');
    this.render();
  }

  private onSocketHover(hr: number): void {
    const sel = this.selectedDef();
    const b = this.view.dial[hr];
    clear(this.peek);
    this.peek.classList.remove('show');
    if (sel && this.humanTurn()) {
      const el = this.sockets[hr];
      if (sel.kind === 'bell' && el.classList.contains('legal')) {
        const probe = structuredClone(this.s);
        probe.dial[hr] = { uid: -1, card: sel.id, owner: probe.active, origin: probe.active, temper: sel.temper, toneMod: 0, veiled: false, muffled: false };
        const turns = ahead(this.s.hand, hr) || HOURS;
        this.status.textContent = t('status.hangPreview', { card: cardName(sel.id), hour: ROMAN[hr], count: turns, n: effectiveTone(probe, hr) });
        return;
      }
      if (el.classList.contains('target') && b) {
        this.status.textContent = this.visible(b)
          ? t('status.targetPreview', { card: cardName(sel.id), owner: this.owner(b.owner), target: cardName(b.card), hour: ROMAN[hr] })
          : t('status.targetVeiled', { card: cardName(sel.id), hour: ROMAN[hr] });
        return;
      }
      this.status.textContent = sel.kind === 'bell' ? t('status.cannotHang', { card: cardName(sel.id), hour: ROMAN[hr] }) : t('status.cannotPlay', { card: cardName(sel.id) });
      return;
    }
    if (b) {
      if (this.visible(b)) {
        const def = card(b.card);
        append(this.peek, [cardEl(b.card, { size: 'md', temper: b.temper, tone: effectiveTone(this.view, hr) }), h('p', {}, cap(this.bellLine(b, hr))), def.kind === 'bell' ? h('small', {}, t('match.inspectHint')) : null]);
      } else {
        this.peek.append(h('div', { class: 'veil-card', html: glyph('veil') }), h('p', {}, t('match.veiledPeek')));
      }
      const p = pos(hr);
      this.peek.classList.toggle('left', p.x > 50);
      this.peek.classList.add('show');
    }
  }

  private onSocketLeave(): void {
    this.peek.classList.remove('show');
    if (!this.busy) this.status.textContent = this.statusText();
  }

  private onSocket(hr: number): void {
    audio.unlock();
    if (!this.humanTurn()) return;
    const sel = this.selectedDef();
    if (!sel) {
      const b = this.view.dial[hr];
      if (b && window.matchMedia('(hover: none)').matches) this.onSocketHover(hr);
      return;
    }
    const a: Action = sel.kind === 'bell' ? { type: 'hang', card: this.selected!, hour: hr } : { type: 'stroke', card: this.selected!, target: hr };
    if (sel.kind === 'stroke' && (!sel.target || sel.target === 'none')) {
      this.onHub();
      return;
    }
    const problem = validate(this.s, a);
    if (problem) {
      audio.deny();
      this.sockets[hr].classList.add('refuse');
      setTimeout(() => this.sockets[hr].classList.remove('refuse'), 400);
      toast(messageText(problem), 'warn');
      return;
    }
    void this.play(a);
  }

  private onHub(): void {
    if (!this.humanTurn()) return;
    const sel = this.selectedDef();
    if (!sel || sel.kind !== 'stroke' || (sel.target && sel.target !== 'none')) return;
    const a: Action = { type: 'stroke', card: this.selected!, target: null };
    const problem = validate(this.s, a);
    if (problem) {
      toast(messageText(problem), 'warn');
      return;
    }
    void this.play(a);
  }

  private onPass(): void {
    if (!this.humanTurn()) return;
    void this.play({ type: 'pass' });
  }

  private toggleRecast(): void {
    if (!this.humanTurn()) return;
    if (!this.recasting) {
      this.recasting = [];
      this.selected = null;
      this.coach('recast');
    } else if (this.recasting.length) {
      const cards = [...this.recasting];
      this.recasting = null;
      void this.play({ type: 'recast', cards });
      return;
    } else this.recasting = null;
    this.render();
  }

  private onKey(e: KeyboardEvent): void {
    if (document.querySelector('.modal-back')) return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'Escape') {
      if (this.recasting || this.selected !== null) {
        this.recasting = null;
        this.selected = null;
        this.render();
      } else this.pauseMenu();
      return;
    }
    if (this.busy && (e.key === ' ' || e.key === 'Enter')) {
      this.ff = true;
      e.preventDefault();
      return;
    }
    if (!this.humanTurn()) return;
    if (/^[1-6]$/.test(e.key)) {
      const i = Number(e.key) - 1;
      if (i < this.s.players[this.s.active].hand.length) this.clickCard(i);
    } else if (e.key === ' ' && (e.target === document.body || (e.target as HTMLElement)?.classList.contains('match'))) {
      e.preventDefault();
      if (this.selectedDef()?.kind === 'stroke') this.onHub();
      else this.onPass();
    } else if (e.key.toLowerCase() === 'r') this.toggleRecast();
  }

  /* --------------------------------------------------------- game flow */

  private async begin(): Promise<void> {
    const first = this.s.active;
    this.say(() => this.act(first, 'log.begin'));
    this.coach('start');
    await this.afterTurn();
  }

  private async play(a: Action): Promise<void> {
    if (this.busy || this.over) return;
    const problem = validate(this.s, a);
    if (problem) {
      toast(messageText(problem), 'warn');
      return;
    }
    this.selected = null;
    this.recasting = null;
    const actor = this.s.active;
    const { state, frames } = applyAction(this.s, a, true);
    this.busy = true;
    this.ff = false;
    this.render();
    await this.animate(frames, actor);
    if (!this.alive) return;
    this.s = state;
    this.view = state;
    this.busy = false;
    this.render();
    if (state.winner !== null) {
      await this.finish();
      return;
    }
    if (state.turn === 3) this.coach('turn-2');
    await this.afterTurn();
  }

  private async afterTurn(): Promise<void> {
    if (!this.alive || this.over) return;
    const seat = this.setup.seats[this.s.active];
    if (seat === 'human') {
      if (this.hotseat) await this.showCurtain();
      this.render();
      return;
    }
    this.busy = true;
    this.render();
    const t0 = performance.now();
    const action = await ai.choose(this.s, seat, (this.aiSeed = (this.aiSeed * 1103515245 + 12345) | 0));
    const minWait = 650 * SPEED[store.get().settings.speed];
    const left = minWait - (performance.now() - t0);
    if (left > 0) await wait(left);
    if (!this.alive) return;
    this.busy = false;
    await this.play(action);
  }

  private showCurtain(): Promise<void> {
    this.curtain = true;
    this.render();
    return new Promise((resolve) => {
      const who = this.s.active === 0 ? 'dawn' : 'dusk';
      const btn = bindText(h('button', { class: 'btn primary', type: 'button' }), `curtain.${who}.ready`);
      const el = h('div', { class: 'curtain' }, h('div', {}, bindText(h('p', { class: 'eyebrow' }), 'curtain.pass'), bindText(h('h2'), `curtain.${who}.turn`), bindText(h('p'), 'curtain.text'), btn));
      btn.addEventListener('click', () => {
        el.remove();
        this.curtain = false;
        resolve();
      });
      this.root.append(el);
      btn.focus();
    });
  }

  private delay(t: GameEvent['t']): number {
    const st = store.get().settings;
    return (DELAY[t] ?? 200) * SPEED[st.speed] * (this.ff ? 0.12 : 1);
  }

  private async animate(frames: Frame[], actor: PlayerId): Promise<void> {
    for (const f of frames) {
      if (!this.alive) return;
      this.view = f.state;
      const mine = (this.viewer === 0 ? 1 : -1) * f.state.sky;
      if (!this.hotseat) this.worstSky = Math.min(this.worstSky, mine);
      this.render();
      this.effect(f.event, f.state, actor);
      const line = this.narrate(f.event, f.state);
      if (line) this.say(line);
      await wait(this.delay(f.event.t));
    }
  }

  private socketCenter(hr: number): { x: number; y: number } {
    const r = this.sockets[hr].getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  private float(hr: number, text: string, cls: string): void {
    const p = pos(hr, 39);
    const el = h('span', { class: `float ${cls}`, style: `left:${p.x}%;top:${p.y}%` }, text);
    this.fx.append(el);
    setTimeout(() => el.remove(), 1400);
  }

  private pulse(hr: number, cls: string): void {
    const el = this.sockets[hr];
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 900);
  }

  private banner(title: string, sub: string, cls = ''): void {
    const el = h('div', { class: `banner ${cls}` }, h('b', {}, title), h('span', {}, sub));
    this.dial.parentElement!.append(el);
    setTimeout(() => el.remove(), 1700 * SPEED[store.get().settings.speed]);
  }

  private effect(e: GameEvent, s: GameState, actor: PlayerId): void {
    switch (e.t) {
      case 'hang':
        this.pulse(e.hour, 'pop');
        audio.place();
        if (e.player === this.viewer || !this.hotseat) this.coach('hang');
        break;
      case 'stroke': {
        audio.stroke();
        const el = cardEl(e.card, { size: 'md' });
        el.classList.add('played');
        const wrap = h('div', { class: `played-wrap${e.player === this.viewer ? ' mine' : ''}` }, el, h('p', {}, this.act(e.player, 'match.plays')));
        this.dial.parentElement!.append(wrap);
        setTimeout(() => wrap.remove(), this.delay('stroke') + 200);
        if (e.target !== null) this.pulse(e.target, 'aimed');
        break;
      }
      case 'recast':
        audio.pick();
        break;
      case 'hand':
        if (e.mode === 'recoil') audio.recoil();
        else audio.tick();
        if (e.mode !== 'tick') this.float(e.to, e.mode === 'recoil' ? t('float.recoil') : e.mode === 'skip' ? t('float.skip') : t('float.sweep'), 'note');
        break;
      case 'stall':
        this.banner(t('banner.holds'), t('banner.stalled'));
        break;
      case 'strike': {
        const def = card(e.card);
        audio.strike(def.choir, e.tone, e.owner === 1);
        this.pulse(e.hour, 'ring');
        this.float(e.hour, `${e.owner === 0 ? '+' : '−'}${num(e.tone)}`, e.owner === 0 ? 'dawn' : 'dusk');
        const c = this.socketCenter(e.hour);
        this.sky.ripple(c.x, c.y, e.owner === 0 ? 'rgba(255,214,150,ALPHA)' : 'rgba(170,150,255,ALPHA)');
        if (e.echo) this.float(e.hour, t('float.echo'), 'note');
        if (!this.hotseat) this.coach(e.owner === this.viewer ? 'strike-own' : 'strike-rival');
        break;
      }
      case 'muffled':
        audio.muffle();
        this.float(e.hour, t('float.muffled'), 'note');
        break;
      case 'reveal':
        this.pulse(e.hour, 'flip');
        break;
      case 'crack':
        audio.crack();
        this.pulse(e.hour, 'shake');
        this.float(e.hour, t('float.crack', { n: e.n }), 'crack');
        this.coach('crack');
        break;
      case 'mend':
        audio.mend();
        this.float(e.hour, t('float.mend', { n: e.n }), 'mend');
        break;
      case 'muffle':
        audio.muffle();
        this.pulse(e.hour, 'shake');
        break;
      case 'silence':
        audio.silence();
        this.pulse(e.hour, 'fall');
        break;
      case 'move':
        this.pulse(e.to, 'pop');
        this.pulse(e.from, 'aimed');
        break;
      case 'swap':
        this.pulse(e.a, 'pop');
        this.pulse(e.b, 'pop');
        break;
      case 'convert':
        this.pulse(e.hour, 'flip');
        audio.mend();
        break;
      case 'recall':
        this.pulse(e.hour, 'fall');
        break;
      case 'midnight':
        audio.toll();
        this.banner(t('banner.midnight'), s.revolution >= s.revolutions ? t('banner.reckoning') : t('banner.revolution', { n: s.revolution + 1, total: s.revolutions }), 'midnight');
        this.coach('midnight');
        break;
      case 'omen':
        setTimeout(() => this.banner(omenName(e.omen), omenText(e.omen), 'omen-b'), 650 * SPEED[store.get().settings.speed]);
        break;
      default:
        break;
    }
    void actor;
  }

  /**
   * The bell-log line for an event. What was visible is decided now; the words are
   * produced when the line is shown, so the log follows a language switch.
   */
  private narrate(e: GameEvent, s: GameState): (() => string) | null {
    const bellAt = (hr: number): (() => string) => {
      const b = s.dial[hr];
      if (!b) return () => t('log.aBell');
      if (!this.visible(b)) return () => t('log.aVeiledBell');
      const { owner, card: id } = b;
      return () => t('log.ownedBell', { owner: this.owner(owner), card: cardName(id) });
    };
    const side = (p: PlayerId): string => (p === 0 ? t('match.dawn') : t('match.dusk'));
    switch (e.t) {
      case 'hang': {
        const b = s.dial[e.hour];
        const veiled = !!b && !this.visible(b);
        return () => (veiled
          ? this.act(e.player, 'log.hangVeiled', { hour: ROMAN[e.hour] })
          : this.act(e.player, 'log.hang', { card: cardName(e.card), hour: ROMAN[e.hour] }));
      }
      case 'stroke':
        return () => (e.target !== null
          ? this.act(e.player, 'log.strokeOn', { card: cardName(e.card), hour: ROMAN[e.target] })
          : this.act(e.player, 'log.stroke', { card: cardName(e.card) }));
      case 'recast':
        return () => this.act(e.player, 'log.recast', { count: e.n });
      case 'pass':
        return () => this.act(e.player, 'log.pass');
      case 'strike':
        return () => cap(t(e.echo ? 'log.echoes' : 'log.strikes', { hour: ROMAN[e.hour], owner: this.owner(e.owner), card: cardName(e.card), n: e.tone, side: side(e.owner) }));
      case 'muffled':
        return () => t('log.muffledSilent', { hour: ROMAN[e.hour] });
      case 'crack': {
        const bell = bellAt(e.hour);
        return () => cap(t('log.crack', { bell: bell(), hour: ROMAN[e.hour], n: e.n }));
      }
      case 'silence':
        return () => cap(t('log.silence', { owner: this.owner(e.owner), card: cardName(e.card) }));
      case 'muffle': {
        const bell = bellAt(e.hour);
        return () => cap(t('log.muffle', { bell: bell(), hour: ROMAN[e.hour] }));
      }
      case 'mend': {
        const bell = bellAt(e.hour);
        return () => cap(t('log.mend', { bell: bell(), n: e.n }));
      }
      case 'move':
        return () => t('log.move', { from: ROMAN[e.from], to: ROMAN[e.to] });
      case 'swap':
        return () => t('log.swap', { a: ROMAN[e.a], b: ROMAN[e.b] });
      case 'convert':
        return () => t('log.convert', { hour: ROMAN[e.hour], side: side(e.owner) });
      case 'recall':
        return () => t('log.recall', { hour: ROMAN[e.hour], owner: this.owner(e.owner) });
      case 'stall':
        return () => t('log.stall');
      case 'midnight': {
        const total = s.revolutions;
        return () => t('log.midnight', { n: e.revolution, total });
      }
      case 'omen':
        return () => t('log.omen', { name: omenName(e.omen), text: omenText(e.omen) });
      case 'hand':
        if (e.mode === 'recoil') return () => t('log.recoil', { hour: ROMAN[e.to] });
        if (e.mode === 'skip') return () => t('log.skip', { hour: ROMAN[e.to] });
        return null;
      default:
        return null;
    }
  }

  private say(text: () => string): void {
    const li = h('li', {}, text());
    this.log.prepend(li);
    this.lines.unshift({ li, text });
    while (this.log.children.length > 60) this.log.lastElementChild!.remove();
    if (this.lines.length > 60) this.lines.length = 60;
  }

  private coach(trigger: CoachTrigger): void {
    if (!this.setup.coach || this.seen.has(trigger)) return;
    const key = this.setup.coach(trigger, this.view);
    if (!key) return;
    this.seen.add(trigger);
    this.tips.push(key);
    if (this.coachEl.classList.contains('hidden')) this.nextTip();
    else this.coachEl.querySelector('.more')!.textContent = t('coach.more', { count: this.tips.length });
  }

  /** Tips queue up so none is lost when several fire in one turn. */
  private nextTip(): void {
    this.tip = this.tips.shift() ?? null;
    if (!this.tip) {
      this.coachEl.classList.add('hidden');
      return;
    }
    this.showTip();
    this.coachEl.classList.remove('hidden');
  }

  private showTip(): void {
    if (!this.tip) return;
    clear(this.coachEl);
    const ok = h('button', { class: 'btn small', type: 'button' }, this.tips.length ? t('coach.next') : t('coach.gotIt'));
    ok.addEventListener('click', () => this.nextTip());
    this.coachEl.append(h('p', { class: 'eyebrow' }, t('coach.name')), h('p', { html: t(this.tip) }), h('div', { class: 'row spread' }, h('small', { class: 'more' }, this.tips.length ? t('coach.more', { count: this.tips.length }) : ''), ok));
  }

  /* ------------------------------------------------------------- end */

  /** Keeps a dialog's text in step with the language while it is open. Returns the disposer. */
  private live(fill: () => void): () => void {
    this.relocalizers.add(fill);
    return () => this.relocalizers.delete(fill);
  }

  private pauseMenu(): void {
    if (this.over) return;
    let close = (): void => {};
    const quits = this.setup.mode === 'tutorial' || this.hotseat;
    const leave = (): void => {
      close();
      if (quits) {
        this.setup.onMenu();
        return;
      }
      confirmBox(t('pause.concedeTitle'), t('pause.concedeText'), t('pause.concede'), () => {
        this.over = true;
        this.settle('conceded');
        this.setup.onMenu();
      });
    };
    const speedBtn = h('button', { class: 'btn', type: 'button', onclick: () => this.cycleSpeed(speedBtn) }, this.speedLabel());
    const subtitle = h('p', {}, txt(this.setup.title));
    const lang = h('div', { class: 'pause-lang' });
    const body = h(
      'div',
      { class: 'pause' },
      bindText(h('h2'), 'pause.title'),
      subtitle,
      h(
        'div',
        { class: 'stack' },
        bindText(h('button', { class: 'btn primary', type: 'button', onclick: () => close() }), 'common:actions.resume'),
        bindText(h('button', { class: 'btn', type: 'button', onclick: () => showRules() }), 'menu.howTo'),
        speedBtn,
        bindText(h('button', { class: 'btn danger', type: 'button', onclick: leave }), quits ? 'pause.leave' : 'pause.concedeLeave'),
      ),
      lang,
    );
    const offSwitcher = mountLanguageSwitcher(lang, { placement: 'up', align: 'start' });
    const offLive = this.live(() => {
      subtitle.textContent = txt(this.setup.title);
      speedBtn.textContent = this.speedLabel();
      box?.setAttribute('aria-label', t('pause.title'));
    });
    close = modal(body, { label: t('pause.title'), onClose: () => { offSwitcher(); offLive(); } });
    const box = body.closest('.modal-box');
  }

  private speedLabel(): string {
    return t('pause.speed', { speed: t(`settings.speeds.${store.get().settings.speed}`) });
  }

  private cycleSpeed(btn: HTMLElement): void {
    const order = ['calm', 'brisk', 'swift'] as const;
    store.update((s) => {
      s.settings.speed = order[(order.indexOf(s.settings.speed) + 1) % 3];
      return s;
    });
    toast(this.speedLabel());
    btn.textContent = this.speedLabel();
  }

  private settle(outcome: 'win' | 'loss' | 'draw' | 'conceded'): Rewards {
    const me = this.viewer;
    const s = this.s;
    const before = store.get();
    const { save, rewards } = settleMatch(before, {
      mode: this.setup.mode,
      level: this.setup.level,
      outcome,
      reason: s.reason,
      sky: (me === 0 ? 1 : -1) * s.sky,
      worstSky: this.worstSky,
      stats: s.stats[me],
      deck: this.setup.config.decks[me],
      night: this.setup.night,
      dailyKey: this.setup.dailyKey,
    });
    store.set(save);
    return rewards;
  }

  private async finish(): Promise<void> {
    this.over = true;
    const s = this.s;
    const me = this.hotseat ? 0 : this.viewer;
    const outcome = s.winner === 'draw' ? 'draw' : s.winner === me ? 'win' : 'loss';
    const rewards = this.settle(outcome);
    this.render();
    await wait(600);
    if (!this.alive) return;
    if (this.hotseat) audio.win();
    else if (outcome === 'win') audio.win();
    else audio.lose();

    const reasonText = (): string => (s.reason === 'daybreak' ? t('result.reason.daybreak')
      : s.reason === 'nightfall' ? t('result.reason.nightfall')
      : s.winner === 'draw' ? t('result.reason.drawEven')
      : s.sky === 0 ? t('result.reason.levelHeavier')
      : t(s.sky > 0 ? 'result.reason.leanDawn' : 'result.reason.leanDusk', { n: Math.abs(s.sky) }));
    const title = (): string => (this.hotseat
      ? s.winner === 'draw' ? t('result.title.level') : t(s.winner === 0 ? 'result.title.dawnTakes' : 'result.title.duskTakes')
      : outcome === 'win' ? (s.reason === 'daybreak' ? t('result.title.daybreak') : t('result.title.yours')) : outcome === 'draw' ? t('result.title.level') : t('result.title.duskHolds'));
    const st = s.stats[me];
    let close = (): void => {};
    const go = (fn?: () => void): void => {
      close();
      (fn ?? this.setup.onMenu)();
    };
    const body = h('div', { class: `result ${outcome}${this.hotseat ? ' hot' : ''}` });
    const fill = (): void => {
      const buttons: HTMLElement[] = [];
      if (this.setup.onNext && outcome === 'win') buttons.push(h('button', { class: 'btn primary', type: 'button', onclick: () => go(this.setup.onNext) }, t('result.nextNight')));
      if (this.setup.onAgain) buttons.push(h('button', { class: `btn${buttons.length ? '' : ' primary'}`, type: 'button', onclick: () => go(this.setup.onAgain) }, outcome === 'win' ? t('result.ringAgain') : t('common:actions.retry')));
      buttons.push(h('button', { class: 'btn ghost', type: 'button', onclick: () => go() }, t('result.menu')));
      clear(body);
      append(body, [
        h('p', { class: 'eyebrow' }, txt(this.setup.title)),
        h('h2', {}, title()),
        h('p', { class: 'reason' }, reasonText()),
        h(
          'dl',
          { class: 'result-stats' },
          h('dt', {}, t('result.pulled')), h('dd', {}, num(st.pulled)),
          h('dt', {}, t('result.strikes')), h('dd', {}, num(st.strikes)),
          h('dt', {}, t('result.loudest')), h('dd', {}, num(st.bestStrike)),
          h('dt', {}, t('result.silenced')), h('dd', {}, num(st.silenced)),
        ),
        rewards.filings || rewards.card || rewards.achievements.length || rewards.rankUp
          ? h(
            'div',
            { class: 'rewards' },
            rewards.filings ? h('p', { class: 'filings' }, t('result.filings', { count: rewards.filings })) : null,
            ...rewards.notes.map((n) => h('p', { class: 'note' }, messageText(n))),
            rewards.rankUp ? h('p', { class: 'rank-up' }, t('result.rankUp', { rank: rankByName(rewards.rankUp) })) : null,
            rewards.card ? h('div', { class: 'won-card' }, h('p', {}, t('result.castForYou')), cardEl(rewards.card, { size: 'sm' })) : null,
            ...rewards.achievements.map((a) => h('p', { class: 'ach' }, h('b', {}, achName(a.id)), ` — ${achText(a.id)}`)),
          )
          : null,
        h('div', { class: 'row' }, ...buttons),
      ]);
      body.closest('.modal-box')?.setAttribute('aria-label', title());
    };
    fill();
    const offLive = this.live(fill);
    close = modal(body, { label: title(), onClose: offLive });
  }
}
