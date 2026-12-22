import { ARENA_IDS } from '../arenas/types.ts';
import type { ArenaId } from '../arenas/types.ts';
import type { AiLevel } from '../combat/ai.ts';
import type { DummyMode, Match, MatchConfig, MatchEvents, MatchResult, Mode } from '../combat/match.ts';
import { el } from '../core/util.ts';
import { ROSTER } from '../fighters/roster.ts';
import { FIGHTER_IDS } from '../fighters/types.ts';
import type { FighterId } from '../fighters/types.ts';
import { scoreOf } from '../game/game.ts';
import type { Game, GameHooks } from '../game/game.ts';
import type { MenuCmd } from '../game/input.ts';
import { formatNumber, mountLanguageSwitcher, onLangChange, t } from '../i18n.ts';
import type { Quality } from '../render/renderer.ts';
import { Hud } from './hud.ts';

const name = (id: FighterId): string => t(`fighters.${id}.name`);
const KEYS_P1: Array<[string, string]> = [['W A S D', 'moves.move'], ['J', 'moves.light'], ['K', 'moves.heavy'], ['→ K', 'moves.fheavy'], ['← K', 'moves.bheavy'], ['L', 'moves.special'], ['→ L', 'moves.fspecial'], ['I', 'moves.grab'], ['Shift', 'moves.block'], ['Space', 'moves.dodge'], ['U', 'moves.ult'], ['U / L', 'moves.finisher']];
const KEYS_P2 = ['↑ ← ↓ →', '1 · ,', '2 · .', '→ 2', '← 2', '3 · /', '→ 3', '4 · M', '5 · Shift', '0 · N', '6 · \'', '6 / 3'];

/** Every screen outside the fight itself, plus the pause sheet. Rebuilt in place on language change. */
export class Ui implements GameHooks {
  private screen = el('div', 'screen');
  private overlay = el('div', 'overlay');
  private hudHost = el('div', 'hud-host');
  private fade = el('div', 'fade');
  private hud: Hud | null = null;
  private current: () => void = () => undefined;
  private unsubSwitcher: (() => void) | null = null;

  constructor(root: HTMLElement, private game: Game) {
    root.append(this.hudHost, this.screen, this.overlay, this.fade);
    game.hooks = this;
    game.input.onMenu((cmd) => this.nav(cmd));
    onLangChange(() => { if (!this.game.match) this.current(); });
  }

  // ───────────────────────── plumbing ─────────────────────────

  private sfx(n: 'uiMove' | 'uiSelect' | 'uiBack' | 'uiLock'): void { this.game.audio.sfx(n); }

  private show(build: () => HTMLElement[], cls = ''): void {
    this.current = () => this.show(build, cls);
    this.unsubSwitcher?.(); this.unsubSwitcher = null;
    this.screen.className = `screen show ${cls}`;
    this.screen.replaceChildren(...build());
    requestAnimationFrame(() => (this.screen.querySelector<HTMLElement>('[data-nav].first') ?? this.screen.querySelector<HTMLElement>('[data-nav]:not(:disabled)'))?.focus());
  }

  /** Fades through black while `work` swaps the scene. */
  private through(work: () => void): void {
    this.fade.classList.add('on');
    window.setTimeout(() => { work(); window.setTimeout(() => this.fade.classList.remove('on'), 120); }, 260);
  }

  private btn(label: string, onClick: () => void, cls = '', sub?: string): HTMLButtonElement {
    const b = el('button', `btn ${cls}`);
    b.dataset.nav = '';
    b.append(el('span', 'btn-label', label));
    if (sub) b.append(el('span', 'btn-sub', sub));
    b.addEventListener('click', () => { this.sfx(cls.includes('back') ? 'uiBack' : 'uiSelect'); onClick(); });
    b.addEventListener('focus', () => this.sfx('uiMove'));
    b.addEventListener('pointerenter', () => { if (document.activeElement !== b) b.focus(); });
    return b;
  }

  private back(onClick: () => void): HTMLButtonElement { const b = this.btn(t('select.back'), onClick, 'ghost back'); b.dataset.back = ''; return b; }

