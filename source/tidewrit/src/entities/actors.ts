import * as THREE from 'three';
import { Rng } from '../core/util.ts';
import type { Sim } from '../sim/sim.ts';
import type { Agent } from '../sim/types.ts';
import { NODE, NODES, PLACES, SITE, findRoute } from '../world/layout.ts';
import type { World } from '../world/world.ts';
import { Humanoid, lookFor } from './humanoid.ts';

const SHOW_RANGE = 230;

interface Actor {
  agent: Agent;
  body: Humanoid;
  pos: THREE.Vector3;
  heading: number;
  /** Remaining waypoints, nearest first. */
  path: THREE.Vector3[];
  dest: string;
  activity: string;
  inside: boolean;
  speed: number;
  pace: number;
  working: boolean;
  /** Seconds until this actor re-checks a blocked route. */
  retry: number;
  faceTimer: number;
}

function nearestNode(x: number, z: number): string {
  let best = NODES[0].id;
  let bd = Infinity;
  for (const n of NODES) {
    const d = (n.x - x) ** 2 + (n.z - z) ** 2;
    if (d < bd) {
      bd = d;
      best = n.id;
    }
  }
  return best;
}

/**
 * Gives every simulated person a body. The simulation decides where each agent should be
 * (`agent.dest`, `agent.activity`); actors find a route there that the tide currently allows,
 * walk it, work when they arrive and go indoors to sleep.
 */
export class Actors {
  readonly group = new THREE.Group();
  readonly list: Actor[] = [];
  private world: World;
  private rng = new Rng(8080);

  constructor(world: World) {
    this.world = world;
  }

  /** (Re)create bodies for a fresh simulation and put everyone where they belong right now. */
  bind(sim: Sim): void {
    for (const a of this.list) {
      this.group.remove(a.body.root);
      a.body.dispose();
    }
    this.list.length = 0;
    for (const agent of sim.s.agents) {
      const body = new Humanoid(lookFor(agent.id + 1, agent.role));
      this.group.add(body.root);
      const actor: Actor = {
        agent, body, pos: new THREE.Vector3(), heading: 0, path: [], dest: '', activity: '', inside: false, speed: 0, pace: 1.35 + ((agent.id * 37) % 10) * 0.045,
        working: false, retry: 0, faceTimer: 0,
      };
      this.list.push(actor);
    }
    this.settle(sim);
  }

  /** Put everyone exactly where the simulation says they are (after a load, or a night's sleep). */
  settle(sim: Sim): void {
    for (const a of this.list) {
      a.pos.copy(this.spotFor(a, sim));
      a.path.length = 0;
      a.dest = a.agent.dest;
      a.activity = a.agent.activity;
      a.inside = a.activity === 'sleep' || a.activity === 'home';
    }
  }

  /** Where exactly an actor should end up for its current activity. */
  private spotFor(a: Actor, sim: Sim): THREE.Vector3 {
    const { agent } = a;
    const b = this.world.built;
    const site = agent.dest;
    const indoors = agent.activity === 'sleep' || agent.activity === 'home';
    if (indoors && b.doors[site]) return b.doors[site];
    const firm = sim.firm(agent.firm);
    if (agent.activity === 'work' && firm) {
      // Out on the flats when the tide lets them; otherwise waiting at the works.
      const out = firm.tide === 'ebb' && sim.tideFactor(firm) > 0.15;
      if (out && firm.id === 'kelpers') return this.fieldSpot(PLACES.kelpField.x, PLACES.kelpField.z, 60, agent.id);
      if (out && (firm.id === 'combine' || firm.id === 'mott')) return this.fieldSpot(firm.id === 'combine' ? -520 : -410, 196, 44, agent.id);
      if (firm.id === 'reeve' && agent.role === 'Lightkeeper') return b.spots.light?.[0] ?? b.doors.light;
    }
    const spots = b.spots[site];
    if (spots?.length) return spots[(agent.id * 7 + Math.floor(sim.s.t / 3)) % spots.length];
    const s = SITE[site];
    return b.doors[site] ?? new THREE.Vector3(s?.x ?? 0, this.world.field.at(s?.x ?? 0, s?.z ?? 0), s?.z ?? 0);
  }

  private fieldSpot(cx: number, cz: number, r: number, id: number): THREE.Vector3 {
    const a = id * 2.4;
    const x = cx + Math.cos(a) * r * (0.3 + ((id * 13) % 7) / 10);
    const z = cz + Math.sin(a) * r * 0.5;
    return new THREE.Vector3(x, this.world.field.at(x, z), z);
  }

