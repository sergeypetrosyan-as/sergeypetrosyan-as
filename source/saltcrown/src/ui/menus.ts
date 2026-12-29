/** Every panel that pauses the voyage: title, pause, settings, help, port, log, chart and endings. */
import { formatNumber, mountLanguageSwitcher, t } from '../i18n.ts';
import type { Settings } from '../storage.ts';
import {
  MAX_UPGRADE, PRICES, buy, buyUpgrade, canBuyShip, cargoUsed, maxHpFor, rank, repair, repairCost, shipRank, takeShip, upgradePrice, xpForRank,
} from '../sim/economy.ts';
import { grantMap } from '../sim/game.ts';
import { SHIPS, SHIP_ORDER } from '../sim/ships.ts';
import { AMMO, UPGRADES } from '../sim/types.ts';
import type { Game } from '../sim/types.ts';
import { drawChart } from './chart.ts';
import { button, h } from './dom.ts';

export type Screen = 'title' | 'pause' | 'settings' | 'help' | 'port' | 'log' | 'chart' | 'sunk' | 'won';
export type PortTab = 'supplies' | 'shipyard' | 'vessels' | 'tavern';

export interface MenuHost {
  game(): Game;
  settings: Settings;
  hasSave(): boolean;
  portName(): string;
  newVoyage(): void;
  continueVoyage(): void;
  resume(): void;
  toTitle(): void;
  apply(): void;
  quality(q: Settings['quality']): void;
  rise(): void;
  sound(kind: 'click' | 'coin'): void;
}

const MAP_PRICE = 180;

export class Menus {
  readonly root = h('div', 'menus');
  screen: Screen | null = null;
  tab: PortTab = 'supplies';
  private back: Screen | null = 'title';
  private confirmNew = false;
  private disposeSwitcher: (() => void) | null = null;
  private readonly host: MenuHost;

  constructor(host: MenuHost) {
    this.host = host;
  }

  open(screen: Screen | null): void {
    if ((screen === 'settings' || screen === 'help') && this.screen !== 'settings' && this.screen !== 'help') this.back = this.screen;
    if (screen !== 'title') this.confirmNew = false;
    const changed = screen !== this.screen;
    this.screen = screen;
    this.render(changed);
  }

  /** Escape: step back one level. */
  escape(): void {
    if (this.screen === 'settings' || this.screen === 'help') this.goBack();
    else if (this.screen === 'pause' || this.screen === 'port' || this.screen === 'log' || this.screen === 'chart') this.host.resume();
  }

  /** Leave settings or help for wherever they were opened from, the live sea included. */
  private goBack(): void {
    if (this.back) this.open(this.back);
    else this.host.resume();
  }

  render(focus = false): void {
    this.disposeSwitcher?.();
    this.disposeSwitcher = null;
    const scroll = this.root.querySelector('.scroll')?.scrollTop ?? 0;
    this.root.replaceChildren();
    document.body.dataset.screen = this.screen ?? 'play';
    if (!this.screen) return;
    const content = this[this.screen]();
    content.setAttribute('role', 'dialog');
    this.root.append(content);
    const body = this.root.querySelector('.scroll');
    if (body) body.scrollTop = scroll;
    if (focus) content.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus({ preventScroll: true });
  }

  private act(fn: () => boolean | void, sound: 'click' | 'coin' = 'click'): () => void {
    return () => {
      if (fn() !== false) this.host.sound(sound);
      this.render();
    };
  }

  private title(): HTMLElement {
    const fresh = (): void => {
      if (this.host.hasSave() && !this.confirmNew) {
        this.confirmNew = true;
        this.render();
        return;
      }
      this.confirmNew = false;
      this.host.newVoyage();
    };
    const language = h('div', 'language');
    this.disposeSwitcher = mountLanguageSwitcher(language, { variant: 'compact', align: 'start' });
    return h('section', 'title-screen',
      h('h1', '', 'SALTCROWN'),
      h('p', 'tagline', t('title.tagline')),
      h('p', 'lore', t('title.lore')),
      h('nav', '',
        this.host.hasSave() && button(t('title.continue'), () => this.host.continueVoyage(), 'btn primary'),
        button(t('title.newGame'), fresh, this.host.hasSave() ? 'btn' : 'btn primary'),
        button(t('title.settings'), () => this.open('settings')),
        button(t('title.help'), () => this.open('help')),
      ),
      this.confirmNew && h('p', 'warn', t('title.confirmNew')),
      language,
    );
  }

  private pause(): HTMLElement {
    return h('section', 'panel dialog narrow',
      h('h2', '', t('menu.paused')),
      button(t('menu.resume'), () => this.host.resume(), 'btn primary'),
      button(t('title.settings'), () => this.open('settings')),
      button(t('title.help'), () => this.open('help')),
      button(t('menu.quit'), () => this.host.toTitle()),
    );
  }