  /** Arrow keys / stick move focus to the nearest control in that direction. */
  private nav(cmd: MenuCmd): void {
    const m = this.game.match;
    if (cmd === 'pause' && m && (m.phase === 'fight' || m.phase === 'ready' || m.phase === 'finishWindow' || m.paused)) { this.togglePause(); return; }
    if (m && !m.paused && m.phase !== 'done') return;
    const layer = this.overlay.classList.contains('show') ? this.overlay : this.screen;
    const items = [...layer.querySelectorAll<HTMLElement>('[data-nav]:not(:disabled)')];
    if (!items.length) return;
    const cur = document.activeElement as HTMLElement | null;
    if (cmd === 'back' || cmd === 'pause') { layer.querySelector<HTMLElement>('[data-back]')?.click(); return; }
    if (cmd === 'ok') { if (cur && items.includes(cur)) cur.click(); return; }
    if (!cur || !items.includes(cur)) { items[0]!.focus(); return; }
    if (cur.tagName === 'INPUT' && (cmd === 'left' || cmd === 'right')) return;
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best: HTMLElement | null = null, score = Infinity;
    for (const it of items) {
      if (it === cur) continue;
      const r = it.getBoundingClientRect(), dx = r.left + r.width / 2 - ax, dy = r.top + r.height / 2 - ay;
      const along = cmd === 'left' ? -dx : cmd === 'right' ? dx : cmd === 'up' ? -dy : dy;
      const across = cmd === 'left' || cmd === 'right' ? Math.abs(dy) : Math.abs(dx);
      if (along < 4) continue;
      const s = along + across * 2.5;
      if (s < score) { score = s; best = it; }
    }
    best?.focus();
  }

  // ───────────────────────── title and menu ─────────────────────────

  title(): void {
    this.show(() => {
      const logo = this.logo();
      const press = el('div', 'press', t('title.press'));
      const off = this.game.input.onAny(() => { off(); this.game.audio.unlock(); this.game.audio.music('menu'); this.sfx('uiLock'); this.menu(); });
      return [logo, press, el('p', 'disclaimer', t('title.disclaimer'))];
    }, 'title');
  }

  private logo(): HTMLElement {
    const logo = el('div', 'logo');
    logo.append(el('span', 'logo-top', 'BRIMSTONE'), el('span', 'logo-bottom', 'CAUCUS'), el('span', 'logo-tag', t('title.tagline')));
    return logo;
  }

  menu(): void {
    this.game.showcase.setMode('wide'); this.game.showcase.setFighter(null);
    this.show(() => {
      const s = this.game.save, list = el('nav', 'menu-list');
      const first = this.btn(t('menu.arcade'), () => this.pick('arcade'), 'big first', t('menu.arcadeSub'));
      list.append(first,
        this.btn(t('menu.vsai'), () => this.pick('vsai'), 'big', t('menu.vsaiSub')),
        this.btn(t('menu.versus'), () => this.pick('versus'), 'big', t('menu.versusSub')),
        this.btn(t('menu.training'), () => this.pick('training'), 'big', t('menu.trainingSub')),
        this.btn(t('menu.how'), () => this.controls(() => this.menu())),
        this.btn(t('menu.settings'), () => this.settings(() => this.menu())));
      const foot = el('div', 'menu-foot');
      const hub = el('a', 'hub-link', t('common:nav.arcadeShort')); hub.href = '../../'; hub.setAttribute('aria-label', t('common:nav.backToArcade'));
      foot.append(hub, el('span', '', t('menu.record', { wins: formatNumber(s.wins), matches: formatNumber(s.matches), finishers: formatNumber(s.finishers) })));
      return [this.logo(), list, foot];
    }, 'menu');
  }

  // ───────────────────────── selection ─────────────────────────

  private pick(mode: Mode): void {
    const g = this.game;
    g.showcase.setMode('portrait'); g.audio.music('select');
    this.fighterGrid('select.p1', (p1) => {
      if (mode === 'arcade') { g.startArcade(p1, Math.min(g.save.difficulty, g.maxDifficulty) as AiLevel); this.ladder(); return; }
      this.fighterGrid(mode === 'versus' ? 'select.p2' : 'select.opponent', (p2) => {
        this.arenaGrid((arena) => this.launch(g.quickConfig(mode, p1, p2, arena)), () => this.pick(mode), mode === 'vsai');
      }, () => this.pick(mode));
    }, () => { g.audio.music('menu'); this.menu(); });
  }

