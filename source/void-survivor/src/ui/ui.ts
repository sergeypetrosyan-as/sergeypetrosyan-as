// DOM screens: launch console (menu), Vault, settings, how-to, pause, the salvage rig (upgrade choice) and the salvage report.
import { UPGRADE_BY_ID, type Levels, type UpgradeDef } from '../upgrades/data.ts';
import { synergyHintId } from '../upgrades/rules.ts';
import { ENEMY_DEFS } from '../sim/enemies.ts';
import { RUN_LENGTH } from '../sim/entities.ts';
import type { RunSummary } from '../sim/world.ts';
import type { ArenaId, World } from '../sim/types.ts';
import type { Quality, Save } from '../storage/save.ts';
import { VAULT, arenaUnlocked, canBuy, nextCost, tierOf } from '../meta/unlocks.ts';
import { drawScenery } from './scenery.ts';
import { bindHtml, mountLanguageSwitcher, onLangChange, unbind } from '../../../../i18n/src';
import type { Level } from '../render/quality.ts';
import { clock, num, t } from '../i18n.ts';

export type ScreenId = 'menu' | 'vault' | 'settings' | 'howto' | 'pause' | 'levelup' | 'summary';
const SCREENS: ScreenId[] = ['menu', 'vault', 'settings', 'howto', 'pause', 'levelup', 'summary'];

export interface UiHandlers {
  start(): void;
  resume(): void;
  restart(): void;
  quit(): void;
  pick(i: number): void;
  reroll(): void;
  buy(id: string): void;
  arena(id: ArenaId): void;
  settingsChanged(): void;
  click(): void;
}

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

/** mm:ss in the active language's digits. */
export function fmtTime(sec: number): string {
  return clock(sec);
}

/** Translated card name and text for an upgrade at `level` (numbers come from the upgrade data). */
export function upgradeName(id: string): string {
  return t(`upgrades.${id}.${'name'}`);
}
export function upgradeDesc(d: UpgradeDef, level: number): string {
  const x = d.desc(level);
  return t(`upgrades.${d.id}.${x.form ?? 'desc'}`, x.vars);
}

const ARENAS: ArenaId[] = ['hollow', 'foundry'];

const NUMERAL = ['I', 'II', 'III'];

export class Ui {
  current: ScreenId | null = null;
  private h: UiHandlers;
  private getSave: () => Save;
  private opener: HTMLElement | null = null;
  settingsReturn: ScreenId = 'menu';
  private lastChoice: World | null = null;
  private lastSummary: { sum: RunSummary; bests: string[]; arena: ArenaId } | null = null;
  private qualityLevel: Level | null = null;

