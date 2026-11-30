import * as THREE from 'three';
import type { Vec2 } from '../game/Types';
import type { CollisionWorld } from '../world/CollisionWorld';
import { CAMPS } from '../world/WorldMap';
import { Enemy, type Brain, type EnemyKind } from './Enemy';
import { updateEnemy, type AIContext } from './EnemyAI';

export interface SpawnOptions {
  health?: number;
  damage?: number;
  speed?: number;
  brain?: Brain;
  group?: string;
}

interface Camp {
  id: string;
  posts: readonly Vec2[];
  kinds: readonly EnemyKind[];
  cx: number;
  cz: number;
  /** Story flag that retires the camp for good. */
  retiredBy: string;
  spawned: boolean;
  clearedDay: number;
}

const POOL: Array<[EnemyKind, number]> = [['enforcer', 10], ['gunner', 10], ['lawman', 8], ['wraith', 8], ['brute', 2], ['kane', 1]];
const CAMP_WAKE = 130;
const CAMP_SLEEP = 175;
const CAMP_RESPAWN_DAYS = 2;

function centre(posts: readonly Vec2[]): Vec2 {
  let x = 0, z = 0;
  for (const p of posts) { x += p.x; z += p.z; }
  return { x: x / posts.length, z: z / posts.length };
}

/**
 * Every hostile in the world: one pool shared by gang camps, the law, wraiths
 * and mission encounters. Enemies are addressed by `group` tags; camps spawn
 * their garrison when the player comes near and remember being cleared.
 */
export class Hostiles {
  readonly group = new THREE.Group();
  readonly pool: Enemy[] = [];
  private readonly camps: Camp[];
  private fieldTimer = 0;
  private campTimer = 0;
  onCampCleared: (id: string) => void = () => undefined;

  constructor(private readonly world: CollisionWorld) {
    for (const [kind, n] of POOL) {
      for (let i = 0; i < n; i++) {
        const e = new Enemy(kind);
        this.pool.push(e);
        this.group.add(e.character.root);
      }
    }
    const camp = (id: keyof typeof CAMPS, kinds: EnemyKind[], retiredBy: string): Camp => {
      const c = centre(CAMPS[id]);
      return { id, posts: CAMPS[id], kinds, cx: c.x, cz: c.z, retiredBy, spawned: false, clearedDay: -99 };
    };
    this.camps = [
      camp('gulch', ['enforcer', 'gunner', 'enforcer', 'gunner', 'gunner', 'enforcer', 'gunner', 'enforcer'], 'gulch_cleared'),
      camp('oil', ['gunner', 'enforcer', 'gunner', 'enforcer', 'gunner', 'enforcer'], 'oil_sabotaged'),
    ];
  }

  spawn(kind: EnemyKind, x: number, z: number, o: SpawnOptions = {}): Enemy | null {
    const e = this.pool.find((p) => !p.active && p.def.kind === kind);
    if (!e) return null;
    e.spawn(x, z, o.health ?? 1, o.damage ?? 1, o.speed ?? 1, o.brain ?? 'hunt', o.group ?? '');
    return e;
  }

  alive(group?: string): number {
    let n = 0;
    for (const e of this.pool) if (e.alive && (group === undefined || e.group === group)) n++;
    return n;
  }

  alertGroup(group: string): void {
    for (const e of this.pool) if (e.alive && e.group === group) { e.alerted = true; e.lostTimer = 0; }
  }

  /** Wakes guards within `radius` of a loud event. */
  alertNear(x: number, z: number, radius: number): void {
    for (const e of this.pool) {
      if (!e.alive || e.alerted) continue;
      if (Math.hypot(e.position.x - x, e.position.z - z) < radius) this.alertGroup(e.group);
    }
  }

  retireGroup(group: string): void {
    for (const e of this.pool) if (e.active && e.group === group) e.retire();
  }

  /** Forces a camp back to full strength the next time the player is near (mission set-up). */
  resetCamp(id: string): void {
    const camp = this.camps.find((c) => c.id === id);
    if (!camp) return;
    this.retireGroup(`camp:${id}`);
    camp.spawned = false;
    camp.clearedDay = -99;
  }

  campCleared(id: string, day: number): boolean {
    const camp = this.camps.find((c) => c.id === id);
    return !!camp && day - camp.clearedDay < CAMP_RESPAWN_DAYS;
  }

  update(dt: number, ai: AIContext, day: number, flags: ReadonlySet<string>): void {
    const p = ai.target;
    this.campTimer -= dt;
    if (this.campTimer <= 0) {
      this.campTimer = 0.5;
      for (const camp of this.camps) this.updateCamp(camp, p.x, p.z, day, flags);
    }

    let hunting = false;
    for (const e of this.pool) {
      if (!e.active) continue;
      if (e.alive && e.alerted) hunting = true;
      updateEnemy(e, dt, ai);
    }
    this.fieldTimer -= dt;
    if (hunting && this.fieldTimer <= 0) {
      this.fieldTimer = 0.35;
      this.world.nav.computeField(p.x, p.z);
    }
  }

  private updateCamp(camp: Camp, px: number, pz: number, day: number, flags: ReadonlySet<string>): void {
    const tag = `camp:${camp.id}`;
    const d = Math.hypot(px - camp.cx, pz - camp.cz);
    if (camp.spawned && flags.has(camp.retiredBy)) {
      // The story emptied this camp for good: stand it down without a "cleared" reward.
      this.retireGroup(tag);
      camp.spawned = false;
      return;
    }
    if (camp.spawned) {
      if (this.alive(tag) === 0) {
        camp.spawned = false;
        camp.clearedDay = day;
        this.onCampCleared(camp.id);
      } else if (d > CAMP_SLEEP) {
        this.retireGroup(tag);
        camp.spawned = false;
      }
      return;
    }
    if (flags.has(camp.retiredBy) || day - camp.clearedDay < CAMP_RESPAWN_DAYS || d > CAMP_WAKE || d < 45) return;
    camp.posts.forEach((post, i) => this.spawn(camp.kinds[i % camp.kinds.length], post.x, post.z, { brain: 'guard', group: tag }));
    camp.spawned = true;
  }

  updateVisuals(dt: number, cameraPos: THREE.Vector3, time: number): void {
    for (const e of this.pool) if (e.active) e.updateVisual(dt, cameraPos, time);
  }

  reset(): void {
    for (const e of this.pool) e.retire();
    for (const c of this.camps) { c.spawned = false; c.clearedDay = -99; }
  }

  dispose(): void {
    for (const e of this.pool) e.dispose();
  }
}
