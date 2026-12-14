import { onLangChange } from '../../../../i18n/src';
import { MAX_HP } from '../game/Config';
import type { LevelRecord, Rank, SaveData, Settings } from '../game/Save';
import { fmtTime, levelIntro, levelName, num, t, upper, worldName } from '../lang';
import type { LevelDef } from '../world/Level';
import { WORLD_NAMES } from '../world/levels';
import type { World } from '../world/World';

export { fmtTime } from '../lang';

export type ScreenId = 'title' | 'levels' | 'howto' | 'settings' | 'intro' | 'pause' | 'complete' | 'gameover' | 'ending';
const SCREENS: ScreenId[] = ['title', 'levels', 'howto', 'settings', 'intro', 'pause', 'complete', 'gameover', 'ending'];

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el as T;
};

export interface CompleteInfo {
  def: LevelDef;
  volts: number;
  voltsTotal: number;
  shards: number;
  secrets: number;
  secretsTotal: number;
  time: number;
  score: number;
  rank: Rank;
  record: LevelRecord;
  newBest: boolean;
  last: boolean;
}

export interface EndingInfo {
  shards: number;
  shardsTotal: number;
  tokens: number;
  tokensTotal: number;
  /** Sum of best times, seconds. */
  total: number;
}

/** DOM screens, HUD and menus. No game rules live here. */
export class Ui {
  readonly hud = $('hud');
  readonly touch = $('touch');
  private readonly hp = Array.from($('hudHp').children) as HTMLElement[];
  private readonly shards = Array.from($('hudShards').querySelectorAll('i')) as HTMLElement[];
  private toastTimer = 0;
  private typeTimer: number | null = null;
  private readonly cache = new Map<string, string>();
  current: ScreenId | null = 'title';
  dialogOpen = false;
  /** What each language-dependent panel last showed, so a language switch can redraw it in place. */
  private last: {
    title?: [SaveData, LevelDef[]];
    grid?: [SaveData, LevelDef[], (i: number) => void];
    settings?: [number, boolean];
    intro?: LevelDef;
    complete?: CompleteInfo;
    ending?: EndingInfo;
    hud?: LevelDef;
    dialog?: () => string;
  } = {};

  constructor() {
    onLangChange(() => this.relocalize());
  }

  on(id: string, fn: () => void): void {
    $(id).addEventListener('click', fn);
  }

  el<T extends HTMLElement = HTMLElement>(id: string): T {
    return $<T>(id);
  }

  show(screen: ScreenId | null): void {
    this.current = screen;
    for (const s of SCREENS) $(s).classList.toggle('hidden', s !== screen);
    if (screen) {
      const first = $(screen).querySelector<HTMLElement>('.btn.primary:not([disabled]), .btn:not([disabled]), .lvl:not([disabled])');
      // Focus the main action so keyboard players can press Enter straight away.
      requestAnimationFrame(() => first?.focus({ preventScroll: true }));
    }
  }

  fade(on: boolean): void {
    $('fade').classList.toggle('on', on);
  }

  /** Redraws every panel whose text is composed in code. Game state is untouched. */
  private relocalize(): void {
    const l = this.last;
    if (l.title) this.titleProgress(...l.title);
    if (l.grid) this.levelGrid(...l.grid);
    if (l.settings) this.settingsText(...l.settings);
    if (l.intro) this.intro(l.intro);
    if (l.complete) this.complete(l.complete);
    if (l.ending) this.ending(l.ending);
    if (l.hud) this.hudLevel(l.hud);
    this.cache.clear();
    if (this.dialogOpen && l.dialog) {
      if (this.typeTimer !== null) clearInterval(this.typeTimer);
      this.typeTimer = null;
      $('dialogText').textContent = l.dialog();
    }
  }

  // ------------------------------------------------------------------ title & menus

  titleProgress(save: SaveData, levels: LevelDef[]): void {
    this.last.title = [save, levels];
    const cleared = save.levels.filter((l) => l.done).length;
    const shards = save.levels.reduce((n, l) => n + ((l.shards & 1) + ((l.shards >> 1) & 1) + ((l.shards >> 2) & 1)), 0);
    const tokens = save.levels.filter((l) => l.token).length;
    $('btnContinue').classList.toggle('hidden', save.unlocked === 0 && cleared === 0);
    $('titleProgress').textContent = cleared
      ? t('title.progress', { cleared, levels: levels.length, shards, shardsTotal: levels.length * 3, tokens, tokensTotal: levels.length }) +
        (save.beaten ? t('title.progressBeaten') : '')
      : '';
  }

