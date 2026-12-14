import * as THREE from 'three';
import { relicGeometry, propMaterial } from '../effects/PropModels';
import type { EnemyKind } from '../enemies/Enemy';
import type { SpawnOptions } from '../enemies/Hostiles';
import type { Ctx } from '../game/Context';
import type { Line } from '../game/Director';
import type { Vec2, WeatherKind } from '../game/Types';
import { castDef } from '../npc/Cast';
import type { CameraShot } from '../player/ThirdPersonCamera';
import { ANCHORS } from '../world/WorldMap';
import { frac, t } from '../i18n';
import type { MissionRun, Step } from './MissionSystem';

const NONE: readonly Vec2[] = [];
const dist = (c: Ctx, p: Vec2) => Math.hypot(p.x - c.player.position.x, p.z - c.player.position.z);

/** Travel to a point, optionally required to arrive in a vehicle. `text` is a translation key. */
export function goTo(pos: Vec2, radius: number, text: string, needVehicle = false): Step {
  const target = [pos];
  return {
    text: (c) => t(needVehicle && !c.fleet.current ? 'objectives.findVehicle' : text),
    targets: (c) => (needVehicle && !c.fleet.current ? NONE : target),
    update: (c) => dist(c, pos) < radius && (!needVehicle || c.fleet.current !== null),
  };
}

/** Walk up to a cast member and speak; their lines play, then the step ends. */
export function talkTo(castId: string, text: string, lines: readonly Line[]): Step {
  const key = `want:${castId}`;
  return {
    text,
    targets: (c) => [ANCHORS[castDef(castId).anchor(c.progress.flags)]],
    enter: (_c, r) => { r.data.set(key, 1); r.data.set('talked', 0); },
    update: (c, r) => {
      if (r.num('talked') === 2) return true;
      if (r.num('talked') === 0 && r.take(`talk:${castId}`)) {
        r.data.set('talked', 1);
        r.data.set(key, 0);
        c.director.say(lines, () => r.data.set('talked', 2));
      }
      return false;
    },
    exit: (_c, r) => { r.data.set(key, 0); },
  };
}

/** Plays lines while the player keeps control. */
export function say(lines: readonly Line[]): Step {
  return {
    enter: (c, r) => { r.data.set('said', 0); c.director.say(lines, () => r.data.set('said', 1)); },
    update: (_c, r) => r.num('said') === 1,
  };
}

/** Runs a function once and moves on. */
export function run(fn: (c: Ctx, r: MissionRun) => void): Step {
  return { enter: fn, update: () => true };
}

/** Like `run`, but repeated whenever the mission rewinds to a checkpoint after it. */
export function setup(fn: (c: Ctx, r: MissionRun) => void): Step {
  return { enter: fn, update: () => true, replay: true };
}

export function wait(seconds: number, text?: string): Step {
  return { text, update: (_c, r) => r.stepTime >= seconds };
}

/** Marks the restart point for everything after it. */
export function checkpoint(): Step {
  return { checkpoint: true, update: () => true };
}

export type SpawnSpec = readonly [EnemyKind, number, number];

/** Spawns a tagged group of enemies. Mission groups are prefixed `m:` and removed on clean-up. */
export function spawn(group: string, list: readonly SpawnSpec[], opts: SpawnOptions = {}): Step {
  return setup((c) => {
    c.hostiles.retireGroup(`m:${group}`);
    for (const [kind, x, z] of list) c.hostiles.spawn(kind, x, z, { ...opts, group: `m:${group}` });
  });
}

/** Defeat every member of a group. The HUD points at the nearest survivor. */
export function eliminate(group: string, text: string): Step {
  const tag = `m:${group}`;
  const out: Vec2[] = [];
  return {
    text,
    progress: (c) => t('objectives.left', { count: c.hostiles.alive(tag) }),
    targets: (c) => {
      out.length = 0;
      let best = Infinity;
      for (const e of c.hostiles.pool) {
        if (!e.alive || e.group !== tag) continue;
        const d = dist(c, e.position);
        if (d < best) { best = d; out[0] = e.position; }
      }
      return out;
    },
    update: (c) => c.hostiles.alive(tag) === 0,
  };
}

/** Continue until a condition holds. */
export function until(text: string | ((c: Ctx, r: MissionRun) => string), done: (c: Ctx, r: MissionRun, dt: number) => boolean, targets?: (c: Ctx) => readonly Vec2[], seconds?: number): Step {
  return {
    text,
    targets,
    timer: seconds === undefined ? undefined : (_c, r) => seconds - r.stepTime,
    update: done,
  };
}

