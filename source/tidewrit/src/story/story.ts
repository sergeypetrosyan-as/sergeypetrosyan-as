import { clamp } from '../core/util.ts';
import type { ContextPanel, DialogueOption, DialogueView, MapMark, MissionView, MusicMood, PageView, SfxName } from '../game/api.ts';
import { N, T, clockOf, goodAmount, join, metresPlain, resultText, roleName, t, txt } from '../i18n.ts';
import type { Txt } from '../i18n.ts';
import * as act from '../sim/actions.ts';
import { DROWNED_ELEV } from '../sim/data.ts';
import type { Sim } from '../sim/sim.ts';
import { nextExtremes, tideAmplitude } from '../sim/tide.ts';
import type { Agent } from '../sim/types.ts';
import { PLACES, SITE, WEIR } from '../world/layout.ts';
import { gossipLine, greeting, workLine } from './social.ts';

/** What the story needs from the running game. */
export interface StoryHost {
  readonly sim: Sim;
  playerPos(): { x: number; y: number; z: number };
  toast(text: string, tone: 'good' | 'bad' | 'info' | 'tide'): void;
  openContext(panel: ContextPanel): void;
  giveSkimmer(): void;
  /** One of the three endings: 'open', 'hold' or 'sell' (text under `endings.<kind>`). */
  ending(kind: string): void;
  sfx(name: SfxName): void;
  music(mood: MusicMood): void;
  save(): void;
}

export interface StoryState {
  flags: Record<string, number>;
  pages: string[];
  active: string[];
  done: string[];
  ending: string;
}

interface Objective {
  done: (s: Story) => boolean;
  mark?: (s: Story) => { x: number; z: number } | null;
}

interface MissionDef {
  id: string;
  /** English title: written into save-slot metadata (translated for display by `chapterName`). */
  title: string;
  main: boolean;
  /** Texts are `missions.<id>.objectives.<i>`; summary and title are `missions.<id>.summary|title`. */
  objectives: Objective[];
  onDone?: (s: Story) => void;
}

/** Pages of the Vask ledger hidden in the world. Text lives under `pages.<id>`. */
const PAGES = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'];

/** English mission titles, as old and new saves store them in their slot metadata. */
const TITLES: Record<string, string> = {
  m1: 'A House on Stilts', m2: 'First Ebb', m3: 'A Name Worth Something', m4: 'What the Low Water Shows', m5: 'The Gate Ledger', m6: 'Whose Tide',
  s1: 'Oil for the Light', s2: 'Maud\'s Flour', s3: 'The Empty House',
};

/** A save slot's stored chapter (English) in the active language. */
export function chapterName(stored: string): string {
  if (!stored) return t('menu.onTheShelf');
  if (stored === 'After the Weir') return t('menu.afterWeir');
  if (stored === 'Free tide') return t('menu.freeTide');
  const id = Object.keys(TITLES).find((k) => TITLES[k] === stored);
  return id ? t(`missions.${id}.title`) : stored;
}

type Opt = [string, Txt, (() => DialogueView | null | void)?, Txt?, boolean?];

/**
 * Narrative state, missions and conversations. The story reads the simulation and nudges it
 * (a strike of standing here, a changed tide there) but never bypasses its books.
 */
export class Story {
  state: StoryState;
  private host: StoryHost;
  private missions: MissionDef[];
  private handlers = new Map<string, () => DialogueView | null | void>();
  private lastPaper = 0;
  current: DialogueView | null = null;

  constructor(host: StoryHost, saved?: StoryState) {
    this.host = host;
    this.state = saved ?? { flags: {}, pages: [], active: ['m1'], done: [], ending: '' };
    this.missions = this.define();
  }

  get sim(): Sim {
    return this.host.sim;
  }
  flag(name: string): number {
    return this.state.flags[name] ?? 0;
  }
  set(name: string, v = 1): void {
    this.state.flags[name] = v;
  }
  private near(x: number, z: number, r: number): boolean {
    const p = this.host.playerPos();
    return Math.hypot(p.x - x, p.z - z) < r;
  }

  findPage(id: string): void {
    if (this.state.pages.includes(id)) return;
    this.state.pages.push(id);
    this.host.sfx('page');
    this.host.toast(t('story.pageFound', { title: t(`pages.${id}.title`) }), 'info');
  }

