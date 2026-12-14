import { ARENA_IDS } from '../sim/arenas.ts';
import { ABILITIES, DIFFICULTIES, HULLS, MODES, PAINTS, UPGRADE_MAX, UPGRADES, WEAPONS, type Loadout } from '../sim/content.ts';
import type { ArenaId } from '../sim/types.ts';
import type { DifficultyId, HullId, ModeId, WeaponId } from '../sim/types.ts';
import type { World } from '../sim/world.ts';
import { buy, buyUpgrade, canBuy, itemInfo, owns, upgradeCost, xpToNext, type MatchSummary, type Profile, type Rewards, type ShopItem } from '../game/progression.ts';
import type { Settings } from '../game/Storage.ts';
import { formatPercent, onLangChange } from '../../../../i18n/src';
import { $, esc } from './dom.ts';
import { abilityBlurb, abilityName, arenaName, arenaSubtitle, callsign, clock, difficultyName, hullBlurb, hullName, hullRole, matchLine, modeBlurb, modeName, num, paintName, t, upgradeEffect, upgradeName, weaponBlurb, weaponName, weaponRole } from './i18n.ts';
import { scoreboardHtml } from './Hud.ts';

export type ScreenId = 'menu' | 'modes' | 'garage' | 'settings' | 'controls' | 'pause' | 'end' | 'none';

export interface MenuCallbacks {
  deploy(): void;
  resume(): void;
  restart(): void;
  quit(): void;
  settingsChanged(s: Settings): void;
  /** Loadout the garage should display (may be an unowned preview). */
  preview(l: Loadout): void;
  profileChanged(): void;
  resetProgress(): void;
  sound(kind: 'hover' | 'click' | 'confirm' | 'back' | 'deny'): void;
  screenChanged(s: ScreenId): void;
}

type GarageTab = 'hulls' | 'weapons' | 'paint' | 'upgrades';

const SCREENS: ScreenId[] = ['menu', 'modes', 'garage', 'settings', 'controls', 'pause', 'end'];

/** All menu screens. Every button is wired to a real game state. */
export class Menus {
  current: ScreenId = 'none';
  private returnTo: ScreenId = 'menu';
  private tab: GarageTab = 'hulls';
  private selected: ShopItem | null = null;
  private profile: Profile;
  private settings: Settings;
  private readonly cb: MenuCallbacks;
  private pauseInfo: { mode: ModeId; arena: ArenaId; difficulty: DifficultyId } | null = null;
  private lastEnd: { w: World; summary: MatchSummary; rewards: Rewards } | null = null;

  constructor(profile: Profile, settings: Settings, cb: MenuCallbacks) {
    this.profile = profile;
    this.settings = settings;
    this.cb = cb;
    this.wire();
    this.bindSettings();
    onLangChange(() => this.relabel());
  }

  /** Re-renders every generated panel in the new language without touching game state. */
  private relabel(): void {
    this.refreshProfile();
    this.syncSettings();
    if (this.pauseInfo) this.setPauseInfo(this.pauseInfo.mode, this.pauseInfo.arena, this.pauseInfo.difficulty);
    if (this.current === 'menu') this.renderMenu();
    if (this.current === 'modes') this.renderModes();
    if (this.current === 'garage') this.renderGarage();
    if (this.lastEnd && this.current === 'end') this.renderEnd(this.lastEnd.w, this.lastEnd.summary, this.lastEnd.rewards);
  }

  setProfile(p: Profile): void {
    this.profile = p;
    this.refreshProfile();
  }