  private fighterGrid(titleKey: string, onPick: (id: FighterId) => void, onBack: () => void): void {
    const g = this.game;
    this.show(() => {
      const info = el('aside', 'info');
      const preview = (id: FighterId): void => {
        const open = g.unlocked(id), d = ROSTER[id];
        g.showcase.setFighter(open ? id : null);
        info.style.setProperty('--sig', `#${d.color.toString(16).padStart(6, '0')}`);
        if (!open) { info.replaceChildren(el('div', 'info-title', t('select.locked')), el('h2', 'info-name', '???'), el('p', 'info-bio', t('select.lockedHint'))); return; }
        const stats = el('div', 'stats');
        for (const k of ['power', 'speed', 'reach', 'guile'] as const) {
          const row = el('div', 'stat'), bar = el('div', 'stat-bar');
          for (let i = 0; i < 5; i++) bar.append(el('i', i < d.stats[k] ? 'on' : ''));
          row.append(el('span', '', t(`select.${k}`)), bar); stats.append(row);
        }
        const moves = el('dl', 'info-moves');
        const pair = (k: string, v: string): void => { moves.append(el('dt', '', k), el('dd', '', v)); };
        pair(t('select.special'), `${t(`fighters.${id}.sp1`)} · ${t(`fighters.${id}.sp2`)}`);
        pair(t('select.ultimate'), t(`fighters.${id}.ult`));
        pair(t('select.finisher'), t(`fighters.${id}.finisher`));
        info.replaceChildren(el('div', 'info-title', t(`fighters.${id}.title`)), el('h2', 'info-name', name(id)), el('p', 'info-style', t(`fighters.${id}.style`)), el('p', 'info-bio', t(`fighters.${id}.bio`)), stats, moves);
      };
      const grid = el('div', 'grid');
      FIGHTER_IDS.forEach((id, i) => {
        const open = g.unlocked(id);
        const b = el('button', `tile ${open ? '' : 'locked'} ${i === 0 ? 'first' : ''}`);
        b.dataset.nav = '';
        const img = el('img'); img.src = g.portraits[id]; img.alt = '';
        b.append(img, el('span', 'tile-name', open ? name(id) : t('select.locked')));
        b.addEventListener('focus', () => { this.sfx('uiMove'); preview(id); });
        b.addEventListener('pointerenter', () => b.focus());
        b.addEventListener('click', () => { if (!open) { this.sfx('uiBack'); return; } this.sfx('uiLock'); g.showcase.setFighter(id, 'victory'); window.setTimeout(() => onPick(id), 420); });
        grid.append(b);
      });
      const left = el('div', 'select-left');
      left.append(el('h1', 'screen-title', t(titleKey)), grid, this.back(onBack));
      return [left, info];
    }, 'select');
  }

  private arenaGrid(onPick: (id: ArenaId) => void, onBack: () => void, difficulty: boolean): void {
    const g = this.game;
    g.showcase.setFighter(null); g.showcase.setMode('wide');
    this.show(() => {
      const list = el('div', 'arena-list');
      ARENA_IDS.forEach((id, i) => {
        const b = this.btn(t(`arenas.${id}.name`), () => onPick(id), `big arena ${i === 0 ? 'first' : ''}`, t(`arenas.${id}.blurb`));
        let timer = 0;
        b.addEventListener('focus', () => { window.clearTimeout(timer); timer = window.setTimeout(() => g.showcase.setArena(id), 140); });
        b.addEventListener('blur', () => window.clearTimeout(timer));
        list.append(b);
      });
      const left = el('div', 'select-left');
      left.append(el('h1', 'screen-title', t('select.arena')), list);
      if (difficulty) left.append(this.difficultyRow());
      left.append(this.back(onBack));
      return [left];
    }, 'select arenas');
  }

  private difficultyRow(): HTMLElement {
    const g = this.game, row = el('div', 'seg');
    row.append(el('span', 'seg-label', t('select.difficulty')));
    for (const lv of [0, 1, 2, 3] as AiLevel[]) {
      const b = this.btn(t(`difficulty.${lv}`), () => { g.save.difficulty = lv; g.persist(); if (g.arcade) g.arcade.level = lv; row.querySelectorAll('.btn').forEach((x) => x.classList.remove('on')); b.classList.add('on'); }, `chip ${g.save.difficulty === lv ? 'on' : ''}`);
      b.disabled = lv > g.maxDifficulty;
      row.append(b);
    }
    return row;
  }

