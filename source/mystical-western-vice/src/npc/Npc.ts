import * as THREE from 'three';
import { rayHitHumanoid } from '../characters/HitBox';
import { Humanoid, type HumanoidAction, type HumanoidLook, type PoseState } from '../characters/Humanoid';
import type { ShotTarget } from '../player/PlayerCombat';
import type { CastDef } from './Cast';
import type { WalkNode } from './Sidewalks';

export type NpcState = 'walk' | 'pause' | 'chat' | 'hang' | 'sit' | 'post' | 'flee' | 'cower' | 'surrender' | 'stumble' | 'dead';

export const NPC_RADIUS = 0.36;

/**
 * A townsperson: rig, hit box and the blackboard its brain (NpcSystem) reads
 * and writes. Named cast members share the class; they hold a post instead of
 * wandering and cannot be killed.
 */
export class Npc implements ShotTarget {
  readonly character: Humanoid;
  readonly position = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();
  facing = 0;
  state: NpcState = 'walk';
  /** Counts down the current state. */
  timer = 0;
  targetX = 0;
  targetZ = 0;
  readonly node: WalkNode = { bi: 0, bj: 0, corner: 0 };
  sense: 1 | -1 = 1;
  walkSpeed = 1.5;
  health = 40;
  alive = false;
  active = false;
  /** Fading out before returning to the pool. */
  leaving = false;
  desert = false;
  /** Index into HANGOUTS / SEATS this NPC occupies, or -1. */
  spot = -1;
  seated = false;
  partner: Npc | null = null;
  threatX = 0;
  threatZ = 0;
  greetCooldown = 0;
  barkCooldown = 0;
  /** Seconds of hands-up under the gun; robbery completes past a threshold. */
  heldUp = 0;
  robbed = false;
  /** Set by a bullet; consumed by the brain on its next tick. */
  hurt = false;
  hitX = 0;
  hitZ = 0;
  killedByPlayer = false;
  talking = false;
  lookYaw = 0;
  action: HumanoidAction = 'none';
  fear = 0;
  stuck = 0;
  lastX = 0;
  lastZ = 0;
  /** Accumulated time for NPCs ticking at a reduced rate. */
  lodTime = 0;
  private fade = 0;
  private readonly pose: PoseState = { speed: 0, grounded: true, aim: 0, aimPitch: 0, kick: 0, swing: 0, armed: false };

  constructor(look: HumanoidLook, readonly cast: CastDef | null = null) {
    this.character = new Humanoid(look);
    this.character.root.visible = false;
  }

  get scale(): number {
    return this.character.root.scale.x / 0.88;
  }

  place(x: number, z: number, facing: number): void {
    this.position.set(x, 0, z);
    this.velocity.set(0, 0, 0);
    this.facing = facing;
    this.lastX = x;
    this.lastZ = z;
    this.alive = true;
    this.active = true;
    this.leaving = false;
    this.health = 40;
    this.hurt = false;
    this.robbed = false;
    this.heldUp = 0;
    this.partner = null;
    this.talking = false;
    this.fear = 0;
    this.stuck = 0;
    this.action = 'none';
    this.lookYaw = 0;
    this.greetCooldown = 2 + Math.random() * 6;
    this.barkCooldown = 0;
    this.fade = 0;
    this.character.reset();
    this.character.setOpacity(0);
    this.sync();
  }

  retire(): void {
    this.active = false;
    this.alive = false;
    this.partner = null;
    this.character.root.visible = false;
  }

  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number {
    if (!this.alive || !this.active) return -1;
    return rayHitHumanoid(this.position.x, this.position.y, this.position.z, this.scale * (this.seated ? 0.72 : 1), NPC_RADIUS, ox, oy, oz, dx, dy, dz, maxDist, out);
  }

  applyHit(damage: number, _head: boolean, dirX: number, dirZ: number): void {
    if (!this.alive) return;
    this.hurt = true;
    this.hitX = dirX;
    this.hitZ = dirZ;
    this.character.hitFlash();
    if (this.cast) return;
    this.health -= damage;
    this.killedByPlayer = true;
  }

  die(dirX: number, dirZ: number): void {
    if (!this.alive) return;
    this.alive = false;
    this.state = 'dead';
    this.timer = 14;
    this.partner = null;
    this.character.root.rotation.y = this.facing;
    this.character.startDeath(dirX, dirZ);
  }

  headWorld(out: THREE.Vector3): THREE.Vector3 {
    return this.character.headWorld(out);
  }

  /** Animates the rig. Returns true when a leaving NPC has fully faded out. */
  updateVisual(dt: number): boolean {
    const target = this.leaving ? 0 : 1;
    if (this.fade !== target) {
      this.fade = THREE.MathUtils.clamp(this.fade + (this.leaving ? -dt * 1.6 : dt * 2), 0, 1);
      this.character.setOpacity(this.fade);
      if (this.leaving && this.fade === 0) return true;
    }
    const p = this.pose;
    p.speed = Math.hypot(this.velocity.x, this.velocity.z);
    p.action = this.talking ? 'talk' : this.action;
    p.fear = this.fear;
    p.lookYaw = this.lookYaw;
    p.moveAngle = 0;
    this.character.update(dt, p);
    if (this.alive) this.sync();
    return false;
  }

  private sync(): void {
    const root = this.character.root;
    root.position.copy(this.position);
    root.rotation.y = this.facing;
  }

  dispose(): void {
    this.character.dispose();
  }
}
