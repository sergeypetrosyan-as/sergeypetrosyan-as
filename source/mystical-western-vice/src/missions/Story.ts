import type { Ctx } from '../game/Context';
import { you, type Line } from '../game/Director';
import type { Vec2 } from '../game/Types';
import { castDef } from '../npc/Cast';
import { line } from '../npc/Lines';
import { ANCHORS, VEHICLE_SPAWNS } from '../world/WorldMap';
import type { MissionDef, MissionRun, Step } from './MissionSystem';
import { Runner } from './Runner';
import { checkpoint, cinematic, collect, eliminate, goTo, holdAt, lapseTo, run, say, setup, setWeather, shotOf, spawn, talkTo, until, wait } from './Steps';
import { waveStep } from './Waves';

const by = (cast: string) => (text: string): Line => ({ speaker: castDef(cast).name, text, cast });
const juno = by('juno'), calder = by('marshal'), rosa = by('rosa'), marrow = by('preacher'), orla = by('bartender'), lou = by('cook');
const dist = (c: Ctx, p: Vec2) => Math.hypot(p.x - c.player.position.x, p.z - c.player.position.z);

/** Reach a point before a shared deadline stored in the run (`deadline`, in game time). */
function timedGoTo(pos: Vec2, radius: number, text: string): Step {
  return {
    text: (c) => (c.fleet.current ? text : 'Get back in a vehicle'),
    targets: () => [pos],
    timer: (c, r) => r.num('deadline') - c.time,
    update: (c) => dist(c, pos) < radius && c.fleet.current !== null,
  };
}

/** Wraiths keep rising near the player while a step runs. */
function haunt(step: Step, max: number, every: number): Step {
  const spot = { x: 0, z: 0 };
  let timer = 2;
  return {
    ...step,
    update: (c, r, dt) => {
      timer -= dt;
      if (timer <= 0 && c.hostiles.alive('m:wraith') < max) {
        timer = every;
        if (c.collision.nav.sampleRing(c.player.position.x, c.player.position.z, 13, 24, spot)) {
          c.hostiles.spawn('wraith', spot.x, spot.z, { group: 'm:wraith' });
          c.audio.spirit();
        }
      }
      return step.update(c, r, dt);
    },
  };
}

const SOLARA = VEHICLE_SPAWNS[0];
const OIL_CENTRE = { x: -258, z: 172 };
const PLAZA = { x: 25, z: 25 };

