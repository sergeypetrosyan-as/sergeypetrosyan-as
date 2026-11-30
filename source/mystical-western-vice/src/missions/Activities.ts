import * as THREE from 'three';
import type { Enemy } from '../enemies/Enemy';
import type { Ctx } from '../game/Context';
import { PALETTE } from '../game/GameConfig';
import type { Vec2 } from '../game/Types';
import { ANCHORS } from '../world/WorldMap';
import type { MissionDef, MissionRun, Step } from './MissionSystem';
import { eliminate, goTo, run, setup, setWeather, spawn, wait } from './Steps';
import { SHARDS } from '../world/WorldMap';
import { waveStep } from './Waves';

const _col = new THREE.Color();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const dist = (c: Ctx, p: Vec2) => Math.hypot(p.x - c.player.position.x, p.z - c.player.position.z);
const quiet = () => undefined;

// ------------------------------------------------------------------ races
interface Course {
  id: string;
  title: string;
  place: string;
  start: Vec2;
  points: Vec2[];
  gold: number;
  par: number;
}

const COURSES: Course[] = [
  {
    id: 'race_loop', title: 'Rattlesnake Run', place: 'Basin Bypass', start: { x: -136, z: 7 }, gold: 62, par: 80,
    points: [
      { x: -130, z: -60 }, { x: -160, z: -100 }, { x: -315, z: -100 }, { x: -470, z: -100 }, { x: -500, z: -60 }, { x: -500, z: 60 },
      { x: -470, z: 100 }, { x: -315, z: 100 }, { x: -160, z: 100 }, { x: -130, z: 60 }, { x: -130, z: 0 },
    ],
  },
  {
    id: 'race_city', title: 'Vice Circuit', place: 'Oceanfront', start: { x: 108.5, z: 0 }, gold: 46, par: 60,
    points: [
      { x: 100, z: -60 }, { x: 60, z: -100 }, { x: -60, z: -100 }, { x: -100, z: -60 }, { x: -100, z: 60 }, { x: -60, z: 100 }, { x: 60, z: 100 }, { x: 100, z: 60 }, { x: 100, z: 0 },
    ],
  },
];

function raceStep(course: Course): Step {
  const next: Vec2[] = [];
  let beam = 0;
  return {
    text: (c) => (c.fleet.current ? 'Hit every checkpoint' : 'Get back in the car'),
    progress: (_c, r) => `${r.num('cp')} / ${course.points.length}`,
    targets: (_c, r) => { next[0] = course.points[Math.min(r.num('cp'), course.points.length - 1)]; return next; },
    timer: (_c, r) => course.par * 1.6 - r.stepTime,
    failText: 'Too slow — the clock ran out.',
    enter: (_c, r) => { r.data.set('cp', 0); },
    update: (c, r, dt) => {
      const i = r.num('cp');
      const p = course.points[i];
      beam -= dt;
      if (beam <= 0) {
        beam = 0.7;
        c.fx.spawnBeam(p.x, p.z, _col.set(PALETTE.rose));
      }
      if (c.fleet.current && dist(c, p) < 11) {
        r.data.set('cp', i + 1);
        c.audio.objective();
        if (i + 1 >= course.points.length) {
          const t = r.stepTime;
          const prize = t <= course.gold ? 420 : t <= course.par ? 230 : 90;
          const medal = t <= course.gold ? 'GOLD' : t <= course.par ? 'SILVER' : 'BRONZE';
          const best = c.progress.best(course.id, Math.round(t * 10) / 10, true);
          c.hud.banner({ kicker: `${medal} · ${t.toFixed(1)}s`, title: course.title.toUpperCase(), sub: best ? 'NEW BEST TIME' : `+$${prize}`, tone: 'passed' });
          c.audio.missionPassed();
          c.addCash(prize);
          c.progress.count('races');
          return true;
        }
      }
      return false;
    },
  };
}

function raceDef(course: Course): MissionDef {
  return {
    id: course.id, title: course.title, kind: 'activity', giver: '', giverName: 'Time trial', place: course.place, repeatable: true,
    summary: `Checkpoint race against the clock. Gold under ${course.gold}s, silver under ${course.par}s.`,
    cash: 0, rewardText: 'Up to $420', pitch: [], onDeath: quiet,
    steps: () => [raceStep(course)],
  };
}

