// DOM UI: the survey office. Title sheet, chapter plans, objective slip, title block, instrument rail,
// modals and the ending. No game rules live here.
import type { Dir, FoldKind, Level } from '../core/types.ts';
import { CHAPTERS, LEVELS } from '../levels/levels.ts';
import type { Store } from '../storage/save.ts';
import { planSvg, PLAN_DEFS } from './plans.ts';
import { formatNumber, mountLanguageSwitcher } from '../../../../i18n/src';
import { chapterBlurb, chapterName, levelName, t } from '../i18n.ts';

export interface UICallbacks {
  play(index: number): void;
  continueGame(): void;
  openSelect(): void;
  toTitle(): void;
  resume(): void;
  restart(): void;
  undo(): void;
  hint(): void;
  fold(kind: FoldKind): void;
  interact(): void;
  move(dir: Dir): void;
  openPause(): void;
  openSettings(): void;
  openHowTo(): void;
  settingsChanged(): void;
  resetProgress(): void;
  nextLevel(): void;
  replay(): void;
  endingDone(): void;
  replayEnding(): void;
  activeQuality(): string | null;
}

export interface HudStats {
  turns: number;
  refLabel: string;
  refValue: string;
  progress: string;
  held: number;
  total: number;
  note: string | null;
  room: string;
}

/** Text for the message band: a plain string, or a function so it can be re-read in a new language. */
export type Txt = string | (() => string);
const run = (x: Txt): string => (typeof x === 'function' ? x() : x);

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;

export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

/** "THE FOLDED HALL" / "The Divided Hall" -> "The folded hall" / "The divided hall". */
export function sentence(s: string): string {
  const low = s.toLowerCase();
  return low.charAt(0).toUpperCase() + low.slice(1);
}

const cap = (k: string): string => `<span class="cap" aria-hidden="true">${k}</span>`;
const num = (n: number): string => formatNumber(n, { useGrouping: false });

/** Fold keys are physical (event.code); labels and tooltips come from rail.fold.<kind>.label|title. */
const FOLD_KEY: Record<FoldKind, string> = { rollL: 'Q', rollR: 'F', pitchA: 'X', pitchB: 'V' };

type Hint = { stage: number; of: number; text: Txt };

interface ModalEntry {
  el: HTMLElement;
  prev: Element | null;
  onClose?: () => void;
  /** Re-renders the modal body (language change). */
  render: () => void;
  dispose?: () => void;
}

export class UI {
  private overlay = $('overlay');
  private hud = $('hud');
  private stack: ModalEntry[] = [];
  private screenEl: HTMLElement | null = null;
  private screenRender: (() => void) | null = null;
  private msgTimer = 0;
  private rendererNote = '';
  private msgSrc: Txt = '';
  private hintNow: Hint | null = null;
  private hinted: FoldKind | 'use' | null = null;
  /** One language switcher for the title and plan screens, moved into whichever is showing. */
  private screenSwitch: HTMLElement;

  constructor(
    private store: Store,
    private cb: UICallbacks,
  ) {
    document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach((b) => b.addEventListener('click', () => this.cb.move(b.dataset.move as Dir)));
    this.overlay.addEventListener('keydown', (e) => this.trap(e));
    if (!document.getElementById('plan-defs')) document.body.insertAdjacentHTML('beforeend', PLAN_DEFS);
    this.screenSwitch = document.createElement('div');
    this.screenSwitch.className = 'lang-host';
    mountLanguageSwitcher(this.screenSwitch, { variant: 'compact', align: 'end', className: 'pr-lsw' });
  }

  // ---------------------------------------------------------------- generic helpers
  get modalOpen(): boolean {
    return this.stack.length > 0;
  }

  get hasScreen(): boolean {
    return this.screenEl !== null;
  }

  /** `key` of a notes.* line shown on the title sheet (renderer fallbacks). */
  setRendererNote(key: string): void {
    this.rendererNote = key;
  }

