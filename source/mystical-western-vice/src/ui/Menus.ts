import type { Records, Settings } from '../game/Storage';
import type { QualityLevel } from '../game/Types';
import { $, el, money, trapTab } from './dom';
import { LEGEND, paintBlip } from './MapPainter';
import { MapView } from './MapView';
import type {
  DialogueView, EndStats, JournalEntry, JournalStatus, MapData, MapState, MenuCallbacks, MenusApi, PauseTab, SaveSummary, Screen,
  ShopItem, ShopView, StatRow,
} from './UiApi';

const TABS: readonly PauseTab[] = ['map', 'journal', 'stats', 'settings', 'controls'];
const TITLE_TABS: readonly PauseTab[] = ['settings', 'controls'];

const TIPS = [
  'Holster your iron with H. Folk in Vice talk easier to empty hands.',
  'The freight line does not stop for anyone. Mind the crossing bells.',
  'Sleep in Room 1 at the Moonglow to save and pass the hours.',
  'Marshals lose interest if they lose sight of you. Break the line and wait.',
  'Sand eats grip. A buggy or a pickup will hold the basin better than a sports car.',
  'Moon shards hide off the roads. Twenty of them, if the preacher counts right.',
  'Some doors only open after dark. Hollow Rest keeps late hours.',
  'Press M for the map and click anywhere to set a waypoint.',
  'Hold Shift to sprint, Left Alt to roll clear of a swing.',
  'High noon on Main Street, Dustwater. Somebody is always looking for a duel.',
];

const QUALITY_HINT: Record<QualityLevel, string> = {
  low: 'Reduced resolution, no bloom or shadows. For older laptops.',
  medium: 'Bloom and full weather. The recommended balance.',
  high: 'Adds shadows, denser traffic and more particles.',
  ultra: 'Everything on, sharpest image. Needs a dedicated GPU.',
};

const JOURNAL_GROUPS: Array<{ kind: JournalEntry['kind']; label: string }> = [
  { kind: 'story', label: 'THE STORY' },
  { kind: 'side', label: 'SIDE JOBS' },
  { kind: 'activity', label: 'ACTIVITIES' },
];
const STATUS_ORDER: JournalStatus[] = ['active', 'available', 'done', 'locked'];
const STATUS_LABEL: Record<JournalStatus, string> = { active: 'IN PROGRESS', available: 'AVAILABLE', done: 'DONE', locked: 'LOCKED' };

type RangeKey = 'sensitivity' | 'fov' | 'musicVolume' | 'sfxVolume' | 'ambienceVolume';
type ToggleKey = 'muted' | 'invertY' | 'reducedShake' | 'highContrast' | 'subtitles' | 'showFps';