// ---------------------------------------------------------- shooting gallery
const GALLERY_TIME = 30;

const gallery: MissionDef = {
  id: 'gallery', title: 'Bottle Line', kind: 'activity', giver: '', giverName: 'Iron & Powder', place: 'Dustwater', repeatable: true,
  summary: 'Ten bottles on the rail behind the gunsmith. Thirty seconds.',
  cash: 0, rewardText: '$8 a bottle, +$70 for a clean sweep', pitch: [], onDeath: quiet,
  steps: () => [{
    text: 'Shoot the bottles off the rail',
    progress: (c, r) => `${10 - c.props.bottlesStanding} / 10 · ${Math.max(0, Math.ceil(GALLERY_TIME - r.stepTime))}s`,
    enter: (c, r) => {
      c.props.setGallery(true);
      c.wanted.suspended = true;
      r.cleanups.push(() => c.props.setGallery(false));
    },
    update: (c, r) => {
      const hit = 10 - c.props.bottlesStanding;
      if (hit < 10 && r.stepTime < GALLERY_TIME) return false;
      const prize = hit * 8 + (hit === 10 ? 70 : 0);
      const best = c.progress.best('galleryBest', hit);
      c.hud.banner({ kicker: `${hit} / 10 BOTTLES`, title: hit === 10 ? 'CLEAN SWEEP' : 'TIME', sub: best && hit > 0 ? 'NEW BEST' : `+$${prize}`, tone: 'passed' });
      if (prize > 0) c.addCash(prize);
      return true;
    },
  }],
};

// -------------------------------------------------------------------- duel
const STAKE = 50;

function duelStep(): Step {
  let phase: 'ready' | 'steady' | 'draw' | 'over' = 'ready';
  let timer = 0, reaction = 0, drawAt = 0;
  let rival: Enemy | null = null;
  const end = (c: Ctx, state: 'won' | 'lost' | 'foul', detail: string) => {
    phase = 'over';
    timer = 2.6;
    c.hud.duel(state, detail);
  };
  return {
    text: 'Wait for the bell. Then draw.',
    enter: (c, r) => {
      const a = ANCHORS.duelRival;
      rival = c.hostiles.spawn('gunner', a.x, a.z, { group: 'm:duel', brain: 'guard' });
      if (rival) { rival.passive = true; rival.facing = a.yaw; }
      const p = ANCHORS.duelPlayer;
      c.teleport(p.x, p.z, p.yaw);
      c.cam.yaw = Math.PI;
      c.cam.pitch = 0.06;
      c.player.frozen = true;
      c.wanted.suspended = true;
      c.progress.cash -= STAKE;
      phase = 'ready';
      timer = 1.8;
      const wins = c.progress.stats.duelsWon ?? 0;
      reaction = Math.max(0.3, 0.62 - wins * 0.03) + Math.random() * 0.12;
      c.hud.duel('ready', `Stake $${STAKE}`);
      r.cleanups.push(() => {
        c.player.frozen = false;
        c.hud.duel(null);
      });
    },
    update: (c, _r, dt) => {
      timer -= dt;
      const fired = c.input.firePressed;
      if (phase === 'ready') {
        if (timer <= 0) { phase = 'steady'; timer = 1.4 + Math.random() * 2.6; c.hud.duel('steady'); }
      } else if (phase === 'steady') {
        if (fired) end(c, 'foul', `Drew early — stake forfeit`);
        else if (timer <= 0) { phase = 'draw'; drawAt = 0; c.hud.duel('draw'); c.audio.duelBell(); }
      } else if (phase === 'draw') {
        drawAt += dt;
        if (fired && drawAt < reaction) {
          c.audio.shoot('pistol');
          _a.set(c.player.position.x + 0.3, 1.35, c.player.position.z + 0.5);
          if (rival) {
            _b.set(rival.position.x, 1.4, rival.position.z);
            c.fx.tracer(_a, _b, _col.set(PALETTE.bone), 0.05);
            rival.kill(0, 1);
          }
          const streak = c.progress.stats.duelsWon ?? 0;
          const prize = STAKE + 150 + Math.min(10, streak) * 30;
          c.progress.count('duelsWon');
          c.progress.addHonor(1);
          c.addCash(prize);
          end(c, 'won', `${Math.round(drawAt * 1000)} ms · +$${prize}`);
        } else if (drawAt >= reaction) {
          c.audio.enemyShoot(10);
          if (rival) {
            _a.set(rival.position.x, 1.4, rival.position.z);
            _b.set(c.player.position.x, 1.3, c.player.position.z);
            c.fx.tracer(_a, _b, _col.set(PALETTE.hostile), 0.05);
          }
          c.damagePlayer(70, ANCHORS.duelRival.x, ANCHORS.duelRival.z);
          end(c, 'lost', `Too slow by ${Math.round((drawAt - reaction + 0.05) * 1000)} ms`);
        }
      } else if (timer <= 0) return true;
      return false;
    },
  };
}

