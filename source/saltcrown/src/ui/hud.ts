/** The in-voyage instruments: compass, ship's condition, gunnery, sail handling, prompts and labels. */
import { formatNumber, t } from '../i18n.ts';
import type { Aim, Renderer } from '../render/renderer.ts';
import { boardable, gunsOn, reloadTime } from '../sim/combat.ts';
import { QUESTS } from '../sim/economy.ts';
import { digSite, portInReach } from '../sim/game.ts';
import { clamp, dist2d } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import { AMMO } from '../sim/types.ts';
import type { Ammo, Game } from '../sim/types.ts';
import { island } from '../sim/world.ts';
import { button, h, setText } from './dom.ts';

export interface HudState {
  ammo: Ammo;
  aim: Aim | null;
  locked: boolean;
  touch: boolean;
  fps: string;
}

/** Compass bearing in degrees: north is -z, east is +x. */
export const bearingOf = (heading: number): number => ((180 - (heading * 180) / Math.PI) % 360 + 360) % 360;

interface Meter { row: HTMLElement; fill: HTMLElement; value: HTMLElement; label: HTMLElement; key: string }

export class Hud {
  readonly root = h('div', 'hud');
  private readonly compass = h('canvas', 'compass');
  private readonly windText = h('div', 'wind-text');
  private readonly objective = h('div', 'panel objective');
  private readonly objTitle = h('strong');
  private readonly objBrief = h('p');
  private readonly objDist = h('small');
  private readonly purse = h('div', 'panel purse');
  private readonly meters: Meter[];
  private readonly alarms = h('div', 'alarms');
  private readonly shipName = h('strong');
  private readonly ammoButtons = new Map<Ammo, { el: HTMLButtonElement; count: HTMLElement; name: HTMLElement }>();
  private readonly guns: Record<'port' | 'starboard', { fill: HTMLElement; text: HTMLElement; box: HTMLElement }>;
  private readonly speed = h('div', 'speed');
  private readonly sailText = h('div');
  private readonly trimText = h('div', 'dim');
  private readonly helm = h('i');
  private readonly prompt = h('div', 'prompt');
  private readonly toasts = h('div', 'toasts');
  private readonly reticle = h('div', 'reticle');
  private readonly rangeText = h('span');
  private readonly labels = h('div', 'labels');
  private readonly labelPool: { el: HTMLElement; name: HTMLElement; bar: HTMLElement }[] = [];
  private readonly stats = h('div', 'stats');

  constructor(onAmmo: (a: Ammo) => void) {
    this.compass.width = 720;
    this.compass.height = 80;
    this.compass.setAttribute('role', 'img');
    this.objective.append(h('em'), this.objTitle, this.objBrief, this.objDist);
    this.meters = ['hud.hull', 'hud.sails', 'hud.rudder', 'hud.crew', 'hud.morale', 'hud.water'].map((key) => {
      const fill = h('i');
      const value = h('b');
      const label = h('span');
      return { key, fill, value, label, row: h('div', 'meter', label, h('div', 'bar', fill), value) };
    });
    const condition = h('div', 'panel condition', this.shipName, ...this.meters.map((m) => m.row), this.alarms);
    const ammoRow = h('div', 'ammo-row');
    AMMO.forEach((a, i) => {
      const count = h('b');
      const name = h('span');
      const el = button('', () => onAmmo(a), 'ammo');
      el.append(h('kbd', '', String(i + 1)), name, count);
      this.ammoButtons.set(a, { el, count, name });
      ammoRow.append(el);
    });
    const battery = (): { fill: HTMLElement; text: HTMLElement; box: HTMLElement } => {
      const fill = h('i');
      const text = h('span');
      return { fill, text, box: h('div', 'battery', h('div', 'bar', fill), text) };
    };
    this.guns = { port: battery(), starboard: battery() };
    const gunnery = h('div', 'gunnery', h('div', 'batteries', this.guns.port.box, this.guns.starboard.box), ammoRow);
    const sailing = h('div', 'panel sailing', this.speed, this.sailText, this.trimText, h('div', 'helm', this.helm));
    this.reticle.append(this.rangeText);
    this.root.append(
      h('div', 'top', this.compass, this.windText), this.objective, this.purse, condition, gunnery, sailing,
      this.labels, this.reticle, this.prompt, this.toasts, this.stats,
    );
  }

  toast(text: string, tone = ''): void {
    const el = h('div', `toast ${tone}`, text);
    this.toasts.append(el);
    while (this.toasts.children.length > 4) this.toasts.firstChild?.remove();
    setTimeout(() => el.remove(), 4600);
  }

