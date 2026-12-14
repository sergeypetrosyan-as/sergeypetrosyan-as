import type { Settings } from '../game/Save';
import { formatClock, formatNumber, formatPercent, mountLanguageSwitcher, onLangChange, scoped } from '../../../../i18n/src';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const t = scoped('unfall');
/** Seconds with one decimal, in the active language's digits ("4.5", "4,5"). */
export const secs = (n: number): string => formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
/** Whole percent, in the active language's format ("72%", "72 %"). */
const pct = (n: number): string => formatPercent(Math.round(n) / 100);

export type Screen = 'title' | 'districts' | 'settings' | 'intro' | 'play' | 'paused' | 'failed' | 'complete' | 'ending' | 'none';

export interface UiActions {
  begin(): void;
  continueRun(): void;
  openDistricts(): void;
  pickDistrict(i: number): void;
  resume(): void;
  restart(): void;
  next(): void;
  quit(): void;
  settings(s: Settings): void;
  skipIntro(): void;
  click(): void;
}

/** DOM overlays. Holds no game state; everything flows through `UiActions`. */
export class Ui {
  private screen: Screen = 'title';
  private settingsReturn: Screen = 'title';
  private s: Settings;
  private cache = new Map<string, string>();
  /** Panels written once per visit, re-rendered in place when the language changes. */
  private readonly panels = new Map<string, () => void>();

  constructor(settings: Settings, private readonly act: UiActions) {
    this.s = { ...settings };
    const bind = (id: string, fn: () => void) => $(id).addEventListener('click', () => { act.click(); fn(); });
    bind('btnBegin', () => act.begin());
    bind('btnContinue', () => act.continueRun());
    bind('btnDistricts', () => act.openDistricts());
    bind('btnSettings', () => this.openSettings());
    bind('btnResume', () => act.resume());
    bind('btnRestart', () => act.restart());
    bind('btnPauseSettings', () => this.openSettings());
    bind('btnQuit', () => act.quit());
    bind('btnRetry', () => act.restart());
    bind('btnFailQuit', () => act.quit());
    bind('btnNext', () => act.next());
    bind('btnReplayDistrict', () => act.restart());
    bind('btnEndAgain', () => act.begin());
    bind('btnEndDistricts', () => act.openDistricts());
    bind('btnDistrictsBack', () => act.quit());
    bind('btnSettingsDone', () => this.show(this.settingsReturn));
    $('intro').addEventListener('click', () => act.skipIntro());

    const range = (id: string, key: 'music' | 'sfx') => {
      const el = $<HTMLInputElement>(id);
      el.addEventListener('input', () => { this.s[key] = Number(el.value); act.settings({ ...this.s }); });
    };
    range('setMusic', 'music');
    range('setSfx', 'sfx');
    const toggle = (id: string, key: 'muted' | 'reducedMotion') => {
      const el = $<HTMLInputElement>(id);
      el.addEventListener('change', () => { this.s[key] = el.checked; act.settings({ ...this.s }); this.syncSettings(); });
    };
    toggle('setMute', 'muted');
    toggle('setReduced', 'reducedMotion');
    this.syncSettings();

    // Language: on the title screen, in pause and in settings (never over the play HUD).
    mountLanguageSwitcher($('titleLang'), { variant: 'compact' });
    mountLanguageSwitcher($('pauseLang'), { variant: 'pill', align: 'start' });
    mountLanguageSwitcher($('settingsLang'), { variant: 'pill', align: 'start' });
    onLangChange(() => {
      this.cache.clear();
      for (const render of this.panels.values()) render();
    });
  }

  /** Runs `render` now and again after every language change (the latest call per panel wins). */
  private panel(id: string, render: () => void): void {
    this.panels.set(id, render);
    render();
  }

  get current(): Screen {
    return this.screen;
  }

  show(screen: Screen): void {
    this.screen = screen;
    const ids: Record<string, Screen[]> = {
      title: ['title'], districts: ['districts'], settings: ['settings'], intro: ['intro'],
      pause: ['paused'], failed: ['failed'], complete: ['complete'], ending: ['ending'],
    };
    for (const [id, on] of Object.entries(ids)) $(id).classList.toggle('hidden', !on.includes(screen));
    $('hud').classList.toggle('hidden', !['play', 'paused', 'failed', 'complete', 'intro'].includes(screen));
    const focus: Partial<Record<Screen, string>> = { title: 'btnBegin', paused: 'btnResume', failed: 'btnRetry', complete: 'btnNext', ending: 'btnEndAgain', districts: 'btnDistrictsBack', settings: 'btnSettingsDone' };
    const f = focus[screen];
    if (f) setTimeout(() => $(f).focus({ preventScroll: true }), 40);
  }

  private openSettings(): void {
    this.settingsReturn = this.screen === 'paused' ? 'paused' : 'title';
    this.syncSettings();
    this.show('settings');
  }

  private syncSettings(): void {
    $<HTMLInputElement>('setMusic').value = String(this.s.music);
    $<HTMLInputElement>('setSfx').value = String(this.s.sfx);
    $<HTMLInputElement>('setMute').checked = this.s.muted;
    $<HTMLInputElement>('setReduced').checked = this.s.reducedMotion;
    document.body.classList.toggle('reduced', this.s.reducedMotion);
  }