  levelGrid(save: SaveData, levels: LevelDef[], pick: (i: number) => void): void {
    this.last.grid = [save, levels, pick];
    const grid = $('levelGrid');
    grid.textContent = '';
    let world = -1;
    levels.forEach((def, i) => {
      if (def.world !== world) {
        world = def.world;
        const label = document.createElement('p');
        label.className = 'world-label';
        label.textContent = t('levelSelect.worldLabel', { n: world + 1, name: upper(worldName(world, WORLD_NAMES[world])) });
        grid.append(label);
      }
      const rec = save.levels[i];
      const locked = i > save.unlocked;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lvl';
      b.disabled = locked;
      const gems = [0, 1, 2].map((k) => `<span class="${rec.shards & (1 << k) ? 'on' : ''}">★</span>`).join('') + `<span class="tok ${rec.token ? 'on' : ''}">●</span>`;
      const mk = (tag: string, cls: string, text: string): HTMLElement => {
        const e = document.createElement(tag);
        e.className = cls;
        e.textContent = text;
        return e;
      };
      const meta = mk('span', 'meta', '');
      const gemsEl = mk('span', 'gems', '');
      gemsEl.setAttribute('aria-label', t('levelSelect.gemsAria'));
      gemsEl.innerHTML = gems;
      meta.append(gemsEl, mk('span', '', rec.bestTime ? fmtTime(rec.bestTime) : locked ? '' : t('levelSelect.notCleared')), mk('span', 'rk', rec.rank ?? ''));
      b.append(mk('span', 'id', def.id), mk('span', 'nm', locked ? t('levelSelect.locked') : levelName(def)), meta);
      b.addEventListener('click', () => pick(i));
      grid.append(b);
    });
  }

  fillSettings(s: Settings, tokens: number, storageOk: boolean): void {
    $<HTMLInputElement>('setMusic').value = String(s.music);
    $<HTMLInputElement>('setSfx').value = String(s.sfx);
    $<HTMLInputElement>('setMute').checked = s.muted;
    $<HTMLInputElement>('setReduced').checked = s.reducedMotion;
    $<HTMLInputElement>('setTimer').checked = s.showTimer;
    $<HTMLSelectElement>('setTouch').value = s.touch;
    const skin = $<HTMLSelectElement>('setSkin');
    skin.value = s.skin;
    this.settingsText(tokens, storageOk);
  }

  private settingsText(tokens: number, storageOk: boolean): void {
    this.last.settings = [tokens, storageOk];
    const retro = $<HTMLSelectElement>('setSkin').querySelector<HTMLOptionElement>('option[value="retro"]')!;
    retro.disabled = tokens < 6;
    retro.textContent = tokens < 6 ? t('settings.skinRetroLocked', { tokens, total: 6 }) : t('settings.skinRetro');
    $('saveNote').textContent = storageOk ? t('settings.saveOk') : t('settings.saveBlocked');
  }

  readSettings(): Settings {
    const touch = $<HTMLSelectElement>('setTouch').value;
    return {
      music: Number($<HTMLInputElement>('setMusic').value),
      sfx: Number($<HTMLInputElement>('setSfx').value),
      muted: $<HTMLInputElement>('setMute').checked,
      reducedMotion: $<HTMLInputElement>('setReduced').checked,
      showTimer: $<HTMLInputElement>('setTimer').checked,
      touch: touch === 'on' || touch === 'off' ? touch : 'auto',
      skin: $<HTMLSelectElement>('setSkin').value === 'retro' ? 'retro' : 'classic',
    };
  }

  intro(def: LevelDef): void {
    this.last.intro = def;
    $('introWorld').textContent = t('intro.world', { id: def.id, name: upper(worldName(def.world, WORLD_NAMES[def.world])) });
    $('introName').textContent = upper(levelName(def));
    $('introLine').textContent = levelIntro(def);
  }

  complete(c: CompleteInfo): void {
    this.last.complete = c;
    $('compWorld').textContent = `${c.def.id} · ${upper(levelName(c.def))}`;
    $('compTitle').textContent = c.last ? t('complete.titleFinal') : t('complete.title');
    const rank = $('compRank');
    rank.textContent = c.rank;
    rank.className = `rank ${c.rank}`;
    $('compVolts').textContent = `${num(c.volts)}/${num(c.voltsTotal)}`;
    $('compShards').textContent = `${num(c.shards)}/${num(3)}`;
    $('compSecrets').textContent = `${num(c.secrets)}/${num(c.secretsTotal)}`;
    $('compTime').textContent = fmtTime(c.time);
    $('compScore').textContent = num(c.score);
    $('compBest').textContent = c.record.bestTime ? fmtTime(c.record.bestTime) : '—';
    $('compNote').textContent = c.newBest ? t('complete.newBest') : t('complete.parNote', { par: fmtTime(c.def.par) });
    $('btnNext').textContent = c.last ? t('complete.theEnd') : t('complete.next');
  }