  private wire(): void {
    const click = (id: string, fn: () => void, sound: 'click' | 'confirm' | 'back' = 'click') => {
      $(id).addEventListener('click', () => { this.cb.sound(sound); fn(); });
    };
    click('btnPlay', () => this.cb.deploy(), 'confirm');
    click('btnModes', () => this.show('modes'));
    click('btnGarage', () => this.show('garage'));
    click('btnSettings', () => this.show('settings', 'menu'));
    click('btnControls', () => this.show('controls', 'menu'));
    click('btnDeploy', () => this.cb.deploy(), 'confirm');
    click('btnGarageDeploy', () => this.cb.deploy(), 'confirm');
    click('btnResume', () => this.cb.resume(), 'confirm');
    click('btnRestart', () => this.cb.restart());
    click('btnPauseSettings', () => this.show('settings', 'pause'));
    click('btnPauseControls', () => this.show('controls', 'pause'));
    click('btnQuit', () => this.cb.quit(), 'back');
    click('btnEndAgain', () => this.cb.deploy(), 'confirm');
    click('btnEndGarage', () => this.show('garage'));
    click('btnEndMenu', () => this.show('menu'), 'back');
    click('btnReset', () => {
      if (window.confirm(t('settings.resetConfirm'))) this.cb.resetProgress();
    });
    document.querySelectorAll<HTMLElement>('[data-back]').forEach((b) => b.addEventListener('click', () => { this.cb.sound('back'); this.back(); }));
    document.querySelectorAll<HTMLButtonElement>('.btn, .card, .tabs button').forEach((b) => b.addEventListener('mouseenter', () => this.cb.sound('hover')));
    $('garageTabs').addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-tab]');
      if (!b) return;
      this.cb.sound('click');
      this.tab = b.dataset.tab as GarageTab;
      this.selected = null;
      this.renderGarage();
    });
  }

  /** Esc / Back behaviour. */
  back(): void {
    switch (this.current) {
      case 'settings':
      case 'controls':
        this.show(this.returnTo);
        break;
      case 'modes':
      case 'garage':
        this.cb.preview(this.profile.loadout);
        this.show('menu');
        break;
      case 'pause':
        this.cb.resume();
        break;
      default:
        break;
    }
  }

  show(s: ScreenId, returnTo?: ScreenId): void {
    if (returnTo) this.returnTo = returnTo;
    this.current = s;
    for (const id of SCREENS) $(id).classList.toggle('hidden', id !== s);
    if (s === 'menu') this.renderMenu();
    if (s === 'modes') this.renderModes();
    if (s === 'garage') { this.selected = null; this.renderGarage(); }
    if (s === 'settings') this.syncSettings();
    this.cb.screenChanged(s);
    // Focus the first control for keyboard users.
    const first = s !== 'none' ? $(s).querySelector<HTMLElement>('button, a, input') : null;
    first?.focus({ preventScroll: true });
  }

  // ------------------------------------------------------------ main menu

  refreshProfile(): void {
    const p = this.profile;
    $('pfCall').textContent = callsign(p.callsign);
    $('pfLevel').textContent = num(p.level);
    const need = xpToNext(p.level);
    $('pfXp').style.width = `${Math.min(1, p.xp / need) * 100}%`;
    $('pfXpText').textContent = t('profile.xp', { xp: p.xp, need });
    $('pfCredits').textContent = num(p.credits);
    $('gCredits').textContent = num(p.credits);
    const m = p.match;
    $('playSub').textContent = matchLine(m.mode, m.arena, m.difficulty);
  }

  private renderMenu(): void {
    this.refreshProfile();
    const p = this.profile;
    const s = p.stats;
    const kd = s.deaths ? num(s.kills / s.deaths, 2) : num(s.kills);
    const l = p.loadout;
    const paint = PAINTS.find((x) => x.id === l.paint);
    $('careerPanel').innerHTML = `
      <h4>${esc(t('career.title'))}</h4>
      <dl>
        <dt>${esc(t('career.matches'))}</dt><dd>${num(s.matches)}</dd>
        <dt>${esc(t('career.wins'))}</dt><dd>${num(s.wins)}</dd>
        <dt>${esc(t('career.killsDeaths'))}</dt><dd>${num(s.kills)} / ${num(s.deaths)} (${kd})</dd>
        <dt>${esc(t('career.bestStreak'))}</dt><dd>${num(s.bestStreak)}</dd>
        <dt>${esc(t('career.damageDealt'))}</dt><dd>${num(s.damage)}</dd>
        <dt>${esc(t('career.timeInCombat'))}</dt><dd>${clock(s.playTime)}</dd>
      </dl>
      <div class="build"><b>${esc(t('career.currentBuild'))}</b><br>${esc(hullName(l.hull))} · ${esc(weaponName(l.weapon))}<br><span class="muted">${esc(paint ? paintName(paint.id) : '')} · ${esc(t('career.upgrades', { damage: l.upgrades.damage, armor: l.upgrades.armor, speed: l.upgrades.speed, reload: l.upgrades.reload }))}</span></div>`;
  }

  // ------------------------------------------------------------ modes

  private renderModes(): void {
    const m = this.profile.match;
    const modeCards = (Object.keys(MODES) as ModeId[]).map((id) => {
      const d = MODES[id];
      return `<button type="button" class="card${m.mode === id ? ' active' : ''}" data-mode="${id}"><h5>${esc(modeName(id))}</h5><p>${esc(modeBlurb(id))}</p><span class="tag">${esc(d.teams ? t('setup.teamTag') : t('setup.ffaTag'))}</span></button>`;
    }).join('');
    $('modeCards').innerHTML = modeCards;
    $('arenaCards').innerHTML = ARENA_IDS.map((id) => `<button type="button" class="card${m.arena === id ? ' active' : ''}" data-arena="${id}"><h5>${esc(arenaName(id))}</h5><p>${esc(arenaSubtitle(id))}</p></button>`).join('');
    const seg = (el: string, items: Array<[string, string]>, value: string, key: string) => {
      $(el).innerHTML = items.map(([v, label]) => `<button type="button" data-${key}="${v}" class="${v === value ? 'active' : ''}">${esc(label)}</button>`).join('');
    };
    seg('segDifficulty', (Object.keys(DIFFICULTIES) as DifficultyId[]).map((d) => [d, difficultyName(d)]), m.difficulty, 'diff');
    const md = MODES[m.mode];
    seg('segScore', md.scoreLimits.map((n) => [String(n), num(n)]), String(m.scoreLimit), 'score');
    seg('segTime', md.timeLimits.map((n) => [String(n), t('setup.minutes', { count: n / 60 })]), String(m.timeLimit), 'time');
    const onPick = (container: string, attr: string, fn: (v: string) => void) => {
      $(container).onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>(`[data-${attr}]`);
        if (!b) return;
        this.cb.sound('click');
        fn(b.dataset[attr]!);
        this.cb.profileChanged();
        this.renderModes();
        this.refreshProfile();
      };
    };
    onPick('modeCards', 'mode', (v) => {
      m.mode = v as ModeId;
      if (!MODES[m.mode].scoreLimits.includes(m.scoreLimit)) m.scoreLimit = MODES[m.mode].defaultScore;
    });
    onPick('arenaCards', 'arena', (v) => { m.arena = v as typeof m.arena; });
    onPick('segDifficulty', 'diff', (v) => { m.difficulty = v as DifficultyId; });
    onPick('segScore', 'score', (v) => { m.scoreLimit = Number(v); });
    onPick('segTime', 'time', (v) => { m.timeLimit = Number(v); });
  }

  // ------------------------------------------------------------ garage

  private previewLoadout(): Loadout {
    const l = { ...this.profile.loadout, upgrades: { ...this.profile.loadout.upgrades } };
    const s = this.selected;
    if (s?.kind === 'hull') l.hull = s.id;
    if (s?.kind === 'weapon') l.weapon = s.id;
    if (s?.kind === 'paint') l.paint = s.id;
    return l;
  }

  private renderGarage(): void {
    const p = this.profile;
    this.refreshProfile();
    document.querySelectorAll<HTMLButtonElement>('#garageTabs [data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === this.tab));
    const list = $('garageList');
    const items: ShopItem[] =
      this.tab === 'hulls' ? (Object.keys(HULLS) as HullId[]).map((id) => ({ kind: 'hull', id }))
        : this.tab === 'weapons' ? (Object.keys(WEAPONS) as WeaponId[]).map((id) => ({ kind: 'weapon', id }))
          : this.tab === 'paint' ? PAINTS.map((pt) => ({ kind: 'paint', id: pt.id })) : [];
    if (this.tab === 'upgrades') {
      list.innerHTML = UPGRADES.map((u) => {
        const lv = p.loadout.upgrades[u.id];
        const cost = upgradeCost(lv);
        const maxed = lv >= UPGRADE_MAX;
        const pips = Array.from({ length: UPGRADE_MAX }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('');
        return `<div class="item"><h5>${esc(upgradeName(u.id))}</h5><span class="state">${esc(t('garage.upgradeLevel', { level: lv, max: UPGRADE_MAX }))}</span><p>${esc(t('garage.upgradeDesc', { effect: upgradeEffect(u.id) }))}</p><div class="upg-pips">${pips}</div><div class="act">${maxed ? `<span class="state">${esc(t('garage.maxed'))}</span>` : `<button type="button" class="btn${p.credits >= cost ? ' primary' : ''}" data-upgrade="${u.id}" ${p.credits >= cost ? '' : 'disabled'}>${esc(t('garage.upgradeButton', { cost: num(cost) }))}</button>`}</div></div>`;
      }).join('');
      list.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-upgrade]');
        if (!b) return;
        if (buyUpgrade(p, b.dataset.upgrade as keyof Loadout['upgrades'])) {
          this.cb.sound('confirm');
          this.cb.profileChanged();
        } else this.cb.sound('deny');
        this.renderGarage();
      };
      this.renderStats(this.previewLoadout());
      this.cb.preview(this.previewLoadout());
      return;
    }
    const equipped = (it: ShopItem) => (it.kind === 'hull' ? p.loadout.hull === it.id : it.kind === 'weapon' ? p.loadout.weapon === it.id : p.loadout.paint === it.id);
    list.innerHTML = items.map((it, i) => {
      const info = itemInfo(it);
      const own = owns(p, it);
      const check = canBuy(p, it);
      const sel = this.selected ? this.selected.kind === it.kind && this.selected.id === it.id : equipped(it);
      let state = '';
      if (equipped(it)) state = `<span class="state">${esc(t('garage.equipped'))}</span>`;
      else if (own) state = `<span class="state">${esc(t('garage.owned'))}</span>`;
      else if (check === 'level') state = `<span class="state lock">${esc(t('garage.locked', { level: info.level }))}</span>`;
      else state = `<span class="state">◆ ${num(info.cost)}</span>`;
      let desc = '', role = '', title = '';
      if (it.kind === 'hull') { const h = HULLS[it.id]; title = esc(hullName(it.id)); desc = `${hullBlurb(it.id)} ${t('garage.abilityLine', { ability: abilityName(h.ability) })}`; role = hullRole(it.id); }
      if (it.kind === 'weapon') { title = esc(weaponName(it.id)); desc = weaponBlurb(it.id); role = weaponRole(it.id); }
      if (it.kind === 'paint') {
        const pt = PAINTS.find((x) => x.id === it.id)!;
        title = `<span class="swatch" style="background:linear-gradient(135deg,#${pt.body.toString(16).padStart(6, '0')} 55%,#${pt.accent.toString(16).padStart(6, '0')} 55%)"></span>${esc(paintName(pt.id))}`;
        desc = t('garage.paintDesc');
      }
      let act = '';
      if (sel && !equipped(it)) {
        if (own) act = `<div class="act"><button type="button" class="btn primary" data-equip="${i}">${esc(t('garage.equip'))}</button></div>`;
        else if (check === 'ok') act = `<div class="act"><button type="button" class="btn primary" data-buy="${i}">${esc(t('garage.buy', { cost: num(info.cost) }))}</button></div>`;
        else if (check === 'credits') act = `<div class="act"><button type="button" class="btn" disabled>${esc(t('garage.needMore', { amount: num(info.cost - p.credits) }))}</button></div>`;
        else act = `<div class="act"><button type="button" class="btn" disabled>${esc(t('garage.reachLevel', { level: info.level }))}</button></div>`;
      }
      return `<div class="item${sel ? ' selected' : ''}${!own && check === 'level' ? ' locked' : ''}" data-idx="${i}"><div><h5>${title}</h5>${role ? `<span class="role">${esc(role)}</span>` : ''}</div>${state}<p>${esc(desc)}</p>${act}</div>`;
    }).join('');
    list.onclick = (e) => {
      const t = e.target as HTMLElement;
      const eq = t.closest<HTMLElement>('[data-equip]');
      const by = t.closest<HTMLElement>('[data-buy]');
      if (eq || by) {
        const it = items[Number((eq ?? by)!.dataset.equip ?? (eq ?? by)!.dataset.buy)];
        if (by) {
          if (buy(p, it) !== 'ok') { this.cb.sound('deny'); return; }
        }
        if (it.kind === 'hull') p.loadout.hull = it.id;
        if (it.kind === 'weapon') p.loadout.weapon = it.id;
        if (it.kind === 'paint') p.loadout.paint = it.id;
        this.cb.sound('confirm');
        this.selected = null;
        this.cb.profileChanged();
        this.renderGarage();
        return;
      }
      const row = t.closest<HTMLElement>('[data-idx]');
      if (!row) return;
      this.cb.sound('click');
      this.selected = items[Number(row.dataset.idx)];
      this.renderGarage();
    };
    const pl = this.previewLoadout();
    this.renderStats(pl);
    this.cb.preview(pl);
  }

  private renderStats(l: Loadout): void {
    const h = HULLS[l.hull], w = WEAPONS[l.weapon];
    const up = l.upgrades;
    const dmgMult = 1 + 0.06 * up.damage;
    const rl = 1 - 0.06 * up.reload;
    const hp = h.health, armor = h.armor + 7 * up.armor, speed = h.maxSpeed * (1 + 0.04 * up.speed);
    const perShot = (w.damage + w.splashDamage) * dmgMult;
    const rate = 1 / (w.cooldown * rl + w.charge);
    const sustained = w.magazine > 0 ? (w.magazine * perShot) / (w.magazine * w.cooldown * rl + w.reloadTime * rl) : w.heatPerShot > 0 ? perShot * Math.min(rate, w.coolRate / w.heatPerShot + 2) : perShot * rate;
    const range = w.speed * w.lifetime;
    const row = (label: string, v: number, max: number, text: string) => `<div class="stat"><span>${esc(label)}</span><i><b style="width:${Math.min(1, v / max) * 100}%"></b></i><em>${esc(text)}</em></div>`;
    const ab = ABILITIES[h.ability];
    $('garageStats').innerHTML = `
      <h4>${esc(hullName(l.hull))} · ${esc(weaponName(l.weapon))}</h4>
      ${row(t('stats.hull'), hp, 370, num(hp))}
      ${row(t('stats.armor'), armor, 80, num(armor))}
      ${row(t('stats.topSpeed'), speed, 20, t('units.kmh', { value: num(speed * 3.6) }))}
      ${row(t('stats.turning'), h.turnRate, 2.4, t('units.degPerSec', { value: num((h.turnRate * 180) / Math.PI) }))}
      ${row(t('stats.damagePerShot'), perShot, 90, num(perShot))}
      ${row(t('stats.fireRate'), rate, 12, t('units.perSec', { value: num(rate, 1) }))}
      ${row(t('stats.sustained'), sustained, 80, t('units.dps', { value: num(sustained) }))}
      ${row(t('stats.range'), range, 280, t('units.meters', { value: num(range) }))}
      ${row(t('stats.turret'), w.turretSpeed, 3, t('units.degPerSec', { value: num((w.turretSpeed * 180) / Math.PI) }))}
      <div class="ability"><b>${esc(abilityName(ab.id))}</b> — ${esc(abilityBlurb(ab.id))} ${esc(t('stats.abilityRecharge', { seconds: ab.chargeTime }))}</div>`;
  }

  // ------------------------------------------------------------ settings

  private bindSettings(): void {
    const s = this.settings;
    const range = (id: string, out: string, key: keyof Settings, fmt: (v: number) => string) => {
      const el = $(id) as HTMLInputElement;
      el.addEventListener('input', () => {
        (s[key] as number) = Number(el.value);
        $(out).textContent = fmt(Number(el.value));
        this.cb.settingsChanged(s);
      });
    };
    const pct = (v: number) => formatPercent(Math.round(v * 100) / 100);
    range('sMaster', 'oMaster', 'masterVolume', pct);
    range('sSfx', 'oSfx', 'sfxVolume', pct);
    range('sMusic', 'oMusic', 'musicVolume', pct);
    range('sSens', 'oSens', 'sensitivity', (v) => num(v, 2));
    range('sFov', 'oFov', 'fov', (v) => t('units.degrees', { value: v }));
    range('sSmooth', 'oSmooth', 'smoothing', pct);
    range('sDist', 'oDist', 'cameraDistance', (v) => t('units.meters', { value: num(v, v % 1 ? 1 : 0) }));
    const toggle = (id: string, key: keyof Settings) => {
      const el = $(id) as HTMLInputElement;
      el.addEventListener('change', () => {
        (s[key] as boolean) = el.checked;
        this.cb.settingsChanged(s);
      });
    };
    toggle('sMute', 'muted');
    toggle('sInvert', 'invertY');
    toggle('sShake', 'shake');
    toggle('sFps', 'showFps');
    $('segQuality').addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-quality]');
      if (!b) return;
      this.cb.sound('click');
      s.quality = b.dataset.quality as Settings['quality'];
      this.syncSettings();
      this.cb.settingsChanged(s);
    });
  }

  syncSettings(): void {
    const s = this.settings;
    const set = (id: string, v: number | boolean) => {
      const el = $(id) as HTMLInputElement;
      if (typeof v === 'boolean') el.checked = v;
      else el.value = String(v);
      el.dispatchEvent(new Event(typeof v === 'boolean' ? 'sync' : 'input'));
    };
    set('sMaster', s.masterVolume);
    set('sSfx', s.sfxVolume);
    set('sMusic', s.musicVolume);
    set('sSens', s.sensitivity);
    set('sFov', s.fov);
    set('sSmooth', s.smoothing);
    set('sDist', s.cameraDistance);
    set('sMute', s.muted);
    set('sInvert', s.invertY);
    set('sShake', s.shake);
    set('sFps', s.showFps);
    document.querySelectorAll<HTMLElement>('#segQuality [data-quality]').forEach((b) => b.classList.toggle('active', b.dataset.quality === s.quality));
    $('qualityNote').textContent = t(s.quality === 'low' ? 'settings.qualityNote.low' : s.quality === 'medium' ? 'settings.qualityNote.medium' : 'settings.qualityNote.high');
  }

  // ------------------------------------------------------------ pause / end

  setPauseInfo(mode: ModeId, arena: ArenaId, difficulty: DifficultyId): void {
    this.pauseInfo = { mode, arena, difficulty };
    $('pauseInfo').textContent = matchLine(mode, arena, difficulty);
  }

  showEnd(w: World, summary: MatchSummary, rewards: Rewards): void {
    this.lastEnd = { w, summary, rewards };
    this.renderEnd(w, summary, rewards);
    this.refreshProfile();
    this.show('end');
  }

  private renderEnd(w: World, summary: MatchSummary, rewards: Rewards): void {
    const title = $('endTitle');
    title.textContent = t(summary.result === 'win' ? 'results.victory' : summary.result === 'loss' ? 'results.defeat' : 'results.draw');
    title.className = `result ${summary.result}`;
    $('endKicker').textContent = matchLine(w.mode, w.arena.id as ArenaId, w.config.difficulty);
    const teams = MODES[w.mode].teams;
    if (teams) $('endScore').innerHTML = `<span class="blue">${esc(t('results.ridersScore', { score: w.score.blue }))}</span> — <span class="magenta">${esc(t('results.outlawsScore', { score: w.score.magenta }))}</span>`;
    else {
      const rank = w.ranking().findIndex((tk) => tk === w.player) + 1;
      $('endScore').textContent = t('results.placed', { rank, total: w.tanks.length });
    }
    $('endBoard').innerHTML = scoreboardHtml(w);
    const lv = rewards.levelsGained > 0 ? `<div class="lvup">${esc(t('results.levelUp', { level: rewards.newLevel }))}</div>` : '';
    const un = rewards.unlockedItems.length ? `<h4 style="margin-top:12px">${esc(t('results.nowAvailable'))}</h4><ul>${rewards.unlockedItems.map((u) => `<li>${esc(u.kind === 'hull' ? hullName(u.id) : u.kind === 'weapon' ? weaponName(u.id) : paintName(u.id))}</li>`).join('')}</ul>` : '';
    $('endRewards').innerHTML = `
      <h4>${esc(t('results.rewards'))}</h4>
      <div class="rw"><span>${esc(t('results.kda'))}</span><span>${num(summary.kills)} / ${num(summary.deaths)} / ${num(summary.assists)}</span></div>
      <div class="rw"><span>${esc(t('results.damageDealt'))}</span><span>${num(Math.round(summary.damage))}</span></div>
      <div class="rw"><span>${esc(t('results.bestStreak'))}</span><span>${num(summary.bestStreak)}</span></div>
      <div class="rw"><span>${esc(t('results.experience'))}</span><strong>${esc(t('results.xpGain', { xp: rewards.xp }))}</strong></div>
      <div class="rw"><span>${esc(t('results.credits'))}</span><strong>${esc(t('results.creditsGain', { credits: num(rewards.credits) }))}</strong></div>
      ${lv}${un}`;
  }
}