  /** The English title of the main chapter in hand (save metadata), or '' when none is. */
  englishTitle(id: string): string {
    return TITLES[id] ?? '';
  }

  // ───────────────────────── missions ─────────────────────────

  private define(): MissionDef[] {
    const site = (id: string) => () => ({ x: SITE[id].x, z: SITE[id].z });
    return [
      {
        id: 'm1', title: TITLES.m1, main: true,
        objectives: [
          { done: (s) => s.near(SITE.vask.x, SITE.vask.z, 16) || s.flag('readLien') > 0, mark: site('vask') },
          { done: (s) => s.flag('readLien') > 0, mark: site('vask') },
          { done: (s) => s.flag('metOdalys') > 0, mark: site('bank') },
        ],
        onDone: (s) => s.start('m2'),
      },
      {
        id: 'm2', title: TITLES.m2, main: true,
        objectives: [
          { done: (s) => s.flag('metHarrow') > 0, mark: site('yard') },
          { done: (s) => s.sim.s.player.harvested >= 6, mark: () => PLACES.panField },
          { done: (s) => s.sim.s.player.tradeProfit > 0, mark: site('yard') },
          { done: (s) => s.flag('skimmer') > 0, mark: site('yard') },
        ],
        onDone: (s) => s.start('m3'),
      },
      {
        id: 'm3', title: TITLES.m3, main: true,
        objectives: [
          { done: (s) => (s.sim.s.flags.oldNotesPaid ?? 0) >= 1 },
          { done: (s) => s.flag('paperIssued') > 0, mark: site('quay') },
          { done: (s) => s.flag('paperHonoured') > 0, mark: site('bank') },
          { done: (s) => s.flag('knowCounting') > 0, mark: site('bank') },
        ],
        onDone: (s) => s.start('m4'),
      },
      {
        id: 'm4', title: TITLES.m4, main: true,
        objectives: [
          { done: (s) => s.near(PLACES.drowned.x, PLACES.drowned.z, 60) || s.flag('strongbox') > 0, mark: () => PLACES.drowned },
          { done: (s) => s.flag('strongbox') > 0, mark: () => PLACES.countingHouse },
        ],
        onDone: (s) => s.start('m5'),
      },
      {
        id: 'm5', title: TITLES.m5, main: true,
        objectives: [
          { done: (s) => s.near(PLACES.weirGallery.x, PLACES.weirGallery.z, 70) && Math.abs(s.host.playerPos().y - WEIR.gallery) < 1.2 || s.flag('gateLedger') > 0, mark: () => PLACES.weirWest },
          { done: (s) => s.flag('gateLedger') > 0, mark: () => PLACES.weirGallery },
          { done: (s) => s.flag('ally') > 0 },
        ],
        onDone: (s) => s.start('m6'),
      },
      {
        id: 'm6', title: TITLES.m6, main: true,
        objectives: [{ done: (s) => s.state.ending !== '', mark: () => PLACES.weirGallery }],
      },
      {
        id: 's1', title: TITLES.s1, main: false,
        objectives: [{ done: (s) => s.flag('s1done') > 0, mark: site('light') }],
      },
      {
        id: 's2', title: TITLES.s2, main: false,
        objectives: [{ done: (s) => s.flag('s2done') > 0, mark: site('bakery') }],
      },
      {
        id: 's3', title: TITLES.s3, main: false,
        objectives: [
          { done: (s) => s.sim.plot('row8')!.owner === 'player', mark: site('row8') },
          { done: (s) => s.sim.plot('row8')!.owner === 'player' && s.sim.plot('row8')!.condition > 0.9, mark: site('row8') },
        ],
        onDone: (s) => {
          const movers = s.sim.s.agents.filter((a) => a.home === 'row2' || a.home === 'row3').slice(0, 2);
          for (const a of movers) {
            a.home = 'row8';
            s.sim.remember(a, 'mended roof', 14);
          }
          s.sim.plot('row8')!.name = 'No. 8 Low Rows';
          s.sim.news(`${movers.map((a) => a.name).join(' and ')} move into No. 8 Low Rows. There is a lamp in the window for the first time in a year.`, 'you');
          act.addStanding(s.sim, 'combine', 6);
        },
      },
    ];
  }