  /** Re-render every visible piece of text in the active language without touching game state. */
  relocalize(): void {
    const active = document.activeElement as HTMLElement | null;
    this.screenRender?.();
    for (const m of this.stack) m.render();
    const m = $('hudMsg');
    if (m.textContent) m.textContent = run(this.msgSrc);
    if (this.hintNow) this.paintHint(this.hintNow);
    if (active && active !== document.body && active.isConnected && document.activeElement !== active) active.focus();
  }

  private trap(e: KeyboardEvent): void {
    if (e.key !== 'Tab') return;
    const root = this.stack.length ? this.stack[this.stack.length - 1].el : this.screenEl;
    if (!root) return;
    const f = Array.from(root.querySelectorAll<HTMLElement>('button, input, [href], [tabindex]:not([tabindex="-1"])')).filter((el) => !el.hasAttribute('disabled'));
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /**
   * Opens a dialog. `fill` writes the body (and is called again on a language change) and returns
   * the dialog's accessible label. `withLang` adds a language switcher in the dialog's corner.
   */
  private openModal(fill: (body: HTMLElement) => string, onClose?: () => void, cls = '', withLang = false): HTMLElement {
    const back = document.createElement('div');
    back.className = 'backdrop';
    const box = document.createElement('div');
    box.className = `sheet modal ${cls}${withLang ? ' has-lang' : ''}`;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    let dispose: (() => void) | undefined;
    if (withLang) {
      const slot = document.createElement('div');
      slot.className = 'lang-slot';
      box.appendChild(slot);
      dispose = mountLanguageSwitcher(slot, { variant: 'compact', align: 'end', className: 'pr-lsw' });
    }
    const body = document.createElement('div');
    body.className = 'modal-body';
    box.appendChild(body);
    back.appendChild(box);
    const render = (): void => {
      box.setAttribute('aria-label', fill(body));
    };
    render();
    this.overlay.appendChild(back);
    this.stack.push({ el: back, prev: document.activeElement, onClose, render, dispose });
    const first = body.querySelector<HTMLElement>('[data-first], button, input');
    first?.focus();
    return body;
  }

  closeTop(): boolean {
    const m = this.stack.pop();
    if (!m) return false;
    m.dispose?.();
    m.el.remove();
    (m.prev as HTMLElement | null)?.focus?.();
    m.onClose?.();
    return true;
  }

  closeAllModals(): void {
    while (this.stack.length) {
      const m = this.stack.pop();
      m?.dispose?.();
      m?.el.remove();
    }
  }

  private showScreen(html: string, cls: string, render: (() => void) | null, focus = true): HTMLElement {
    this.clearScreen();
    const el = document.createElement('section');
    el.className = 'screen ' + cls;
    el.innerHTML = html;
    this.overlay.appendChild(el);
    this.screenEl = el;
    this.screenRender = render;
    if (focus) (el.querySelector('[data-first], button') as HTMLElement | null)?.focus();
    el.querySelector('[data-lang-slot]')?.appendChild(this.screenSwitch);
    return el;
  }

  clearScreen(): void {
    this.screenEl?.remove();
    this.screenEl = null;
    this.screenRender = null;
  }

  private on(root: HTMLElement, sel: string, fn: (el: HTMLElement) => void): void {
    root.querySelectorAll<HTMLElement>(sel).forEach((el) => el.addEventListener('click', () => fn(el)));
  }

  /** Width the title sheet covers, so the 3D room is framed beside it. */
  leftInset(): number {
    const s = this.screenEl?.querySelector('.title-sheet');
    if (!s || window.innerWidth < 760) return 0;
    return Math.ceil(s.getBoundingClientRect().right);
  }

  // ---------------------------------------------------------------- screens
  isUnlocked(i: number): boolean {
    return i === 0 || this.store.data.completed.includes(LEVELS[i - 1].id);
  }

  firstOpenIndex(): number {
    const c = this.store.data.completed;
    for (let i = 0; i < LEVELS.length; i++) if (!c.includes(LEVELS[i].id)) return i;
    return LEVELS.length - 1;
  }

  private controlsKey(): string {
    // Key caps are physical keys (event.code) and stay as printed; only the descriptions translate.
    const rows: [string, string][] = [
      ['W A S D', 'controls.walk'],
      ['Q F', 'controls.roll'],
      ['X V', 'controls.pitch'],
      ['E', 'controls.use'],
      ['Z', 'controls.undo'],
      ['R', 'controls.restart'],
      ['H', 'controls.hint'],
      ['[ ]', 'controls.view'],
      ['Esc', 'controls.pause'],
      ['M', 'controls.mute'],
    ];
    return `<table class="keys"><caption>${esc(t('controls.caption'))}</caption><tbody>${rows
      .map(([k, d]) => `<tr><th scope="row">${k.split(' ').map((x) => `<kbd>${x}</kbd>`).join('')}</th><td>${esc(t(d))}</td></tr>`)
      .join('')}</tbody></table>`;
  }

  showTitle(focus = true): void {
    this.hud.classList.add('hidden');
    const d = this.store.data;
    const started = d.completed.length > 0 || d.last !== '1-1';
    const all = d.completed.length >= LEVELS.length;
    let i = LEVELS.findIndex((l) => l.id === d.last);
    if (i < 0 || !this.isUnlocked(i)) i = this.firstOpenIndex();
    const resume = LEVELS[i];
    const el = this.showScreen(
      `<div class="sheet title-sheet">
        <div class="lang-row" data-lang-slot></div>
        <h1 class="wordmark" translate="no">Paradox Room</h1>
        <div class="moonrule" aria-hidden="true"><svg viewBox="0 0 120 14"><use href="#moonrow"/></svg></div>
        <p class="tagline">${esc(t('title.tagline'))}</p>
        <p class="premise">${esc(t('title.premise'))}</p>
        <div class="title-actions">
          <button class="btn primary" data-a="play" data-first>${esc(started ? t('title.continue', { id: resume.id, name: levelName(resume) }) : t('title.start'))}</button>
          <button class="btn" data-a="select">${esc(t('menu.openPlans'))}</button>
          <button class="btn" data-a="how">${esc(t('menu.howTo'))}</button>
          <button class="btn" data-a="settings">${esc(t('common:actions.settings'))}</button>
          ${all ? `<button class="btn" data-a="ending">${esc(t('title.readEnding'))}</button>` : ''}
        </div>
        ${this.controlsKey()}
        ${this.store.ok ? '' : `<p class="note">${esc(t('notes.cannotSave'))}</p>`}
        ${this.rendererNote ? `<p class="note">${esc(t(this.rendererNote))}</p>` : ''}
      </div>`,
      'title',
      () => this.showTitle(false),
      focus,
    );
    this.on(el, '[data-a="play"]', () => this.cb.continueGame());
    this.on(el, '[data-a="select"]', () => this.cb.openSelect());
    this.on(el, '[data-a="how"]', () => this.cb.openHowTo());
    this.on(el, '[data-a="settings"]', () => this.cb.openSettings());
    this.on(el, '[data-a="ending"]', () => this.cb.replayEnding());
  }

  showSelect(focus = true): void {
    this.hud.classList.add('hidden');
    const d = this.store.data;
    const totalNotes = LEVELS.filter((l) => l.nShards).length;
    let html = `<div class="plan-sheet sheet">
      <header class="plan-head">
        <h2>${esc(t('select.heading'))}</h2>
        <div class="plan-tools"><span class="lang-row" data-lang-slot></span><button class="btn" data-a="settings">${esc(t('common:actions.settings'))}</button><button class="btn" data-a="back" data-first>${esc(t('menu.backToTitle'))}</button></div>
      </header>
      <div class="panels">`;
    CHAPTERS.forEach((_ch, ci) => {
      html += `<section class="panel" aria-labelledby="ch${ci}"><h3 id="ch${ci}"><span class="ch-no">${num(ci + 1)}</span>${esc(chapterName(ci))}</h3><p class="blurb">${esc(chapterBlurb(ci))}</p><ol class="levels">`;
      LEVELS.filter((l) => l.chapter === ci).forEach((l) => {
        const unlocked = this.isUnlocked(l.index);
        const done = d.completed.includes(l.id);
        const best = d.best[l.id];
        const status = !unlocked ? t('select.locked') : done ? (best === undefined ? t('select.solvedNoCount') : t('select.solved', { count: best })) : t('select.ready');
        const noteFound = d.shards.includes(l.id);
        const note =
          l.nShards > 0 && unlocked
            ? noteFound
              ? `<span class="note-mark found"><span class="paper" aria-hidden="true"></span>${esc(t('select.noteFound'))}</span>`
              : `<span class="note-mark pencil" title="${esc(t('select.noteHiddenTitle'))}">${esc(t('select.noteHiddenMark'))}</span>`
            : '';
        const aria = t('select.levelAria', { id: l.id, name: levelName(l), status }) + (l.nShards > 0 && unlocked ? ' ' + t(noteFound ? 'select.ariaNoteFound' : 'select.ariaNoteHidden') : '');
        html += `<li><button class="level ${done ? 'done' : ''} ${unlocked ? '' : 'locked'}" data-i="${l.index}" ${unlocked ? '' : 'disabled'} aria-label="${esc(aria)}">
          <span class="mini" aria-hidden="true">${planSvg(l, !unlocked)}</span>
          <span class="ltext"><span class="lid">${l.id}</span><span class="lname">${esc(levelName(l))}</span><span class="lstatus">${esc(status)}</span>${note}</span>
        </button></li>`;
      });
      html += '</ol></section>';
    });
    html += `</div>
      <table class="titleblock foot-block"><tbody><tr>
        <th scope="row">${esc(t('select.sheet'))}</th><td>${esc(t('select.sheetValue'))}</td>
        <th scope="row">${esc(t('select.roomsSolved'))}</th><td>${esc(t('select.ofTotal', { n: d.completed.length, total: LEVELS.length }))}</td>
        <th scope="row">${esc(t('select.marginNotes'))}</th><td>${esc(t('select.ofTotal', { n: d.shards.length, total: totalNotes }))}</td>
      </tr></tbody></table>
    </div>`;
    const el = this.showScreen(html, 'select', () => this.showSelect(false), focus);
    this.on(el, '[data-a="back"]', () => this.cb.toTitle());
    this.on(el, '[data-a="settings"]', () => this.cb.openSettings());
    this.on(el, '.level', (b) => this.cb.play(Number(b.dataset.i)));
  }

  // ---------------------------------------------------------------- HUD
  showHud(level: Level, foldKinds: FoldKind[]): void {
    this.clearScreen();
    this.hud.classList.remove('hidden');
    this.labelHud(level);
    this.setFolds(foldKinds);
  }

  /** Chapter, sheet number and level name on the objective slip. */
  labelHud(level: Level): void {
    $('hudChapter').textContent = chapterName(level.chapter);
    $('hudLevel').textContent = level.id;
    $('hudName').textContent = levelName(level);
  }

  setFolds(kinds: FoldKind[]): void {
    const a = $('actions');
    let folds = '';
    for (const k of kinds) {
      folds += `<button type="button" class="key fold" data-fold="${k}" title="${esc(t(`rail.fold.${k}.${'title'}`))}">${cap(FOLD_KEY[k])}<span class="lbl">${esc(t(`rail.fold.${k}.${'label'}`))}</span></button>`;
    }
    const foldGroup = kinds.length
      ? `<div class="rail-group folds" role="group" aria-label="${esc(t('rail.foldsGroup'))}">${folds}</div>`
      : `<div class="rail-group folds locked-note"><span class="lbl">${esc(t('rail.lockedNote'))}</span></div>`;
    a.innerHTML = `${foldGroup}<div class="rail-group" role="group" aria-label="${esc(t('rail.actionsGroup'))}">
      <button type="button" class="key use" data-act="use" title="${esc(t('rail.useTitle'))}">${cap('E')}<span class="lbl">${esc(t('rail.use'))}</span></button>
      <button type="button" class="key" data-act="undo" title="${esc(t('rail.undoTitle'))}">${cap('Z')}<span class="lbl">${esc(t('rail.undo'))}</span></button>
      <button type="button" class="key" data-act="restart" title="${esc(t('rail.restartTitle'))}">${cap('R')}<span class="lbl">${esc(t('common:actions.restart'))}</span></button>
      <button type="button" class="key" data-act="hint" id="hintBtn">${cap('H')}<span class="lbl" id="hintLabel">${esc(t('rail.hint'))}</span></button>
      <button type="button" class="key" data-act="menu" title="${esc(t('rail.menuTitle'))}">${cap('Esc')}<span class="lbl">${esc(t('rail.menu'))}</span></button></div>`;
    a.querySelectorAll<HTMLElement>('[data-fold]').forEach((b) => b.addEventListener('click', () => this.cb.fold(b.dataset.fold as FoldKind)));
    a.querySelector('[data-act="use"]')?.addEventListener('click', () => this.cb.interact());
    a.querySelector('[data-act="undo"]')?.addEventListener('click', () => this.cb.undo());
    a.querySelector('[data-act="restart"]')?.addEventListener('click', () => this.cb.restart());
    a.querySelector('[data-act="hint"]')?.addEventListener('click', () => this.cb.hint());
    a.querySelector('[data-act="menu"]')?.addEventListener('click', () => this.cb.openPause());
    this.hintFocus(this.hinted);
  }

  setStats(s: HudStats): void {
    $('hudTurns').textContent = num(s.turns);
    $('hudRefLabel').textContent = s.refLabel;
    $('hudRef').textContent = s.refValue;
    $('hudProgress').textContent = s.progress;
    $('hudRoom').textContent = s.room;
    let g = '';
    for (let i = 0; i < s.total; i++) g += `<span class="gem ${i < s.held ? 'held' : ''}"></span>`;
    $('hudGlyphs').innerHTML = g;
    const row = $('hudNoteRow');
    row.classList.toggle('hidden', s.note === null);
    $('hudNote').textContent = s.note ?? '';
  }

  setObjective(text: string): void {
    $('hudObjective').textContent = text;
  }

  setHintButton(left: number, cooldownS: number): void {
    const l = document.getElementById('hintLabel');
    const b = document.getElementById('hintBtn') as HTMLButtonElement | null;
    if (!l || !b) return;
    l.textContent = left <= 0 ? t('rail.noHintsLeft') : cooldownS > 0 ? t('rail.hintIn', { count: cooldownS }) : t('rail.hintsLeft', { count: left });
    b.disabled = left <= 0;
  }

  setUseEnabled(on: boolean): void {
    const b = document.querySelector<HTMLButtonElement>('[data-act="use"]');
    if (b) b.disabled = !on;
  }

  hintFocus(kind: FoldKind | 'use' | null): void {
    this.hinted = kind;
    document.querySelectorAll('.hinted').forEach((e) => e.classList.remove('hinted'));
    if (!kind) return;
    const sel = kind === 'use' ? '[data-act="use"]' : `[data-fold="${kind}"]`;
    document.querySelector(sel)?.classList.add('hinted');
  }

  /** Ilse's pencil note on the objective slip. Also mirrored to the live region. */
  hint(h: Hint | null): void {
    const el = $('hudHint');
    this.hintNow = h;
    if (!h) {
      el.classList.add('hidden');
      el.textContent = '';
      return;
    }
    el.classList.remove('hidden');
    this.paintHint(h);
    // announce through the live region, but keep the band quiet: the slip already shows it
    const m = $('hudMsg');
    window.clearTimeout(this.msgTimer);
    m.classList.remove('show');
    m.classList.add('quiet');
    this.msgSrc = () => t('hud.hintAnnounce', { stage: h.stage, total: h.of, text: run(h.text) });
    m.textContent = run(this.msgSrc);
  }

  private paintHint(h: Hint): void {
    $('hudHint').innerHTML = `<span class="hint-no">${esc(t('hud.hintNo', { stage: h.stage, total: h.of }))}</span> ${esc(run(h.text))}`;
  }

  setPrompt(action: string | null, detail?: string): void {
    const p = $('prompt');
    if (!action) {
      p.classList.add('hidden');
      return;
    }
    p.classList.remove('hidden');
    p.innerHTML = `${cap('E')}<span class="pa">${esc(action)}</span>${detail ? `<span class="pd">${esc(detail)}</span>` : ''}`;
  }

  message(text: Txt, ms = 3600): void {
    const m = $('hudMsg');
    const s = run(text);
    this.msgSrc = text;
    m.classList.remove('quiet');
    m.textContent = s;
    m.classList.toggle('show', s.length > 0);
    window.clearTimeout(this.msgTimer);
    if (s && ms > 0) this.msgTimer = window.setTimeout(() => m.classList.remove('show'), ms);
  }

  insets(): { top: number; bottom: number } {
    const t = $('hudTop').getBoundingClientRect();
    const b = $('hudBottom').getBoundingClientRect();
    const barH = Math.ceil(window.innerHeight - b.top);
    document.documentElement.style.setProperty('--mid-bottom', barH + 8 + 'px');
    return { top: Math.ceil(t.bottom) + 8, bottom: barH + 70 };
  }

  hideHud(): void {
    this.hud.classList.add('hidden');
  }

  // ---------------------------------------------------------------- modals
  showPause(): void {
    this.openModal(
      (el) => {
        el.innerHTML = `<h2>${esc(t('pause.title'))}</h2><p class="sub">${esc(t('pause.sub'))}</p>
       <div class="stack"><button class="btn primary" data-a="resume" data-first>${esc(t('common:actions.resume'))}</button>
       <button class="btn" data-a="restart">${esc(t('pause.restartRoom'))}</button>
       <button class="btn" data-a="how">${esc(t('menu.howTo'))}</button>
       <button class="btn" data-a="settings">${esc(t('common:actions.settings'))}</button>
       <button class="btn" data-a="select">${esc(t('menu.openPlans'))}</button>
       <button class="btn" data-a="title">${esc(t('pause.leave'))}</button></div>`;
        this.on(el, '[data-a="resume"]', () => this.cb.resume());
        this.on(el, '[data-a="restart"]', () => {
          this.closeTop();
          this.cb.restart();
        });
        this.on(el, '[data-a="how"]', () => this.cb.openHowTo());
        this.on(el, '[data-a="settings"]', () => this.cb.openSettings());
        this.on(el, '[data-a="select"]', () => this.cb.openSelect());
        this.on(el, '[data-a="title"]', () => this.cb.toTitle());
        return t('pause.title');
      },
      undefined,
      '',
      true,
    );
  }

  private qualityNote(): string {
    const s = this.store.data.settings;
    const a = this.cb.activeQuality();
    if (!a) return t('settings.qualityFlat');
    const name = t(`settings.qualityOptions.${a}`);
    return s.quality === 'auto' ? t('settings.qualityAuto', { name }) : t('settings.qualityInUse', { name });
  }

  showSettings(): void {
    const s = this.store.data.settings;
    const qs: [string, string][] = [
      ['auto', 'settings.qualityOptions.auto'],
      ['low', 'settings.qualityOptions.low'],
      ['medium', 'settings.qualityOptions.medium'],
      ['high', 'settings.qualityOptions.high'],
    ];
    const sizes = ['settings.textSizes.small', 'settings.textSizes.medium', 'settings.textSizes.large'];
    this.openModal(
      (el) => {
        el.innerHTML = `<h2>${esc(t('common:actions.settings'))}</h2>
       <label class="field"><span>${esc(t('settings.volume'))} <output id="volOut">${num(Math.round(s.volume * 100))}</output></span><input id="setVol" type="range" min="0" max="100" value="${Math.round(s.volume * 100)}" aria-label="${esc(t('settings.volumeAria'))}" /></label>
       <label class="check"><input id="setMute" type="checkbox" ${s.muted ? 'checked' : ''} /> ${esc(t('settings.mute'))}</label>
       <label class="check"><input id="setFx" type="checkbox" ${this.effectsOn() ? 'checked' : ''} /> ${esc(t('settings.effects'))}</label>
       <label class="check"><input id="setCon" type="checkbox" ${s.contrast ? 'checked' : ''} /> ${esc(t('settings.contrast'))}</label>
       <div class="field"><span id="qLab">${esc(t('settings.quality'))}</span><div class="seg" role="group" aria-labelledby="qLab">
         ${qs.map(([v, k]) => `<button type="button" class="btn small ${s.quality === v ? 'on' : ''}" data-q="${v}" aria-pressed="${s.quality === v}">${esc(t(k))}</button>`).join('')}</div>
         <span class="hint-line" id="qNote">${esc(this.qualityNote())}</span></div>
       <div class="field"><span id="tsLab">${esc(t('settings.textSize'))}</span><div class="seg" role="group" aria-labelledby="tsLab">
         ${sizes.map((k, i) => `<button type="button" class="btn small ${s.textSize === i ? 'on' : ''}" data-ts="${i}" aria-pressed="${s.textSize === i}">${esc(t(k))}</button>`).join('')}</div></div>
       <div class="field"><span>${esc(t('settings.progress'))}</span><button class="btn small" id="setReset" type="button">${esc(t('settings.erase'))}</button><span class="hint-line" id="resetNote"></span></div>
       ${this.store.ok ? '' : `<p class="note">${esc(t('notes.noSave'))}</p>`}
       <div class="stack"><button class="btn primary" data-a="close" data-first>${esc(t('settings.close'))}</button></div>`;
        this.bindSettings(el);
        return t('common:actions.settings');
      },
      () => this.cb.settingsChanged(),
      '',
      true,
    );
  }

  private bindSettings(el: HTMLElement): void {
    const s = this.store.data.settings;
    const vol = el.querySelector<HTMLInputElement>('#setVol') as HTMLInputElement;
    vol.addEventListener('input', () => {
      s.volume = Number(vol.value) / 100;
      (el.querySelector('#volOut') as HTMLElement).textContent = num(Number(vol.value));
      this.store.save();
      this.cb.settingsChanged();
    });
    const bindCheck = (id: string, set: (v: boolean) => void): void =>
      (el.querySelector(id) as HTMLInputElement).addEventListener('change', (e) => {
        set((e.target as HTMLInputElement).checked);
        this.store.save();
        this.cb.settingsChanged();
      });
    bindCheck('#setMute', (v) => (s.muted = v));
    bindCheck('#setFx', (v) => (s.effects = v));
    bindCheck('#setCon', (v) => (s.contrast = v));
    const seg = (attr: string, apply: (v: string) => void): void =>
      el.querySelectorAll<HTMLButtonElement>(`[data-${attr}]`).forEach((b) =>
        b.addEventListener('click', () => {
          apply(b.dataset[attr] as string);
          this.store.save();
          this.cb.settingsChanged();
          el.querySelectorAll<HTMLElement>(`[data-${attr}]`).forEach((x) => {
            x.classList.toggle('on', x === b);
            x.setAttribute('aria-pressed', String(x === b));
          });
          (el.querySelector('#qNote') as HTMLElement).textContent = this.qualityNote();
        }),
      );
    seg('q', (v) => (s.quality = v as typeof s.quality));
    seg('ts', (v) => (s.textSize = Number(v) as 0 | 1 | 2));
    let armed = false;
    const rb = el.querySelector<HTMLButtonElement>('#setReset') as HTMLButtonElement;
    rb.addEventListener('click', () => {
      if (!armed) {
        armed = true;
        rb.textContent = t('settings.eraseConfirm');
        (el.querySelector('#resetNote') as HTMLElement).textContent = t('settings.eraseNote');
        return;
      }
      this.cb.resetProgress();
      armed = false;
      rb.textContent = t('settings.erase');
      (el.querySelector('#resetNote') as HTMLElement).textContent = t('settings.erased');
    });
    this.on(el, '[data-a="close"]', () => this.closeTop());
  }

  effectsOn(): boolean {
    const e = this.store.data.settings.effects;
    return e === null ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches : e;
  }

  showHowTo(): void {
    // rules: trusted markup from our own resource files (<b>, <kbd> only)
    const rules = ['howTo.rules.floor', 'howTo.rules.nothing', 'howTo.rules.fold', 'howTo.rules.refused', 'howTo.rules.objects', 'howTo.rules.portals', 'howTo.rules.stuck'];
    this.openModal((el) => {
      el.innerHTML = `<h2>${esc(t('howTo.title'))}</h2>
       <ol class="rules">${rules.map((k) => `<li>${t(k)}</li>`).join('')}</ol>
       <div class="stack"><button class="btn primary" data-a="close" data-first>${esc(t('howTo.back'))}</button></div>`;
      this.on(el, '[data-a="close"]', () => this.closeTop());
      return t('howTo.title');
    });
  }

  showComplete(level: Level, turns: number, par: number, folds: number, hints: number, hasNext: boolean, newBest: boolean): void {
    this.openModal((el) => {
      el.innerHTML = `<h2 class="headline">${esc(t('complete.headline', { name: levelName(level) }))}</h2>
       <div class="moonrule" aria-hidden="true"><svg viewBox="0 0 120 14"><use href="#moonrow"/></svg></div>
       <p class="sub">${esc(t('complete.sub'))}${newBest ? ' ' + esc(t('complete.newBest')) : ''}</p>
       <table class="titleblock sum"><tbody>
         <tr><th scope="row">${esc(t('complete.sheet'))}</th><td>${esc(level.id)}</td><th scope="row">${esc(t('hud.turns'))}</th><td>${num(turns)}</td></tr>
         <tr><th scope="row">${esc(t('hud.shortestKnown'))}</th><td>${num(par)}</td><th scope="row">${esc(t('complete.folds'))}</th><td>${num(folds)}</td></tr>
         <tr><th scope="row">${esc(t('complete.hintsUsed'))}</th><td>${num(hints)}</td><th scope="row">${esc(t('complete.result'))}</th><td>${esc(turns <= par ? t('complete.matched') : t('complete.over', { count: turns - par }))}</td></tr>
       </tbody></table>
       <div class="stack"><button class="btn primary" data-a="next" data-first>${esc(t(hasNext ? 'complete.next' : 'complete.finish'))}</button>
       <button class="btn" data-a="replay">${esc(t('complete.replay'))}</button><button class="btn" data-a="select">${esc(t('menu.openPlans'))}</button></div>`;
      this.on(el, '[data-a="next"]', () => this.cb.nextLevel());
      this.on(el, '[data-a="replay"]', () => this.cb.replay());
      this.on(el, '[data-a="select"]', () => this.cb.openSelect());
      return t('complete.dialog');
    });
  }

  showEnding(shards: number, total: number): void {
    this.hud.classList.add('hidden');
    const cards = (): string[] => [
      t('ending.lastGate'),
      t('ending.foldsFlat'),
      t('ending.ilseLine'),
      shards >= total ? t('ending.allNotes') : t('ending.someNotes', { found: shards, total }),
      t('ending.foldAgain'),
    ];
    let i = 0;
    const el = this.showScreen(
      `<div class="sheet ending"><p class="card-no" id="endNo"></p><p class="card-text" id="endText" aria-live="polite"></p>
       <div class="row"><button class="btn primary" data-a="next" data-first id="endNext"></button><button class="btn" data-a="skip"></button></div></div>`,
      'ending-screen',
      null,
    );
    const text = el.querySelector<HTMLElement>('#endText') as HTMLElement;
    const no = el.querySelector<HTMLElement>('#endNo') as HTMLElement;
    const next = el.querySelector<HTMLButtonElement>('#endNext') as HTMLButtonElement;
    const skip = el.querySelector<HTMLButtonElement>('[data-a="skip"]') as HTMLButtonElement;
    const paint = (): void => {
      const c = cards();
      text.textContent = c[i];
      no.textContent = t('ending.page', { page: i + 1, total: c.length });
      next.textContent = t(i === c.length - 1 ? 'menu.backToTitle' : 'ending.turnPage');
      skip.textContent = t('ending.skip');
    };
    const show = (): void => {
      text.classList.remove('in');
      paint();
      void text.offsetWidth;
      text.classList.add('in');
    };
    show();
    this.screenRender = paint;
    next.addEventListener('click', () => {
      if (i >= cards().length - 1) this.cb.endingDone();
      else {
        i++;
        show();
      }
    });
    this.on(el, '[data-a="skip"]', () => this.cb.endingDone());
  }
}