  private settings(): HTMLElement {
    const s = this.host.settings;
    const quality = h('div', 'choices', ...(['low', 'medium', 'high', 'ultra'] as const).map((q) =>
      button(t(`settings.${q}`), () => this.host.quality(q), `btn small${s.quality === q ? ' on' : ''}`)));
    const slider = (label: string, value: number, min: number, max: number, set: (v: number) => void): HTMLElement => {
      const input = h('input');
      input.type = 'range';
      input.min = String(min);
      input.max = String(max);
      input.step = '0.05';
      input.value = String(value);
      input.addEventListener('input', () => {
        set(Number(input.value));
        this.host.apply();
      });
      return h('label', 'row', h('span', '', label), input);
    };
    const check = (label: string, value: boolean, set: (v: boolean) => void): HTMLElement => {
      const input = h('input');
      input.type = 'checkbox';
      input.checked = value;
      input.addEventListener('change', () => {
        set(input.checked);
        this.host.apply();
      });
      return h('label', 'row', h('span', '', label), input);
    };
    const language = h('div', 'language');
    this.disposeSwitcher = mountLanguageSwitcher(language, { variant: 'compact', align: 'start' });
    return h('section', 'panel dialog narrow scroll',
      h('h2', '', t('title.settings')),
      h('div', 'row', h('span', '', t('settings.quality'))), quality,
      h('p', 'dim', t('settings.qualityNote')),
      slider(t('settings.volume'), s.volume, 0, 1, (v) => (s.volume = v)),
      slider(t('settings.sensitivity'), s.sensitivity, 0.3, 2.5, (v) => (s.sensitivity = v)),
      check(t('settings.shake'), s.shake, (v) => (s.shake = v)),
      check(t('settings.stats'), s.stats, (v) => (s.stats = v)),
      h('div', 'row', h('span', '', t('settings.language')), language),
      button(t('menu.back'), () => this.goBack(), 'btn primary'),
    );
  }

  private help(): HTMLElement {
    const k = (name: string): string => t(`help.keys.${name}`);
    const rows: [string[], string][] = [
      [['A', 'D'], 'helm'], [['W', 'S'], 'sail'], [['Q', 'E', 'T'], 'trim'], [['X'], 'anchor'], [[k('mouse')], 'look'],
      [[k('space'), k('leftClick')], 'fire'], [[k('rightClick')], 'spyglass'], [['1', '2', '3', '4'], 'ammo'], [['C'], 'camera'],
      [['F'], 'interact'], [['B'], 'board'], [['R'], 'repair'], [['M'], 'chart'], [['Tab'], 'log'], [['Esc', 'P'], 'pause'],
    ];
    return h('section', 'panel dialog scroll',
      h('h2', '', t('title.help')),
      h('dl', '', ...rows.flatMap(([keys, id]) => [h('dt', '', ...keys.map((x) => h('kbd', '', x))), h('dd', '', t(`help.${id}`))])),
      h('p', 'dim', t('help.tip')),
      button(t('menu.back'), () => this.goBack(), 'btn primary'),
    );
  }

