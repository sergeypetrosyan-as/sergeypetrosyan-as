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
import { formatPercent } from '../../../../i18n/src';
import { t } from '../i18n';

const by = (cast: string) => (text: string): Line => ({ speaker: castDef(cast).name, text, cast });
const juno = by('juno'), calder = by('marshal'), rosa = by('rosa'), marrow = by('preacher'), orla = by('bartender'), lou = by('cook');
const dist = (c: Ctx, p: Vec2) => Math.hypot(p.x - c.player.position.x, p.z - c.player.position.z);

/** Reach a point before a shared deadline stored in the run (`deadline`, in game time). */
function timedGoTo(pos: Vec2, radius: number, text: string): Step {
  return {
    text: (c) => t(c.fleet.current ? text : 'objectives.getBackInVehicle'),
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
    id: 'm1', title: 'missions.m1.title', kind: 'story', giver: 'juno', giverName: 'Juno Reyes', place: 'Palmwave Plaza',
    summary: 'missions.m1.summary',
    cash: 150, rewardText: 'missions.m1.reward', honor: 2,
    pitch: [
      juno('missions.m1.lines.juno1'),
      juno('missions.m1.lines.juno2'),
    ],
    steps: () => [
      until('missions.m1.obj.getInSolara', (c) => c.fleet.current !== null, () => [SOLARA]),
      say([juno('missions.m1.lines.juno3')]),
      goTo({ x: -120, z: 0 }, 13, 'missions.m1.obj.driveWest', true),
      say([you('missions.m1.lines.you1')]),
      goTo({ x: -160, z: -11 }, 9, 'missions.m1.obj.followRoute', true),
      until('missions.m1.obj.stepOut', (c) => c.fleet.current === null),
      goTo(ANCHORS.roomBed, 2.8, 'missions.m1.obj.findBed'),
      say([you('missions.m1.lines.you2')]),
    ],
    onComplete: (c) => {
      c.progress.flags.add('safehouse');
      c.hud.toast(t('missions.m1.unlocked'), 'good');
    },
  },
  {
    id: 'm2', title: 'missions.m2.title', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Dustwater', requires: ['m1'],
    summary: 'missions.m2.summary',
    cash: 300, rewardText: '$300', honor: 10,
    pitch: [
      calder('missions.m2.lines.calder1'),
      calder('missions.m2.lines.calder2'),
    ],
    steps: () => [
      setup((c) => { c.wanted.suspended = true; }),
      spawn('saloon', [['enforcer', -299, -3.5], ['gunner', -294, -2.5], ['enforcer', -304, -2], ['gunner', -289, 0.5]], { brain: 'guard', health: 0.85 }),
      goTo(ANCHORS.saloonPorch, 17, 'missions.m2.obj.goToSaloon'),
      checkpoint(),
      run((c) => {
        c.hostiles.alertGroup('m:saloon');
        c.hud.subtitle(t('speakers.redHand'), line('redhand'), 2.6);
      }),
      eliminate('saloon', 'missions.m2.obj.runThemOut'),
      talkTo('marshal', 'missions.m2.obj.report', [
        calder('missions.m2.lines.calder3'),
        calder('missions.m2.lines.calder4'),
      ]),
    ],
  },
  {
    id: 'm3', title: 'missions.m3.title', kind: 'story', giver: 'rosa', giverName: 'Rosa Calloway', place: 'Calloway Ranch', requires: ['m2'],
    summary: 'missions.m3.summary',
    cash: 450, rewardText: '$450', honor: 8,
    pitch: [
      rosa('missions.m3.lines.rosa1'),
      rosa('missions.m3.lines.rosa2'),
    ],
    steps: (c) => {
      let truck: Runner | null = null;
      const at: Vec2[] = [{ x: 0, z: 0 }];
      return [
        say([rosa('missions.m3.lines.rosa3')]),
        checkpoint(),
        {
          text: () => t(c.fleet.current ? 'missions.m3.obj.stopTruck' : 'missions.m3.obj.chaseTruck'),
          progress: () => t('missions.m3.truck', { percent: formatPercent(Math.max(0, Math.round(((truck?.health ?? 0) / 260) * 100)) / 100) }),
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
        say([you('missions.m3.lines.you1')]),
        (() => {
          const sacks = collect(at, 'missions.m3.obj.grabSacks');
          // Keep the wreck smoking and solid while the player loads up.
          return { ...sacks, update: (cx: Ctx, r: MissionRun, dt: number) => { truck?.update(dt); return sacks.update(cx, r, dt); } };
        })(),
        goTo(ANCHORS.ranchDropoff, 7, 'missions.m3.obj.bringFeed'),
        talkTo('rosa', 'missions.m3.obj.talkRosa', [
          rosa('missions.m3.lines.rosa4'),
          rosa('missions.m3.lines.rosa5'),
        ]),
      ];
    },
  },
  {
    id: 'm4', title: 'missions.m4.title', kind: 'story', giver: 'preacher', giverName: 'Ezekiel Marrow', place: 'Hollow Rest', requires: ['m2'],
    summary: 'missions.m4.summary',
    cash: 400, rewardText: '$400', honor: 6,
    pitch: [
      marrow('missions.m4.lines.marrow1'),
      marrow('missions.m4.lines.marrow2'),
    ],
    steps: () => [
      setup((c) => { c.wanted.suspended = true; }),
      setWeather('clear'),
      lapseTo(22.5, 'missions.m4.obj.waitNight'),
      checkpoint(),
      say([you('missions.m4.lines.you1')]),
      haunt(collect([ANCHORS.relicA, ANCHORS.relicB, ANCHORS.relicC], 'missions.m4.obj.findRelics'), 3, 5),
      haunt(goTo(ANCHORS.preacherVisitor, 2.6, 'missions.m4.obj.carryRelics'), 4, 4),
      eliminate('wraith', 'missions.m4.obj.layDead'),
      talkTo('preacher', 'missions.m4.obj.speakMarrow', [
        marrow('missions.m4.lines.marrow3'),
        marrow('missions.m4.lines.marrow4'),
      ]),
    ],
  },
  {
    id: 'm5', title: 'missions.m5.title', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Blackwater Field', requires: ['m3', 'm4'],
    summary: 'missions.m5.summary',
    cash: 600, rewardText: '$600', honor: 8,
    pitch: [
      calder('missions.m5.lines.calder1'),
      calder('missions.m5.lines.calder2'),
    ],
    steps: () => [
      setup((c) => {
        c.hostiles.resetCamp('oil');
        c.wanted.suspended = true;
      }),
      goTo(ANCHORS.oilOverlook, 16, 'missions.m5.obj.goToField'),
      checkpoint(),
      holdAt([ANCHORS.pumpA, ANCHORS.pumpB, ANCHORS.pumpC], 2.4, 'missions.m5.obj.plant', 'missions.m5.plantPrompt', (c, p) => {
        c.audio.dynamiteFuse();
        c.noise(p.x, p.z, 18);
      }),
      until('missions.m5.obj.getClear', (c) => dist(c, OIL_CENTRE) > 62, () => [ANCHORS.oilOverlook], 45),
      run((c) => {
        for (const p of [ANCHORS.pumpA, ANCHORS.pumpB, ANCHORS.pumpC]) c.explosives.detonate(p.x, 1.5, p.z, 9, 160, false);
        c.progress.flags.add('oil_sabotaged');
      }),
      cinematic(4.2, () => shotOf([-262, 16, 118], [-262, 22, 108], [OIL_CENTRE.x, 6, OIL_CENTRE.z], 4.2, 46), [you('missions.m5.lines.you1')]),
      talkTo('marshal', 'missions.m5.obj.return', [
        calder('missions.m5.lines.calder3'),
        calder('missions.m5.lines.calder4'),
      ]),
    ],
  },
  {
    id: 'm6', title: 'missions.m6.title', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Scorpion Gulch', requires: ['m5'],
    summary: 'missions.m6.summary',
    cash: 800, rewardText: '$800', honor: 10,
    pitch: [
      calder('missions.m6.lines.calder1'),
      calder('missions.m6.lines.calder2'),
    ],
    steps: () => [
      setup((c) => {
        c.hostiles.resetCamp('gulch');
        c.wanted.suspended = true;
      }),
      goTo(ANCHORS.gulchEntrance, 14, 'missions.m6.obj.ride'),
      checkpoint(),
      spawn('boss', [['brute', ANCHORS.gulchBoss.x, ANCHORS.gulchBoss.z]], { brain: 'guard' }),
      {
        text: 'missions.m6.obj.clearCamp',
        progress: (c) => t('objectives.left', { count: c.hostiles.alive('camp:gulch') + c.hostiles.alive('m:boss') }),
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
      say([you('missions.m6.lines.you1')]),
      talkTo('marshal', 'missions.m6.obj.bringLedger', [
        calder('missions.m6.lines.calder3'),
        calder('missions.m6.lines.calder4'),
      ]),
    ],
    onComplete: (c) => { c.progress.flags.add('gulch_cleared'); },
  },
  {
    id: 'm7', title: 'missions.m7.title', kind: 'story', giver: 'marshal', giverName: 'Marshal Ines Calder', place: 'Palmwave Plaza', requires: ['m6'],
    summary: 'missions.m7.summary',
    cash: 2000, rewardText: '$2,000', honor: 20,
    pitch: [
      calder('missions.m7.lines.calder1'),
      calder('missions.m7.lines.calder2'),
    ],
    steps: () => [
      goTo(PLAZA, 18, 'missions.m7.obj.getToPlaza'),
      checkpoint(),
      setup((c) => { c.wanted.suspended = true; }),
      setWeather('bloodmoon'),
      lapseTo(21.6, 'missions.m7.obj.moonRising'),
      cinematic(5.5, () => shotOf([8, 4, 44], [14, 9, 40], [60, 34, 12], 5.5, 44), [
        { speaker: 'Silas Kane', text: 'missions.m7.lines.kane1' },
        you('missions.m7.lines.you1'),
      ]),
      waveStep({ waves: 5, group: 'night' }),
      checkpoint(),
      say([{ speaker: 'Silas Kane', text: 'missions.m7.lines.kane2' }]),
      spawn('kane', [['kane', 25, 52], ['gunner', 18, 54], ['gunner', 32, 54]]),
      eliminate('kane', 'missions.m7.obj.bringDownKane'),
      wait(1.6),
      cinematic(6, (c) => {
        const p = c.player.position;
        return shotOf([p.x + 5, 2.2, p.z + 6], [p.x + 2.5, 3.4, p.z + 8], [p.x, 1.4, p.z], 6, 48);
      }, [you('missions.m7.lines.you2'), juno('missions.m7.lines.juno1')]),
    ],
    onComplete: (c) => {
      c.progress.flags.add('nightfall_done');
      c.progress.flags.add('gulch_cleared');
      c.env.weather.change('clear');
      c.hud.toast(t('missions.m7.unlocked'), 'good');
    },
  },
  {
    id: 's1', title: 'missions.s1.title', kind: 'side', giver: 'bartender', giverName: 'Mama Orla', place: 'Dustwater', requires: ['m2'],
    summary: 'missions.s1.summary',
    cash: 180, rewardText: '$180', honor: 6,
    pitch: [
      orla('missions.s1.lines.orla1'),
      orla('missions.s1.lines.orla2'),
    ],
    steps: () => [
      spawn('brawl', [['enforcer', -299, -1], ['enforcer', -295.5, 1.2], ['enforcer', -302.5, 1.6]], { brain: 'guard', health: 0.75 }),
      goTo(ANCHORS.saloonPorch, 7, 'missions.s1.obj.stepOutside'),
      checkpoint(),
      run((c, r: MissionRun) => {
        c.wanted.suspended = true;
        c.hostiles.alertGroup('m:brawl');
        const onShot = () => r.data.set('fired', 1);
        c.listeners.shot.add(onShot);
        r.cleanups.push(() => c.listeners.shot.delete(onShot));
      }),
      {
        ...eliminate('brawl', 'missions.s1.obj.knockOut'),
        timer: (_c, r) => (r.num('fired') ? 0 : undefined),
        failText: 'missions.s1.fail',
      },
      talkTo('bartender', 'missions.s1.obj.tellOrla', [orla('missions.s1.lines.orla3')]),
    ],
  },
  {
    id: 's2', title: 'missions.s2.title', kind: 'side', giver: 'cook', giverName: 'Big Lou', place: 'Midnight Diner', requires: ['m1'], repeatable: true,
    summary: 'missions.s2.summary',
    cash: 260, rewardText: '$260',
    pitch: [
      lou('missions.s2.lines.lou1'),
      lou('missions.s2.lines.lou2'),
    ],
    steps: () => [
      until('missions.s2.obj.getInVehicle', (c) => c.fleet.current !== null),
      run((c, r) => r.data.set('deadline', c.time + 180)),
      timedGoTo(ANCHORS.gasCounter, 12, 'missions.s2.obj.deliverFuel'),
      run((c) => { c.audio.cash(); c.hud.toast(t('missions.s2.oneDown'), 'info'); }),
      timedGoTo(ANCHORS.ranchDropoff, 10, 'missions.s2.obj.deliverRanch'),
    ],
  },
];