/** Pick up items scattered at points (walk over them). Relic meshes mark each one. */
export function collect(points: readonly Vec2[], text: string): Step {
  const left: Vec2[] = [];
  const meshes = new Map<Vec2, THREE.Mesh>();
  return {
    text,
    progress: () => frac(points.length - left.length, points.length),
    targets: () => left,
    enter: (c, r) => {
      left.length = 0;
      for (const p of points) {
        left.push(p);
        const m = new THREE.Mesh(relicGeometry(), propMaterial());
        m.position.set(p.x, 0.55, p.z);
        m.scale.setScalar(1.6);
        c.scene.add(m);
        meshes.set(p, m);
      }
      r.cleanups.push(() => {
        for (const m of meshes.values()) c.scene.remove(m);
        meshes.clear();
      });
    },
    update: (c) => {
      for (let i = left.length - 1; i >= 0; i--) {
        const m = meshes.get(left[i]);
        if (m) m.rotation.y = c.time * 1.5;
        if (dist(c, left[i]) > 1.8 || c.fleet.current) continue;
        if (m) { c.scene.remove(m); meshes.delete(left[i]); }
        left.splice(i, 1);
        c.audio.shard();
        c.fx.ring(c.player.position.x, 0.06, c.player.position.z, new THREE.Color(0xf1ede7), 2.5, 0.4);
      }
      return left.length === 0;
    },
  };
}

/** Hold the interact key at each point (plant a charge, cut a fence…). `text` and `label` are translation keys. */
export function holdAt(points: readonly Vec2[], seconds: number, text: string, label: string, onEach?: (c: Ctx, p: Vec2) => void): Step {
  const left: Vec2[] = [];
  return {
    text,
    progress: () => frac(points.length - left.length, points.length),
    targets: () => left,
    enter: (c, r) => {
      left.length = 0;
      r.interactables.length = 0;
      for (const p of points) {
        left.push(p);
        r.interactables.push({
          x: p.x, z: p.z, radius: 2.6, get label() { return t(label); }, hold: seconds, priority: 2, marker: 'objective',
          use: () => {
            const i = left.indexOf(p);
            if (i < 0) return;
            left.splice(i, 1);
            r.interactables.splice(r.interactables.findIndex((it) => it.x === p.x && it.z === p.z), 1);
            c.player.play('interact', 0.6);
            onEach?.(c, p);
          },
        });
      }
    },
    update: () => left.length === 0,
    exit: (_c, r) => { r.interactables.length = 0; },
  };
}

/** A scripted camera shot with letterbox; the player is frozen until it ends or is skipped. */
export function cinematic(seconds: number, shot: (c: Ctx) => CameraShot, lines: readonly Line[] = []): Step {
  return {
    enter: (c, r) => {
      c.cinematic(true);
      c.cam.playShot(shot(c));
      r.data.set('said', lines.length ? 0 : 1);
      if (lines.length) c.director.say(lines, () => r.data.set('said', 1));
    },
    update: (c, r) => (r.stepTime >= seconds && r.num('said') === 1) || (r.stepTime > 0.6 && c.input.take('Enter')),
    exit: (c) => {
      c.director.cancel();
      c.cinematic(false);
      c.cam.setMode(c.fleet.current ? 'vehicle' : 'foot', 0.9);
    },
  };
}

/** Builds a shot that drifts from one point to another while watching a target. */
export function shotOf(from: [number, number, number], to: [number, number, number], look: [number, number, number], seconds: number, fov = 50): CameraShot {
  const l = new THREE.Vector3(...look);
  return { from: new THREE.Vector3(...from), to: new THREE.Vector3(...to), lookFrom: l, lookTo: l, fov, duration: seconds };
}

/** Runs the clock forward to an hour (waiting for nightfall, sleeping). */
export function lapseTo(hour: number, text: string): Step {
  return {
    text,
    enter: (c) => c.env.lapseTo(hour, 5),
    update: (c) => !c.env.lapsing,
  };
}

/** Forces the weather for the rest of the mission. */
export function setWeather(kind: WeatherKind): Step {
  return setup((c) => c.env.weather.change(kind, true));
}

/** Shake off the marshals before carrying on. */
export function loseHeat(text: string): Step {
  return { text, progress: (c) => (c.wanted.cooling ? t('objectives.lostYou') : t('objectives.heat', { level: c.wanted.level })), update: (c) => c.wanted.level === 0 };
}
