import type { Records, Settings } from '../game/Storage';
import type { QualityLevel } from '../game/Types';
import { bindText, formatClock, formatDate, formatNumber, formatPercent, mountLanguageSwitcher, onLangChange, tn, unbind } from '../../../../i18n/src';
import { dec1, k, num, playTime, t } from '../i18n';
import { $, el, money, trapTab } from './dom';
import { LEGEND, paintBlip } from './MapPainter';
import { MapView } from './MapView';
import type { Place } from '../world/WorldMap';
import type {
  DialogueView, EndStats, JournalEntry, JournalStatus, MapData, MapState, MenuCallbacks, MenusApi, PauseTab, SaveSummary, Screen,
  ShopItem, ShopView, StatRow,
} from './UiApi';

const TABS: readonly PauseTab[] = ['map', 'journal', 'stats', 'settings', 'controls'];
const TITLE_TABS: readonly PauseTab[] = ['settings', 'controls'];

/** Loading-screen tips: `loading.tips.0` … `loading.tips.9`. */
const TIP_COUNT = 10;

const QUALITY_HINT: Record<QualityLevel, string> = {
  low: 'settings.qualityHints.low',
  medium: 'settings.qualityHints.medium',
  high: 'settings.qualityHints.high',
  ultra: 'settings.qualityHints.ultra',
};

const JOURNAL_GROUPS: Array<{ kind: JournalEntry['kind']; label: string }> = [
  { kind: 'story', label: 'journal.groups.story' },
  { kind: 'side', label: 'journal.groups.side' },
  { kind: 'activity', label: 'journal.groups.activity' },
];
const STATUS_ORDER: JournalStatus[] = ['active', 'available', 'done', 'locked'];
const STATUS_LABEL: Record<JournalStatus, string> = { active: 'journal.status.active', available: 'journal.status.available', done: 'journal.status.done', locked: 'journal.status.locked' };

type RangeKey = 'sensitivity' | 'fov' | 'musicVolume' | 'sfxVolume' | 'ambienceVolume';
type ToggleKey = 'muted' | 'invertY' | 'reducedShake' | 'highContrast' | 'subtitles' | 'showFps';

const RANGES: Array<{ id: string; out: string; key: RangeKey; fmt: (v: number) => string }> = [
  { id: 'setSens', out: 'outSens', key: 'sensitivity', fmt: (v) => dec1(v) },
  { id: 'setFov', out: 'outFov', key: 'fov', fmt: (v) => `${num(v)}°` },
  { id: 'setMusic', out: 'outMusic', key: 'musicVolume', fmt: (v) => num(v * 100) },
  { id: 'setSfx', out: 'outSfx', key: 'sfxVolume', fmt: (v) => num(v * 100) },
  { id: 'setAmb', out: 'outAmb', key: 'ambienceVolume', fmt: (v) => num(v * 100) },
];

/** Shows a translation key in `node` and keeps it live, or clears it (and its binding) when `key` is empty. */
function setKey(node: HTMLElement, key: string | null | undefined): void {
  if (key) bindText(node, key);
  else {
    unbind(node);
    node.textContent = '';
  }
}

/** Writes literal text, dropping any live binding the element had. */
function setText(node: HTMLElement, text: string): void {
  unbind(node);
  node.textContent = text;
}
const TOGGLES: Array<{ id: string; key: ToggleKey }> = [
  { id: 'setMute', key: 'muted' },
  { id: 'setInvert', key: 'invertY' },
  { id: 'setShake', key: 'reducedShake' },
  { id: 'setContrast', key: 'highContrast' },
  { id: 'setSubtitles', key: 'subtitles' },
  { id: 'setFps', key: 'showFps' },
];

/** Discrete `display` transitions and `overlay` are needed for a native dialog exit animation. */
function canAnimateTopLayerExit(): boolean {
  if (!window.CSS?.supports?.('overlay', 'auto') || !window.CSS.supports('transition-behavior', 'allow-discrete') || !document.body) return false;
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = 'none';
  const ok = getComputedStyle(probe).display !== 'none';
  probe.remove();
  return ok;
}