  private ladder(): void {
    const g = this.game, a = g.arcade!;
    g.showcase.setMode('portrait');
    this.show(() => {
      const next = a.order[a.stage]!;
      g.showcase.setFighter(next);
      const rungs = el('ol', 'ladder');
      a.order.forEach((id, i) => {
        const li = el('li', i < a.stage ? 'done' : i === a.stage ? 'now' : '');
        const img = el('img'); img.src = g.portraits[id]; img.alt = '';
        li.append(img, el('span', '', i > a.stage && id === 'hollis' && !g.save.cleared ? '???' : name(id)));
        rungs.append(li);
      });
      const left = el('div', 'select-left');
      left.append(el('h1', 'screen-title', t('arcade.title')), el('p', 'ladder-stage', t('arcade.stage', { n: a.stage + 1, total: a.order.length })), rungs,
        el('p', 'ladder-score', `${t('results.score')}: ${formatNumber(a.score)}`));
      if (a.stage === 0) left.append(this.difficultyRow());
      const go = this.btn(t('arcade.begin'), () => this.launch(g.arcadeConfig()), 'big first', t('arcade.next', { name: name(next) }));
      left.append(go, this.back(() => { g.arcade = null; g.audio.music('menu'); this.menu(); }));
      const info = el('aside', 'info');
      info.append(el('div', 'info-title', t(`fighters.${next}.title`)), el('h2', 'info-name', name(next)), el('p', 'info-bio', `“${t(`fighters.${next}.intro`)}”`), el('p', 'info-style', t(`arenas.${g.arcadeConfig().arena}.name`)));
      return [left, info];
    }, 'select');
  }

  /** The versus card, then the match. */
  private launch(cfg: MatchConfig): void {
    const g = this.game;
    this.sfx('uiLock');
    this.show(() => {
      const card = el('div', 'versus');
      for (const [i, id] of [cfg.p1, cfg.p2].entries()) {
        const side = el('div', `versus-side p${i + 1}`), img = el('img'); img.src = g.portraits[id]; img.alt = '';
        side.append(img, el('div', 'versus-title', t(`fighters.${id}.title`)), el('div', 'versus-name', name(id)));
        card.append(side);
        if (i === 0) card.append(el('div', 'versus-vs', t('hud.versus')));
      }
      return [card, el('div', 'versus-arena', t(`arenas.${cfg.arena}.name`))];
    }, 'vs');
    g.audio.sfx('stinger');
    window.setTimeout(() => this.through(() => { this.screen.className = 'screen'; this.screen.replaceChildren(); g.startMatch(cfg); }), 1500);
  }

  // ───────────────────────── match hooks ─────────────────────────

  matchStarted(match: Match): MatchEvents {
    this.hud = new Hud(match, this.game.input, () => undefined);
    this.hudHost.replaceChildren(this.hud.root);
    const off = this.game.input.onAny(() => { if (match.phase === 'intro' && match.phaseTick > 20) match.skip(); if (match.phase !== 'intro') off(); });
    return this.hud;
  }

  matchEnded(result: MatchResult, cfg: MatchConfig): void {
    window.setTimeout(() => this.results(result, cfg), result.finisher ? 300 : 100);
  }

  frame(dt: number): void { if (this.game.match && this.hud) this.hud.update(dt); }

  private closeMatch(then: () => void): void {
    this.through(() => { this.overlay.className = 'overlay'; this.hudHost.replaceChildren(); this.hud = null; this.game.toMenuScene(); then(); });
  }