  ending(e: EndingInfo): void {
    this.last.ending = e;
    $('endStats').textContent = t('ending.stats', { shards: e.shards, shardsTotal: e.shardsTotal, tokens: e.tokens, tokensTotal: e.tokensTotal, time: fmtTime(e.total) });
    $('endUnlock').textContent = e.tokens >= e.tokensTotal ? t('ending.unlocked') : t('ending.locked', { tokens: e.tokens, total: e.tokensTotal });
  }

  // ------------------------------------------------------------------ HUD

  private set(id: string, value: string): void {
    if (this.cache.get(id) === value) return;
    this.cache.set(id, value);
    $(id).textContent = value;
  }

  hudLevel(def: LevelDef): void {
    this.last.hud = def;
    this.set('hudLevel', def.id);
    this.set('hudName', upper(levelName(def)));
    this.cache.clear();
  }

  updateHud(world: World, lives: number, bank: number, showTimer: boolean): void {
    const p = world.player;
    const hpKey = `${p.hp}`;
    if (this.cache.get('hp') !== hpKey) {
      this.cache.set('hp', hpKey);
      this.hp.forEach((el, i) => el.classList.toggle('on', i < p.hp));
      $('hudHp').classList.toggle('low', p.hp === 1 && MAX_HP > 1);
    }
    this.set('hudLives', num(lives));
    this.set('hudVolts', num(bank));
    const shardKey = world.shards.join() + world.token;
    if (this.cache.get('shards') !== shardKey) {
      this.cache.set('shards', shardKey);
      this.shards.forEach((el, i) => el.classList.toggle('on', world.shards[i]));
      $('hudToken').classList.toggle('on', world.token);
    }
    $('hudProgress').style.width = `${(world.progress * 100).toFixed(1)}%`;
    const timer = $('hudTimer');
    timer.classList.toggle('hidden', !showTimer);
    if (showTimer) this.set('hudTimer', fmtTime(world.time));

    const power = $('hudPower');
    const kind = p.shield > 0 ? 'shield' : p.overdrive > 0 ? 'over' : '';
    power.classList.toggle('hidden', !kind);
    if (kind) {
      power.className = `hud-power ${kind}`;
      this.set('hudPowerName', kind === 'shield' ? t('hud.shield') : t('hud.overdrive'));
      const frac = kind === 'shield' ? p.shield / 25 : p.overdrive / 12;
      $('hudPowerBar').style.transform = `scaleX(${Math.max(0, Math.min(1, frac)).toFixed(3)})`;
    }
    const b = world.boss;
    const bossOn = !!b && b.state !== 'wait' && b.state !== 'dead';
    $('hudBoss').classList.toggle('hidden', !bossOn);
    if (b && bossOn) $('hudBossBar').style.transform = `scaleX(${(b.hp / b.maxHp).toFixed(3)})`;
    this.touch.classList.toggle('near', world.nearTerminal >= 0);
  }

  toast(text: string): void {
    const t = $('hudToast');
    t.textContent = text;
    t.classList.add('on');
    clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => t.classList.remove('on'), 1600);
  }

  // ------------------------------------------------------------------ terminal dialog

  /** `source` returns the text in the active language, so a language switch can redraw it. */
  openDialog(source: () => string, reduced: boolean): void {
    this.dialogOpen = true;
    this.last.dialog = source;
    const text = source();
    const box = $('dialogText');
    $('dialog').classList.remove('hidden');
    if (this.typeTimer !== null) clearInterval(this.typeTimer);
    if (reduced) {
      box.textContent = text;
      return;
    }
    let i = 0;
    box.textContent = '';
    this.typeTimer = window.setInterval(() => {
      i = Math.min(text.length, i + 2);
      box.textContent = text.slice(0, i);
      if (i >= text.length && this.typeTimer !== null) {
        clearInterval(this.typeTimer);
        this.typeTimer = null;
      }
    }, 16);
  }

  /** First press finishes the typing; the next closes. Returns true when closed. */
  advanceDialog(): boolean {
    if (this.typeTimer !== null) {
      clearInterval(this.typeTimer);
      this.typeTimer = null;
      $('dialogText').textContent = this.last.dialog?.() ?? '';
      return false;
    }
    this.closeDialog();
    return true;
  }

  closeDialog(): void {
    if (this.typeTimer !== null) clearInterval(this.typeTimer);
    this.typeTimer = null;
    this.dialogOpen = false;
    $('dialog').classList.add('hidden');
  }
}