  start(id: string): void {
    if (this.state.active.includes(id) || this.state.done.includes(id)) return;
    this.state.active.push(id);
    const m = this.missions.find((x) => x.id === id)!;
    this.host.toast(t(m.main ? 'story.newChapter' : 'story.favourAsked', { title: t(`missions.${id}.title`) }), 'info');
    this.host.sfx('mission');
  }

  /** Evaluate objectives. Called a couple of times a second. */
  tick(): boolean {
    const p = this.sim.s.player;
    // Paper mechanics the missions watch for.
    if (p.paper.length > 0) this.set('paperIssued');
    if (p.paper.length < this.lastPaper && p.paperConf > 0.13 && !p.paper.some((n) => n.defaulted)) this.set('paperHonoured');
    this.lastPaper = p.paper.length;
    let changed = false;
    for (const id of [...this.state.active]) {
      const m = this.missions.find((x) => x.id === id)!;
      let all = true;
      m.objectives.forEach((o, i) => {
        const key = `${id}:${i}`;
        // Objectives complete in order: a later one cannot tick before an earlier one.
        if (!this.flag(key) && all && o.done(this)) {
          this.set(key);
          changed = true;
          this.host.sfx('ui_tab');
        }
        if (!this.flag(key)) all = false;
      });
      if (all) {
        this.state.active = this.state.active.filter((x) => x !== id);
        this.state.done.push(id);
        this.host.toast(t(m.main ? 'story.chapterClosed' : 'story.favourDone', { title: t(`missions.${id}.title`) }), 'good');
        m.onDone?.(this);
        changed = true;
      }
    }
    return changed;
  }

  missionViews(): MissionView[] {
    const view = (m: MissionDef, state: MissionView['state']): MissionView => ({
      id: m.id, title: t(`missions.${m.id}.title`), summary: t(`missions.${m.id}.summary`), main: m.main, state,
      objectives: m.objectives.map((_, i) => ({ text: t(`missions.${m.id}.objectives.${i}`), done: state === 'done' || this.flag(`${m.id}:${i}`) > 0 })),
    });
    return [
      ...this.state.active.map((id) => view(this.missions.find((m) => m.id === id)!, 'active')),
      ...this.state.done.map((id) => view(this.missions.find((m) => m.id === id)!, 'done')).reverse(),
    ];
  }

  pageViews(): PageView[] {
    return PAGES.map((id) => ({
      id, title: t(`pages.${id}.title`), text: t(`pages.${id}.text`), where: t(`pages.${id}.where`), found: this.state.pages.includes(id),
    }));
  }

  marks(): MapMark[] {
    const out: MapMark[] = [];
    for (const id of this.state.active) {
      const m = this.missions.find((x) => x.id === id)!;
      const idx = m.objectives.findIndex((_, i) => !this.flag(`${id}:${i}`));
      const pos = idx >= 0 ? m.objectives[idx].mark?.(this) : null;
      if (pos) out.push({ x: pos.x, z: pos.z, label: t(`missions.${id}.title`), kind: 'mission' });
    }
    for (const c of this.sim.s.contracts) if (c.taken) out.push({ x: SITE[c.site].x, z: SITE[c.site].z, label: t('map.deliver', { amount: goodAmount(c.good, c.qty) }), kind: 'contract' });
    out.push({ x: SITE.vask.x, z: SITE.vask.z, label: t('map.home'), kind: 'home' });
    return out;
  }

  // ───────────────────────── dialogue ─────────────────────────

  /**
   * Builds the view the interface shows. Every text is read through a getter, so an open
   * conversation re-renders in a new language without being re-asked.
   */
  private say(speaker: Txt, role: Txt, agentId: number, text: Txt, options: Opt[]): DialogueView {
    this.handlers.clear();
    const opts: DialogueOption[] = options.map(([id, label, fn, hint, disabled]) => {
      this.handlers.set(id, fn ?? (() => null));
      return {
        id, disabled,
        get label() { return txt(label); },
        get hint() { return hint === undefined ? undefined : txt(hint); },
      };
    });
    this.current = {
      get speaker() { return txt(speaker); },
      get role() { return txt(role); },
      agentId,
      get text() { return txt(text); },
      options: opts,
    };
    return this.current;
  }

  private narrate(title: Txt, text: Txt, options: Opt[]): DialogueView {
    return this.say(title, '', -1, text, options);
  }

  choose(id: string): DialogueView | null {
    const fn = this.handlers.get(id);
    const next = fn ? fn() : null;
    this.current = next ?? null;
    return this.current;
  }