/**
 * Title, pause panel (map / journal / stats / settings / controls), shop,
 * dialogue, arena results and confirm dialog. Owns DOM wiring only; every
 * decision goes back to the game through callbacks.
 */
export class Menus implements MenusApi {
  private settings: Settings;
  private current: Screen = 'title';
  private panelMode: 'pause' | 'title' | null = null;
  private tab: PauseTab = 'map';
  private hasSave = false;
  private canSave = true;
  private typing = 0;
  private fullText = '';
  private tipTimer = 0;
  private tipIndex = Math.floor(Math.random() * TIP_COUNT);
  private confirmResolve: ((ok: boolean) => void) | null = null;
  /** Last data shown, kept so the screens can be re-rendered when the language changes. */
  private hovered: { place: Place | null; known: boolean } = { place: null, known: false };
  private saveSummary: SaveSummary | null = null;
  private records: Records | null = null;
  private endStats: EndStats | null = null;
  private dialogueView: DialogueView | null = null;
  private readonly map: MapView;
  private readonly exitAnimates = canAnimateTopLayerExit();
  private readonly screens = {
    title: $('title'), pause: $('pause'), end: $('end'), lock: $('lockPrompt'), shop: $('shop'), dialogue: $('dialogue'), loading: $('loading'),
  };
  private readonly confirmDialog = $<HTMLDialogElement>('confirmDialog');

  constructor(initial: Settings, private readonly cb: MenuCallbacks) {
    this.settings = { ...initial };
    this.map = new MapView(
      $<HTMLCanvasElement>('mapCanvas'),
      (pos) => {
        cb.onUiSound(pos ? 'click' : 'close');
        $<HTMLButtonElement>('btnClearWaypoint').disabled = pos === null;
        cb.onWaypoint(pos);
      },
      (place, known) => {
        this.hovered = { place, known };
        this.paintPlace();
      },
    );
    this.paintPlace();
    this.buildLegend();
    this.wireButtons();
    this.wireTabs();
    this.wireSettings();
    this.wireKeys();
    this.wireConfirm();

    // Any first interaction unlocks audio (browsers block autoplay until then).
    const gesture = () => {
      cb.onGesture();
      window.removeEventListener('pointerdown', gesture);
      window.removeEventListener('keydown', gesture);
    };
    window.addEventListener('pointerdown', gesture);
    window.addEventListener('keydown', gesture);

    if (matchMedia('(pointer: coarse)').matches && !matchMedia('(pointer: fine)').matches) {
      bindText($('deviceNote'), 'title.deviceNoteTouch');
    }
    if (!('switch' in HTMLInputElement.prototype)) {
      document.querySelectorAll('input[type="checkbox"][switch]').forEach((n) => n.setAttribute('role', 'switch'));
    }
    // Language switchers: one on the title screen, one in the pause / options panel header.
    mountLanguageSwitcher($('titleMeta'), { variant: 'pill', placement: 'up', align: 'start' });
    mountLanguageSwitcher($('pauseLang'), { variant: 'compact', placement: 'down', align: 'end' });
    this.syncSettingsUI();
    this.startTips();
    onLangChange(() => this.relocalize());
  }

  /** Re-renders everything the menus composed in code (static text re-binds itself). */
  private relocalize(): void {
    this.syncSettingsUI();
    this.paintPlace();
    this.map.draw();
    if (this.records) this.setRecords(this.records);
    this.setSave(this.saveSummary);
    if (this.endStats) this.paintEnd(this.endStats);
    if (this.current === 'dialogue' && this.dialogueView) this.updateDialogue(this.dialogueView);
    if (this.tipTimer) $('loaderTip').textContent = t(`loading.tips.${this.tipIndex}`);
  }

  private paintPlace(): void {
    const { place, known } = this.hovered;
    setText($('mapPlaceName'), place ? (known ? place.name.toUpperCase() : t('map.uncharted')) : 'THE RED BASIN');
    setText($('mapPlaceBlurb'), place
      ? known ? t(k('places', place.id, 'blurb')) : t('map.unknownBlurb')
      : t('map.hoverHint'));
  }

