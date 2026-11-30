import type { Hostiles } from '../enemies/Hostiles';
import type { NpcSystem } from '../npc/NpcSystem';
import type { CollisionWorld, RayHit } from '../world/CollisionWorld';
import { inCity, PLACES } from '../world/WorldMap';

const GROUP = 'law';
const MAX_LEVEL = 5;
/** Marshals in the field at each heat level. */
const SQUAD = [0, 2, 3, 4, 5, 6];
const LAW_PLACES = ['dustwater', 'motel', 'gas', 'drivein', 'ranch'];
const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };
const _c = { x: 0, z: 0 };

export interface WantedEvents {
  onLevel(level: number, rose: boolean): void;
  onCleared(): void;
  onLawSpawn(x: number, z: number): void;
}

/**
 * Heat: crimes seen by anyone raise it, marshals come hunting in numbers that
 * grow with it, and it cools only once they have lost sight of the player for
 * long enough.
 */
export class Wanted {
  level = 0;
  /** True while the law has lost the trail and the heat is draining. */
  cooling = false;
  private points = 0;
  private unseen = 0;
  private spawnTimer = 0;
  /** Seconds the system is switched off (missions that script their own law). */
  suspended = false;

  constructor(private readonly hostiles: Hostiles, private readonly npcs: NpcSystem, private readonly world: CollisionWorld, private readonly events: WantedEvents) {}

  /** Whether a crime at this point would be witnessed. */
  witnessed(x: number, z: number): boolean {
    if (inCity(x, z)) return true;
    for (const id of LAW_PLACES) {
      const p = PLACES.find((pl) => pl.id === id)!;
      if (Math.hypot(x - p.x, z - p.z) < p.radius + 10) return true;
    }
    return this.npcs.countNear(x, z, 38) > 0 || this.hostiles.alive(GROUP) > 0;
  }

  crime(points: number, x: number, z: number): void {
    if (this.suspended || !this.witnessed(x, z)) return;
    this.points = Math.min(MAX_LEVEL, this.points + points);
    this.unseen = 0;
    this.cooling = false;
    const level = Math.min(MAX_LEVEL, Math.ceil(this.points - 1e-6));
    if (level > this.level) {
      this.level = level;
      this.spawnTimer = Math.min(this.spawnTimer, 2.5);
      this.events.onLevel(level, true);
    }
  }

  /** Wipes the slate (bribe, respray, sleeping it off, death). */
  clear(silent = false): void {
    const had = this.level > 0;
    this.level = 0;
    this.points = 0;
    this.cooling = false;
    this.unseen = 0;
    for (const e of this.hostiles.pool) {
      if (e.alive && e.group === GROUP) { e.brain = 'guard'; e.alerted = false; e.homeX = e.position.x; e.homeZ = e.position.z; }
    }
    this.standDown = 12;
    if (had && !silent) this.events.onCleared();
  }

  private standDown = 0;

  update(dt: number, px: number, pz: number, py: number, playerAlive: boolean): void {
    if (this.standDown > 0) {
      this.standDown -= dt;
      if (this.standDown <= 0 && this.level === 0) this.hostiles.retireGroup(GROUP);
    }
    if (this.level === 0 || this.suspended) return;
    if (!playerAlive) return;

    let seen = false;
    let alive = 0;
    for (const e of this.hostiles.pool) {
      if (!e.alive || e.group !== GROUP) continue;
      alive++;
      if (e.seesPlayer) seen = true;
      // Marshals left far behind give up their position and are replaced.
      if (Math.hypot(e.position.x - px, e.position.z - pz) > 120) e.retire();
    }
    if (seen) {
      this.unseen = 0;
      if (this.cooling) {
        this.cooling = false;
        this.events.onLevel(this.level, false);
      }
    } else {
      this.unseen += dt;
      const patience = 10 + this.level * 4;
      if (this.unseen > patience) {
        if (!this.cooling) {
          this.cooling = true;
          this.events.onLevel(this.level, false);
        }
        if (this.unseen > patience + 9) {
          this.unseen = patience;
          this.level--;
          this.points = this.level;
          if (this.level === 0) {
            this.clear(true);
            this.events.onCleared();
            return;
          }
          this.events.onLevel(this.level, false);
        }
      }
    }

    this.spawnTimer -= dt;
    if (this.spawnTimer > 0 || this.cooling || alive >= SQUAD[this.level]) return;
    this.spawnTimer = 3.5 - this.level * 0.4;
    // Arrive from out of sight, at a distance that leaves time to react.
    for (let tries = 0; tries < 6; tries++) {
      if (!this.world.nav.sampleRing(px, pz, 34, 58, _c)) continue;
      if (tries < 4 && this.world.lineOfSight(_c.x, 1.5, _c.z, px, py + 1.5, pz, _hit)) continue;
      const e = this.hostiles.spawn('lawman', _c.x, _c.z, { group: GROUP, health: 1 + (this.level - 1) * 0.12, damage: 1 + (this.level - 1) * 0.08 });
      if (e) this.events.onLawSpawn(_c.x, _c.z);
      return;
    }
  }

  reset(): void {
    this.level = 0;
    this.points = 0;
    this.cooling = false;
    this.unseen = 0;
    this.standDown = 0;
    this.suspended = false;
  }
}
