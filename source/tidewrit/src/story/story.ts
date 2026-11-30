import { clamp, fmtClock } from '../core/util.ts';
import type { ContextPanel, DialogueOption, DialogueView, MapMark, MissionView, MusicMood, PageView, SfxName } from '../game/api.ts';
import * as act from '../sim/actions.ts';
import { DROWNED_ELEV, GOOD_INFO } from '../sim/data.ts';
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
  ending(title: string, text: string): void;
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
  text: string;
  done: (s: Story) => boolean;
  mark?: (s: Story) => { x: number; z: number } | null;
}

interface MissionDef {
  id: string;
  title: string;
  summary: string;
  main: boolean;
  objectives: Objective[];
  onDone?: (s: Story) => void;
}

const PAGES: Record<string, { title: string; text: string; where: string }> = {
  p1: {
    title: 'Last entry', where: 'In the Vask house',
    text: 'Ione — if you are reading this the house is yours and so is what stands against it. Do not be ashamed of the notes. Every one of them was good when I wrote it. Ask yourself who gained when they went bad. — T.V.',
  },
  p2: {
    title: 'The Reckoning Stones', where: 'On the high moor',
    text: 'Nine stones, one for each metre of the highest tide anyone living has seen. I measured them against the Weir scale. The ninth stone is new. Somebody is very sure the sea is going to get higher, and has been sure for six years.',
  },
  p3: {
    title: 'The high cistern', where: 'At the moor cistern',
    text: 'The old gauge here reads the true tide: no gates between this water and the moon. I have logged it every spring for two years. The Low Rows floods a hand higher than this gauge says it should. A hand is the difference between a wet floor and a lost house.',
  },
  p4: {
    title: 'What Wren remembers', where: 'From the lightkeeper',
    text: '"They can foreclose a house, Wren. They cannot foreclose a tide." She said it the night before she died, and then she said: if my girl ever comes, tell her I kept the real books where the Bank cannot walk.',
  },
  p5: {
    title: 'A loaf at any tide', where: 'From Maud Kettering',
    text: 'One of Tamsin\'s notes, kept flat in a recipe book. Not marks: "Good for one loaf at any tide, in any year." Maud says half the Rows ate on these the winter the pans failed. The Bank called it unlicensed issue. Maud calls it the only money that ever meant what it said.',
  },
  p6: {
    title: 'The writ', where: 'The strongbox in the Drowned Quarter',
    text: '"Know all by these presents that one third part of the Weir, its gates, its gallery and its tolls, stands to the bearer Vask and the heirs of Vask, as it has since the stone was laid." The Bank does not own the Weir. It keeps it. Those are different words.',
  },
  p7: {
    title: 'The gate ledger', where: 'The Weir gallery',
    text: 'Six years of springs. On each: GATES SHUT ON THE FLOOD, where the standing order says open. Beside each: a house number in the Low Rows, and "lien called". The hand is small and exact. It is the hand that wrote out your mother\'s debt for you on your first morning.',
  },
};