  private results(r: MatchResult, cfg: MatchConfig): void {
    const g = this.game, a = cfg.mode === 'arcade' ? g.arcade : null;
    const won = r.winner === 0, winnerId = r.winner === 0 ? cfg.p1 : cfg.p2;
    let gained = 0;
    if (a && won) { gained = scoreOf(r, cfg.aiLevel); a.score += gained; a.stage++; }
    this.show(() => {
      const panel = el('div', 'panel');
      const head = cfg.p2Human ? t('results.winner', { name: name(winnerId) }) : won ? t('results.win') : t('results.lose');
      panel.append(el('h1', `panel-title ${won || cfg.p2Human ? 'win' : 'lose'}`, head), el('p', 'panel-quote', `“${t(`fighters.${winnerId}.win`)}”`));
      const table = el('table', 'stats-table');
      const row = (label: string, x: string, y: string): void => { const tr = el('tr'); tr.append(el('td', '', x), el('th', '', label), el('td', '', y)); table.append(tr); };
      const [s1, s2] = r.stats, pct = (h: number, n: number): string => formatNumber(n ? h / n : 0, { style: 'percent', maximumFractionDigits: 0 });
      const head2 = el('tr'); head2.append(el('td', 'who', name(cfg.p1)), el('th', '', `${r.rounds[0]} – ${r.rounds[1]}`), el('td', 'who', name(cfg.p2))); table.append(head2);
      row(t('results.damage'), formatNumber(Math.round(s1.damage)), formatNumber(Math.round(s2.damage)));
      row(t('results.hits'), formatNumber(s1.hits), formatNumber(s2.hits));
      row(t('results.accuracy'), pct(Math.min(s1.hits, s1.attempts), s1.attempts), pct(Math.min(s2.hits, s2.attempts), s2.attempts));
      row(t('results.maxCombo'), formatNumber(s1.maxCombo), formatNumber(s2.maxCombo));
      row(t('results.parries'), formatNumber(s1.parries), formatNumber(s2.parries));
      panel.append(table);
      const badges = el('div', 'badges');
      badges.append(el('span', '', `${t('results.time')}: ${formatNumber(Math.round(r.seconds))}″`));
      if (r.perfect) badges.append(el('span', 'gold', t('results.perfect')));
      if (r.finisher) badges.append(el('span', 'gold', `${t('results.finisher')}: ${t(`fighters.${winnerId}.finisher`)}`));
      if (a && won) badges.append(el('span', 'gold', `${t('results.score')}: +${formatNumber(gained)}`));
      panel.append(badges);
      const row2 = el('div', 'panel-actions');
      if (a) {
        if (won) row2.append(this.btn(t('results.next'), () => this.closeMatch(() => (a.stage >= a.order.length ? this.ending() : (g.audio.music('select'), this.ladder()))), 'big first'));
        else row2.append(this.btn(t('results.retry'), () => { a.score = Math.max(0, a.score - 500); this.through(() => { this.screen.className = 'screen'; g.startMatch(g.arcadeConfig()); }); }, 'big first'));
      } else {
        row2.append(this.btn(t('results.rematch'), () => this.through(() => { this.screen.className = 'screen'; g.restart(); }), 'big first'),
          this.btn(t('results.select'), () => this.closeMatch(() => this.pick(cfg.mode))));
      }
      row2.append(this.btn(t('results.menu'), () => this.closeMatch(() => { g.arcade = null; this.menu(); }), 'ghost'));
      panel.append(row2);
      return [panel];
    }, 'results');
  }

  private ending(): void {
    const g = this.game, a = g.arcade!;
    const first = !g.save.cleared;
    const best = Math.max(g.save.best[a.player] ?? 0, a.score);
    g.save.best[a.player] = best; g.save.cleared = true; g.persist();
    g.showcase.setMode('portrait'); g.showcase.setFighter(a.player, 'victory'); g.showcase.setArena('chapel'); g.audio.music('victory');
    const rank = a.score > 38000 ? 4 : a.score > 30000 ? 3 : a.score > 22000 ? 2 : a.score > 14000 ? 1 : 0;
    this.show(() => {
      const left = el('div', 'select-left ending');
      left.append(el('h1', 'screen-title', t('arcade.cleared')), el('h2', 'info-name', name(a.player)), el('p', 'ending-text', t(`fighters.${a.player}.ending`)),
        el('p', 'ladder-score', `${t('arcade.total')}: ${formatNumber(a.score)} · ${t('arcade.best', { score: formatNumber(best) })}`),
        el('p', 'ending-rank', `${t('arcade.rank')}: ${t(`ranks.${rank}`)}`));
      if (first) left.append(el('p', 'unlock', t('arcade.unlockHollis')), el('p', 'unlock', t('arcade.unlockLandslide')));
      left.append(this.btn(t('results.menu'), () => { g.arcade = null; g.toMenuScene(); this.menu(); }, 'big first'));
      return [left];
    }, 'select');
  }

  // ───────────────────────── pause, settings, controls ─────────────────────────

  private togglePause(force?: boolean): void {
    const m = this.game.match;
    if (!m) return;
    const on = force ?? !m.paused;
    m.paused = on;
    this.overlay.className = on ? 'overlay show' : 'overlay';
    if (!on) { this.overlay.replaceChildren(); return; }
    this.sfx('uiBack');
    this.pauseSheet();
  }