  // ------------------------------------------------------------------ wiring
  private click(id: string, fn: () => void, sound: 'click' | 'open' | 'close' = 'click'): void {
    $(id).addEventListener('click', () => {
      this.cb.onUiSound(sound);
      fn();
    });
  }

  private wireButtons(): void {
    const cb = this.cb;
    this.click('btnContinue', () => cb.onContinue());
    this.click('btnNewGame', () => {
      if (!this.hasSave) { cb.onNewGame(); return; }
      void this.confirm('confirm.newGame', 'confirm.newGameYes').then((ok) => { if (ok) cb.onNewGame(); });
    });
    this.click('btnSettings', () => this.openPanel('title', 'settings'), 'open');
    this.click('btnHow', () => this.openPanel('title', 'controls'), 'open');
    this.click('btnPanelBack', () => this.closePanel(), 'close');
    this.click('btnResume', () => cb.onResume(), 'close');
    $('btnSave').addEventListener('click', () => {
      if (!this.canSave) { cb.onUiSound('deny'); return; }
      cb.onUiSound('click');
      cb.onSaveGame();
    });
    this.click('btnQuit', () => {
      void this.confirm('confirm.quit', 'confirm.quitYes').then((ok) => { if (ok) cb.onQuit(); });
    });
    this.click('btnEndContinue', () => cb.onEndContinue());
    this.click('btnLock', () => cb.onLock());
    this.click('btnShopClose', () => cb.onOverlayClose(), 'close');
    this.click('btnClearWaypoint', () => this.map.setWaypoint(null));
    this.click('btnSound', () => {
      this.settings.muted = !this.settings.muted;
      this.syncSettingsUI();
      cb.onSettings({ ...this.settings });
    });
    this.click('btnResetRecords', () => {
      void this.confirm('confirm.resetRecords', 'confirm.resetRecordsYes').then((ok) => { if (ok) cb.onResetRecords(); });
    });
    $('dialogue').addEventListener('click', (e) => {
      if (this.typing && !(e.target as HTMLElement).closest('.dlg-choice')) this.finishTyping();
    });
    document.addEventListener('mouseover', (e) => {
      const t = (e.target as HTMLElement).closest?.('.btn, [role="tab"], .shop-item, .dlg-choice');
      if (t && !t.contains(e.relatedTarget as Node | null)) cb.onUiSound('hover');
    });
  }