const ENDINGS: Record<string, { title: string; text: string }> = {
  open: {
    title: 'Let It Run',
    text: 'You throw all three levers. Under your feet the gates grind up into the stone and the harbour, for the first time in six years, drinks the whole flood.\n\nThe Low Rows will still get wet floors. They will not lose them. By morning there is a queue at the Bank window that reaches the Exchange steps: paper secured on drowned houses is not worth much when the houses stop drowning.\n\nNobody owns the tide tonight. The ledger stays open — the Shelf is yours to live in.',
  },
  hold: {
    title: 'Keep the Wheel',
    text: 'You set the gates by the standing order, lock the console, and put the key on a cord round your neck where your mother\'s was.\n\nA third of the Weir is yours by writ, and the hand on the levers is yours by fact. Ships will pay their tolls to a Vask. Your notes will pass at the Quay like coin, because the sea itself stands behind them.\n\nIt is exactly what Aurel Mott would have done. You will have to decide, every spring, whether you are different.',
  },
  sell: {
    title: 'Mott\'s Price',
    text: 'You put the writ on the Governor\'s desk and he puts fifteen hundred marks beside it, in coin, counted twice.\n\nThe gate ledger goes into his fire. The gates stay shut on the flood. You are, as of this morning, one of the richest people on the Shelf, and you know to the hand how high the water will stand in every house in the Low Rows.\n\nYour mother\'s notes were good when she wrote them. You find you still have one, in your coat.',
  },
};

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
    this.host.toast(`Ledger page found: ${PAGES[id].title}`, 'info');
  }

  // ───────────────────────── missions ─────────────────────────

  private define(): MissionDef[] {
    const site = (id: string) => () => ({ x: SITE[id].x, z: SITE[id].z });
    return [
      {
        id: 'm1', title: 'A House on Stilts', main: true,
        summary: 'Your mother, Tamsin Vask, is dead. She left you a house over the mud in the Low Rows, and the debt that stands against it.',
        objectives: [
          { text: 'Find the Vask house at the east end of the Low Rows boardwalk', done: (s) => s.near(SITE.vask.x, SITE.vask.z, 16) || s.flag('readLien') > 0, mark: site('vask') },
          { text: 'Read the notice on the deed post at the foot of its gangway', done: (s) => s.flag('readLien') > 0, mark: site('vask') },
          { text: 'Speak to the ledger clerk at the Sluice Bank, in town (by day)', done: (s) => s.flag('metOdalys') > 0, mark: site('bank') },
        ],
        onDone: (s) => s.start('m2'),
      },
      {
        id: 'm2', title: 'First Ebb', main: true,
        summary: 'Everything here is earned at low water. The Rakers\' Combine lets strangers glean the common pans — if they can cross the Causeway before the sea shuts it.',
        objectives: [
          { text: 'Cross the Causeway and speak to Harrow Tem at the Rakers\' Yard', done: (s) => s.flag('metHarrow') > 0, mark: site('yard') },
          { text: 'Rake 6 sacks of salt from the pans while they stand bare', done: (s) => s.sim.s.player.harvested >= 6, mark: () => PLACES.panField },
          { text: 'Sell salt at any market', done: (s) => s.sim.s.player.tradeProfit > 0, mark: site('yard') },
          { text: 'Tell Harrow how you got on', done: (s) => s.flag('skimmer') > 0, mark: site('yard') },
        ],
        onDone: (s) => s.start('m3'),
      },
      {
        id: 'm3', title: 'A Name Worth Something', main: true,
        summary: 'On the Shelf a person can issue notes like a bank can — if anyone will take them. Yours trade at pennies, because your mother\'s went unpaid. That can be changed, one note at a time.',
        objectives: [
          { text: 'Honour one of your mother\'s old notes (ask people who knew her)', done: (s) => (s.sim.s.flags.oldNotesPaid ?? 0) >= 1 },
          { text: 'Buy something at a market with a note of your own (tender: paper)', done: (s) => s.flag('paperIssued') > 0, mark: site('quay') },
          { text: 'See a note of yours paid — when it falls due, or early at the Bank', done: (s) => s.flag('paperHonoured') > 0, mark: site('bank') },
          { text: 'Speak to Odalys Brenn again', done: (s) => s.flag('knowCounting') > 0, mark: site('bank') },
        ],
        onDone: (s) => s.start('m4'),
      },
      {
        id: 'm4', title: 'What the Low Water Shows', main: true,
        summary: 'There is a quarter of the old town the sea took. It stands clear of the water only at the bottom of a spring ebb — a little while, twice a day, for two or three days in seven. Your mother kept her true books there.',
        objectives: [
          { text: 'Wait for a spring ebb (the Almanac shows them) and reach the Drowned Quarter', done: (s) => s.near(PLACES.drowned.x, PLACES.drowned.z, 60) || s.flag('strongbox') > 0, mark: () => PLACES.drowned },
          { text: 'Find the old Vask counting house and open the strongbox', done: (s) => s.flag('strongbox') > 0, mark: () => PLACES.countingHouse },
        ],
        onDone: (s) => s.start('m5'),
      },
      {
        id: 'm5', title: 'The Gate Ledger', main: true,
        summary: 'A third of the Weir is yours by writ. Whatever the Bank has been doing with the gates, it has been writing it down: banks always do. The gallery runs through the heart of the dam.',
        objectives: [
          { text: 'Enter the Weir gallery by the doorway in the west end of the dam', done: (s) => s.near(PLACES.weirGallery.x, PLACES.weirGallery.z, 70) && Math.abs(s.host.playerPos().y - WEIR.gallery) < 1.2 || s.flag('gateLedger') > 0, mark: () => PLACES.weirWest },
          { text: 'Read the gate ledger beside the console', done: (s) => s.flag('gateLedger') > 0, mark: () => PLACES.weirGallery },
          { text: 'Decide whom to tell: Harrow Tem, Reeve Pell Arrow, Sabe Quill — or Governor Mott himself', done: (s) => s.flag('ally') > 0 },
        ],
        onDone: (s) => s.start('m6'),
      },
      {
        id: 'm6', title: 'Whose Tide', main: true,
        summary: 'Three levers, six gates, and a writ that says you may. Whatever you do at the console, the whole Shelf will price it in by morning.',
        objectives: [{ text: 'Go to the gate console in the Weir gallery and choose', done: (s) => s.state.ending !== '', mark: () => PLACES.weirGallery }],
      },
      {
        id: 's1', title: 'Oil for the Light', main: false,
        summary: 'Wren Dask keeps the Drycrown Light on three flasks a week when it needs four. He knew your mother.',
        objectives: [{ text: 'Bring Wren Dask 4 flasks of lamp oil (he keeps the light from dusk to morning)', done: (s) => s.flag('s1done') > 0, mark: site('light') }],
      },
      {
        id: 's2', title: 'Maud\'s Flour', main: false,
        summary: 'Kelp is the Low Rows\' flour, and the bakery is short of it.',
        objectives: [{ text: 'Bring Maud Kettering 8 bales of kelp', done: (s) => s.flag('s2done') > 0, mark: site('bakery') }],
      },
      {
        id: 's3', title: 'The Empty House', main: false,
        summary: 'No. 8 Low Rows has stood empty since the Bank put the last family out. Tobin Kettering knows two cutters who would rent a dry floor.',
        objectives: [
          { text: 'Buy the deed to No. 8 Low Rows', done: (s) => s.sim.plot('row8')!.owner === 'player', mark: site('row8') },
          { text: 'Repair it (timber and labour) until it is sound', done: (s) => s.sim.plot('row8')!.owner === 'player' && s.sim.plot('row8')!.condition > 0.9, mark: site('row8') },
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
    this.host.toast(`${m.main ? 'New chapter' : 'A favour asked'}: ${m.title}`, 'info');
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
        this.host.toast(`${m.main ? 'Chapter closed' : 'Favour done'}: ${m.title}`, 'good');
        m.onDone?.(this);
        changed = true;
      }
    }
    return changed;
  }

  missionViews(): MissionView[] {
    const view = (m: MissionDef, state: MissionView['state']): MissionView => ({
      id: m.id, title: m.title, summary: m.summary, main: m.main, state,
      objectives: m.objectives.map((o, i) => ({ text: o.text, done: state === 'done' || this.flag(`${m.id}:${i}`) > 0 })),
    });
    return [
      ...this.state.active.map((id) => view(this.missions.find((m) => m.id === id)!, 'active')),
      ...this.state.done.map((id) => view(this.missions.find((m) => m.id === id)!, 'done')).reverse(),
    ];
  }

  pageViews(): PageView[] {
    return Object.entries(PAGES).map(([id, p]) => ({ id, ...p, found: this.state.pages.includes(id) }));
  }

  marks(): MapMark[] {
    const out: MapMark[] = [];
    for (const id of this.state.active) {
      const m = this.missions.find((x) => x.id === id)!;
      const idx = m.objectives.findIndex((_, i) => !this.flag(`${id}:${i}`));
      const pos = idx >= 0 ? m.objectives[idx].mark?.(this) : null;
      if (pos) out.push({ x: pos.x, z: pos.z, label: m.title, kind: 'mission' });
    }
    for (const c of this.sim.s.contracts) if (c.taken) out.push({ x: SITE[c.site].x, z: SITE[c.site].z, label: `Deliver ${c.qty} ${GOOD_INFO[c.good].name.toLowerCase()}`, kind: 'contract' });
    out.push({ x: SITE.vask.x, z: SITE.vask.z, label: 'Home', kind: 'home' });
    return out;
  }

  // ───────────────────────── dialogue ─────────────────────────

  private say(speaker: string, role: string, agentId: number, text: string, options: [string, string, (() => DialogueView | null | void)?, string?, boolean?][]): DialogueView {
    this.handlers.clear();
    const opts: DialogueOption[] = options.map(([id, label, fn, hint, disabled]) => {
      this.handlers.set(id, fn ?? (() => null));
      return { id, label, hint, disabled };
    });
    this.current = { speaker, role, agentId, text, options: opts };
    return this.current;
  }

  private narrate(title: string, text: string, options: [string, string, (() => DialogueView | null | void)?, string?, boolean?][]): DialogueView {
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

  private root(a: Agent, text: string): DialogueView {
    const sim = this.sim;
    const p = sim.s.player;
    const back = (line: string) => () => this.root(a, line);
    const o: [string, string, (() => DialogueView | null | void)?, string?, boolean?][] = [];
    this.storyOptions(a, o);
    if (a.oldNote > 0) {
      o.push(['note', 'You hold one of my mother\'s notes. I want to pay it.', () => {
        const r = act.redeemOldNote(sim, a.id);
        this.host.sfx(r.ok ? 'coins' : 'deny');
        return this.root(a, r.ok ? `${r.msg} "Tamsin wrote that for a winter's bread. I never thought to see it made good."` : r.msg);
      }, `${a.oldNote} marks`, p.cash < a.oldNote]);
    }
    for (const c of sim.s.contracts) {
      if (c.agent !== a.id || !c.taken) continue;
      o.push([`c${c.id}`, `I have your ${c.qty} ${GOOD_INFO[c.good].name.toLowerCase()}.`, () => {
        const r = act.deliverContract(sim, c.id);
        this.host.sfx(r.ok ? 'coins' : 'deny');
        return this.root(a, r.ok ? `"On the day, too." ${r.msg}` : r.msg);
      }, `+${c.pay} marks`, p.inv[c.good] < c.qty]);
    }
    const ask = act.loanAsk(sim, a.id);
    if (ask > 0) {
      o.push(['lend', `You look short. I could lend you ${ask} marks.`, () => {
        const r = act.lendTo(sim, a.id, ask);
        this.host.sfx(r.ok ? 'coin' : 'deny');
        return this.root(a, r.ok ? `"I will not forget it. Three days." ${r.msg}` : r.msg);
      }, `${(ask * 1.12).toFixed(0)} back in 3 days`, p.cash < ask]);
    }
    o.push(['work', 'How is the work?', back(workLine(sim, a))]);
    o.push(['news', 'What do you hear?', back(gossipLine(sim, a))]);
    const giftGood = (['bread', 'fish'] as const).find((g) => p.inv[g] > 0);
    if (giftGood && a.wellbeing < 0.75) {
      o.push(['gift', `Here — take a ${GOOD_INFO[giftGood].unit}.`, () => {
        const r = act.gift(sim, a.id, giftGood);
        return this.root(a, r.ok ? `${r.msg} "I will remember that."` : r.msg);
      }]);
    }
    o.push(['bye', 'Good tide to you.']);
    return this.say(a.name, a.role, a.id, text, o);
  }

  /** Lines that belong to the plot, keyed to who you are talking to and how far things have gone. */
  private storyOptions(a: Agent, o: [string, string, (() => DialogueView | null | void)?, string?, boolean?][]): void {
    const sim = this.sim;
    const p = sim.s.player;
    const line = (speakerText: string, extra?: () => void) => () => {
      extra?.();
      return this.root(a, speakerText);
    };
    const hasLedger = this.flag('gateLedger') > 0 && !this.flag('ally');
    switch (a.name) {
      case 'Odalys Brenn':
        if (!this.flag('metOdalys')) {
          o.push(['s_od1', 'I am Ione Vask. I have come about my mother\'s house.', () =>
            this.say(a.name, a.role, a.id,
              `"Tamsin Vask's girl." She does not look up until she has finished the line she is writing. "Your mother died owing this Bank four hundred marks. The house on stilts is what stands behind it. The lien falls due at midnight on the eighth day — in coin. The Governor does not take his own scrip for liens."\n\nShe turns the ledger so you can read it. The hand is small and exact.\n\n"Her notes still turn up, you know. Dead paper. People keep them in drawers, the way you keep a tooth."`,
              [
                ['a', 'How am I to find four hundred marks in eight days?', line('"The way anyone here finds anything: at low water. Harrow Tem at the Rakers\' Yard lets strangers glean the common pans. Cross the Causeway while it is dry — the Almanac will tell you when. And Miss Vask: salt is cheap where it is raked and dear where it is not. The sea decides which is which."', () => this.set('metOdalys'))],
                ['b', 'And if I cannot?', line('"Then the house is the Bank\'s and you are its tenant, at four marks a day. It is not the worst thing. Half the Low Rows lives that way." A pause. "It is how the other half will, too, sooner or later."', () => this.set('metOdalys'))],
              ])]);
        } else if (this.state.done.includes('m2') && this.flag('m3:2') && !this.flag('knowCounting')) {
          o.push(['s_od2', 'People are taking my paper again.', () =>
            this.say(a.name, a.role, a.id,
              `"I had noticed. I notice everything that passes this window." She caps her pen. "Your mother's notes did not go bad because she was careless, Miss Vask. They went bad in a single week, six springs ago, and afterwards the books that would have shown why could not be found.\n\nShe did not keep them here. She kept them in the old Vask counting house — in the quarter the sea took. It stands clear at the bottom of a spring ebb and at no other time. I would look for a strongbox. I would not tell the Governor I had looked."`,
              [['a', 'Why are you telling me this?', line('"Because I am a ledger clerk," she says, "and I cannot abide a set of books that does not balance."', () => this.set('knowCounting'))]])]);
        } else if (this.flag('gateLedger') && !this.flag('odalys')) {
          o.push(['s_od3', 'The gate ledger is in your hand, Odalys.', () =>
            this.say(a.name, a.role, a.id,
              `She is quiet for the length of a held breath.\n\n"Yes. I kept the false book because he paid me to, and I hid your mother's true one because I could not bring myself to burn it. And every spring since, when Vask paper went for pennies, I bought it. All of it I could find." She unlocks a drawer. It is full of notes in your mother's hand. "Two hundred marks at face. If the Weir is yours, these are worth more than this Bank. I always meant them for you. I also always meant to be rich. You may decide which of those I get."`,
              [
                ['a', 'Then they are a debt I owe you, like any other.', line('"Spoken like an issuer." She almost smiles. "Pay me when you can. Or do not, and see what the Rows makes of a Vask who defaults twice."', () => {
                  this.set('odalys');
                  a.oldNote = 200;
                  sim.remember(a, 'heard well of you', 20);
                })],
                ['b', 'You watched those houses drown.', line('"I counted them," she says. "It is the only thing I know how to do."', () => {
                  this.set('odalys');
                  a.oldNote = 200;
                  sim.remember(a, 'let down', -15);
                })],
              ])]);
        }
        if (hasLedger) o.push(['s_od4', 'What will you do when I show this to someone?', line('"Whatever the books require. I would start with the Reeve if you want law, Harrow Tem if you want justice, and Sabe Quill if you want money. I would not start with the Governor unless you have already decided what you are worth."')]);
        break;
      case 'Harrow Tem':
        if (this.state.active.includes('m2') && !this.flag('metHarrow')) {
          o.push(['s_ha1', 'The clerk at the Bank said you let strangers glean.', () =>
            this.say(a.name, a.role, a.id,
              `"The clerk at the Bank." He spits, neatly, off the edge of the boards. "Aye. Custom of the common pans: a stranger may take ten sacks an ebb from the east corner and no more. We are watching, and we can all count to ten.\n\nWait for the pans to stand bare — the staves out there are banded by the metre; the pans dry at about the half-mark below the red. Then rake. Hold your hand to it; salt does not jump into a sack. Sell here, or carry it to town if the Causeway has been shut a while: they pay better for what they could not get."`,
              [['a', 'Ten sacks an ebb. Understood.', line('"Your mother held a share in these pans, once. Before." He goes back to his rake. "Mind the water behind you. It comes back faster than it left."', () => {
                this.set('metHarrow');
                act.addStanding(sim, 'combine', 4);
              })]])]);
        } else if (this.state.active.includes('m2') && this.flag('m2:2') && !this.flag('skimmer')) {
          o.push(['s_ha2', 'I raked. I sold. I have salt in my boots.', line('"You rake like a clerk. But you rake." He jerks his chin east. "Tamsin\'s old mudskate has been rotting under your house six years. I had the lads put a new runner on her this morning. She will plane on water and on wet mud and on nothing else — put her on dry ground and you will be carrying her. She is on the strand below your gangway."', () => {
            this.set('skimmer');
            this.host.giveSkimmer();
            act.addStanding(sim, 'combine', 8);
            sim.remember(a, 'heard well of you', 10);
          })]);
        }
        if (hasLedger) {
          o.push(['s_ha3', 'Harrow. Look at this. Six years of springs.', line('He reads it twice, slowly, moving his lips. Then he closes it very gently, like something that might go off. "Twenty-two houses. I carried furniture out of nine of them." He looks at the Weir. "Then we open them. All of them. Let the harbour drink what it was built to drink. The Combine will stand on that dam with you, girl. Go and throw the levers."', () => this.ally(1))]);
        }
        break;
      case 'Pell Arrow':
        if (hasLedger) {
          o.push(['s_pe1', 'Reeve. The Bank has been setting the gates against the Low Rows.', line('He goes grey. "I signed those foreclosures. Every one came with a tide table attached, and the tide table was — God. It was right. It was right because they made it right." He straightens his coat. "I can seal the Bank\'s books by noon. But the standing order for the gates is the Weir-holder\'s to set, not mine. If that writ is good, it is yours. Set them by the order and hold them, and the Hall will back you."', () => this.ally(2))]);
        } else if (!this.flag('pellTalk')) {
          o.push(['s_pe0', 'What does a Tide-Reeve actually do?', line(`"Collects the tithe — ${(sim.s.gov.tithe * 100).toFixed(1)} in the hundred this week — keeps the sea wall, pays the dole, and publishes the tide table that everyone's rent, wage and mortgage is written against. If the table is wrong, everything is wrong. So the table is never wrong." He says it like a prayer.`, () => this.set('pellTalk'))]);
        }
        break;
      case 'Sabe Quill':
        if (hasLedger) {
          o.push(['s_sa1', 'What is this worth to the Undertow?', line('Sabe reads the way other people eat. "Oh, this is lovely. This is the Governor\'s neck in a neat hand." A purse lands on the plank between you. "That is for letting me read it first. Now — a third of the Weir. I know captains who would rather pay their tolls to a Vask than to a bank, and I know which of them carry cargo the Reeve never sees. Hold that console, Ione. Open it and you are a hero for a week. Hold it and you are a house."', () => {
            p.cash += 120;
            this.ally(3);
          })]);
        } else if (!this.flag('sabeTalk')) {
          o.push(['s_sa0', 'What is this place?', line('"A ship that stopped. We buy what the tithe makes dear and sell what the Reeve does not need to hear about. No scrip — I do not hold other people\'s promises — and no paper but our own. You can walk out to us on the shoal at a low ebb, or sail any time. Do not be seen coming straight from the Hall."', () => this.set('sabeTalk'))]);
        }
        break;
      case 'Aurel Mott':
        if (hasLedger) {
          o.push(['s_au1', 'Governor. I have read the gate ledger. And I hold the Vask third.', line('He does you the courtesy of not pretending. "Then you know what the Low Rows is, Miss Vask. It is collateral. It always was; I merely stopped waiting for the weather." He writes a figure and turns it toward you. "Fifteen hundred marks, coin, for the writ and the book. You could buy the Exchange. Or you may go and play with the levers and find out what this town does to people who make its money worthless. Come to the console when you have decided who you are."', () => this.ally(4))]);
        } else if (!this.flag('aurelTalk')) {
          o.push(['s_au0', 'I am Tamsin Vask\'s daughter.', line('"I know who you are. Your mother believed a promise was worth what the person was worth. I believe it is worth what stands behind it. One of us died owing four hundred marks." He is not unkind about it. "Pay the lien, Miss Vask, and we need never speak again."', () => this.set('aurelTalk'))]);
        }
        break;
      case 'Wren Dask':
        if (!this.flag('s1') && !this.flag('s1done')) {
          o.push(['s_wr1', 'You knew my mother.', line('"Tamsin? She used to bring me oil when the Hall\'s allowance ran short. The light eats four flasks a week and they pay me for three." He looks at the lamp room the way you look at a child with a cough. "Bring me four flasks, Ione, and I will tell you what she told me the night before she died. I have been keeping it eleven years. It is heavy."', () => {
            this.set('s1');
            this.start('s1');
          })]);
        } else if (this.flag('s1') && !this.flag('s1done')) {
          o.push(['s_wr2', 'Four flasks of lamp oil, Wren.', line('He fills the reservoir before he says a word. Then: "She said: they can foreclose a house, Wren, they cannot foreclose a tide. And she said if her girl ever came, to send her where the water keeps its own books — the Reckoning Stones on the moor, and the high cistern past the mills. I never understood it. I think you are about to."', () => {
            p.inv.oil -= 4;
            this.set('s1done');
            this.findPage('p4');
            sim.remember(a, 'delivered', 22);
            act.addStanding(sim, 'reeve', 5);
          }), '4 lamp oil', p.inv.oil < 4]);
        }
        break;
      case 'Maud Kettering':
        if (!this.flag('s2') && !this.flag('s2done')) {
          o.push(['s_ma1', 'You look like someone short of something.', line(`"Kelp. Always kelp. It is ${sim.price('exchange', 'kelp').toFixed(1)} a bale at the Exchange and the cutters only work when the beds stand bare. Bring me eight bales and I will pay over the board price — and I have something of your mother's you should see."`, () => {
            this.set('s2');
            this.start('s2');
          })]);
        } else if (this.flag('s2') && !this.flag('s2done')) {
          o.push(['s_ma2', 'Eight bales of kelp for the ovens.', line('"Bless your wet feet." She counts coin into your hand, then takes a recipe book down and opens it at a pressed note. "Read that. That is what money looked like before the Bank explained to us what money was."', () => {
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
          }), '8 kelp → 34 marks', p.inv.kelp < 8]);
        }
        break;
      case 'Tobin Kettering':
        if (!this.flag('s3') && sim.plot('row8')!.owner !== 'player') {
          o.push(['s_to1', 'Who lives at No. 8?', line(`"Nobody. Not since the Bank put the Arlecks out after the spring flood. It is rotting and the Bank will take ${act.plotPrice(sim, 'row8').toFixed(0)} marks for it today — less after the next flood, if you have the nerve to wait. Mend it and I know two cutters sleeping four to a room who would pay rent for a dry floor."`, () => {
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
    if (kind === 'lore' && ref === 'stones') {
      this.findPage('p2');
      return this.narrate('The Reckoning Stones', 'Nine standing stones in a ring, each a little taller than the last, each cut with a year. The custom is one stone for every metre of the highest tide anyone living has seen.\n\nEight are furred with lichen. The ninth is clean, pale, and six years old.', [['ok', 'Step back.']]);
    }
    if (kind === 'lore' && ref === 'cistern') {
      this.findPage('p3');
      const amp = tideAmplitude(sim.s.t, 1);
      return this.narrate('The high cistern', `A brass gauge, older than the Bank, fed by a culvert straight from the open sea: no gates between this water and the moon. Today it reads a range of ${amp.toFixed(1)} m either side of the mean.\n\nSomeone has scratched a column of small figures into the stone beside it, spring after spring. The last entries are in your mother's hand.`, [['ok', 'Step back.']]);
    }
    if (kind === 'strongbox') {
      if (this.flag('strongbox')) return this.narrate('The strongbox', 'Empty now, and open to the sea. The barnacles will have the hinges by summer.', [['ok', 'Leave it.']]);
      if (sea > DROWNED_ELEV + 0.75) return this.narrate('The strongbox', 'It is under water. You can feel the lid with your foot. You cannot work the hasp without drowning.', [['ok', 'Come back at a lower ebb.']]);
      if (this.flag('knowCounting') === 0 && !this.state.done.includes('m3')) {
        return this.narrate('The strongbox', 'An iron box, bolted to the flagstones of a roofless room. The hasp is seized with six years of salt. You would need to know there was a reason to break it.', [['ok', 'Leave it.']]);
      }
      return this.narrate('The strongbox', 'The hasp gives on the third blow.\n\nInside, wrapped in oilcloth and dry as the day it was folded: a ledger in your mother\'s hand, every Vask note ever issued and what stood behind it — and under the ledger, a single sheet with a seal the size of your palm.\n\n"One third part of the Weir, its gates, its gallery and its tolls, to the bearer Vask."\n\nBehind you, quite softly, the tide turns.', [
        ['take', 'Take the writ and the ledger. Go — the water is coming.', () => {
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
      if (!this.flag('strongbox')) return this.narrate('A ledger on a desk', 'A heavy book, chained to its desk and locked with a brass clasp stamped SLUICE BANK. Whatever it records, it is not for the public.', [['ok', 'Leave it.']]);
      if (this.flag('gateLedger')) return this.narrate('The gate ledger', 'You know what it says. You could recite the house numbers.', [['ok', 'Close it.']]);
      return this.narrate('The gate ledger', 'The writ opens the clasp: a holder may inspect the gates\' book.\n\nSix years of spring tides. The standing order — framed on the wall above you — says OPEN ON THE FLOOD, so the harbour takes the surge. The ledger says, in a small exact hand, spring after spring: GATES SHUT ON THE FLOOD.\n\nWith the gates shut the bore has nowhere to go but along the shore and into the Low Rows. Beside each entry: a house number, and two words. "Lien called."\n\nYou know the hand. It wrote out your mother\'s debt for you on your first morning.', [
        ['ok', 'Take the ledger.', () => {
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
      return this.narrate('The tide bell', `Bronze, green at the lip, hung where the whole Shelf can hear it. It is rung at every high and every low water: the one sound here that every wage, rent and loan is written against.\n\nNext ${next[0].high ? 'high' : 'low'} water at ${fmtClock(next[0].t)} (${next[0].level.toFixed(1)} m); then ${next[1].high ? 'high' : 'low'} at ${fmtClock(next[1].t)}.`, [['ok', 'Step back.']]);
    }
    return null;
  }

  private console(): DialogueView {
    if (this.state.ending) return this.narrate('The gate console', `Three brass levers, set as you left them. The gates are ${this.state.ending === 'open' ? 'open to the flood' : this.state.ending === 'hold' ? 'on the standing order, under your key' : 'the Bank\'s again'}.`, [['ok', 'Step back.']]);
    if (!this.flag('strongbox')) return this.narrate('The gate console', 'Three brass levers, chained through the handles. A plate: BY WRIT OF THE HOLDERS ONLY.', [['ok', 'Step back.']]);
    if (!this.flag('ally')) return this.narrate('The gate console', 'The writ would open the chain. Your hand is on it.\n\nBut whatever you do here, the whole Shelf will wake up to it — and you have told nobody what you found. Somebody should know why, before the water changes.', [['ok', 'Not yet.']]);
    const ally = this.flag('ally');
    const who = ['', 'Harrow Tem and forty rakers are standing on the dam above you.', 'The Reeve\'s seal is already on the Bank\'s door.', 'Sabe Quill\'s boats are lying off the gates, lamps shuttered.', 'Governor Mott is waiting at the far end of the gallery with a strongbox and two porters.'][ally];
    return this.narrate('The gate console', `The chain falls away. Three levers; six gates; the sea leaning on the other side of the stone. ${who}\n\nThe standing order hangs framed on the wall: OPEN ON THE FLOOD. Beneath it, the false book. In your coat, the writ.`, [
      ['open', 'Throw all three. Open every gate and let it run.', () => this.end('open'), 'Lower floods. The Bank\'s paper burns.'],
      ['hold', 'Set the gates by the order — and keep the key.', () => this.end('hold'), 'You become the Weir-holder.'],
      ['sell', 'Take Mott\'s fifteen hundred and walk away.', () => this.end('sell'), '+1,500 marks. The Rows keeps drowning.', ally !== 4],
      ['wait', 'Not yet.'],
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
    this.host.ending(ENDINGS[kind].title, ENDINGS[kind].text);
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