const RANGES: Array<{ id: string; out: string; key: RangeKey; fmt: (v: number) => string }> = [
  { id: 'setSens', out: 'outSens', key: 'sensitivity', fmt: (v) => v.toFixed(1) },
  { id: 'setFov', out: 'outFov', key: 'fov', fmt: (v) => `${Math.round(v)}°` },
  { id: 'setMusic', out: 'outMusic', key: 'musicVolume', fmt: (v) => String(Math.round(v * 100)) },
  { id: 'setSfx', out: 'outSfx', key: 'sfxVolume', fmt: (v) => String(Math.round(v * 100)) },
  { id: 'setAmb', out: 'outAmb', key: 'ambienceVolume', fmt: (v) => String(Math.round(v * 100)) },
];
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
  private tipIndex = Math.floor(Math.random() * TIPS.length);
  private confirmResolve: ((ok: boolean) => void) | null = null;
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
        $('mapPlaceName').textContent = place ? (known ? place.name.toUpperCase() : 'UNCHARTED') : 'THE RED BASIN';
        $('mapPlaceBlurb').textContent = place
          ? known ? place.blurb : 'Nobody has told you what is out there. Go and look.'
          : 'Hover a place to read about it. Click anywhere to set a waypoint; right-click clears it.';
      },
    );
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
      $('deviceNote').textContent = 'This is a desktop game. It needs a keyboard and mouse — enjoy the view.';
    }
    if (!('switch' in HTMLInputElement.prototype)) {
      document.querySelectorAll('input[type="checkbox"][switch]').forEach((n) => n.setAttribute('role', 'switch'));
    }
    this.syncSettingsUI();
    this.startTips();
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
      void this.confirm('Start a new game? Your saved progress in this browser will be overwritten.', 'START OVER').then((ok) => { if (ok) cb.onNewGame(); });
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
      void this.confirm('Quit to the title screen? Anything since your last save is lost.', 'QUIT').then((ok) => { if (ok) cb.onQuit(); });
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
      void this.confirm('Reset your Nightfall Arena best score and records? This cannot be undone.', 'RESET').then((ok) => { if (ok) cb.onResetRecords(); });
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
    $('pauseTitle').textContent = title ? 'OPTIONS' : 'PAUSED';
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
      this.tipIndex = (this.tipIndex + 1) % TIPS.length;
      tip.textContent = TIPS[this.tipIndex];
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

  setLoading(progress: number, label: string): void {
    const p = Math.max(0, Math.min(1, progress));
    this.screens.loading.classList.remove('hidden');
    $('loaderFill').style.transform = `scaleX(${p.toFixed(3)})`;
    $('loaderBar').setAttribute('aria-valuenow', String(Math.round(p * 100)));
    $('loaderLabel').textContent = label;
    if (!this.tipTimer) this.startTips();
  }

  hideLoading(): void {
    this.screens.loading.classList.add('hidden');
    this.stopTips();
  }

  // -------------------------------------------------------------------- data
  setSave(summary: SaveSummary | null): void {
    this.hasSave = summary !== null;
    const btn = $<HTMLButtonElement>('btnContinue');
    btn.hidden = !summary;
    $('btnNewGame').classList.toggle('primary', !summary);
    if (summary) {
      $('continueSummary').textContent = `${summary.zone} · Day ${summary.day} · ${money(summary.cash)} · Story ${summary.story} · ${summary.playTime}`;
      const when = new Date(summary.savedAt);
      btn.title = Number.isNaN(when.getTime()) ? '' : `Saved ${when.toLocaleString()}`;
    }
  }

  setCanSave(ok: boolean, reason = ''): void {
    this.canSave = ok;
    const btn = $('btnSave');
    btn.setAttribute('aria-disabled', String(!ok));
    btn.classList.toggle('disabled', !ok);
    $('saveNote').textContent = ok ? '' : reason;
  }

  setRecords(r: Records): void {
    $('titleBest').textContent = r.bestScore.toLocaleString('en-US');
    $('titleWave').textContent = r.highestWave ? `HIGHEST WAVE ${r.highestWave} · ${r.totalKills} TAKEDOWNS` : 'NO RUNS YET';
    const list = $('recordsList');
    list.textContent = '';
    if (!r.runs.length) {
      list.appendChild(el('li', 'empty', 'Find the totem on Palmwave Plaza to enter the arena.'));
      return;
    }
    for (const run of r.runs) {
      const li = el('li');
      const date = new Date(run.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      li.append(el('span', undefined, `W${run.wave}${run.completed ? ' ✓' : ''}`), el('b', undefined, run.score.toLocaleString('en-US')), el('em', undefined, date));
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
      section.appendChild(el('h4', undefined, group.label));
      for (const entry of list) {
        const card = el('article', `journal-entry ${entry.status}`);
        const head = el('header');
        head.append(el('h5', undefined, entry.status === 'locked' ? '— — —' : entry.title), el('span', 'status', STATUS_LABEL[entry.status]));
        card.appendChild(head);
        if (entry.status !== 'locked') {
          card.appendChild(el('p', 'journal-meta', `${entry.giver} · ${entry.place}`));
          card.appendChild(el('p', 'journal-summary', entry.summary));
          if (entry.reward) card.appendChild(el('p', 'journal-reward', `Reward: ${entry.reward}`));
        } else {
          card.appendChild(el('p', 'journal-summary', entry.summary || 'Keep working the basin. Word travels.'));
        }
        section.appendChild(card);
      }
      root.appendChild(section);
    }
    if (!root.children.length) root.appendChild(el('p', 'empty', 'Nothing written down yet.'));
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
      li.append(c, el('span', undefined, item.label));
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
    const action = item.state === 'buy' ? (item.price > 0 ? money(item.price) : 'FREE')
      : item.state === 'owned' ? (item.swatch !== undefined ? 'EQUIP' : 'OWNED')
      : item.state === 'equipped' ? 'EQUIPPED'
      : item.state === 'full' ? 'FULL'
      : 'LOCKED';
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
    $('endTitle').textContent = s.won ? 'THE PLAZA HOLDS' : 'FLATLINED';
    $('end').querySelector('.end-card')!.classList.toggle('win', s.won);
    $('endKicker').textContent = s.won ? 'NIGHTFALL ARENA · ALL WAVES CLEARED' : 'NIGHTFALL ARENA · OVERRUN';
    $('endRecord').classList.toggle('hidden', !s.newBest);
    $('endScore').textContent = s.score.toLocaleString('en-US');
    $('endKills').textContent = String(s.kills);
    $('endWaves').textContent = String(s.waves);
    $('endAccuracy').textContent = `${Math.round(s.accuracy * 100)}%`;
    $('endHeads').textContent = String(s.headshots);
    $('endCombo').textContent = `x${s.bestCombo}`;
    const m = Math.floor(s.time / 60), sec = Math.floor(s.time % 60);
    $('endTime').textContent = `${m}:${String(sec).padStart(2, '0')}`;
    $('endCash').textContent = `+${money(s.cash)}`;
    this.show('end');
  }

  // ----------------------------------------------------------------- confirm
  confirm(text: string, yesLabel: string): Promise<boolean> {
    const d = this.confirmDialog;
    if (typeof d.showModal !== 'function') return Promise.resolve(window.confirm(text));
    if (d.open) {
      this.confirmResolve?.(false);
      this.confirmResolve = null;
      d.close('no');
    }
    $('confirmText').textContent = text;
    $('confirmYes').textContent = yesLabel;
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
    $('qualityHint').textContent = QUALITY_HINT[s.quality];
    const btn = $('btnSound');
    btn.setAttribute('aria-pressed', String(!s.muted));
    btn.querySelector('span')!.textContent = s.muted ? 'SOUND OFF' : 'SOUND ON';
    document.body.classList.toggle('high-contrast', s.highContrast);
  }
}