  /** Plan a walk from where the actor stands to `goal`, through the path graph, at this sea level. */
  private plan(a: Actor, goal: THREE.Vector3, sea: number): boolean {
    const from = nearestNode(a.pos.x, a.pos.z);
    const to = nearestNode(goal.x, goal.z);
    const direct = Math.hypot(goal.x - a.pos.x, goal.z - a.pos.z);
    a.path.length = 0;
    if (from !== to && direct > 30) {
      const route = findRoute(from, to, sea);
      if (!route) return false;
      for (const id of route) {
        const n = NODE[id];
        // Walk the edge of the road, not its crown: keeps people from marching in single file.
        const off = ((a.agent.id % 5) - 2) * 0.55;
        a.path.push(new THREE.Vector3(n.x + off, 0, n.z + off * 0.6));
      }
    }
    a.path.push(goal.clone());
    return true;
  }

  update(dt: number, sim: Sim, viewer: THREE.Vector3): void {
    const sea = sim.level();
    const col = this.world.col;
    for (const a of this.list) {
      const { agent } = a;
      a.retry -= dt;
      const changed = agent.dest !== a.dest || agent.activity !== a.activity;
      const firm = sim.firm(agent.firm);
      const tidal = agent.activity === 'work' && firm?.tide === 'ebb';
      if (changed || (a.retry <= 0 && (a.path.length === 0 ? tidal : false))) {
        const goal = this.spotFor(a, sim);
        if (changed || goal.distanceToSquared(a.pos) > 9) {
          if (this.plan(a, goal, sea)) {
            a.dest = agent.dest;
            a.activity = agent.activity;
            a.inside = false;
          } else a.path.length = 0;
        }
        a.retry = 6 + this.rng.next() * 6;
      }

      const dist = Math.hypot(a.pos.x - viewer.x, a.pos.z - viewer.z);
      const near = dist < SHOW_RANGE;
      if (a.path.length) {
        const wp = a.path[0];
        const dx = wp.x - a.pos.x;
        const dz = wp.z - a.pos.z;
        const d = Math.hypot(dx, dz);
        const depth = Math.max(0, sea - a.pos.y);
        // Nobody walks into deep water: wait for the tide instead.
        const speed = depth > 1.0 ? 0 : a.pace * (1 - Math.min(0.5, depth * 0.45)) * (near ? 1 : 1.6);
        if (d < Math.max(0.35, speed * dt)) {
          a.path.shift();
          if (!a.path.length) {
            a.inside = agent.activity === 'sleep' || agent.activity === 'home';
            a.heading += this.rng.range(-1, 1);
          }
        } else {
          a.pos.x += (dx / d) * speed * dt;
          a.pos.z += (dz / d) * speed * dt;
          const want = Math.atan2(dx, dz);
          let turn = want - a.heading;
          while (turn > Math.PI) turn -= Math.PI * 2;
          while (turn < -Math.PI) turn += Math.PI * 2;
          a.heading += turn * Math.min(1, dt * 7);
        }
        a.speed = speed;
        if (depth > 1.0 && a.retry <= 0) a.retry = 5;
      } else a.speed = 0;
      // Feet follow terrain, decks and ramps.
      const g = col.ground(a.pos.x, a.pos.z, a.pos.y + 0.5);
      a.pos.y += (g.y - a.pos.y) * Math.min(1, dt * 12);

      const root = a.body.root;
      root.visible = near && !a.inside;
      if (!root.visible) continue;
      a.working = !a.path.length && agent.activity === 'work' && !!firm && (firm.out !== null || firm.id === 'carriers') && sim.tideFactor(firm) > 0.15;
      // Idle people turn to face you when you come close.
      if (!a.path.length && dist < 4.5 && !a.working) {
        const want = Math.atan2(viewer.x - a.pos.x, viewer.z - a.pos.z);
        let turn = want - a.heading;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        a.heading += turn * Math.min(1, dt * 4);
      }
      root.position.copy(a.pos);
      root.rotation.y = a.heading;
      a.body.setMood(agent.wellbeing * 2 - 1.1 + agent.opinion / 200);
      a.body.animate(dt, a.speed, a.path.length ? 'walk' : a.working ? 'work' : 'idle', Math.max(0, sea - a.pos.y));
    }
  }

  /** The visible person nearest to a point, within `range` metres. */
  nearest(p: THREE.Vector3, range: number): Actor | null {
    let best: Actor | null = null;
    let bd = range;
    for (const a of this.list) {
      if (a.inside || !a.body.root.visible) continue;
      const d = Math.hypot(a.pos.x - p.x, a.pos.z - p.z);
      if (d < bd && Math.abs(a.pos.y - p.y) < 2.5) {
        bd = d;
        best = a;
      }
    }
    return best;
  }

  /** How many people are standing about within `range`: drives the crowd murmur. */
  crowd(p: THREE.Vector3, range: number): number {
    let n = 0;
    for (const a of this.list) if (!a.inside && Math.hypot(a.pos.x - p.x, a.pos.z - p.z) < range) n++;
    return n;
  }

  byAgent(id: number): Actor | undefined {
    return this.list[id];
  }
}

export type { Actor };