  private wireTabs(): void {
    const list = $('pauseTabs');
    list.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>('[role="tab"]');
      if (btn) this.selectTab(btn.dataset.tab as PauseTab, true);
    });
    list.addEventListener('keydown', (e) => {
      const visible = this.visibleTabs();
      const i = visible.indexOf(this.tab);
      let next = -1;
      if (e.key === 'ArrowRight') next = (i + 1) % visible.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + visible.length) % visible.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = visible.length - 1;
      if (next < 0) return;
      e.preventDefault();
      this.selectTab(visible[next], true);
      $(`tab-${visible[next]}`).focus();
    });
  }

  private visibleTabs(): readonly PauseTab[] {
    return this.panelMode === 'title' ? TITLE_TABS : TABS;
  }

  private selectTab(tab: PauseTab, sound = false): void {
    if (sound && tab !== this.tab) this.cb.onUiSound('tab');
    this.tab = tab;
    for (const t of TABS) {
      const btn = $(`tab-${t}`);
      const on = t === tab;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      $(`panel-${t}`).hidden = !on;
    }
    if (tab === 'map') requestAnimationFrame(() => this.map.draw());
  }

  private wireSettings(): void {
    for (const r of RANGES) {
      const input = $<HTMLInputElement>(r.id);
      input.addEventListener('input', () => {
        this.settings[r.key] = Number(input.value);
        this.paintRange(input, r.out, r.fmt(this.settings[r.key]));
        this.cb.onSettings({ ...this.settings });
      });
    }
    for (const t of TOGGLES) {
      const input = $<HTMLInputElement>(t.id);
      input.addEventListener('change', () => {
        this.settings[t.key] = input.checked;
        this.cb.onUiSound('click');
        this.syncSettingsUI();
        this.cb.onSettings({ ...this.settings });
      });
    }
    const group = $('qualityGroup');
    const radios = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-quality]'));
    const pick = (q: QualityLevel) => {
      if (q === this.settings.quality) return;
      this.cb.onUiSound('click');
      this.settings.quality = q;
      this.syncSettingsUI();
      this.cb.onSettings({ ...this.settings });
    };
    radios.forEach((b, i) => {
      b.addEventListener('click', () => pick(b.dataset.quality as QualityLevel));
      b.addEventListener('keydown', (e) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = radios[(i + step + radios.length) % radios.length];
        pick(next.dataset.quality as QualityLevel);
        next.focus();
      });
    });
  }

  private paintRange(input: HTMLInputElement, outId: string, text: string): void {
    const min = Number(input.min), max = Number(input.max);
    input.style.setProperty('--control-value', `${(((Number(input.value) - min) / (max - min)) * 100).toFixed(1)}%`);
    input.setAttribute('aria-valuetext', text);
    $(outId).textContent = text;
  }

  private wireKeys(): void {
    window.addEventListener('keydown', (e) => {
      if (this.confirmDialog.open) return;
      // Keys typed inside the language switcher belong to it (Esc closes its list, not the menu).
      if ((e.target as Element | null)?.closest?.('.lsw')) return;
      const root = this.topLayer();
      if (root && trapTab(root, e)) return;

      if (e.key === 'Escape') {
        if (this.panelMode === 'title') { this.cb.onUiSound('close'); this.closePanel(); }
        else if (this.current === 'pause') this.cb.onResume();
        else if (this.current === 'shop' || this.current === 'dialogue') this.cb.onOverlayClose();
        return;
      }
      if (this.current === 'dialogue') this.dialogueKey(e);
      else if (this.current === 'shop') this.shopKey(e);
    }, true);
  }

  private topLayer(): HTMLElement | null {
    if (this.panelMode) return this.screens.pause;
    switch (this.current) {
      case 'title': return this.screens.title;
      case 'end': return this.screens.end;
      case 'lock': return this.screens.lock;
      case 'shop': return this.screens.shop;
      case 'dialogue': return this.screens.dialogue;
      default: return null;
    }
  }

  private wireConfirm(): void {
    const d = this.confirmDialog;
    d.addEventListener('close', () => {
      const ok = d.returnValue === 'yes';
      d.returnValue = '';
      d.removeAttribute('data-closing');
      this.cb.onUiSound(ok ? 'click' : 'close');
      const resolve = this.confirmResolve;
      this.confirmResolve = null;
      resolve?.(ok);
    });
    if (!this.exitAnimates) {
      // Browsers without discrete display/overlay transitions: play the exit, then close.
      d.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeConfirm(b.value);
      }));
      d.addEventListener('cancel', (e) => {
        e.preventDefault();
        this.closeConfirm('no');
      });
    }
  }

  private closeConfirm(value: string): void {
    const d = this.confirmDialog;
    if (!d.open || d.hasAttribute('data-closing')) return;
    d.setAttribute('data-closing', '');
    window.setTimeout(() => d.close(value), matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : 160);
  }

  // ----------------------------------------------------------------- screens
  get screen(): Screen {
    return this.current;
  }

  get modalOpen(): boolean {
    return this.confirmDialog.open || this.panelMode === 'title';
  }

  show(screen: Screen): void {
    const was = this.current;
    this.current = screen;
    this.stopTyping();
    this.panelMode = screen === 'pause' ? 'pause' : null;
    this.screens.title.classList.toggle('hidden', screen !== 'title');
    this.screens.pause.classList.toggle('hidden', screen !== 'pause');
    this.screens.end.classList.toggle('hidden', screen !== 'end');
    this.screens.lock.classList.toggle('hidden', screen !== 'lock');
    this.screens.shop.classList.toggle('hidden', screen !== 'shop');
    this.screens.dialogue.classList.toggle('hidden', screen !== 'dialogue');
    if (screen === 'pause') {
      this.applyPanelMode();
      this.selectTab(this.tab);
    }
    if (screen === 'none') {
      if (was !== 'none') (document.activeElement as HTMLElement | null)?.blur?.();
      return;
    }
    const focus = screen === 'title' ? (this.hasSave ? 'btnContinue' : 'btnNewGame')
      : screen === 'pause' ? 'btnResume'
      : screen === 'end' ? 'btnEndContinue'
      : screen === 'lock' ? 'btnLock'
      : null;
    if (focus) this.focusSoon($(focus));
  }

  private focusSoon(node: HTMLElement | null | undefined): void {
    if (node) window.setTimeout(() => node.focus({ preventScroll: true }), 30);
  }

  private openPanel(mode: 'title', tab: PauseTab): void {
    this.panelMode = mode;
    this.tab = tab;
    this.applyPanelMode();
    this.selectTab(tab);
    this.screens.pause.classList.remove('hidden');
    this.syncSettingsUI();
    this.focusSoon($(`tab-${tab}`));
  }

  private closePanel(): void {
    if (this.panelMode !== 'title') return;
    const back = this.tab === 'controls' ? 'btnHow' : 'btnSettings';
    this.panelMode = null;
    this.tab = 'map';
    this.screens.pause.classList.add('hidden');
    this.focusSoon($(back));
  }

  private applyPanelMode(): void {
    const title = this.panelMode === 'title';
    bindText($('pauseTitle'), title ? 'pause.options' : 'pause.title');
    for (const t of TABS) $(`tab-${t}`).hidden = title && !TITLE_TABS.includes(t);
    $('btnResume').hidden = title;
    $('btnSave').hidden = title;
    $('saveNote').hidden = title;
    $('btnQuit').hidden = title;
    $('btnPanelBack').hidden = !title;
    this.screens.pause.classList.toggle('over-title', title);
  }

  openPause(tab: PauseTab = 'map'): void {
    this.tab = tab;
    this.cb.onUiSound('open');
    this.show('pause');
    this.syncSettingsUI();
  }

  // ----------------------------------------------------------------- loading
  private startTips(): void {
    const tip = $('loaderTip');
    const next = () => {
      this.tipIndex = (this.tipIndex + 1) % TIP_COUNT;
      tip.textContent = t(`loading.tips.${this.tipIndex}`);
    };
    next();
    this.tipTimer = window.setInterval(() => {
      if (this.screens.loading.classList.contains('hidden')) this.stopTips();
      else next();
    }, 3600);
  }

  private stopTips(): void {
    if (this.tipTimer) window.clearInterval(this.tipTimer);
    this.tipTimer = 0;
  }

  setLoading(progress: number, labelKey: string): void {
    const p = Math.max(0, Math.min(1, progress));
    this.screens.loading.classList.remove('hidden');
    $('loaderFill').style.transform = `scaleX(${p.toFixed(3)})`;
    $('loaderBar').setAttribute('aria-valuenow', String(Math.round(p * 100)));
    bindText($('loaderLabel'), labelKey);
    if (!this.tipTimer) this.startTips();
  }

  hideLoading(): void {
    this.screens.loading.classList.add('hidden');
    this.stopTips();
  }

  // -------------------------------------------------------------------- data
  setSave(summary: SaveSummary | null): void {
    this.saveSummary = summary;
    this.hasSave = summary !== null;
    const btn = $<HTMLButtonElement>('btnContinue');
    btn.hidden = !summary;
    $('btnNewGame').classList.toggle('primary', !summary);
    if (summary) {
      $('continueSummary').textContent = t('title.continueSummary', {
        zone: summary.zone, day: summary.day, cash: money(summary.cash), story: `${num(summary.storyDone)} / ${num(summary.storyTotal)}`, time: playTime(summary.playSeconds),
      });
      const when = new Date(summary.savedAt);
      btn.title = Number.isNaN(when.getTime()) ? '' : t('title.savedAt', { when: formatDate(when, { dateStyle: 'medium', timeStyle: 'short' }) });
    }
  }

  setCanSave(ok: boolean, reasonKey = ''): void {
    this.canSave = ok;
    const btn = $('btnSave');
    btn.setAttribute('aria-disabled', String(!ok));
    btn.classList.toggle('disabled', !ok);
    setKey($('saveNote'), ok ? null : reasonKey);
  }

  setRecords(r: Records): void {
    this.records = r;
    $('titleBest').textContent = formatNumber(r.bestScore);
    $('titleWave').textContent = r.highestWave
      ? `${t('records.highestWave', { wave: r.highestWave })} · ${t('records.takedowns', { count: r.totalKills })}`
      : t('records.noRuns');
    const list = $('recordsList');
    list.textContent = '';
    if (!r.runs.length) {
      list.appendChild(el('li', 'empty', t('records.empty')));
      return;
    }
    for (const run of r.runs) {
      const li = el('li');
      const date = formatDate(new Date(run.date), { month: 'short', day: 'numeric' });
      li.append(el('span', undefined, `${t('records.waveShort', { wave: run.wave })}${run.completed ? ' ✓' : ''}`), el('b', undefined, formatNumber(run.score)), el('em', undefined, date));
      list.appendChild(li);
    }
  }

  setMapData(map: MapData): void {
    this.map.setBlocks(map.blocks);
  }

  setMapState(state: MapState): void {
    $<HTMLButtonElement>('btnClearWaypoint').disabled = state.waypoint === null;
    this.map.setState(state);
  }

  setJournal(entries: readonly JournalEntry[]): void {
    const root = $('journalList');
    root.textContent = '';
    for (const group of JOURNAL_GROUPS) {
      const list = entries.filter((x) => x.kind === group.kind).sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status));
      if (!list.length) continue;
      const section = el('section', 'journal-group');
      section.appendChild(el('h4', undefined, t(group.label)));
      for (const entry of list) {
        const card = el('article', `journal-entry ${entry.status}`);
        const head = el('header');
        head.append(el('h5', undefined, entry.status === 'locked' ? '— — —' : entry.title), el('span', 'status', t(STATUS_LABEL[entry.status])));
        card.appendChild(head);
        if (entry.status !== 'locked') {
          card.appendChild(el('p', 'journal-meta', `${entry.giver} · ${entry.place}`));
          card.appendChild(el('p', 'journal-summary', entry.summary));
          if (entry.reward) card.appendChild(el('p', 'journal-reward', t('journal.reward', { reward: entry.reward })));
        } else {
          card.appendChild(el('p', 'journal-summary', entry.summary || t('journal.lockedHint')));
        }
        section.appendChild(card);
      }
      root.appendChild(section);
    }
    if (!root.children.length) root.appendChild(el('p', 'empty', t('journal.empty')));
  }

  setStats(rows: readonly StatRow[]): void {
    const root = $('statsList');
    root.textContent = '';
    for (const row of rows) root.append(el('dt', undefined, row.label), el('dd', undefined, row.value));
  }

  private buildLegend(): void {
    const root = $('mapLegend');
    for (const item of LEGEND) {
      const li = el('li');
      const c = el('canvas');
      c.width = c.height = 36;
      const g = c.getContext('2d')!;
      g.scale(2, 2);
      paintBlip(g, item.kind, 9, 9, 1);
      const label = el('span');
      label.append(tn(item.label));
      li.append(c, label);
      root.appendChild(li);
    }
  }

  // -------------------------------------------------------------------- shop
  openShop(shop: ShopView): void {
    this.cb.onUiSound('open');
    this.show('shop');
    this.renderShop(shop, null);
    this.focusSoon(this.screens.shop.querySelector<HTMLElement>('.shop-item') ?? $('btnShopClose'));
  }

  updateShop(shop: ShopView): void {
    const active = (document.activeElement as HTMLElement | null)?.dataset?.item ?? null;
    this.renderShop(shop, active);
  }

  private renderShop(shop: ShopView, keepFocus: string | null): void {
    $('shopTitle').textContent = shop.title;
    $('shopKeeper').textContent = shop.keeper;
    $('shopBlurb').textContent = shop.blurb;
    $('shopCash').textContent = money(shop.cash);
    const list = $('shopList');
    const scroll = list.scrollTop;
    list.textContent = '';
    let group: string | undefined;
    for (const item of shop.items) {
      if (item.group && item.group !== group) {
        group = item.group;
        list.appendChild(el('h4', 'shop-group', group));
      }
      list.appendChild(this.shopRow(item, shop.cash));
    }
    list.scrollTop = scroll;
    if (keepFocus) list.querySelector<HTMLElement>(`[data-item="${CSS.escape(keepFocus)}"]`)?.focus({ preventScroll: true });
  }

  private shopRow(item: ShopItem, cash: number): HTMLButtonElement {
    const poor = item.state === 'buy' && item.price > cash;
    const row = el('button', `shop-item ${item.state}${poor ? ' poor' : ''}`);
    row.type = 'button';
    row.dataset.item = item.id;
    const inert = item.state === 'equipped' || item.state === 'full' || item.state === 'locked' || poor;
    if (inert) row.setAttribute('aria-disabled', 'true');
    if (item.swatch !== undefined) {
      const sw = el('i', 'swatch');
      sw.style.background = `#${item.swatch.toString(16).padStart(6, '0')}`;
      row.appendChild(sw);
    }
    const body = el('span', 'shop-body');
    body.append(el('b', undefined, item.name), el('small', undefined, item.desc));
    row.appendChild(body);
    if (item.note) row.appendChild(el('span', 'shop-note', item.note));
    const action = item.state === 'buy' ? (item.price > 0 ? money(item.price) : t('shop.actions.free'))
      : item.state === 'owned' ? (item.swatch !== undefined ? t('shop.actions.equip') : t('shop.actions.owned'))
      : item.state === 'equipped' ? t('shop.actions.equipped')
      : item.state === 'full' ? t('shop.actions.full')
      : t('shop.actions.locked');
    row.appendChild(el('span', 'shop-action', action));
    row.addEventListener('click', () => {
      if (inert) {
        this.cb.onUiSound('deny');
        row.classList.remove('shake');
        void row.offsetWidth;
        row.classList.add('shake');
        return;
      }
      this.cb.onUiSound('click');
      this.cb.onShopBuy(item.id);
    });
    return row;
  }

  private shopKey(e: KeyboardEvent): void {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const rows = Array.from(this.screens.shop.querySelectorAll<HTMLElement>('.shop-item'));
    if (!rows.length) return;
    e.preventDefault();
    const i = rows.indexOf(document.activeElement as HTMLElement);
    const next = rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length] ?? rows[0];
    next.focus();
    next.scrollIntoView({ block: 'nearest' });
  }

  // ---------------------------------------------------------------- dialogue
  openDialogue(d: DialogueView): void {
    this.show('dialogue');
    const box = this.paintDialogue(d);
    this.fullText = d.text;
    const text = $('dlgText');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !d.text) {
      text.textContent = d.text;
      this.screens.dialogue.classList.remove('typing');
    } else {
      text.textContent = '';
      this.screens.dialogue.classList.add('typing');
      let shown = 0;
      this.typing = window.setInterval(() => {
        shown = Math.min(this.fullText.length, shown + 2);
        text.textContent = this.fullText.slice(0, shown);
        if (shown >= this.fullText.length) this.finishTyping();
      }, 18);
    }
    this.focusSoon(box.querySelector<HTMLElement>('.dlg-choice'));
  }

  updateDialogue(d: DialogueView): void {
    const focused = (document.activeElement as HTMLElement | null)?.dataset?.choice ?? null;
    const box = this.paintDialogue(d);
    this.fullText = d.text;
    if (!this.typing) $('dlgText').textContent = d.text;
    if (focused) box.querySelector<HTMLElement>(`[data-choice="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
  }

  /** Speaker, role and choice buttons (the line itself is typed out by `openDialogue`). */
  private paintDialogue(d: DialogueView): HTMLElement {
    this.dialogueView = d;
    $('dlgSpeaker').textContent = d.speaker;
    $('dlgRole').textContent = d.role ?? '';
    const box = $('dlgChoices');
    box.textContent = '';
    d.choices.forEach((choice, i) => {
      const btn = el('button', 'dlg-choice');
      btn.type = 'button';
      btn.dataset.choice = choice.id;
      btn.append(el('kbd', undefined, String(i + 1)), el('span', undefined, choice.label));
      if (choice.hint) btn.appendChild(el('small', undefined, choice.hint));
      btn.addEventListener('click', () => {
        this.cb.onUiSound('click');
        this.cb.onDialogueChoice(choice.id);
      });
      box.appendChild(btn);
    });
    return box;
  }

  private stopTyping(): void {
    if (this.typing) window.clearInterval(this.typing);
    this.typing = 0;
  }

  private finishTyping(): void {
    this.stopTyping();
    $('dlgText').textContent = this.fullText;
    this.screens.dialogue.classList.remove('typing');
  }

  private dialogueKey(e: KeyboardEvent): void {
    if (e.repeat) { if (e.key === 'Enter' || e.key === ' ') e.preventDefault(); return; }
    const advance = e.key === 'Enter' || e.key === ' ' || e.code === 'KeyE';
    if (this.typing) {
      if (advance || /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        this.finishTyping();
      }
      return;
    }
    const choices = Array.from(this.screens.dialogue.querySelectorAll<HTMLElement>('.dlg-choice'));
    if (!choices.length) return;
    if (/^[1-9]$/.test(e.key)) {
      const target = choices[Number(e.key) - 1];
      if (target) { e.preventDefault(); target.click(); }
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const i = choices.indexOf(document.activeElement as HTMLElement);
      choices[(i + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length].focus();
    } else if (e.key === 'Enter' && !choices.includes(document.activeElement as HTMLElement)) {
      e.preventDefault();
      choices[0].click();
    }
  }

  // --------------------------------------------------------------------- end
  showEnd(s: EndStats): void {
    this.paintEnd(s);
    this.show('end');
  }

  private paintEnd(s: EndStats): void {
    this.endStats = s;
    $('endTitle').textContent = s.won ? t('end.wonTitle') : t('end.lostTitle');
    $('end').querySelector('.end-card')!.classList.toggle('win', s.won);
    $('endKicker').textContent = s.won ? t('end.wonKicker') : t('end.lostKicker');
    $('endRecord').classList.toggle('hidden', !s.newBest);
    $('endScore').textContent = formatNumber(s.score);
    $('endKills').textContent = num(s.kills);
    $('endWaves').textContent = num(s.waves);
    $('endAccuracy').textContent = formatPercent(s.accuracy);
    $('endHeads').textContent = num(s.headshots);
    $('endCombo').textContent = `x${num(s.bestCombo)}`;
    $('endTime').textContent = formatClock(s.time);
    $('endCash').textContent = `+${money(s.cash)}`;
  }

  // ----------------------------------------------------------------- confirm
  confirm(textKey: string, yesKey: string): Promise<boolean> {
    const d = this.confirmDialog;
    if (typeof d.showModal !== 'function') return Promise.resolve(window.confirm(t(textKey)));
    if (d.open) {
      this.confirmResolve?.(false);
      this.confirmResolve = null;
      d.close('no');
    }
    bindText($('confirmText'), textKey);
    bindText($('confirmYes'), yesKey);
    this.cb.onUiSound('open');
    return new Promise<boolean>((resolve) => {
      this.confirmResolve = resolve;
      d.returnValue = '';
      d.showModal();
    });
  }

  // ---------------------------------------------------------------- settings
  private syncSettingsUI(): void {
    const s = this.settings;
    for (const r of RANGES) {
      const input = $<HTMLInputElement>(r.id);
      input.value = String(s[r.key]);
      this.paintRange(input, r.out, r.fmt(s[r.key]));
    }
    for (const t of TOGGLES) $<HTMLInputElement>(t.id).checked = s[t.key];
    document.querySelectorAll<HTMLButtonElement>('[data-quality]').forEach((b) => {
      const on = b.dataset.quality === s.quality;
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    $('qualityHint').textContent = t(QUALITY_HINT[s.quality]);
    const btn = $('btnSound');
    btn.setAttribute('aria-pressed', String(!s.muted));
    btn.querySelector('span')!.textContent = s.muted ? t('common:sound.off') : t('common:sound.on');
    document.body.classList.toggle('high-contrast', s.highContrast);
  }
}