  /** `continueName` is the i18n key of the district Continue leads to (null hides the button). */
  setTitle(continueName: string | null, bestLight: number | null): void {
    this.panel('title', () => {
      const c = $('btnContinue');
      c.classList.toggle('hidden', !continueName);
      if (continueName) c.textContent = t('title.continueTo', { district: t(continueName) });
      $('titleBest').textContent = bestLight === null ? '' : t('title.best', { percent: pct(bestLight) });
    });
  }

  /** `name` is the i18n key of each district's name. */
  setDistricts(rows: Array<{ name: string; locked: boolean; best: number | null }>): void {
    const list = $('districtList');
    list.innerHTML = '';
    rows.forEach((r, i) => {
      const b = document.createElement('button');
      b.className = 'district';
      b.disabled = r.locked;
      const num = document.createElement('span');
      num.className = 'd-num';
      const name = document.createElement('span');
      name.className = 'd-name';
      const best = document.createElement('span');
      best.className = 'd-best';
      b.append(num, name, best);
      b.addEventListener('click', () => { this.act.click(); this.act.pickDistrict(i); });
      list.appendChild(b);
    });
    this.panel('districts', () => {
      rows.forEach((r, i) => {
        const [num, name, best] = Array.from(list.children[i].children) as HTMLElement[];
        num.textContent = formatNumber(i + 1);
        name.textContent = r.locked ? t('districts.locked') : t(r.name);
        best.textContent = r.best === null ? '' : t('districts.bestBorrowed', { seconds: secs(r.best) });
      });
    });
  }

  /** `name` and `line` are i18n keys. */
  intro(index: number, total: number, name: string, line: string): void {
    this.panel('intro', () => {
      $('introCount').textContent = t('intro.count', { index: index + 1, total });
      $('introName').textContent = t(name);
      $('introLine').textContent = t('intro.quote', { line: t(line) });
    });
    this.show('intro');
  }

  /** Per-frame HUD values (already translated); DOM is only touched when something changed. */
  hud(v: { name: string; index: number; total: number; light: number; budget: number; maxBudget: number; hint: string | null; message: string | null; lensSize: number }): void {
    this.set('hudName', v.name);
    this.set('hudCount', t('intro.count', { index: v.index + 1, total: v.total }));
    this.set('hudLight', pct(Math.max(0, v.light)));
    const lb = $('hudLightBar');
    const lw = `${Math.max(0, Math.min(100, v.light))}%`;
    if (lb.style.width !== lw) lb.style.width = lw;
    this.set('hudBudget', v.budget > 0 ? t('hud.spare', { seconds: secs(v.budget) }) : t('hud.noSpare'));
    const bb = $('hudBudgetBar');
    const bw = `${Math.min(100, (v.budget / v.maxBudget) * 100).toFixed(1)}%`;
    if (bb.style.width !== bw) bb.style.width = bw;
    $('hudBudgetWrap').classList.toggle('empty', v.budget <= 0);
    this.set('hudHint', v.hint ?? '');
    $('hudHint').classList.toggle('hidden', !v.hint);
    this.set('hudMessage', v.message ?? '');
    $('hudMessage').classList.toggle('hidden', !v.message);
    this.set('hudLens', t(['hud.lensSmall', 'hud.lensMedium', 'hud.lensLarge'][v.lensSize]));
  }

  private set(id: string, text: string): void {
    if (this.cache.get(id) === text) return;
    this.cache.set(id, text);
    $(id).textContent = text;
  }

  failed(cause: string): void {
    const why: Record<string, string> = {
      fell: 'failed.fell',
      crushed: 'failed.crushed',
      struck: 'failed.struck',
      erased: 'failed.erased',
    };
    this.panel('failed', () => { $('failWhy').textContent = t(why[cause] ?? 'failed.unknown'); });
    this.show('failed');
  }

  /** `name` is the i18n key of the district. */
  complete(v: { name: string; borrowed: number; best: number | null; sparks: number; totalSparks: number; time: number; light: number; last: boolean }): void {
    this.panel('complete', () => {
      $('compName').textContent = t('complete.crossed', { district: t(v.name) });
      $('compBorrowed').textContent = t('complete.seconds', { seconds: secs(v.borrowed) });
      $('compBest').textContent = v.best === null || v.borrowed <= v.best ? t('complete.yourBest') : t('complete.best', { seconds: secs(v.best) });
      $('compSparks').textContent = t('complete.sparksValue', { found: v.sparks, total: v.totalSparks });
      $('compTime').textContent = formatClock(v.time);
      $('compLight').textContent = pct(v.light);
      $('btnNext').textContent = v.last ? t('complete.climb') : t('complete.next');
    });
    this.show('complete');
  }

  ending(tier: 'dawn' | 'lantern' | 'ember', light: number, borrowed: number): void {
    this.panel('ending', () => {
      const [title, text] = {
        dawn: ['ending.dawn.title', 'ending.dawn.text'],
        lantern: ['ending.lantern.title', 'ending.lantern.text'],
        ember: ['ending.ember.title', 'ending.ember.text'],
      }[tier];
      $('endTier').textContent = t(title);
      $('endText').textContent = t(text);
      $('endStats').textContent = t('ending.stats', { seconds: secs(borrowed), percent: pct(light) });
    });
    this.show('ending');
  }
}