const duel: MissionDef = {
  id: 'duel', title: 'High Noon', kind: 'activity', giver: '', giverName: 'Main Street', place: 'Dustwater', repeatable: true, hours: [10, 15],
  summary: `Stand on the line around noon. Draw on the bell, not before. $${STAKE} stake.`,
  cash: 0, rewardText: '$200 and up, rising with your streak', pitch: [], onDeath: quiet,
  steps: () => [duelStep()],
};

// ----------------------------------------------------------------- bounties
const BOUNTY_SITES: Array<Vec2 & { name: string }> = [
  { x: -470, z: 30, name: 'the west fence line' }, { x: -205, z: -135, name: 'north of the crossing' }, { x: -420, z: 150, name: 'the south flats' },
  { x: -545, z: 62, name: "the basin's edge" }, { x: -150, z: 150, name: 'the bypass scrub' }, { x: -380, z: -120, name: 'the north wash' },
];
const BOUNTY_NAMES = ['"Dutch" Malloy', 'Hattie Crane', 'One-Eye Bishop', '"Silk" Varga', 'Tom Ashdown', 'Marta Vey'];

function bountyDef(): MissionDef {
  let site = BOUNTY_SITES[0];
  let name = BOUNTY_NAMES[0];
  const spot = { x: 0, z: 0 };
  return {
    id: 'bounty', title: 'Bounty Hunt', kind: 'activity', giver: '', giverName: "Marshal's board", place: 'The Red Basin', repeatable: true, requires: ['m2'],
    summary: 'A posted Red Hand name and where they were last seen. Paid on proof.',
    cash: 350, honor: 3, rewardText: '$350', pitch: [], onDeath: quiet,
    steps: (c) => {
      const far = BOUNTY_SITES.filter((s) => dist(c, s) > 110);
      site = far[Math.floor(Math.random() * far.length)] ?? BOUNTY_SITES[0];
      name = BOUNTY_NAMES[Math.floor(Math.random() * BOUNTY_NAMES.length)];
      return [
        run((cx) => {
          cx.hud.toast(`Wanted: ${name}, last seen at ${site.name}.`, 'info');
          const kinds = ['gunner', 'enforcer', 'gunner', 'enforcer'] as const;
          kinds.forEach((kind, i) => {
            if (!cx.collision.nav.sampleRing(site.x, site.z, 2, 10, spot)) return;
            cx.hostiles.spawn(kind, spot.x, spot.z, { group: 'm:bounty', brain: 'guard', health: i === 0 ? 2.4 : 1 });
          });
        }),
        goTo(site, 45, `Ride out to ${site.name}`),
        eliminate('bounty', `Bring in ${name} and the gang`),
      ];
    },
  };
}

// -------------------------------------------------------------------- arena
function arenaStats(c: Ctx, r: MissionRun, won: boolean) {
  return {
    won, score: r.num('score'), kills: r.num('kills'), waves: r.num('wave'), accuracy: c.combat.accuracy,
    headshots: r.num('heads'), bestCombo: Math.max(1, r.num('combo')), time: c.time - r.num('start'), cash: Math.round(r.num('score') / 40),
  };
}