  /** Begin a conversation with a simulated person. */
  talk(agentId: number): DialogueView {
    const sim = this.sim;
    const a = sim.s.agents[agentId];
    const hello = greeting(sim, a);
    a.met = true;
    return this.root(a, hello);
  }

  private role(a: Agent): () => string {
    return () => roleName(a.role);
  }

  private root(a: Agent, text: Txt): DialogueView {
    const sim = this.sim;
    const p = sim.s.player;
    const back = (line: Txt) => () => this.root(a, line);
    const o: Opt[] = [];
    this.storyOptions(a, o);
    if (a.oldNote > 0) {
      o.push(['note', T('dlg.common.payNote'), () => {
        const r = act.redeemOldNote(sim, a.id);
        this.host.sfx(r.ok ? 'coins' : 'deny');
        return this.root(a, r.ok ? join(() => resultText(r), T('dlg.common.payNoteThanks')) : () => resultText(r));
      }, T('dlg.hints.marks', { amount: N(a.oldNote) }), p.cash < a.oldNote]);
    }
    for (const c of sim.s.contracts) {
      if (c.agent !== a.id || !c.taken) continue;
      o.push([`c${c.id}`, () => t('dlg.common.haveYour', { amount: goodAmount(c.good, c.qty) }), () => {
        const r = act.deliverContract(sim, c.id);
        this.host.sfx(r.ok ? 'coins' : 'deny');
        return this.root(a, r.ok ? join(T('dlg.common.onTheDay'), () => resultText(r)) : () => resultText(r));
      }, T('dlg.hints.plusMarks', { amount: N(c.pay) }), p.inv[c.good] < c.qty]);
    }
    const ask = act.loanAsk(sim, a.id);
    if (ask > 0) {
      o.push(['lend', T('dlg.common.lend', { amount: N(ask) }), () => {
        const r = act.lendTo(sim, a.id, ask);
        this.host.sfx(r.ok ? 'coin' : 'deny');
        return this.root(a, r.ok ? join(T('dlg.common.lendThanks'), () => resultText(r)) : () => resultText(r));
      }, T('dlg.hints.backIn3Days', { amount: N(Math.round(ask * 1.12)) }), p.cash < ask]);
    }
    o.push(['work', T('dlg.common.work'), back(workLine(sim, a))]);
    o.push(['news', T('dlg.common.news'), back(gossipLine(sim, a))]);
    const giftGood = (['bread', 'fish'] as const).find((g) => p.inv[g] > 0);
    if (giftGood && a.wellbeing < 0.75) {
      o.push(['gift', T(giftGood === 'bread' ? 'dlg.common.giftBread' : 'dlg.common.giftFish'), () => {
        const r = act.gift(sim, a.id, giftGood);
        return this.root(a, r.ok ? join(() => resultText(r), T('dlg.common.giftThanks')) : () => resultText(r));
      }]);
    }
    o.push(['bye', T('dlg.common.bye')]);
    return this.say(a.name, this.role(a), a.id, text, o);
  }

