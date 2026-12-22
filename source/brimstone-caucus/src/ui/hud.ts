import type { Match, MatchEvents } from '../combat/match.ts';
import type { Action } from '../combat/types.ts';
import { el } from '../core/util.ts';
import type { FighterId } from '../fighters/types.ts';
import type { Input } from '../game/input.ts';
import { formatNumber, t } from '../i18n.ts';

const KEY_HINT = 'U';

/** The in-match interface: bars, clock, banners, cards and touch controls. */
export class Hud implements MatchEvents {
  readonly root = el('div', 'hud');
  private bars: HTMLElement[] = []; private ghosts: HTMLElement[] = []; private meters: HTMLElement[] = []; private pips: HTMLElement[][] = [[], []];
  private combos: HTMLElement[] = []; private callouts: HTMLElement[] = [];
  private clock = el('div', 'hud-clock');
  private banner = el('div', 'hud-banner');
  private card = el('div', 'hud-card');
  private ult = el('div', 'hud-ult');
  private fin = el('div', 'hud-fin');
  private prompt = el('div', 'hud-prompt');
  private skip = el('div', 'hud-skip');
  private ghostHp = [1, 1];
  private bannerLeft = 0;
  private comboLeft = [0, 0]; private calloutLeft = [0, 0];
  private ultLeft = 0;
  private lastClock = '';

  constructor(private match: Match, private input: Input, private onEnd: MatchEvents['end']) {
    const top = el('div', 'hud-top');
    for (const i of [0, 1] as const) {
      const f = match.fighters[i], side = el('div', `hud-side p${i + 1}`);
      const head = el('div', 'hud-head');
      const tag = i === 0 ? t('hud.p1') : match.cfg.p2Human ? t('hud.p2') : t('hud.cpu');
      head.append(el('span', 'hud-tag', tag), el('span', 'hud-name', t(`fighters.${f.def.id}.name`)));
      const bar = el('div', 'hud-bar'), ghost = el('div', 'hud-ghost'), fill = el('div', 'hud-fill');
      bar.append(ghost, fill);
      const under = el('div', 'hud-under'), meter = el('div', 'hud-meter'), mfill = el('div', 'hud-mfill');
      meter.append(mfill, el('i'), el('i'), el('i'));
      const pips = el('div', 'hud-pips');
      for (let r = 0; r < Math.min(3, match.cfg.rounds); r++) { const p = el('span', 'hud-pip'); pips.append(p); this.pips[i].push(p); }
      if (match.cfg.mode === 'training') pips.style.display = 'none';
      under.append(meter, pips);
      side.append(head, bar, under);
      side.style.setProperty('--sig', `#${f.def.color.toString(16).padStart(6, '0')}`);
      this.bars.push(fill); this.ghosts.push(ghost); this.meters.push(meter);
      if (i === 0) top.append(side, this.clock); else top.append(side);
      const combo = el('div', `hud-combo p${i + 1}`), call = el('div', `hud-callout p${i + 1}`);
      this.combos.push(combo); this.callouts.push(call);
      this.root.append(combo, call);
    }
    this.skip.textContent = t('hud.skip');
    this.root.append(top, this.banner, this.card, this.ult, this.fin, this.prompt, this.skip);
    if (match.cfg.mode === 'training') this.root.append(el('div', 'hud-training', t('training.hint')));
    if (window.matchMedia('(pointer: coarse)').matches) this.root.append(this.touch());
  }

  private name(v: string | number | undefined): string { return typeof v === 'string' && v.length < 8 ? t(`fighters.${v}.name`) : String(v ?? ''); }

  announce(key: string, params?: Record<string, string | number>, hold = 1.2): void {
    const p = params && 'name' in params ? { ...params, name: this.name(params.name) } : params;
    this.banner.textContent = t(key, p);
    this.banner.className = `hud-banner show k-${key.split('.')[1]}`;
    void this.banner.offsetWidth;
    this.banner.classList.add('in');
    this.bannerLeft = hold;
  }

  introCard(player: 0 | 1 | null): void {
    this.card.className = 'hud-card';
    this.skip.classList.toggle('show', player !== null);
    if (player === null) return;
    const id = this.match.fighters[player].def.id;
    this.card.replaceChildren(el('div', 'hud-card-title', t(`fighters.${id}.title`)), el('div', 'hud-card-name', t(`fighters.${id}.name`)), el('div', 'hud-card-quote', `“${t(`fighters.${id}.intro`)}”`));
    void this.card.offsetWidth;
    this.card.className = `hud-card show p${player + 1}`;
  }

  callout(player: 0 | 1, key: 'counter' | 'parry' | 'armor'): void {
    const c = this.callouts[player]!;
    c.textContent = t(`hud.${key}`); c.className = `hud-callout p${player + 1} show k-${key}`;
    this.calloutLeft[player] = 0.9;
  }