  private pauseSheet(): void {
    const g = this.game, m = g.match!;
    const sheet = el('div', 'panel sheet');
    sheet.append(el('h1', 'panel-title', t('pause.title')));
    const resume = this.btn(t('pause.resume'), () => this.togglePause(false), 'big'); resume.dataset.back = '';
    sheet.append(resume);
    if (m.cfg.mode === 'training') {
      const row = el('div', 'seg'); row.append(el('span', 'seg-label', t('training.dummy')));
      for (const d of ['stand', 'block', 'cpu'] as DummyMode[]) {
        const b = this.btn(t(`training.${d}`), () => { m.dummy = d; row.querySelectorAll('.btn').forEach((x) => x.classList.remove('on')); b.classList.add('on'); }, `chip ${m.dummy === d ? 'on' : ''}`);
        row.append(b);
      }
      sheet.append(row);
    }
    sheet.append(this.btn(t('pause.moves'), () => { this.overlay.replaceChildren(this.movesSheet(() => this.pauseSheet())); this.focusOverlay(); }),
      this.btn(t('menu.settings'), () => { this.overlay.replaceChildren(this.settingsPanel(() => this.pauseSheet())); this.focusOverlay(); }),
      this.btn(t('pause.restart'), () => { this.togglePause(false); this.through(() => g.restart()); }),
      this.btn(t('pause.quit'), () => { m.paused = false; this.closeMatch(() => { g.arcade = null; this.menu(); }); }, 'ghost'));
    this.overlay.replaceChildren(sheet);
    this.focusOverlay();
  }

  private focusOverlay(): void { requestAnimationFrame(() => this.overlay.querySelector<HTMLElement>('[data-nav]')?.focus()); }

  private movesSheet(onBack: () => void): HTMLElement {
    const sheet = el('div', 'panel sheet wide'), two = this.game.match?.cfg.p2Human ?? true;
    sheet.append(el('h1', 'panel-title', t('moves.title')));
    const table = el('table', 'keys');
    const head = el('tr'); head.append(el('th', '', t('controls.p1')), el('th', '', two ? t('controls.p2') : ''), el('th')); table.append(head);
    KEYS_P1.forEach(([k, label], i) => { const tr = el('tr'); tr.append(this.kbd(k), two ? this.kbd(KEYS_P2[i]!) : el('td'), el('td', '', t(label))); table.append(tr); });
    sheet.append(table, el('p', 'hint', `${t('controls.pad')}: ${t('controls.padHint')}`), el('p', 'hint', t('controls.touchHint')), this.back(onBack));
    return sheet;
  }

  private kbd(keys: string): HTMLElement { const td = el('td'); keys.split(' ').forEach((k) => td.append(k === '·' || k === '/' ? el('span', 'sep', k) : el('kbd', '', k))); return td; }

  controls(onBack: () => void): void { this.show(() => [this.movesSheet(onBack)], 'center'); }
  settings(onBack: () => void): void { this.show(() => [this.settingsPanel(onBack)], 'center'); }

  private settingsPanel(onBack: () => void): HTMLElement {
    const g = this.game, s = g.save.settings, sheet = el('div', 'panel sheet');
    sheet.append(el('h1', 'panel-title', t('settings.title')));
    for (const k of ['master', 'music', 'sfx'] as const) {
      const row = el('label', 'slider'), input = el('input');
      input.type = 'range'; input.min = '0'; input.max = '1'; input.step = '0.05'; input.value = String(s[k]); input.dataset.nav = '';
      input.addEventListener('input', () => { s[k] = Number(input.value); g.applyVolumes(); g.persist(); if (k !== 'music') this.sfx('uiMove'); });
      row.append(el('span', '', t(`settings.${k}`)), input); sheet.append(row);
    }
    const q = el('div', 'seg'); q.append(el('span', 'seg-label', t('settings.quality')));
    for (const lv of ['low', 'medium', 'high'] as Quality[]) {
      const b = this.btn(t(`settings.quality_${lv}`), () => { g.setQuality(lv); q.querySelectorAll('.btn').forEach((x) => x.classList.remove('on')); b.classList.add('on'); }, `chip ${s.quality === lv ? 'on' : ''}`);
      q.append(b);
    }
    const lang = el('div', 'seg'); lang.append(el('span', 'seg-label', t('settings.language')));
    const host = el('div', 'lang-host'); lang.append(host);
    this.unsubSwitcher?.(); this.unsubSwitcher = mountLanguageSwitcher(host);
    sheet.append(q, lang, this.back(onBack));
    return sheet;
  }
}