function arenaDef(): MissionDef {
  const waves = waveStep({ waves: 6, group: 'arena' });
  return {
    id: 'arena', title: 'Nightfall Arena', kind: 'activity', giver: '', giverName: 'The plaza totem', place: 'Palmwave Plaza', repeatable: true, requires: ['m7'],
    summary: 'Relive the night Kane came for Vice: six waves, a running score, and a combo that pays for speed.',
    cash: 0, rewardText: 'Cash by score', pitch: [],
    steps: () => [{
      ...waves,
      enter: (c, r) => {
        waves.enter?.(c, r);
        r.data.set('start', c.time);
        c.wanted.suspended = true;
      },
      update: (c, r, dt) => {
        if (!waves.update(c, r, dt)) return false;
        c.arenaResults(arenaStats(c, r, true));
        return true;
      },
    }],
    onDeath: (c, r) => c.arenaResults(arenaStats(c, r, false)),
  };
}

// --------------------------------------------------------------------- henge
const HENGE = ANCHORS.hengeAltar;
const ring = (n: number, r: number, phase: number) => Array.from({ length: n }, (_, i) => {
  const a = phase + (i / n) * Math.PI * 2;
  return ['wraith', HENGE.x + Math.cos(a) * r, HENGE.z + Math.sin(a) * r] as const;
});

const henge: MissionDef = {
  id: 'henge', title: 'Moonfall Trial', kind: 'activity', giver: '', giverName: 'The carved stones', place: 'Moonfall Henge', repeatable: true, hours: [20, 5],
  summary: 'Lay a hand on the altar after dark with three moon shards on you. Whatever answers, outlast it.',
  cash: 300, rewardText: '$300 · the stones point to two more shards', pitch: [], onDeath: quiet,
  steps: () => [
    setup((c) => {
      c.wanted.suspended = true;
      c.audio.spirit();
      c.hud.subtitle('The stones', 'You carry pieces of the moon. Show us you can keep them.', 4);
    }),
    setWeather('bloodmoon'),
    wait(2.5, 'The stones are waking…'),
    spawn('trial', ring(4, 11, 0)),
    eliminate('trial', 'Outlast the first circle'),
    run((c) => c.audio.spirit()),
    spawn('trial', ring(5, 12, 0.6)),
    eliminate('trial', 'Outlast the second circle'),
  ],
  onComplete: (c) => {
    let marked = 0;
    for (let i = 0; i < SHARDS.length && marked < 2; i++) {
      if (c.progress.shards.has(i) || c.progress.flags.has(`hint:${i}`)) continue;
      c.progress.flags.add(`hint:${i}`);
      marked++;
    }
    c.hud.banner({ kicker: 'MOONFALL TRIAL', title: 'THE STONES ARE QUIET', sub: marked ? `${marked} shard${marked > 1 ? 's' : ''} marked on your map` : '+$300', tone: 'passed' });
    c.audio.missionPassed();
  },
};

export const ACTIVITIES: readonly MissionDef[] = [...COURSES.map(raceDef), gallery, duel, bountyDef(), henge, arenaDef()];

/** Where each activity is started in the world. */
export interface ActivityTrigger {
  id: string;
  x: number;
  z: number;
  label: string;
  /** Must be driving to start (races). */
  vehicle: boolean;
  /** Cash needed up front. */
  stake: number;
  /** Moon shards the player must be carrying. */
  shards: number;
}

export const ACTIVITY_TRIGGERS: readonly ActivityTrigger[] = [
  ...COURSES.map((co) => ({ id: co.id, x: co.start.x, z: co.start.z, label: `Race: ${co.title}`, vehicle: true, stake: 0, shards: 0 })),
  { id: 'gallery', x: ANCHORS.galleryStand.x, z: ANCHORS.galleryStand.z, label: 'Shooting gallery: Bottle Line', vehicle: false, stake: 0, shards: 0 },
  { id: 'duel', x: ANCHORS.duelPlayer.x, z: ANCHORS.duelPlayer.z, label: `Duel at High Noon ($${STAKE} stake)`, vehicle: false, stake: STAKE, shards: 0 },
  { id: 'bounty', x: ANCHORS.bountyBoard.x, z: ANCHORS.bountyBoard.z, label: 'Take a bounty from the board', vehicle: false, stake: 0, shards: 0 },
  { id: 'arena', x: ANCHORS.arenaTotem.x, z: ANCHORS.arenaTotem.z + 1.6, label: 'Enter the Nightfall Arena', vehicle: false, stake: 0, shards: 0 },
  { id: 'henge', x: HENGE.x, z: HENGE.z, label: 'Touch the altar', vehicle: false, stake: 0, shards: 3 },
];