  private port(): HTMLElement {
    const g = this.host.game();
    const p = g.profile;
    const tabs = h('div', 'tabs', ...(['supplies', 'shipyard', 'vessels', 'tavern'] as const).map((id) =>
      button(t(`port.${id}`), () => {
        this.tab = id;
        this.render();
      }, `btn small${this.tab === id ? ' on' : ''}`)));
    const card = (title: string, note: string, extra: string, action: HTMLElement): HTMLElement =>
      h('article', 'card', h('div', '', h('strong', '', title), h('p', 'dim', note), h('small', '', extra)), action);
    const lot = (item: keyof typeof PRICES, label: string, note: string, have: number): HTMLElement => {
      const price = PRICES[item];
      return card(label, note, t('port.stock', { count: formatNumber(have) }),
        button(t('port.buy', { count: price.lot, price: price.each * price.lot }), this.act(() => buy(g, item), 'coin'), 'btn small', p.gold < price.each));
    };
    let body: HTMLElement[];
    if (this.tab === 'supplies') {
      body = [
        h('p', 'dim', t('port.hold', { used: cargoUsed(p), room: SHIPS[p.ship].cargo })),
        ...AMMO.map((a) => lot(a, t(`ammo.${a}`), t(`ammoNote.${a}`), p.ammo[a])),
        lot('timber', t('port.timber'), t('help.repair'), p.timber),
        lot('rum', t('port.rum'), t('hud.morale'), p.rum),
      ];
    } else if (this.tab === 'shipyard') {
      const cost = repairCost(g);
      body = [
        button(cost > 0 ? t('port.repair', { price: cost }) : t('port.sound'), this.act(() => repair(g), 'coin'), 'btn primary', cost <= 0 || p.gold < cost),
        ...UPGRADES.map((u) => {
          const level = p.upgrades[u];
          return card(t(`upgrade.${u}`), t(`upgradeNote.${u}`), t('port.upgradeLevel', { level }),
            level >= MAX_UPGRADE
              ? h('em', '', t('port.maxed'))
              : button(t('port.upgradeBuy', { price: upgradePrice(level) }), this.act(() => buyUpgrade(g, u), 'coin'), 'btn small', p.gold < upgradePrice(level)));
        }),
      ];
    } else if (this.tab === 'vessels') {
      body = SHIP_ORDER.map((cls) => {
        const spec = SHIPS[cls];
        const state = canBuyShip(p, cls);
        const stats = t('port.shipStats', { hull: maxHpFor(p, cls), guns: spec.guns, crew: spec.crew, speed: Math.round(spec.speed * 1.94) });
        const action = p.ship === cls
          ? h('em', '', t('port.current'))
          : state === 'owned'
            ? button(t('port.command'), this.act(() => takeShip(g, cls)), 'btn small')
            : state === 'rank'
              ? h('em', '', t('port.needRank', { rank: shipRank[cls] }))
              : button(t('port.buyShip', { price: formatNumber(spec.price) }), this.act(() => takeShip(g, cls), 'coin'), 'btn small', state !== 'ok');
        return card(t(`ship.${cls}`), stats, '', action);
      });
    } else {
      const rumour = ['rumourWind', 'rumourRake', 'rumourFort', 'rumourStorm'][p.day % 4]!;
      body = [
        lot('crew', t('port.hire'), `${t('hud.crew')} ${p.crew} / ${SHIPS[p.ship].crew}`, p.crew),
        card(t('port.mapOffer'), p.maps.length >= 3 ? t('port.noMaps') : t('prompt.dig').replace(/^F — /, ''), '',
          button(t('port.buyMap', { price: MAP_PRICE }), this.act(() => {
            if (p.maps.length >= 3 || p.gold < MAP_PRICE) return false;
            p.gold -= MAP_PRICE;
            grantMap(g);
            return true;
          }, 'coin'), 'btn small', p.maps.length >= 3 || p.gold < MAP_PRICE)),
        h('blockquote', '', h('small', '', t('port.rumours')), h('p', '', t(`port.${rumour}`))),
      ];
    }
    return h('section', 'panel dialog wide',
      h('header', '', h('h2', '', t('port.welcome', { place: t(`isle.${this.host.portName()}`) })), h('span', 'gold', `${t('hud.gold')} ${formatNumber(p.gold)}`)),
      tabs,
      h('div', 'scroll cards', ...body),
      button(t('port.sail'), () => this.host.resume(), 'btn primary'),
    );
  }

  private log(): HTMLElement {
    const g = this.host.game();
    const p = g.profile;
    const r = rank(p.xp);
    return h('section', 'panel dialog scroll',
      h('h2', '', t('log.title')),
      h('p', '', `${t('log.renown', { rank: r })} · ${t('log.nextRenown', { xp: formatNumber(Math.ceil(xpForRank(r + 1) - p.xp)) })}`),
      h('p', '', t('log.sunk', { count: p.sunk })),
      h('h3', '', t('log.standing')),
      h('ul', '', ...(['crown', 'ledger', 'choir'] as const).map((f) => h('li', '', `${t(`faction.${f}`)}: ${formatNumber(Math.round(p.reputation[f]))}`))),
      h('h3', '', t('log.shot')),
      h('ul', '', ...AMMO.map((a) => h('li', '', `${t(`ammo.${a}`)}: ${formatNumber(p.ammo[a])}`)),
        h('li', '', `${t('hud.timber')}: ${p.timber}`), h('li', '', `${t('port.rum')}: ${p.rum}`)),
      h('h3', '', t('log.charts')),
      p.maps.length
        ? h('ul', '', ...p.maps.map((m) => h('li', '', t('log.chartAt', { place: t(`isle.${m.islandId}`) }))))
        : h('p', 'dim', t('log.noCharts')),
      button(t('menu.close'), () => this.host.resume(), 'btn primary'),
    );
  }

  private chart(): HTMLElement {
    const canvas = h('canvas', 'chart');
    drawChart(canvas, this.host.game());
    return h('section', 'panel dialog chart-panel', h('h2', '', t('chart.title')), canvas, button(t('menu.close'), () => this.host.resume(), 'btn primary'));
  }

  private sunk(): HTMLElement {
    return h('section', 'panel dialog narrow', h('h2', '', t('over.sunkTitle')), h('p', '', t('over.sunkBody')),
      button(t('over.rise'), () => this.host.rise(), 'btn primary'), button(t('menu.quit'), () => this.host.toTitle()));
  }

  private won(): HTMLElement {
    return h('section', 'panel dialog narrow', h('h2', '', t('over.wonTitle')), h('p', '', t('over.wonBody')),
      button(t('over.keepSailing'), () => this.host.resume(), 'btn primary'), button(t('menu.quit'), () => this.host.toTitle()));
  }
}