  combo(player: 0 | 1, hits: number, damage: number): void {
    const c = this.combos[player]!;
    c.replaceChildren(el('b', '', t('hud.hits', { count: hits })), el('span', '', t('hud.damage', { n: formatNumber(damage) })));
    c.className = `hud-combo p${player + 1}`; void c.offsetWidth; c.className = `hud-combo p${player + 1} show`;
    this.comboLeft[player] = 1.6;
  }

  ultimate(player: 0 | 1): void {
    const id = this.match.fighters[player].def.id;
    this.ult.replaceChildren(el('span', '', t(`fighters.${id}.name`)), el('b', '', t(`fighters.${id}.ult`)));
    this.ult.className = 'hud-ult'; void this.ult.offsetWidth; this.ult.className = `hud-ult show p${player + 1}`;
    this.ultLeft = 1.3;
  }

  finisherTitle(id: FighterId): void {
    this.fin.replaceChildren(el('span', '', t('select.finisher')), el('b', '', t(`fighters.${id}.finisher`)));
    this.fin.classList.add('show');
    this.root.classList.add('cinema');
  }

  end(result: Parameters<MatchEvents['end']>[0]): void { this.root.classList.add('over'); this.onEnd(result); }

  update(dt: number): void {
    const m = this.match;
    for (const i of [0, 1] as const) {
      const f = m.fighters[i], hp = Math.max(0, f.hp / f.maxHp);
      this.bars[i]!.style.transform = `scaleX(${hp})`;
      this.ghostHp[i] = Math.max(hp, this.ghostHp[i]! - dt * (f.comboTaken > 0 ? 0 : 0.45));
      this.ghosts[i]!.style.transform = `scaleX(${this.ghostHp[i]})`;
      (this.meters[i]!.firstElementChild as HTMLElement).style.transform = `scaleX(${f.meter / 100})`;
      this.meters[i]!.classList.toggle('full', f.meter >= 100);
      this.bars[i]!.classList.toggle('low', hp < 0.25);
      this.pips[i]!.forEach((p, r) => p.classList.toggle('on', r < m.wins[i]));
      if ((this.comboLeft[i]! -= dt) < 0) this.combos[i]!.classList.remove('show');
      if ((this.calloutLeft[i]! -= dt) < 0) this.callouts[i]!.classList.remove('show');
    }
    const clock = m.cfg.timer > 0 ? formatNumber(Math.max(0, Math.ceil(m.clock))) : '∞';
    if (clock !== this.lastClock) { this.clock.textContent = clock; this.lastClock = clock; this.clock.classList.toggle('low', m.cfg.timer > 0 && m.clock < 10); }
    if ((this.bannerLeft -= dt) < 0) this.banner.classList.remove('show', 'in');
    if ((this.ultLeft -= dt) < 0) this.ult.classList.remove('show');
    const human = m.finishBy === 0 || (m.finishBy === 1 && m.cfg.p2Human);
    const showPrompt = m.phase === 'finishWindow' && human;
    if (showPrompt !== this.prompt.classList.contains('show')) {
      this.prompt.classList.toggle('show', showPrompt);
      if (showPrompt) this.prompt.replaceChildren(el('kbd', '', KEY_HINT), el('span', '', t('hud.finishPrompt')));
    }
    const cine = m.phase === 'intro' || m.phase === 'finisher' || m.phase === 'victory';
    this.root.classList.toggle('cinema', cine);
  }

  private touch(): HTMLElement {
    const wrap = el('div', 'touch'), stick = el('div', 'touch-stick'), nub = el('div', 'touch-nub');
    stick.append(nub);
    const move = (e: PointerEvent): void => {
      const r = stick.getBoundingClientRect();
      let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
      this.input.touch.x = x; this.input.touch.y = -y;
      nub.style.transform = `translate(${x * 34}px, ${y * 34}px)`;
    };
    const stop = (): void => { this.input.touch.x = this.input.touch.y = 0; nub.style.transform = ''; };
    stick.addEventListener('pointerdown', (e) => { stick.setPointerCapture(e.pointerId); move(e); });
    stick.addEventListener('pointermove', (e) => { if (stick.hasPointerCapture(e.pointerId)) move(e); });
    stick.addEventListener('pointerup', stop); stick.addEventListener('pointercancel', stop);
    const pad = el('div', 'touch-pad');
    for (const a of ['light', 'heavy', 'special', 'grab', 'dodge', 'ult'] as Action[]) {
      const b = el('button', `touch-btn a-${a}`, t(`touch.${a}`));
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.press(0, a); });
      pad.append(b);
    }
    const block = el('button', 'touch-btn a-block', t('touch.block'));
    block.addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.touch.block = true; });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave'] as const) block.addEventListener(ev, () => { this.input.touch.block = false; });
    pad.append(block);
    wrap.append(stick, pad);
    return wrap;
  }
}