  constructor(h: UiHandlers, getSave: () => Save) {
    this.h = h;
    this.getSave = getSave;
    onLangChange(() => this.relocalize());
    const on = (id: string, fn: () => void) => {
      $(id).addEventListener('click', () => {
        this.h.click();
        fn();
      });
    };
    on('btnStart', () => h.start());
    on('btnVault', () => this.open('vault'));
    on('btnSettings', () => {
      this.settingsReturn = 'menu';
      this.open('settings');
    });
    on('btnHow', () => this.open('howto'));
    on('vaultBack', () => this.open('menu'));
    on('howBack', () => this.open('menu'));
    on('settingsBack', () => this.open(this.settingsReturn));
    on('pResume', () => h.resume());
    on('pRestart', () => h.restart());
    on('pSettings', () => {
      this.settingsReturn = 'pause';
      this.open('settings');
    });
    on('pQuit', () => h.quit());
    on('btnReroll', () => h.reroll());
    on('sumAgain', () => h.restart());
    on('sumVault', () => {
      this.settingsReturn = 'menu';
      this.open('vault');
    });
    on('sumMenu', () => h.quit());

    const s = () => this.getSave().settings;
    $('setVolume').addEventListener('input', (e) => {
      s().volume = Number((e.target as HTMLInputElement).value) / 100;
      h.settingsChanged();
    });
    const bind = (id: string, key: 'muted' | 'shake' | 'reducedFlash' | 'outline' | 'numbers') => {
      $(id).addEventListener('change', (e) => {
        s()[key] = (e.target as HTMLInputElement).checked;
        h.settingsChanged();
      });
    };
    bind('setMuted', 'muted');
    bind('setShake', 'shake');
    bind('setFlash', 'reducedFlash');
    bind('setOutline', 'outline');
    bind('setNumbers', 'numbers');
    $('setAim').addEventListener('change', (e) => {
      s().aim = (e.target as HTMLSelectElement).value as 'auto' | 'mouse' | 'move';
      h.settingsChanged();
    });
    $('setQuality').addEventListener('change', (e) => {
      s().quality = (e.target as HTMLSelectElement).value as Quality;
      h.settingsChanged();
    });

    window.addEventListener('resize', () => {
      if (this.current === 'menu') drawScenery($('menuSky') as HTMLCanvasElement);
    });

    // Focus trap inside dialogs
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !this.current || this.current === 'menu') return;
      const root = $(this.current);
      const f = Array.from(root.querySelectorAll<HTMLElement>('button, input, select, [tabindex]')).filter((n) => !n.hasAttribute('disabled') && n.offsetParent !== null);
      if (f.length === 0) return;
      const first = f[0];
      const last = f[f.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !root.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !root.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  open(id: ScreenId): void {
    if (this.current === null) this.opener = document.activeElement as HTMLElement | null;
    for (const s of SCREENS) $(s).classList.toggle('hidden', s !== id);
    this.current = id;
    if (id === 'menu') {
      this.renderMenu();
      drawScenery($('menuSky') as HTMLCanvasElement);
    }
    if (id === 'vault') this.renderVault();
    if (id === 'settings') this.syncSettings();
    const root = $(id);
    const target = root.querySelector<HTMLElement>('.btn-primary, .mod, .btn, input, select');
    // focus after paint so keyboard users land on the first control
    window.setTimeout(() => target?.focus(), 0);
  }

  close(): void {
    for (const s of SCREENS) $(s).classList.add('hidden');
    this.current = null;
    if (this.opener && document.contains(this.opener)) this.opener.blur();
    (document.activeElement as HTMLElement | null)?.blur?.();
  }

  /** Call once the language files are loaded: the how-to line (run length from the sim) and the language switchers. */
  mountI18n(): void {
    bindHtml($('howWin'), 'howto.win', { minutes: RUN_LENGTH / 60 });
    mountLanguageSwitcher($('menuLang'), { placement: 'up', align: 'start' });
    mountLanguageSwitcher($('settingsLang'), { placement: 'down' });
    mountLanguageSwitcher($('pauseLang'), { placement: 'up', align: 'start' });
  }

  announce(text: string): void {
    $('live').textContent = text;
  }

  /** Shows "Auto is using <level>" under the quality select, or nothing when a level is chosen by hand. */
  setQualityNote(level: Level | null): void {
    this.qualityLevel = level;
    $('qualityNote').textContent = level ? t('settings.autoUsing', { level: t(`quality.${level}`) }) : '';
  }

  /** Re-renders whatever was composed in code after the language changes (static text is bound live). */
  private relocalize(): void {
    this.setQualityNote(this.qualityLevel);
    if (this.current === 'menu') this.renderMenu();
    else if (this.current === 'vault') this.renderVault();
    else if (this.current === 'levelup' && this.lastChoice) this.renderChoice(this.lastChoice, false);
    else if (this.current === 'summary' && this.lastSummary) this.renderSummary(this.lastSummary.sum, this.lastSummary.bests, this.lastSummary.arena);
  }

  renderMenu(): void {
    const save = this.getSave();
    $('menuShards').textContent = num(save.shards);
    $('menuShardsLabel').textContent = t('menu.shardsInLocker', { count: save.shards });
    const b = save.best;
    const runs = save.stats.runs;
    $('menuBest').textContent =
      b.time > 0
        ? `${t('menu.bestRun', { time: fmtTime(b.time), count: b.kills, wave: b.wave })} ${t('menu.runsLogged', { count: runs })}`
        : t('menu.noRuns');
    const box = $('arenaPick');
    box.querySelectorAll('label').forEach((n) => n.remove());
    for (const id of ARENAS) {
      const a = { id, name: t(`arenas.${id}`) };
      const ok = arenaUnlocked(save.owned, a.id);
      const label = el('label', 'chip');
      const input = el('input');
      input.type = 'radio';
      input.name = 'arena';
      input.value = a.id;
      input.checked = save.arena === a.id && ok;
      input.disabled = !ok;
      input.addEventListener('change', () => this.h.arena(a.id));
      const span = el('span', undefined, a.name);
      if (!ok) span.append(el('small', undefined, t('menu.arenaLocked')));
      label.append(input, span);
      box.append(label);
    }
  }

  renderVault(): void {
    const tr = t; // inside the loop below `t` is the owned tier
    const save = this.getSave();
    $('vaultShards').textContent = num(save.shards);
    $('vaultShardsLabel').textContent = tr('vault.shards', { count: save.shards });
    const list = $('vaultList');
    list.textContent = '';
    for (const item of VAULT) {
      const t = tierOf(save.owned, item.id);
      const cost = nextCost(save.owned, item);
      const li = el('li', 'locker-row' + (t > 0 ? ' owned' : ''));
      const text = el('div', 'locker-text');
      text.append(el('h3', undefined, tr(`vault.items.${item.id}.${'name'}`)), el('p', undefined, tr(`vault.items.${item.id}.${'desc'}`, item.vars)));
      const ticks = el('span', 'ticks');
      ticks.setAttribute('role', 'img');
      ticks.setAttribute('aria-label', tr('vault.tiersOwned', { owned: t, total: item.cost.length }));
      for (let i = 0; i < item.cost.length; i++) ticks.append(el('i', i < t ? 'on' : undefined));
      const btn = el('button', 'btn btn-buy');
      btn.type = 'button';
      if (cost === null) {
        btn.textContent = item.cost.length > 1 ? tr('vault.maxed') : tr('vault.owned');
        btn.disabled = true;
      } else {
        btn.textContent = tr('vault.buy', { count: cost });
        btn.disabled = !canBuy(save.owned, save.shards, item);
        if (btn.disabled) btn.title = tr('vault.needMore', { count: cost - save.shards });
        btn.addEventListener('click', () => {
          this.h.click();
          this.h.buy(item.id);
        });
      }
      li.append(text, ticks, btn);
      list.append(li);
    }
  }

  syncSettings(): void {
    const s = this.getSave().settings;
    ($('setVolume') as HTMLInputElement).value = String(Math.round(s.volume * 100));
    ($('setMuted') as HTMLInputElement).checked = s.muted;
    ($('setShake') as HTMLInputElement).checked = s.shake;
    ($('setFlash') as HTMLInputElement).checked = s.reducedFlash;
    ($('setOutline') as HTMLInputElement).checked = s.outline;
    ($('setNumbers') as HTMLInputElement).checked = s.numbers;
    ($('setAim') as HTMLSelectElement).value = s.aim;
    ($('setQuality') as HTMLSelectElement).value = s.quality;
  }

  renderChoice(w: World, announce = true): void {
    const ch = w.choice;
    if (!ch) return;
    this.lastChoice = w;
    unbind($('luTitle'));
    $('luTitle').textContent = ch.chest ? t('levelup.chestTitle') : t('levelup.title', { level: w.player.level });
    $('luSub').textContent = ch.chest ? t('levelup.chestSub') : t('levelup.sub');
    const box = $('cards');
    box.textContent = '';
    ch.ids.forEach((id, i) => box.append(this.module(UPGRADE_BY_ID[id], w.levels, i)));
    const rr = $('btnReroll') as HTMLButtonElement;
    unbind(rr);
    rr.textContent = w.rerolls > 0 ? t('levelup.reroll', { count: w.rerolls }) : t('levelup.noRerolls');
    rr.disabled = w.rerolls <= 0;
    if (announce) this.announce(t('levelup.announce', { title: ch.chest ? t('levelup.chestTitle') : t('levelup.announceLevel') }));
  }

  /** One card in the rig: a small tarot card with a numeral, a seal, the module name and what it does. */
  private module(d: UpgradeDef, levels: Levels, i: number): HTMLButtonElement {
    const lv = levels[d.id];
    const filler = d.kind === 'filler';
    const b = el('button', `mod mod-${d.kind}`);
    b.type = 'button';
    b.style.setProperty('--accent', d.color);
    const next = Math.min(d.maxLevel, lv + 1);
    const desc = upgradeDesc(d, next);
    const name = upgradeName(d.id);
    const state = filler ? t('card.stateSingle') : lv === 0 ? t('card.stateNew', { max: d.maxLevel }) : t('card.stateLevel', { level: next, max: d.maxLevel });
    b.setAttribute('aria-label', t('card.aria', { name, state, desc, key: i + 1 }));

    const slot = el('span', 'mod-slot', NUMERAL[i] ?? String(i + 1));
    slot.setAttribute('aria-hidden', 'true');
    const key = el('span', 'mod-key', String(i + 1));
    key.setAttribute('aria-hidden', 'true');
    const seal = el('span', 'mod-seal', d.icon);
    seal.setAttribute('aria-hidden', 'true');
    b.append(slot, key, seal, el('span', 'mod-kind', t(`cardKind.${d.kind}`)), el('span', 'mod-name', name));
    if (!filler) {
      const ticks = el('span', 'ticks');
      for (let k = 0; k < d.maxLevel; k++) ticks.append(el('i', k < lv ? 'on' : k === lv ? 'new' : undefined));
      b.append(ticks, el('span', 'mod-level', lv === 0 ? t('card.newModule') : t('card.upgradeTo', { level: next })));
    }
    b.append(el('span', 'mod-desc', desc));
    const hint = synergyHintId(d.id, levels);
    if (hint) b.append(el('span', 'mod-tape', t('card.completes', { synergy: t(`synergies.${hint}`) })));
    b.addEventListener('click', () => {
      this.h.click();
      this.h.pick(i);
    });
    return b;
  }

  renderSummary(sum: RunSummary, bests: string[], arenaId: ArenaId): void {
    this.lastSummary = { sum, bests, arena: arenaId };
    const arena = t(`arenas.${arenaId}`);
    unbind($('sumTitle'));
    $('sumTitle').textContent = sum.won ? t('summary.titleWon') : t('summary.titleLost');
    $('sumLine').textContent = sum.won
      ? t('summary.lineWon', { arena, time: fmtTime(sum.time), count: sum.kills })
      : t('summary.lineLost', { arena, time: fmtTime(sum.time), wave: sum.wave });
    const rating = $('sumRating');
    rating.textContent = sum.rating;
    rating.setAttribute('aria-label', t('summary.ratingAria', { rating: sum.rating }));
    rating.dataset.rating = sum.rating;
    const grid = $('sumGrid');
    grid.textContent = '';
    const best = new Set(bests);
    const rows: [string, string, string?][] = [
      [t('summary.time'), fmtTime(sum.time), 'time'],
      [t('summary.wave'), num(sum.wave), 'wave'],
      [t('summary.kills'), num(sum.kills), 'kills'],
      [t('summary.damage'), num(sum.damage)],
      [t('summary.level'), num(sum.level)],
      [t('summary.wardens'), num(sum.bosses)],
      [t('summary.bestChain'), `×${num(sum.maxChain)}`],
      [t('summary.detonations'), num(sum.detonations)],
      [t('common:score'), num(sum.score), 'score'],
    ];
    for (const [k, v, key] of rows) {
      const div = el('div');
      const dd = el('dd', undefined, v);
      if (key && best.has(key)) dd.append(el('span', 'best-tag', t('summary.newBest')));
      div.append(el('dt', undefined, k), dd);
      grid.append(div);
    }

    const kills = $('sumKills');
    kills.textContent = '';
    const kinds = Object.keys(sum.killsBy).sort((a, b) => sum.killsBy[b] - sum.killsBy[a]);
    if (kinds.length === 0) kills.append(el('li', 'empty', t('summary.noKills')));
    const top = kinds.length ? sum.killsBy[kinds[0]] : 1;
    for (const k of kinds) {
      const d = ENEMY_DEFS[k as keyof typeof ENEMY_DEFS];
      const li = el('li');
      const bar = el('i');
      bar.style.setProperty('--w', String(Math.max(0.04, sum.killsBy[k] / top)));
      bar.style.setProperty('--c', d?.color ?? 'var(--mw-bone)');
      bar.setAttribute('aria-hidden', 'true');
      li.append(el('span', undefined, d ? t(`enemies.${k}`) : k), bar, el('span', 'num', num(sum.killsBy[k])));
      kills.append(li);
    }

    const picks = $('sumPicks');
    picks.textContent = '';
    if (sum.picks.length === 0) picks.append(el('li', 'empty', t('summary.noPicks')));
    // collapse consecutive repeats so the order still reads
    let i = 0;
    while (i < sum.picks.length) {
      const id = sum.picks[i];
      let n = 1;
      while (sum.picks[i + n] === id) n++;
      const li = el('li', undefined, upgradeName(id) + (n > 1 ? ` ×${num(n)}` : ''));
      li.style.setProperty('--c', UPGRADE_BY_ID[id].color);
      picks.append(li);
      i += n;
    }

    const sh = $('sumShards');
    sh.textContent = '';
    const srows: [string, number][] = [
      [t('summary.shardsCollected'), sum.shardsCollected],
      [t('summary.shardsTime'), sum.shardsTime],
      [t('summary.shardsKills'), sum.shardsKills],
      [t('summary.shardsWardens'), sum.shardsBosses],
      [t('summary.shardsWin'), sum.shardsWin],
    ];
    for (const [k, v] of srows) {
      const row = el('li');
      row.append(el('span', undefined, k), el('span', 'num', `+${num(v)}`));
      sh.append(row);
    }
    const tot = el('li', 'total');
    tot.append(el('span', undefined, t('summary.total')), el('span', 'num', num(sum.shardsTotal)));
    sh.append(tot);
  }
}