  /** Lines that belong to the plot, keyed to who you are talking to and how far things have gone. */
  private storyOptions(a: Agent, o: Opt[]): void {
    const sim = this.sim;
    const p = sim.s.player;
    const line = (speakerText: Txt, extra?: () => void) => () => {
      extra?.();
      return this.root(a, speakerText);
    };
    const hasLedger = this.flag('gateLedger') > 0 && !this.flag('ally');
    switch (a.name) {
      case 'Odalys Brenn':
        if (!this.flag('metOdalys')) {
          o.push(['s_od1', T('dlg.odalys.askHouse'), () =>
            this.say(a.name, this.role(a), a.id, T('dlg.odalys.intro'), [
              ['a', T('dlg.odalys.howFind'), line(T('dlg.odalys.howFindReply'), () => this.set('metOdalys'))],
              ['b', T('dlg.odalys.ifNot'), line(T('dlg.odalys.ifNotReply'), () => this.set('metOdalys'))],
            ])]);
        } else if (this.state.done.includes('m2') && this.flag('m3:2') && !this.flag('knowCounting')) {
          o.push(['s_od2', T('dlg.odalys.paperAgain'), () =>
            this.say(a.name, this.role(a), a.id, T('dlg.odalys.countingHouse'),
              [['a', T('dlg.odalys.why'), line(T('dlg.odalys.whyReply'), () => this.set('knowCounting'))]])]);
        } else if (this.flag('gateLedger') && !this.flag('odalys')) {
          o.push(['s_od3', T('dlg.odalys.ledgerInHand'), () =>
            this.say(a.name, this.role(a), a.id, T('dlg.odalys.confession'), [
              ['a', T('dlg.odalys.debt'), line(T('dlg.odalys.debtReply'), () => {
                this.set('odalys');
                a.oldNote = 200;
                sim.remember(a, 'heard well of you', 20);
              })],
              ['b', T('dlg.odalys.watched'), line(T('dlg.odalys.watchedReply'), () => {
                this.set('odalys');
                a.oldNote = 200;
                sim.remember(a, 'let down', -15);
              })],
            ])]);
        }
        if (hasLedger) o.push(['s_od4', T('dlg.odalys.whoToTell'), line(T('dlg.odalys.whoToTellReply'))]);
        break;
      case 'Harrow Tem':
        if (this.state.active.includes('m2') && !this.flag('metHarrow')) {
          o.push(['s_ha1', T('dlg.harrow.glean'), () =>
            this.say(a.name, this.role(a), a.id, T('dlg.harrow.gleanCustom'),
              [['a', T('dlg.harrow.understood'), line(T('dlg.harrow.understoodReply'), () => {
                this.set('metHarrow');
                act.addStanding(sim, 'combine', 4);
              })]])]);
        } else if (this.state.active.includes('m2') && this.flag('m2:2') && !this.flag('skimmer')) {
          o.push(['s_ha2', T('dlg.harrow.raked'), line(T('dlg.harrow.rakedReply'), () => {
            this.set('skimmer');
            this.host.giveSkimmer();
            act.addStanding(sim, 'combine', 8);
            sim.remember(a, 'heard well of you', 10);
          })]);
        }
        if (hasLedger) {
          o.push(['s_ha3', T('dlg.harrow.ledger'), line(T('dlg.harrow.ledgerReply'), () => this.ally(1))]);
        }
        break;
      case 'Pell Arrow':
        if (hasLedger) {
          o.push(['s_pe1', T('dlg.pell.ledger'), line(T('dlg.pell.ledgerReply'), () => this.ally(2))]);
        } else if (!this.flag('pellTalk')) {
          o.push(['s_pe0', T('dlg.pell.whatDo'), line(T('dlg.pell.whatDoReply', { tithe: N(sim.s.gov.tithe * 100, 1) }), () => this.set('pellTalk'))]);
        }
        break;
      case 'Sabe Quill':
        if (hasLedger) {
          o.push(['s_sa1', T('dlg.sabe.ledger'), line(T('dlg.sabe.ledgerReply'), () => {
            p.cash += 120;
            this.ally(3);
          })]);
        } else if (!this.flag('sabeTalk')) {
          o.push(['s_sa0', T('dlg.sabe.place'), line(T('dlg.sabe.placeReply'), () => this.set('sabeTalk'))]);
        }
        break;
      case 'Aurel Mott':
        if (hasLedger) {
          o.push(['s_au1', T('dlg.aurel.ledger'), line(T('dlg.aurel.ledgerReply'), () => this.ally(4))]);
        } else if (!this.flag('aurelTalk')) {
          o.push(['s_au0', T('dlg.aurel.daughter'), line(T('dlg.aurel.daughterReply'), () => this.set('aurelTalk'))]);
        }
        break;
      case 'Wren Dask':
        if (!this.flag('s1') && !this.flag('s1done')) {
          o.push(['s_wr1', T('dlg.wren.knew'), line(T('dlg.wren.knewReply'), () => {
            this.set('s1');
            this.start('s1');
          })]);
        } else if (this.flag('s1') && !this.flag('s1done')) {
          o.push(['s_wr2', T('dlg.wren.oil'), line(T('dlg.wren.oilReply'), () => {
            p.inv.oil -= 4;
            this.set('s1done');
            this.findPage('p4');
            sim.remember(a, 'delivered', 22);
            act.addStanding(sim, 'reeve', 5);
          }), () => goodAmount('oil', 4), p.inv.oil < 4]);
        }
        break;
      case 'Maud Kettering':
        if (!this.flag('s2') && !this.flag('s2done')) {
          o.push(['s_ma1', T('dlg.maud.short'), line(T('dlg.maud.shortReply', { price: N(sim.price('exchange', 'kelp'), 1) }), () => {
            this.set('s2');
            this.start('s2');
          })]);
        } else if (this.flag('s2') && !this.flag('s2done')) {
          o.push(['s_ma2', T('dlg.maud.kelp'), line(T('dlg.maud.kelpReply'), () => {
            p.inv.kelp -= 8;
            p.cash += 34;
            const firm = sim.firm('bakery');
            if (firm) {
              firm.inv.kelp += 8;
              firm.cash = Math.max(0, firm.cash - 34);
            }
            this.set('s2done');
            this.findPage('p5');
            sim.remember(a, 'delivered', 20);
          }), () => t('dlg.maud.kelpHint', { amount: goodAmount('kelp', 8), pay: N(34)() }), p.inv.kelp < 8]);
        }
        break;
      case 'Tobin Kettering':
        if (!this.flag('s3') && sim.plot('row8')!.owner !== 'player') {
          o.push(['s_to1', T('dlg.tobin.no8'), line(T('dlg.tobin.no8Reply', { price: N(act.plotPrice(sim, 'row8')) }), () => {
            this.set('s3');
            this.start('s3');
          })]);
        }
        break;
    }
  }

