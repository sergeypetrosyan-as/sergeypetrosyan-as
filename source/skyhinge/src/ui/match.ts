/**
 * The match screen. The engine decides; this file only shows. Every action
 * goes through `applyAction(..., record = true)`, and the returned frames are
 * played back one event at a time, each with the state as it stood right
 * after that event, so what you see is always exactly what the rules did.
 */
import { ai } from '../ai/client.ts';
import { LEVEL_NAMES, type Level } from '../ai/ai.ts';
import { audio } from '../audio/audio.ts';
import { CARDS, card } from '../engine/cards.ts';
import {
  applyAction, canPlayStroke, createMatch, effectiveTone, effectiveWeight, legalHours, legalTargets, validate,
} from '../engine/engine.ts';
import { OMENS } from '../engine/omens.ts';
import type { Action, Bell, CardDef, Frame, GameEvent, GameState, MatchConfig, PlayerId } from '../engine/types.ts';
import { HOURS, MIDNIGHT, ROMAN, ahead } from '../engine/types.ts';
import type { Mode, Rewards } from '../meta/progression.ts';
import { settleMatch } from '../meta/progression.ts';
import { store } from '../meta/store.ts';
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
  title: string;
  rivalName: string;
  night?: number;
  dailyKey?: string;
  /** Adjusts the opening state (tutorial: a stacked hand). */
  prepare?: (s: GameState) => void;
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
  private seen = new Set<CoachTrigger>();
  private tips: string[] = [];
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
    this.render();
    this.sky.set(0, true);
    requestAnimationFrame(() => this.begin());
  }

  destroy(): void {
    this.alive = false;
    document.removeEventListener('keydown', this.keyHandler);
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
    if (this.hotseat) return p === 0 ? 'Dawn' : 'Dusk';
    return p === this.viewer ? 'You' : this.setup.rivalName;
  }
  private poss(p: PlayerId): string {
    if (this.hotseat) return p === 0 ? 'Dawn’s' : 'Dusk’s';
    return p === this.viewer ? 'Your' : `${this.setup.rivalName}’s`;
  }
  /** The possessive mid-sentence: "your" is lowercased, names are not. */
  private possIn(p: PlayerId): string {
    const w = this.poss(p);
    return w === 'Your' ? 'your' : w;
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
    this.hub = h('button', { class: 'hub', type: 'button', 'aria-label': 'Ring the selected stroke' });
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
        if (bell && this.visible(bell)) inspect(bell.card, this.bellLine(bell, hr));
      });
      return b;
    });
    this.dial = h('div', { class: `dial finish-${store.get().finish}` }, ring, this.handPtr, ...this.sockets, this.hub, this.fx);

    this.horizon = h('div', { class: 'horizon' });
    this.omenEl = h('div', { class: 'omen' });
    this.rivalEl = h('div', { class: 'rival' });
    this.status = h('p', { class: 'status', 'aria-live': 'polite' });
    this.peek = h('div', { class: 'peek', 'aria-hidden': 'true' });
    this.handEl = h('div', { class: 'hand', role: 'list', 'aria-label': 'Your hand' });
    this.passBtn = h('button', { class: 'btn primary pass', type: 'button', title: 'End your turn without playing (Space)' }, h('span', { html: glyph('pendulum') }), 'Let the Hand move');
    this.passBtn.addEventListener('click', () => this.onPass());
    this.recastBtn = h('button', { class: 'btn ghost', type: 'button', title: 'Swap up to 3 cards for new ones, as your turn (R)' }, 'Recast');
    this.recastBtn.addEventListener('click', () => this.toggleRecast());
    this.coachEl = h('div', { class: 'coach hidden', role: 'note' });

    const pause = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Pause', title: 'Pause (Esc)' }, '❙❙');
    pause.addEventListener('click', () => this.pauseMenu());
    const logToggle = h('button', { class: 'icon-btn log-toggle', type: 'button', 'aria-label': 'Show the bell log' }, '☰');
    const side = h('aside', { class: 'm-side' }, h('h3', {}, 'Bell log'), this.log);
    logToggle.addEventListener('click', () => side.classList.toggle('open'));

    const root = h(
      'div',
      { class: 'match' },
      h('header', { class: 'm-top' }, pause, h('div', { class: 'm-title' }, h('b', {}, this.setup.title), h('span', {}, this.hotseat ? 'Two ringers' : `${this.setup.rivalName} · ${LEVEL_NAMES[this.setup.level]}`)), logToggle),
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
    return `${this.poss(b.owner)} bell at ${ROMAN[hr]}. Temper ${b.temper}, Tone now ${effectiveTone(this.view, hr)}. The Hand reaches it in ${turns} hour${turns === 1 ? '' : 's'}.${b.muffled ? ' Muffled: its next strike is silent.' : ''}`;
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
        const def = CARDS[b.card];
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
        el.setAttribute('aria-label', shown ? `${def.name}. ${this.bellLine(b, hr)}` : `A veiled bell at ${ROMAN[hr]}, ${this.possIn(b.owner)}.`);
      } else {
        el.style.removeProperty('--c');
        el.style.removeProperty('--cd');
        const turns = ahead(s.hand, hr) || HOURS;
        el.append(h('span', { class: 'eta' }, legal.has(hr) ? `${turns}` : ''));
        el.setAttribute('aria-label', `Hour ${ROMAN[hr]}, empty. The Hand reaches it in ${turns}.${legal.has(hr) ? ' You can hang here.' : ''}`);
      }
      el.className = cls.join(' ');
      el.disabled = false;
    });
    const noTarget = sel && sel.kind === 'stroke' && (!sel.target || sel.target === 'none') && this.humanTurn();
    this.hub.className = `hub${noTarget ? ' armed' : ''}`;
    clear(this.hub);
    this.hub.append(
      noTarget
        ? h('span', { class: 'hub-ring' }, 'Ring')
        : h('span', { class: 'hub-rev' }, h('b', {}, `${Math.min(s.revolution + 1, s.revolutions)}`), h('small', {}, `of ${s.revolutions}`)),
    );
    this.hub.tabIndex = noTarget ? 0 : -1;
    this.hub.setAttribute('aria-label', noTarget ? `Ring ${sel!.name}` : `Revolution ${s.revolution + 1} of ${s.revolutions}`);
  }

  private renderHorizon(): void {
    const s = this.view;
    const lim = s.skyLimit;
    clear(this.horizon);
    const pct = ((s.sky + lim) / (2 * lim)) * 100;
    const ticks = Array.from({ length: lim * 2 + 1 }, (_, i) => h('i', { class: i === lim ? 'zero' : '' }));
    this.horizon.append(
      h('span', { class: 'pole dusk' }, h('b', {}, this.hotseat ? 'Dusk' : this.name(1)), h('small', {}, 'Nightfall')),
      h(
        'div',
        { class: 'track', role: 'meter', 'aria-valuemin': -lim, 'aria-valuemax': lim, 'aria-valuenow': s.sky, 'aria-label': `The Sky stands at ${s.sky > 0 ? `${s.sky} toward Dawn` : s.sky < 0 ? `${-s.sky} toward Dusk` : 'level'}` },
        h('div', { class: 'fill', style: `left:${Math.min(50, pct)}%;right:${100 - Math.max(50, pct)}%` }),
        h('div', { class: 'ticks' }, ...ticks),
        h('div', { class: `marker${s.sky > 0 ? ' dawnward' : s.sky < 0 ? ' duskward' : ''}`, style: `left:${pct}%` }, h('b', {}, s.sky > 0 ? `+${s.sky}` : String(s.sky))),
      ),
      h('span', { class: 'pole dawn' }, h('b', {}, this.hotseat ? 'Dawn' : 'You'), h('small', {}, 'Daybreak')),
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
          h('div', { class: 'seat-name' }, h('b', {}, this.name(p)), h('small', {}, p === 0 ? 'rings for Dawn' : 'rings for Dusk')),
          h(
            'div',
            { class: 'seat-cards' },
            h('span', { class: 'backs', title: `${pl.hand.length} cards in hand` }, ...pl.hand.map(() => h('i')), h('em', {}, String(pl.hand.length))),
            h('span', { title: 'Deck' }, `Deck ${pl.deck.length}`),
            h('span', { title: 'Discard' }, `Discard ${pl.discard.length}`),
          ),
          thinking ? h('div', { class: 'thinking-dots' }, h('i'), h('i'), h('i')) : null,
        ),
      );
    }
    if (!this.hotseat) {
      const me = s.players[this.viewer];
      this.rivalEl.append(h('div', { class: 'seat mine-counts' }, h('small', {}, `Your deck ${me.deck.length} · discard ${me.discard.length}`)));
    }
  }

  private renderOmen(): void {
    const s = this.view;
    const o = OMENS[s.omen];
    clear(this.omenEl);
    this.omenEl.append(
      h('p', { class: 'eyebrow' }, `Omen · revolution ${Math.min(s.revolution + 1, s.revolutions)}`),
      h('h4', {}, o.name),
      h('p', {}, o.text),
      s.omens[0] ? h('p', { class: 'next-omen' }, `Next Midnight: `, h('b', {}, OMENS[s.omens[0]].name)) : h('p', { class: 'next-omen' }, 'The next Midnight is the Reckoning.'),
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
    this.recastBtn.textContent = this.recasting ? (this.recasting.length ? `Recast ${this.recasting.length}` : 'Cancel recast') : 'Recast';
    this.recastBtn.classList.toggle('on', !!this.recasting);
    this.status.textContent = this.statusText();
  }

  private statusText(): string {
    const s = this.view;
    if (this.over) return 'The night is over.';
    if (this.busy) return this.setup.seats[s.active] === 'human' ? 'The Hand moves…' : `${this.name(s.active)} ${this.hotseat ? 'is' : 'is'} ringing…`;
    if (this.recasting) return 'Choose up to 3 cards to swap for new ones, then press Recast.';
    const sel = this.selectedDef();
    if (sel) {
      if (sel.kind === 'bell') return `Hang ${sel.name} on a lit hour, at least ${effectiveWeight(this.s, this.s.active, sel)} ahead of the Hand.`;
      if (!sel.target || sel.target === 'none') return `Press Ring in the centre of the Dial to play ${sel.name}.`;
      return `Choose a lit bell for ${sel.name}.`;
    }
    const next = (s.hand + 1) % HOURS;
    const b = s.dial[next];
    const nextLine = b
      ? this.visible(b)
        ? `Next, ${ROMAN[next]}: ${this.possIn(b.owner)} ${CARDS[b.card].name}${b.muffled ? ' (muffled)' : `, pulls ${effectiveTone(s, next)}`}.`
        : `Next, ${ROMAN[next]}: a veiled bell.`
      : `Next, ${ROMAN[next]}: empty.`;
    if (s.stall) return `The Hand is held this turn. ${nextLine}`;
    return store.get().settings.hints ? `Play a card, or let the Hand move. ${nextLine}` : nextLine;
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
      else toast('You can recast at most 3 cards.', 'warn');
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
      toast(def.kind === 'bell' ? `No hour is far enough ahead for ${def.name} right now.` : `${def.name} has nothing it can be played on yet.`, 'warn');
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
        this.status.textContent = `Hang ${sel.name} at ${ROMAN[hr]}: it strikes in ${turns} hour${turns === 1 ? '' : 's'} and pulls ${effectiveTone(probe, hr)}.`;
        return;
      }
      if (el.classList.contains('target') && b) {
        this.status.textContent = `${sel.name} on ${this.visible(b) ? `${this.possIn(b.owner)} ${CARDS[b.card].name}` : 'the veiled bell'} at ${ROMAN[hr]}.`;
        return;
      }
      this.status.textContent = sel.kind === 'bell' ? `${sel.name} cannot hang at ${ROMAN[hr]}.` : `${sel.name} cannot be played there.`;
      return;
    }
    if (b) {
      if (this.visible(b)) {
        const def = CARDS[b.card];
        append(this.peek, [cardEl(b.card, { size: 'md', temper: b.temper, tone: effectiveTone(this.view, hr) }), h('p', {}, this.bellLine(b, hr)), def.kind === 'bell' ? h('small', {}, 'Right-click or long-press to inspect') : null]);
      } else {
        this.peek.append(h('div', { class: 'veil-card', html: glyph('veil') }), h('p', {}, `A veiled bell. It shows itself when it strikes or is cracked.`));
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
      toast(problem, 'warn');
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
      toast(problem, 'warn');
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
    this.say(`The night begins. ${this.name(this.s.active)} ring${this.name(this.s.active) === 'You' ? '' : 's'} first.`);
    this.coach('start');
    await this.afterTurn();
  }

  private async play(a: Action): Promise<void> {
    if (this.busy || this.over) return;
    const problem = validate(this.s, a);
    if (problem) {
      toast(problem, 'warn');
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
      const who = this.s.active === 0 ? 'Dawn' : 'Dusk';
      const btn = h('button', { class: 'btn primary', type: 'button' }, `I am the ${who} ringer`);
      const el = h('div', { class: 'curtain' }, h('div', {}, h('p', { class: 'eyebrow' }, 'Pass the device'), h('h2', {}, `${who}’s turn`), h('p', {}, 'Your rival looks away. Your hand is shown when you are ready.'), btn));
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
        const wrap = h('div', { class: `played-wrap${e.player === this.viewer ? ' mine' : ''}` }, el, h('p', {}, `${this.name(e.player)} play${this.name(e.player) === 'You' ? '' : 's'}`));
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
        if (e.mode !== 'tick') this.float(e.to, e.mode === 'recoil' ? 'Recoil' : e.mode === 'skip' ? 'Skip' : 'Sweep', 'note');
        break;
      case 'stall':
        this.banner('The Hand holds', 'Stalled for one turn');
        break;
      case 'strike': {
        const def = CARDS[e.card];
        audio.strike(def.choir, e.tone, e.owner === 1);
        this.pulse(e.hour, 'ring');
        this.float(e.hour, `${e.owner === 0 ? '+' : '−'}${e.tone}`, e.owner === 0 ? 'dawn' : 'dusk');
        const c = this.socketCenter(e.hour);
        this.sky.ripple(c.x, c.y, e.owner === 0 ? 'rgba(255,214,150,ALPHA)' : 'rgba(170,150,255,ALPHA)');
        if (e.echo) this.float(e.hour, 'Echo', 'note');
        if (!this.hotseat) this.coach(e.owner === this.viewer ? 'strike-own' : 'strike-rival');
        break;
      }
      case 'muffled':
        audio.muffle();
        this.float(e.hour, 'muffled', 'note');
        break;
      case 'reveal':
        this.pulse(e.hour, 'flip');
        break;
      case 'crack':
        audio.crack();
        this.pulse(e.hour, 'shake');
        this.float(e.hour, `−${e.n} Temper`, 'crack');
        this.coach('crack');
        break;
      case 'mend':
        audio.mend();
        this.float(e.hour, `+${e.n} Temper`, 'mend');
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
        this.banner('Midnight', s.revolution >= s.revolutions ? 'The Reckoning' : `Revolution ${s.revolution + 1} of ${s.revolutions} begins`, 'midnight');
        this.coach('midnight');
        break;
      case 'omen':
        setTimeout(() => this.banner(OMENS[e.omen].name, OMENS[e.omen].text, 'omen-b'), 650 * SPEED[store.get().settings.speed]);
        break;
      default:
        break;
    }
    void actor;
  }

  private narrate(e: GameEvent, s: GameState): string | null {
    const bellName = (hr: number): string => {
      const b = s.dial[hr];
      if (!b) return 'a bell';
      return this.visible(b) ? `${this.possIn(b.owner)} ${CARDS[b.card].name}` : 'a veiled bell';
    };
    switch (e.t) {
      case 'hang': {
        const b = s.dial[e.hour];
        const veiled = b && !this.visible(b);
        return `${this.name(e.player)} hang${this.name(e.player) === 'You' ? '' : 's'} ${veiled ? 'a veiled bell' : CARDS[e.card].name} at ${ROMAN[e.hour]}.`;
      }
      case 'stroke':
        return `${this.name(e.player)} play${this.name(e.player) === 'You' ? '' : 's'} ${CARDS[e.card].name}${e.target !== null ? ` on ${ROMAN[e.target]}` : ''}.`;
      case 'recast':
        return `${this.name(e.player)} recast${this.name(e.player) === 'You' ? '' : 's'} ${e.n} card${e.n === 1 ? '' : 's'}.`;
      case 'pass':
        return `${this.name(e.player)} let${this.name(e.player) === 'You' ? '' : 's'} the Hand move.`;
      case 'strike':
        return `${ROMAN[e.hour]}: ${this.possIn(e.owner)} ${CARDS[e.card].name} ${e.echo ? 'echoes' : 'strikes'}, ${e.tone} toward ${e.owner === 0 ? 'Dawn' : 'Dusk'}.`;
      case 'muffled':
        return `${ROMAN[e.hour]}: the muffled bell makes no sound.`;
      case 'crack':
        return `${bellName(e.hour)} at ${ROMAN[e.hour]} cracks (${e.n}).`;
      case 'silence':
        return `${this.poss(e.owner)} ${CARDS[e.card].name} falls silent.`;
      case 'muffle':
        return `${bellName(e.hour)} at ${ROMAN[e.hour]} is muffled.`;
      case 'mend':
        return `${bellName(e.hour)} is mended (+${e.n}).`;
      case 'move':
        return `A bell moves from ${ROMAN[e.from]} to ${ROMAN[e.to]}.`;
      case 'swap':
        return `The bells at ${ROMAN[e.a]} and ${ROMAN[e.b]} trade places.`;
      case 'convert':
        return `The bell at ${ROMAN[e.hour]} now rings for ${e.owner === 0 ? 'Dawn' : 'Dusk'}.`;
      case 'recall':
        return `The bell at ${ROMAN[e.hour]} returns to ${this.possIn(e.owner)} hand.`;
      case 'stall':
        return 'The Hand holds still.';
      case 'midnight':
        return `Midnight tolls (${e.revolution} of ${s.revolutions}).`;
      case 'omen':
        return `New omen: ${OMENS[e.omen].name}. ${OMENS[e.omen].text}`;
      case 'hand':
        return e.mode === 'recoil' ? `The Hand recoils to ${ROMAN[e.to]}.` : e.mode === 'skip' ? `The Hand skips to ${ROMAN[e.to]}.` : null;
      default:
        return null;
    }
  }

  private say(text: string): void {
    this.log.prepend(h('li', {}, text));
    while (this.log.children.length > 60) this.log.lastElementChild!.remove();
  }

  private coach(t: CoachTrigger): void {
    if (!this.setup.coach || this.seen.has(t)) return;
    const text = this.setup.coach(t, this.view);
    if (!text) return;
    this.seen.add(t);
    this.tips.push(text);
    if (this.coachEl.classList.contains('hidden')) this.nextTip();
    else this.coachEl.querySelector('.more')!.textContent = `${this.tips.length} more`;
  }

  /** Tips queue up so none is lost when several fire in one turn. */
  private nextTip(): void {
    const text = this.tips.shift();
    if (!text) {
      this.coachEl.classList.add('hidden');
      return;
    }
    clear(this.coachEl);
    const ok = h('button', { class: 'btn small', type: 'button' }, this.tips.length ? 'Next tip' : 'Got it');
    ok.addEventListener('click', () => this.nextTip());
    this.coachEl.append(h('p', { class: 'eyebrow' }, 'Bellmaster Ione'), h('p', { html: text }), h('div', { class: 'row spread' }, h('small', { class: 'more' }, this.tips.length ? `${this.tips.length} more` : ''), ok));
    this.coachEl.classList.remove('hidden');
  }

  /* ------------------------------------------------------------- end */

  private pauseMenu(): void {
    if (this.over) return;
    let close = (): void => {};
    const leave = (): void => {
      close();
      if (this.setup.mode === 'tutorial' || this.hotseat) {
        this.setup.onMenu();
        return;
      }
      confirmBox('Concede the night?', 'Leaving now counts as a loss and pays nothing.', 'Concede', () => {
        this.over = true;
        this.settle('conceded');
        this.setup.onMenu();
      });
    };
    const body = h(
      'div',
      { class: 'pause' },
      h('h2', {}, 'Paused'),
      h('p', {}, this.setup.title),
      h(
        'div',
        { class: 'stack' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => close() }, 'Resume'),
        h('button', { class: 'btn', type: 'button', onclick: () => showRules() }, 'How to ring'),
        h('button', { class: 'btn', type: 'button', onclick: () => this.cycleSpeed() }, `Speed: ${store.get().settings.speed}`),
        h('button', { class: 'btn danger', type: 'button', onclick: leave }, this.setup.mode === 'tutorial' || this.hotseat ? 'Leave to menu' : 'Concede and leave'),
      ),
    );
    close = modal(body, { label: 'Paused' });
  }

  private cycleSpeed(): void {
    const order = ['calm', 'brisk', 'swift'] as const;
    store.update((s) => {
      s.settings.speed = order[(order.indexOf(s.settings.speed) + 1) % 3];
      return s;
    });
    toast(`Speed: ${store.get().settings.speed}`);
    document.querySelectorAll('.pause .btn').forEach((b) => {
      if (b.textContent?.startsWith('Speed')) b.textContent = `Speed: ${store.get().settings.speed}`;
    });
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

    const reasonText = s.reason === 'daybreak' ? 'Daybreak: the Sky was pulled all the way to Dawn.'
      : s.reason === 'nightfall' ? 'Nightfall: the Sky was pulled all the way to Dusk.'
      : s.winner === 'draw' ? 'The Reckoning: the Sky stood level and the metal was even.'
      : s.sky === 0 ? 'The Reckoning: the Sky stood level, and the heavier dial took the night.'
      : `The Reckoning: the Sky stood ${Math.abs(s.sky)} toward ${s.sky > 0 ? 'Dawn' : 'Dusk'} at the third Midnight.`;
    const title = this.hotseat
      ? s.winner === 'draw' ? 'A level sky' : `${s.winner === 0 ? 'Dawn' : 'Dusk'} takes the night`
      : outcome === 'win' ? (s.reason === 'daybreak' ? 'Daybreak' : 'The night is yours') : outcome === 'draw' ? 'A level sky' : 'The dusk holds';
    const st = s.stats[me];
    const buttons: HTMLElement[] = [];
    let close = (): void => {};
    const go = (fn?: () => void): void => {
      close();
      (fn ?? this.setup.onMenu)();
    };
    if (this.setup.onNext && outcome === 'win') buttons.push(h('button', { class: 'btn primary', type: 'button', onclick: () => go(this.setup.onNext) }, 'Next night'));
    if (this.setup.onAgain) buttons.push(h('button', { class: `btn${buttons.length ? '' : ' primary'}`, type: 'button', onclick: () => go(this.setup.onAgain) }, outcome === 'win' ? 'Ring again' : 'Try again'));
    buttons.push(h('button', { class: 'btn ghost', type: 'button', onclick: () => go() }, 'Menu'));
    const body = h(
      'div',
      { class: `result ${outcome}${this.hotseat ? ' hot' : ''}` },
      h('p', { class: 'eyebrow' }, this.setup.title),
      h('h2', {}, title),
      h('p', { class: 'reason' }, reasonText),
      h(
        'dl',
        { class: 'result-stats' },
        h('dt', {}, 'Pulled'), h('dd', {}, String(st.pulled)),
        h('dt', {}, 'Strikes'), h('dd', {}, String(st.strikes)),
        h('dt', {}, 'Loudest'), h('dd', {}, String(st.bestStrike)),
        h('dt', {}, 'Silenced'), h('dd', {}, String(st.silenced)),
      ),
      rewards.filings || rewards.card || rewards.achievements.length || rewards.rankUp
        ? h(
          'div',
          { class: 'rewards' },
          rewards.filings ? h('p', { class: 'filings' }, `+${rewards.filings} filings`) : null,
          ...rewards.notes.map((n) => h('p', { class: 'note' }, n)),
          rewards.rankUp ? h('p', { class: 'rank-up' }, `New rank: ${rewards.rankUp}`) : null,
          rewards.card ? h('div', { class: 'won-card' }, h('p', {}, 'Cast for you:'), cardEl(rewards.card, { size: 'sm' })) : null,
          ...rewards.achievements.map((a) => h('p', { class: 'ach' }, h('b', {}, a.name), ` — ${a.text}`)),
        )
        : null,
      h('div', { class: 'row' }, ...buttons),
    );
    close = modal(body, { label: title, onClose: () => void 0 });
  }
}