  private drawCompass(g: Game): void {
    const c = this.compass.getContext('2d')!;
    const W = 720;
    c.clearRect(0, 0, W, 80);
    const here = bearingOf(g.player.heading);
    const perDeg = 4;
    const x = (deg: number): number | null => {
      const d = ((deg - here + 540) % 360) - 180;
      return Math.abs(d) > 88 ? null : W / 2 + d * perDeg;
    };
    c.textAlign = 'center';
    c.strokeStyle = 'rgba(233,218,178,.55)';
    c.fillStyle = '#e9dab2';
    for (let deg = 0; deg < 360; deg += 15) {
      const at = x(deg);
      if (at === null) continue;
      c.beginPath();
      c.moveTo(at, 34);
      c.lineTo(at, deg % 45 === 0 ? 48 : 41);
      c.stroke();
      if (deg % 45 === 0) {
        c.font = `${deg % 90 === 0 ? 24 : 17}px Rye, Georgia, serif`;
        c.fillText(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][deg / 45]!, at, 72);
      }
    }
    const mark = (heading: number, colour: string, glyph: string): void => {
      const at = x(bearingOf(heading));
      const px = at ?? (((bearingOf(heading) - here + 540) % 360) - 180 < 0 ? 12 : W - 12);
      c.fillStyle = colour;
      c.font = '26px Georgia, serif';
      c.fillText(glyph, px, 26);
    };
    const q = QUESTS[g.profile.quest.step];
    if (q?.islandId) {
      const isle = island(q.islandId);
      mark(Math.atan2(isle.x - g.player.x, isle.z - g.player.z), '#f0b449', '◆');
    }
    for (const m of g.profile.maps) mark(Math.atan2(m.x - g.player.x, m.z - g.player.z), '#e2604c', '✕');
    // The arrow shows where the wind blows toward.
    mark(g.weather.windHeading, '#9fd4e8', '➤');
    c.fillStyle = '#fff3d0';
    c.fillRect(W / 2 - 1.5, 30, 3, 22);
  }

  update(g: Game, s: HudState, r: Renderer): void {
    const p = g.player;
    const spec = SHIPS[p.cls];
    this.drawCompass(g);
    this.compass.setAttribute('aria-label', t('a11y.compass'));
    const windKn = Math.round(g.weather.windSpeed * 1.94);
    setText(this.windText, `${t('hud.wind')} ${t('hud.knots', { speed: formatNumber(windKn) })} · ${t(`weather.${g.weather.id}`)}`);

    const q = QUESTS[g.profile.quest.step];
    const id = q?.id ?? 'done';
    setText(this.objective.firstElementChild!, t('quest.heading'));
    setText(this.objTitle, t(`quest.${id}.title`));
    setText(this.objBrief, t(`quest.${id}.brief`));
    let dist = '';
    if (q?.islandId) {
      const isle = island(q.islandId);
      dist = `${t(`isle.${isle.id}`)} · ${t('hud.range', { range: formatNumber(Math.round(dist2d(p.x, p.z, isle.x, isle.z) / 10) * 10) })}`;
    }
    if (q && q.goal > 1) dist += ` · ${t('quest.count', { count: g.profile.quest.count, goal: q.goal })}`;
    setText(this.objDist, dist);

    const hours = Math.floor(g.hour);
    const mins = Math.floor((g.hour % 1) * 6) * 10;
    setText(this.purse, `${t('hud.gold')} ${formatNumber(g.profile.gold)} · ${t('hud.day', { day: g.profile.day })} · ${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`);

    setText(this.shipName, `${t(`ship.${p.cls}`)} · ${p.name}`);
    const values = [p.hp / p.maxHp, p.sails * (p.masts.reduce((a, b) => a + (b > 0 ? 1 : 0), 0) / p.masts.length), p.rudderHp, p.crew / spec.crew, g.profile.morale / 100, p.water];
    this.meters.forEach((m, i) => {
      const v = clamp(values[i]!, 0, 1);
      setText(m.label, t(m.key));
      m.fill.style.transform = `scaleX(${v.toFixed(3)})`;
      setText(m.value, i === 3 ? formatNumber(p.crew) : `${Math.round(v * 100)}%`);
      m.row.classList.toggle('bad', i === 5 ? v > 0.3 : v < 0.3);
      if (i === 5) m.row.hidden = v < 0.01;
    });
    const alarms = [p.fires.length ? t('hud.fire') : '', p.leaks > 0 ? t('hud.leak') : '', p.aground ? t('hud.aground') : ''].filter(Boolean).join(' · ');
    setText(this.alarms, alarms);

    for (const [a, b] of this.ammoButtons) {
      setText(b.name, t(`ammo.${a}`));
      setText(b.count, formatNumber(g.profile.ammo[a]));
      b.el.classList.toggle('on', a === s.ammo);
      b.el.setAttribute('aria-pressed', String(a === s.ammo));
      b.el.title = t(`ammoNote.${a}`);
    }
    for (const side of ['port', 'starboard'] as const) {
      const gun = this.guns[side];
      const left = p.reload[side];
      gun.fill.style.transform = `scaleX(${(1 - clamp(left / reloadTime(g, p), 0, 1)).toFixed(3)})`;
      setText(gun.text, `${t(`hud.${side}`)} ×${gunsOn(p)}${left <= 0 ? ` · ${t('hud.ready')}` : ''}`);
      gun.box.classList.toggle('aimed', !!s.aim && s.aim.bears && s.aim.side === side);
      gun.box.classList.toggle('ready', left <= 0);
    }

    const speed = Math.hypot(p.vx, p.vz) * 1.94;
    setText(this.speed, t('hud.knots', { speed: formatNumber(Math.round(speed * 10) / 10) }));
    const sailKey = ['hud.furled', 'hud.reefed', 'hud.battle', 'hud.full'][p.controls.sail]!;
    setText(this.sailText, p.controls.anchor ? t('hud.anchored') : t(sailKey));
    setText(this.trimText, `${p.controls.trim === null ? t('hud.autoTrim') : t('hud.handTrim')} · ${t('hud.trim', { percent: Math.round(p.trimEfficiency * 100) })}`);
    this.helm.style.insetInlineStart = 'auto';
    this.helm.style.left = `${50 + p.rudder * 46}%`;

    let prompt = '';
    const port = portInReach(g);
    const near = boardable(g);
    if (g.digging) prompt = t('prompt.digging', { percent: Math.round(g.digging.progress * 100) });
    else if (near && !g.boarding) prompt = t('prompt.board', { name: near.name });
    else if (port) prompt = t('prompt.dock', { place: t(`isle.${port}`) });
    else if (digSite(g) >= 0) prompt = t('prompt.dig');
    else if (g.loot.some((l) => dist2d(l.x, l.z, p.x, p.z) < 180)) prompt = t('prompt.loot');
    else if (s.aim && !s.aim.bears) prompt = t('hud.noBear');
    else if (!s.locked && !s.touch) prompt = t('hud.lockHint');
    if (s.touch) prompt = prompt.replace(/^[FB] — /, '');
    setText(this.prompt, prompt);

    const at = s.aim ? r.project(s.aim.x, s.aim.y, s.aim.z) : null;
    this.reticle.hidden = !at;
    if (at && s.aim) {
      this.reticle.style.transform = `translate(${at.x}px, ${at.y}px)`;
      this.reticle.classList.toggle('bears', s.aim.bears);
      this.reticle.classList.toggle('ready', s.aim.bears && p.reload[s.aim.side] <= 0);
      setText(this.rangeText, t('hud.range', { range: formatNumber(Math.round(s.aim.range)) }));
    }
    this.drawLabels(g, r);
    setText(this.stats, s.fps);
  }

  private drawLabels(g: Game, r: Renderer): void {
    const p = g.player;
    const tags: { x: number; y: number; z: number; name: string; frac: number; hostile: boolean }[] = [];
    for (const s of g.ships) {
      const d = dist2d(p.x, p.z, s.x, s.z);
      if (s === p || s.sinking > 0 || d > 900) continue;
      tags.push({ x: s.x, y: s.y + SHIPS[s.cls].masts[0]!.height + 9, z: s.z, name: `${s.name} · ${t(`faction.${s.faction}`)} · ${t('hud.range', { range: formatNumber(Math.round(d / 10) * 10) })}`, frac: s.hp / s.maxHp, hostile: s.ai.hostile });
    }
    for (const f of g.forts) {
      if (f.hp > 0 && dist2d(p.x, p.z, f.x, f.z) < 900) {
        tags.push({ x: f.x, y: f.y + 28, z: f.z, name: t(`isle.${f.id.slice(5)}`), frac: f.hp / f.maxHp, hostile: true });
      }
    }
    let n = 0;
    for (const tag of tags) {
      const at = r.project(tag.x, tag.y, tag.z);
      if (!at) continue;
      let label = this.labelPool[n];
      if (!label) {
        const name = h('span');
        const bar = h('i');
        label = { el: h('div', 'label', name, h('div', 'bar', bar)), name, bar };
        this.labelPool.push(label);
        this.labels.append(label.el);
      }
      label.el.hidden = false;
      label.el.style.transform = `translate(${at.x}px, ${at.y}px) translate(-50%, -100%)`;
      label.el.classList.toggle('hostile', tag.hostile);
      setText(label.name, tag.name);
      label.bar.style.transform = `scaleX(${clamp(tag.frac, 0, 1)})`;
      n++;
    }
    for (let i = n; i < this.labelPool.length; i++) this.labelPool[i]!.el.hidden = true;
  }
}