export const STORY: readonly MissionDef[] = [
  {
    id: 'm1', title: 'Dust on the Wind', kind: 'story', giver: 'juno', giverName: 'Juno Reyes', place: 'Palmwave Plaza',
    summary: 'Take the Solara out through the west gate and find your room at the Moonglow Motor Inn.',
    cash: 150, rewardText: '$150 · Safehouse', honor: 2,
    pitch: [
      juno("You're the drifter Doc Vane wired about. Good. I was starting to think the basin ate you."),
      juno("Keys are in the Solara. Your room's paid at the Moonglow, west past the gate. Don't scratch her."),
    ],
    steps: () => [
      until('Get in the Solara GT', (c) => c.fleet.current !== null, () => [SOLARA]),
      say([juno('West on the avenue, through the gate. And mind the freight crossing — it does not stop!')]),
      goTo({ x: -120, z: 0 }, 13, 'Drive west out of Vice', true),
      say([you('So that is the Red Basin. Looks hungry.')]),
      goTo({ x: -160, z: -11 }, 9, 'Follow Route 19 to the Moonglow Motor Inn', true),
      until('Step out of the car', (c) => c.fleet.current === null),
      goTo(ANCHORS.roomBed, 2.8, 'Find the bed in Room 1'),
      say([you('A bed, a wardrobe and a door that locks. It will do.')]),
    ],
    onComplete: (c) => {
      c.progress.flags.add('safehouse');
      c.hud.toast('Safehouse unlocked — sleep to save, heal and pass the time.', 'good');
    },
  },
  {
    id: 'm2', title: 'Bad Company', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Dustwater', requires: ['m1'],
    summary: "Red Hand gunhands are drinking at the Carved Moon and not paying. Run them out of Dustwater.",
    cash: 300, rewardText: '$300', honor: 10,
    pitch: [
      calder("New face. Good — the old ones are all bought. I've got Red Hand at Orla's bar, four of them, and one deputy with a broken arm."),
      calder('Kane sends them to remind us whose basin this is. Remind them back.'),
    ],
    steps: () => [
      setup((c) => { c.wanted.suspended = true; }),
      spawn('saloon', [['enforcer', -299, -3.5], ['gunner', -294, -2.5], ['enforcer', -304, -2], ['gunner', -289, 0.5]], { brain: 'guard', health: 0.85 }),
      goTo(ANCHORS.saloonPorch, 17, 'Go to the Carved Moon Saloon'),
      checkpoint(),
      run((c) => {
        c.hostiles.alertGroup('m:saloon');
        c.hud.subtitle('Red Hand', line('redhand'), 2.6);
      }),
      eliminate('saloon', 'Run the Red Hand out of Dustwater'),
      talkTo('marshal', 'Report to Marshal Calder', [
        calder("Four in the dust and my street's still standing. I'll take it."),
        calder("They'll be back with more. Rosa Calloway's been asking for a hand, and the old preacher at Hollow Rest too. Earn their trust and we can hit Kane where it hurts."),
      ]),
    ],
  },
  {
    id: 'm3', title: 'Iron Horse', kind: 'story', giver: 'rosa', giverName: 'Rosa Calloway', place: 'Calloway Ranch', requires: ['m2'],
    summary: "Rustlers drove off with the winter feed. Run their truck down on the Rattlesnake Loop and bring the feed home.",
    cash: 450, rewardText: '$450', honor: 8,
    pitch: [
      rosa("Calder said you'd come. Red Hand took my feed truck not ten minutes ago — a winter's worth, gone west on the Loop."),
      rosa('Ram it, shoot it, I do not care how. Just bring the sacks back.'),
    ],
    steps: (c) => {
      let truck: Runner | null = null;
      const at: Vec2[] = [{ x: 0, z: 0 }];
      return [
        say([rosa('Brown hauler, south side of the Loop, heading west. Go!')]),
        checkpoint(),
        {
          text: () => (c.fleet.current ? "Stop the rustlers' truck" : 'Get in a vehicle and chase the truck'),
          progress: () => `Truck ${Math.max(0, Math.round(((truck?.health ?? 0) / 260) * 100))}%`,
          targets: () => at,
          enter: (cx, r) => {
            // The loop is cleared of traffic so the chase is a duel, and the truck gets a head start.
            truck = new Runner(cx, -380, 100);
            cx.setDesertTraffic(false);
            r.cleanups.push(() => {
              truck?.dispose();
              truck = null;
              cx.setDesertTraffic(true);
            });
          },
          update: (_cx, _r, dt) => {
            if (!truck) return false;
            truck.update(dt);
            if (truck.stopped) truck.tail(at[0]);
            else { at[0].x = truck.x; at[0].z = truck.z; }
            return truck.stopped;
          },
        },
        say([you('End of the line.')]),
        (() => {
          const sacks = collect(at, 'Grab the feed sacks from the wreck');
          // Keep the wreck smoking and solid while the player loads up.
          return { ...sacks, update: (cx: Ctx, r: MissionRun, dt: number) => { truck?.update(dt); return sacks.update(cx, r, dt); } };
        })(),
        goTo(ANCHORS.ranchDropoff, 7, 'Bring the feed back to Calloway Ranch'),
        talkTo('rosa', 'Talk to Rosa', [
          rosa("Every sack. You've kept a herd alive this winter, drifter."),
          rosa("Kane wants my water, and he'll bleed me a truck at a time to get it. Tell Calder the Calloways stand with her."),
        ]),
      ];
    },
  },
  {
    id: 'm4', title: 'Grave Tidings', kind: 'story', giver: 'preacher', giverName: 'Ezekiel Marrow', place: 'Hollow Rest', requires: ['m2'],
    summary: 'Three relics were dug out of the graves at Hollow Rest. Find them after dark and bring them back to the altar.',
    cash: 400, rewardText: '$400', honor: 6,
    pitch: [
      marrow("The Red Hand dug in my yard, looking for carved stone. The dead objected, and they dropped what they'd found and ran."),
      marrow('Three relics lie among the graves. They only show themselves after dark. Bring them to the altar — and do not linger.'),
    ],
    steps: () => [
      setup((c) => { c.wanted.suspended = true; }),
      setWeather('clear'),
      lapseTo(22.5, 'Waiting for nightfall…'),
      checkpoint(),
      say([you('Lights between the headstones. That will be them.')]),
      haunt(collect([ANCHORS.relicA, ANCHORS.relicB, ANCHORS.relicC], 'Find the three relics among the graves'), 3, 5),
      haunt(goTo(ANCHORS.preacherVisitor, 2.6, 'Carry the relics to the chapel altar'), 4, 4),
      eliminate('wraith', 'Put the restless dead back down'),
      talkTo('preacher', 'Speak to Ezekiel Marrow', [
        marrow('Back where they belong. You have a steadier hand than the last fool who tried.'),
        marrow('Kane gathers these stones for the red moon. When it rises he means to take Vice with something worse than gunhands. Calder must know.'),
      ]),
    ],
  },
  {
    id: 'm5', title: 'Black Water', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Blackwater Field', requires: ['m3', 'm4'],
    summary: "Kane's money comes out of the ground at Blackwater. Plant charges on all three pumpjacks and get clear.",
    cash: 600, rewardText: '$600', honor: 8,
    pitch: [
      calder("Rosa's with us. Marrow too, in his way. Now we cut Kane's purse."),
      calder('Blackwater Field. Three pumps, three charges — the gunsmith left them on my desk. His guards will not like it.'),
    ],
    steps: () => [
      setup((c) => {
        c.hostiles.resetCamp('oil');
        c.wanted.suspended = true;
      }),
      goTo(ANCHORS.oilOverlook, 16, 'Go to Blackwater Field'),
      checkpoint(),
      holdAt([ANCHORS.pumpA, ANCHORS.pumpB, ANCHORS.pumpC], 2.4, 'Plant a charge on each pumpjack', 'Plant charge', (c, p) => {
        c.audio.dynamiteFuse();
        c.noise(p.x, p.z, 18);
      }),
      until('Get clear of the field', (c) => dist(c, OIL_CENTRE) > 62, () => [ANCHORS.oilOverlook], 45),
      run((c) => {
        for (const p of [ANCHORS.pumpA, ANCHORS.pumpB, ANCHORS.pumpC]) c.explosives.detonate(p.x, 1.5, p.z, 9, 160, false);
        c.progress.flags.add('oil_sabotaged');
      }),
      cinematic(4.2, () => shotOf([-262, 16, 118], [-262, 22, 108], [OIL_CENTRE.x, 6, OIL_CENTRE.z], 4.2, 46), [you('Let Kane count that.')]),
      talkTo('marshal', 'Return to Marshal Calder', [
        calder('They saw the fire from the bell tower. Kane is poorer tonight and twice as angry.'),
        calder('His lieutenant runs the camp at Scorpion Gulch. Break that, and Kane has to come out himself.'),
      ]),
    ],
  },
  {
    id: 'm6', title: 'Scorpion Gulch', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Scorpion Gulch', requires: ['m5'],
    summary: "Storm the Red Hand camp in the gulch and bring down Kane's lieutenant.",
    cash: 800, rewardText: '$800', honor: 10,
    pitch: [
      calder('North trail, past the bell tower. The gulch is a box: one way in, and they will see you coming unless you are careful.'),
      calder('The lieutenant is a mountain in a bowler hat. Buy buckshot.'),
    ],
    steps: () => [
      setup((c) => {
        c.hostiles.resetCamp('gulch');
        c.wanted.suspended = true;
      }),
      goTo(ANCHORS.gulchEntrance, 14, 'Ride the north trail to Scorpion Gulch'),
      checkpoint(),
      spawn('boss', [['brute', ANCHORS.gulchBoss.x, ANCHORS.gulchBoss.z]], { brain: 'guard' }),
      {
        text: 'Clear the camp and bring down the lieutenant',
        progress: (c) => `${c.hostiles.alive('camp:gulch') + c.hostiles.alive('m:boss')} left`,
        targets: (c) => {
          const boss = c.hostiles.pool.find((e) => e.alive && e.group === 'm:boss');
          return boss ? [boss.position] : [ANCHORS.gulchFire];
        },
        update: (c, r) => {
          // The camp may not have woken yet when the step starts.
          if (c.hostiles.alive('camp:gulch') > 0) r.data.set('seen', 1);
          return r.stepTime > 2 && c.hostiles.alive('m:boss') === 0 && (r.num('seen') === 0 ? r.stepTime > 6 : c.hostiles.alive('camp:gulch') === 0);
        },
      },
      say([you("Kane's ledger. 'Vice, under the red moon.' He is not hiding out here — he is marching.")]),
      talkTo('marshal', 'Bring the ledger to Marshal Calder', [
        calder("The red moon is tonight. He's going for Palmwave Plaza — take the heart and the city folds."),
        calder('I will hold Dustwater. Vice is yours, drifter. Be standing on that plaza when the moon comes up.'),
      ]),
    ],
    onComplete: (c) => { c.progress.flags.add('gulch_cleared'); },
  },
  {
    id: 'm7', title: 'Nightfall', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Palmwave Plaza', requires: ['m6'],
    summary: 'Silas Kane comes for Vice under the blood moon. Hold Palmwave Plaza, then end it.',
    cash: 2000, rewardText: '$2,000', honor: 20,
    pitch: [
      calder('No more errands. Get to the plaza and stock up on the way — Doc, the diner, whoever is still open.'),
      calder('When the moon turns, they will come from every street at once.'),
    ],
    steps: () => [
      goTo(PLAZA, 18, 'Get to Palmwave Plaza'),
      checkpoint(),
      setup((c) => { c.wanted.suspended = true; }),
      setWeather('bloodmoon'),
      lapseTo(21.6, 'The moon is rising…'),
      cinematic(5.5, () => shotOf([8, 4, 44], [14, 9, 40], [60, 34, 12], 5.5, 44), [
        { speaker: 'Silas Kane', text: 'Vice! The basin has come to collect.' },
        you('Then come and take it.'),
      ]),
      waveStep({ waves: 5, group: 'night' }),
      checkpoint(),
      say([{ speaker: 'Silas Kane', text: 'Enough. I will do it myself.' }]),
      spawn('kane', [['kane', 25, 52], ['gunner', 18, 54], ['gunner', 32, 54]]),
      eliminate('kane', 'Bring down Silas Kane'),
      wait(1.6),
      cinematic(6, (c) => {
        const p = c.player.position;
        return shotOf([p.x + 5, 2.2, p.z + 6], [p.x + 2.5, 3.4, p.z + 8], [p.x, 1.4, p.z], 6, 48);
      }, [you('Moon is going down. So is the Red Hand.'), juno('Drifter! You magnificent idiot — the whole city saw that.')]),
    ],
    onComplete: (c) => {
      c.progress.flags.add('nightfall_done');
      c.progress.flags.add('gulch_cleared');
      c.env.weather.change('clear');
      c.hud.toast('Nightfall Arena unlocked at the plaza totem.', 'good');
    },
  },
  {
    id: 's1', title: 'Last Call', kind: 'side', giver: 'bartender', giverName: 'Mama Orla', place: 'Dustwater', requires: ['m2'],
    summary: 'Three Red Hand brawlers are sleeping it off on the saloon porch. Throw them out — fists only.',
    cash: 180, rewardText: '$180', honor: 6,
    pitch: [
      orla("Three of Kane's boys on my porch, drunk and breaking chairs. I want them gone."),
      orla('No iron. Bullets in my walls are bad for trade. Use your hands.'),
    ],
    steps: () => [
      spawn('brawl', [['enforcer', -299, -1], ['enforcer', -295.5, 1.2], ['enforcer', -302.5, 1.6]], { brain: 'guard', health: 0.75 }),
      goTo(ANCHORS.saloonPorch, 7, 'Step outside'),
      checkpoint(),
      run((c, r: MissionRun) => {
        c.wanted.suspended = true;
        c.hostiles.alertGroup('m:brawl');
        const onShot = () => r.data.set('fired', 1);
        c.listeners.shot.add(onShot);
        r.cleanups.push(() => c.listeners.shot.delete(onShot));
      }),
      {
        ...eliminate('brawl', 'Knock out the brawlers — fists only (H to holster)'),
        timer: (_c, r) => (r.num('fired') ? 0 : undefined),
        failText: 'Orla said no guns.',
      },
      talkTo('bartender', 'Tell Orla it is done', [orla('Not a shot fired. You are welcome at my bar any night, drifter.')]),
    ],
  },
  {
    id: 's2', title: 'Special Delivery', kind: 'side', giver: 'cook', giverName: 'Big Lou', place: 'Midnight Diner', requires: ['m1'], repeatable: true,
    summary: 'Two hot orders, one for Last Drop Fuel and one for Calloway Ranch. They are no good cold.',
    cash: 260, rewardText: '$260',
    pitch: [
      lou('Two orders going out west and my boy quit this morning. Fuel stop first, then the Calloway place.'),
      lou('Three minutes. After that it is just chili in a box.'),
    ],
    steps: () => [
      until('Get in a vehicle', (c) => c.fleet.current !== null),
      run((c, r) => r.data.set('deadline', c.time + 180)),
      timedGoTo(ANCHORS.gasCounter, 12, 'Deliver to Last Drop Fuel'),
      run((c) => { c.audio.cash(); c.hud.toast('One down. Calloway Ranch next.', 'info'); }),
      timedGoTo(ANCHORS.ranchDropoff, 10, 'Deliver to Calloway Ranch'),
    ],
  },
];