  private ally(who: number): void {
    this.set('ally', who);
    const sim = this.sim;
    act.addStanding(sim, who === 1 ? 'combine' : who === 2 ? 'reeve' : who === 3 ? 'undertow' : 'bank', who === 4 ? 15 : 25);
    this.host.music('tense');
  }

  // ───────────────────────── things in the world ─────────────────────────

  /** Use a story object. Returns a dialogue to show, or null if there is nothing to say. */
  interact(kind: string, ref: string): DialogueView | null {
    const sim = this.sim;
    const sea = sim.level();
    const stepBack: Opt = ['ok', T('dlg.common.stepBack')];
    const leaveIt: Opt = ['ok', T('dlg.common.leaveIt')];
    if (kind === 'lore' && ref === 'stones') {
      this.findPage('p2');
      return this.narrate(T('lore.stones.title'), T('lore.stones.text'), [stepBack]);
    }
    if (kind === 'lore' && ref === 'cistern') {
      this.findPage('p3');
      const amp = tideAmplitude(sim.s.t, 1);
      return this.narrate(T('lore.cistern.title'), T('lore.cistern.text', { range: () => metresPlain(amp) }), [stepBack]);
    }
    if (kind === 'strongbox') {
      if (this.flag('strongbox')) return this.narrate(T('lore.strongbox.title'), T('lore.strongbox.empty'), [leaveIt]);
      if (sea > DROWNED_ELEV + 0.75) return this.narrate(T('lore.strongbox.title'), T('lore.strongbox.underWater'), [['ok', T('dlg.common.comeBackLower')]]);
      if (this.flag('knowCounting') === 0 && !this.state.done.includes('m3')) {
        return this.narrate(T('lore.strongbox.title'), T('lore.strongbox.seized'), [leaveIt]);
      }
      return this.narrate(T('lore.strongbox.title'), T('lore.strongbox.open'), [
        ['take', T('lore.strongbox.take'), () => {
          this.set('strongbox');
          this.findPage('p6');
          sim.s.player.paperConf = clamp(sim.s.player.paperConf + 0.15, 0, 1);
          sim.news('Word is going round the Quay that a Vask has been seen out on the Drowned Quarter at the bottom of the ebb.', 'you');
          this.host.music('reveal');
          this.host.save();
          return null;
        }],
      ]);
    }
    if (kind === 'lore' && ref === 'gateledger') {
      if (!this.flag('strongbox')) return this.narrate(T('lore.gateLedger.lockedTitle'), T('lore.gateLedger.locked'), [leaveIt]);
      if (this.flag('gateLedger')) return this.narrate(T('lore.gateLedger.title'), T('lore.gateLedger.known'), [['ok', T('dlg.common.closeIt')]]);
      return this.narrate(T('lore.gateLedger.title'), T('lore.gateLedger.read'), [
        ['ok', T('lore.gateLedger.take'), () => {
          this.set('gateLedger');
          this.findPage('p7');
          this.host.music('tense');
          this.host.save();
          return null;
        }],
      ]);
    }
    if (kind === 'console') return this.console();
    if (kind === 'bell') {
      const next = nextExtremes(sim.s.t, sim.mods, 2);
      const params = { t1: () => clockOf(next[0].t), l1: () => metresPlain(next[0].level), t2: () => clockOf(next[1].t) };
      return this.narrate(T('lore.bell.title'), () => `${t('lore.bell.text')}\n\n${T(next[0].high ? 'lore.bell.nextHigh' : 'lore.bell.nextLow', params)()}`, [stepBack]);
    }
    return null;
  }

  private console(): DialogueView {
    const title = T('lore.console.title');
    const stepBack: Opt = ['ok', T('dlg.common.stepBack')];
    if (this.state.ending) {
      const set = this.state.ending === 'open' ? 'lore.console.setOpen' : this.state.ending === 'hold' ? 'lore.console.setHold' : 'lore.console.setSold';
      return this.narrate(title, T('lore.console.after', { state: T(set) }), [stepBack]);
    }
    if (!this.flag('strongbox')) return this.narrate(title, T('lore.console.chained'), [stepBack]);
    if (!this.flag('ally')) return this.narrate(title, T('lore.console.nobodyTold'), [['ok', T('dlg.common.notYet')]]);
    const ally = this.flag('ally');
    const who = ['', 'lore.console.allyHarrow', 'lore.console.allyReeve', 'lore.console.allySabe', 'lore.console.allyMott'][ally];
    return this.narrate(title, T('lore.console.ready', { who: who ? T(who) : '' }), [
      ['open', T('lore.console.open'), () => this.end('open'), T('lore.console.openHint')],
      ['hold', T('lore.console.hold'), () => this.end('hold'), T('lore.console.holdHint')],
      ['sell', T('lore.console.sell'), () => this.end('sell'), T('lore.console.sellHint', { amount: N(1500) }), ally !== 4],
      ['wait', T('dlg.common.notYet')],
    ]);
  }

  private end(kind: 'open' | 'hold' | 'sell'): null {
    const sim = this.sim;
    const s = sim.s;
    const p = s.player;
    this.state.ending = kind;
    this.host.sfx('lever');
    if (kind === 'open') {
      s.flags.weirGain = 0.86;
      s.bank.writeOffs += 1100;
      s.bank.confidence = Math.min(s.bank.confidence, 0.3);
      act.addStanding(sim, 'combine', 40);
      act.addStanding(sim, 'bank', -70);
      p.paperConf = clamp(p.paperConf + 0.25, 0, 1);
      for (const a of s.agents) sim.remember(a, 'heard well of you', a.home.startsWith('row') || a.home.startsWith('cot') ? 30 : a.firm === 'bank' ? -30 : 8);
      sim.news('The Weir gates are open on the flood. The Low Rows will not drown this spring — and paper secured on drowned houses is suddenly worth very little.', 'bank');
    } else if (kind === 'hold') {
      s.flags.weirGain = 0.92;
      s.flags.weirHeld = 1;
      p.paperConf = clamp(p.paperConf + 0.35, 0, 1);
      s.bank.writeOffs += 350;
      act.addStanding(sim, 'reeve', 20);
      act.addStanding(sim, 'bank', -40);
      for (const a of s.agents) sim.remember(a, 'heard well of you', a.home.startsWith('row') ? 12 : 0);
      sim.news('A Vask holds the Weir. The gates stand on the old order, tolls are payable to the holder, and Vask paper is passing like coin.', 'you');
    } else {
      p.cash += 1500;
      s.bank.cash = Math.max(0, s.bank.cash - 1500);
      s.flags.weirGain = 1.07;
      s.bank.confidence = clamp(s.bank.confidence + 0.15, 0, 1);
      act.addStanding(sim, 'bank', 50);
      act.addStanding(sim, 'combine', -50);
      for (const a of s.agents) if (a.home.startsWith('row') || a.home.startsWith('cot')) sim.remember(a, 'let down', -25);
      sim.news('The Bank announces "improvements to the gate regime". Flood cover in the Low Rows is to cost more this spring.', 'bank');
    }
    this.host.music('ending');
    this.host.ending(kind);
    this.host.save();
    return null;
  }

  /** Reading the lien notice on your own deed post. */
  readLien(): void {
    if (!this.flag('readLien')) {
      this.set('readLien');
      this.findPage('p1');
    }
  }
}
