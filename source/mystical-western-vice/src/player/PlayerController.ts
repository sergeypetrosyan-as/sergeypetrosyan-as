import * as THREE from 'three';
import { Humanoid, type HumanoidAction, type HumanoidLook, type PoseState } from '../characters/Humanoid';
import { PLAYER } from '../game/GameConfig';
import type { Input } from '../game/Input';
import type { Outfit, WeaponId } from '../game/Types';
import type { CollisionWorld, PushResult } from '../world/CollisionWorld';

const _push: PushResult = { hit: false, nx: 0, nz: 0 };

export interface MoveEvents {
  footstep: boolean;
  jumped: boolean;
  landed: boolean;
  /** Came down hard enough to stagger. */
  hardLanding: boolean;
  rolled: boolean;
}

function wrapAngle(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

function lookFor(outfit: Outfit, weapon: WeaponId): HumanoidLook {
  return {
    skin: 0xc49796,
    jacket: outfit.coat === 'none' ? outfit.shirtColor : outfit.coatColor,
    shirt: outfit.shirtColor,
    pants: outfit.pantsColor,
    shoes: 0x480e13,
    hair: 0x150607,
    mysticalWestern: 0xf1ede7,
    bulk: 1,
    height: 1,
    visor: false,
    weapon,
    hat: outfit.hat,
    hatColor: outfit.hatColor,
    coat: outfit.coat,
    coatColor: outfit.coatColor,
    bandana: outfit.bandana,
  };
}

/**
 * On-foot movement: camera-relative acceleration with separate braking,
 * stamina-limited sprint, crouch, dodge roll, buffered jumps with coyote time,
 * stepping onto low props and wall sliding. Facing turns at a limited rate
 * toward travel, or snaps to the camera while a weapon is in play.
 */
export class PlayerController {
  readonly character: Humanoid;
  readonly position = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();
  facing = 0;
  grounded = true;
  health: number = PLAYER.maxHealth;
  maxHealth: number = PLAYER.maxHealth;
  armor = 0;
  alive = true;
  inVehicle = false;
  stamina: number = PLAYER.stamina;
  maxStamina: number = PLAYER.stamina;
  crouching = false;
  sprinting = false;
  /** Weapon drawn; holstered characters move and look relaxed. */
  armed = false;
  /** Input ignored (dialogue, cinematics, menus over a live world). */
  frozen = false;
  /** Seconds since the player last fired; drives the strafe/aim stance. */
  combatTimer = 10;
  aimBlend = 0;
  kick = 0;
  private action: HumanoidAction = 'none';
  private actionTime = 0;
  private actionLength = 1;
  private rollLeft = 0;
  private rollX = 0;
  private rollZ = 1;
  private exhausted = false;
  private staminaIdle = 0;
  private sinceHurt = 100;
  private coyote = 0;
  private jumpBuffer = 0;
  private stepTimer = 0;
  private crouchBlend = 0;
  private turn = 0;
  private hitX = 0;
  private hitZ = 1;
  private readonly events: MoveEvents = { footstep: false, jumped: false, landed: false, hardLanding: false, rolled: false };
  private readonly pose: PoseState = { speed: 0, grounded: true, aim: 0, aimPitch: 0, kick: 0, swing: 0 };

  constructor(outfit: Outfit) {
    this.character = new Humanoid(lookFor(outfit, 'pistol'));
  }

  setOutfit(outfit: Outfit, weapon: WeaponId): void {
    this.character.setLook(lookFor(outfit, weapon));
  }

  spawn(pos: THREE.Vector3, facing: number): void {
    this.position.copy(pos);
    this.velocity.set(0, 0, 0);
    this.facing = facing;
    this.grounded = true;
    this.alive = true;
    this.inVehicle = false;
    this.crouching = false;
    this.frozen = false;
    this.rollLeft = 0;
    this.action = 'none';
    this.stamina = this.maxStamina;
    this.exhausted = false;
    this.combatTimer = 10;
    this.aimBlend = 0;
    this.character.reset();
    this.character.root.visible = true;
    this.sync();
  }

  get rolling(): boolean {
    return this.rollLeft > 0;
  }

  /** True during the first part of a roll: melee and bolts pass through. */
  get dodging(): boolean {
    return this.rollLeft > PLAYER.rollTime - PLAYER.rollDodge;
  }

  get bodyHeight(): number {
    return this.rolling ? 0.9 : THREE.MathUtils.lerp(PLAYER.height, PLAYER.crouchHeight, this.crouchBlend);
  }

  get busy(): boolean {
    return this.action !== 'none' || this.rolling;
  }

  /** Starts a one-shot body action (punch, throw, interact, drink, draw). */
  play(action: HumanoidAction, seconds: number): void {
    this.action = action;
    this.actionTime = 0;
    this.actionLength = seconds;
  }

  /** Applies damage after armour; returns the health actually lost. */
  damage(amount: number, fromX?: number, fromZ?: number): number {
    if (!this.alive) return 0;
    const absorbed = Math.min(this.armor, amount * 0.6);
    this.armor -= absorbed;
    const lost = Math.min(this.health, amount - absorbed);
    this.health -= lost;
    this.sinceHurt = 0;
    this.character.hitFlash();
    if (fromX !== undefined && fromZ !== undefined) {
      const dx = this.position.x - fromX, dz = this.position.z - fromZ;
      const d = Math.hypot(dx, dz) || 1;
      this.hitX = dx / d;
      this.hitZ = dz / d;
    }
    if (this.health <= 0) {
      this.alive = false;
      this.crouching = false;
      this.rollLeft = 0;
      this.character.startDeath(this.hitX, this.hitZ);
    }
    return lost;
  }

  heal(amount: number): void {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  addArmor(amount: number): void {
    this.armor = Math.min(PLAYER.maxArmor, this.armor + amount);
  }

  update(dt: number, input: Input, camYaw: number, camPitch: number, aiming: boolean, world: CollisionWorld): MoveEvents {
    const ev = this.events;
    ev.footstep = ev.jumped = ev.landed = ev.hardLanding = ev.rolled = false;
    this.combatTimer += dt;
    this.sinceHurt += dt;
    this.kick = Math.max(0, this.kick - dt * 8);

    if (!this.alive) {
      this.velocity.x *= 0.9;
      this.velocity.z *= 0.9;
      this.pose.speed = 0;
      this.pose.grounded = true;
      this.pose.aim = 0;
      this.pose.action = 'none';
      this.character.update(dt, this.pose);
      return ev;
    }

    const free = !this.frozen;
    const ix = free ? input.axis('KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight') : 0;
    const iz = free ? input.axis('KeyS', 'KeyW', 'ArrowDown', 'ArrowUp') : 0;
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
    const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
    let wx = fx * iz + rx * ix;
    let wz = fz * iz + rz * ix;
    const wl = Math.hypot(wx, wz);
    if (wl > 0) { wx /= wl; wz /= wl; }

    if (free && this.grounded && input.take('KeyC')) this.crouching = !this.crouching;
    if (free && !this.rolling && this.grounded && this.stamina >= PLAYER.rollCost && input.take('AltLeft')) {
      this.rollLeft = PLAYER.rollTime;
      this.rollX = wl > 0 ? wx : Math.sin(this.facing);
      this.rollZ = wl > 0 ? wz : Math.cos(this.facing);
      this.stamina -= PLAYER.rollCost;
      this.staminaIdle = 0;
      this.crouching = false;
      this.action = 'none';
      ev.rolled = true;
    }

    // Stamina: sprinting drains it; running dry forces a breather.
    const wantSprint = free && input.sprintHeld && wl > 0 && !aiming && this.grounded && !this.rolling;
    if (wantSprint && this.crouching) this.crouching = false;
    this.sprinting = wantSprint && !this.exhausted;
    if (this.sprinting) {
      this.stamina = Math.max(0, this.stamina - PLAYER.sprintDrain * dt);
      this.staminaIdle = 0;
      if (this.stamina === 0) this.exhausted = true;
    } else {
      this.staminaIdle += dt;
      if (this.staminaIdle > PLAYER.staminaDelay) this.stamina = Math.min(this.maxStamina, this.stamina + PLAYER.staminaRegen * dt);
      if (this.exhausted && this.stamina > this.maxStamina * 0.3) this.exhausted = false;
    }
    if (this.sinceHurt > PLAYER.regenDelay && this.health < this.maxHealth * PLAYER.regenFloor) {
      this.health = Math.min(this.maxHealth * PLAYER.regenFloor, this.health + PLAYER.regenRate * dt);
    }

    if (this.rolling) {
      this.rollLeft -= dt;
      const t = Math.max(0, this.rollLeft / PLAYER.rollTime);
      const s = PLAYER.rollSpeed * (0.45 + 0.55 * t);
      this.velocity.x = this.rollX * s;
      this.velocity.z = this.rollZ * s;
    } else {
      let speed = aiming ? PLAYER.aimSpeed : this.crouching ? PLAYER.crouchSpeed : this.sprinting ? PLAYER.runSpeed : PLAYER.walkSpeed;
      if (this.action === 'interact' || this.action === 'drink') speed *= 0.45;
      const tx = wx * speed, tz = wz * speed;
      const rate = (wl > 0 ? PLAYER.accel : PLAYER.decel) * (this.grounded ? 1 : PLAYER.airControl) * dt;
      const dvx = tx - this.velocity.x, dvz = tz - this.velocity.z;
      const dl = Math.hypot(dvx, dvz);
      if (dl > 0) {
        const k = Math.min(1, rate / dl);
        this.velocity.x += dvx * k;
        this.velocity.z += dvz * k;
      }
    }

    // Jump: buffered press + a little coyote time after walking off an edge.
    this.coyote = this.grounded ? PLAYER.coyoteTime : Math.max(0, this.coyote - dt);
    this.jumpBuffer = free && input.take('Space') ? PLAYER.jumpBuffer : Math.max(0, this.jumpBuffer - dt);
    if (this.jumpBuffer > 0 && this.coyote > 0 && !this.rolling) {
      this.jumpBuffer = 0;
      this.coyote = 0;
      if (this.crouching) this.crouching = false;
      else {
        this.velocity.y = PLAYER.jumpVelocity;
        this.grounded = false;
        ev.jumped = true;
      }
    }
    // Releasing the key early shortens the hop.
    const cut = this.velocity.y > 0 && !input.isDown('Space') ? 1.7 : 1;
    this.velocity.y -= PLAYER.gravity * cut * dt;

    this.position.x += this.velocity.x * dt;
    this.position.z += this.velocity.z * dt;
    this.position.y += this.velocity.y * dt;

    // Walls: ignore anything we can step onto.
    world.resolveCircle(this.position, PLAYER.radius, this.position.y + PLAYER.stepHeight, this.position.y + this.bodyHeight, _push);
    if (_push.hit) {
      const vn = this.velocity.x * _push.nx + this.velocity.z * _push.nz;
      if (vn < 0) { this.velocity.x -= vn * _push.nx; this.velocity.z -= vn * _push.nz; }
    }

    const fallSpeed = this.velocity.y;
    const ground = world.groundHeight(this.position.x, this.position.z, PLAYER.radius, this.position.y);
    if (this.position.y <= ground + 0.001 || (this.grounded && this.position.y - ground < 0.3 && this.velocity.y <= 0)) {
      if (!this.grounded && fallSpeed < -4) {
        ev.landed = true;
        ev.hardLanding = fallSpeed < -11;
      }
      this.position.y = ground;
      this.velocity.y = 0;
      this.grounded = true;
    } else {
      this.grounded = false;
    }

    // Facing: toward the camera while a weapon is in play, else turn toward travel at a limited rate.
    const combat = this.armed && (aiming || this.combatTimer < 0.8);
    this.aimBlend += ((combat ? 1 : 0) - this.aimBlend) * Math.min(1, dt * 12);
    const hspeed = Math.hypot(this.velocity.x, this.velocity.z);
    let target = this.facing;
    if (this.rolling) target = Math.atan2(this.rollX, this.rollZ);
    else if (combat || this.action === 'punch' || this.action === 'throw') target = Math.atan2(fx, fz);
    else if (hspeed > 0.6) target = Math.atan2(this.velocity.x, this.velocity.z);
    const diff = wrapAngle(target - this.facing);
    const maxStep = (combat ? 22 : PLAYER.turnRate) * dt;
    const step = THREE.MathUtils.clamp(diff * Math.min(1, dt * 14), -maxStep, maxStep);
    this.facing += step;
    this.turn += (step / Math.max(dt, 1e-4) - this.turn) * Math.min(1, dt * 10);

    if (this.grounded && hspeed > 1 && !this.rolling) {
      this.stepTimer -= dt * hspeed;
      if (this.stepTimer <= 0) { this.stepTimer = this.sprinting ? 2.5 : 2.05; ev.footstep = true; }
    }

    if (this.action !== 'none') {
      this.actionTime += dt;
      if (this.actionTime >= this.actionLength) this.action = 'none';
    }
    this.crouchBlend += ((this.crouching ? 1 : 0) - this.crouchBlend) * Math.min(1, dt * 12);

    const p = this.pose;
    p.speed = hspeed;
    p.grounded = this.grounded;
    p.aim = this.aimBlend;
    p.aimPitch = camPitch;
    p.kick = this.kick;
    p.moveAngle = hspeed > 0.4 ? wrapAngle(Math.atan2(this.velocity.x, this.velocity.z) - this.facing) : 0;
    p.crouch = this.crouchBlend;
    p.vy = this.velocity.y;
    p.turn = this.turn;
    p.armed = this.armed;
    p.lookYaw = THREE.MathUtils.clamp(wrapAngle(Math.atan2(fx, fz) - this.facing), -1.1, 1.1) * (1 - this.aimBlend);
    p.lookPitch = -camPitch * 0.5 * (1 - this.aimBlend);
    if (this.rolling) {
      p.action = 'roll';
      p.actionT = 1 - this.rollLeft / PLAYER.rollTime;
    } else {
      p.action = this.action;
      p.actionT = this.action === 'none' ? 0 : Math.min(1, this.actionTime / this.actionLength);
    }
    this.character.update(dt, p);
    this.sync();
    return ev;
  }

  /** Idle animation while the simulation is not driving the player (menus, cinematics). */
  idle(dt: number): void {
    const p = this.pose;
    p.speed = 0;
    p.grounded = true;
    p.aim = 0;
    p.kick = 0;
    p.moveAngle = 0;
    p.crouch = 0;
    p.vy = 0;
    p.turn = 0;
    p.armed = this.armed;
    p.action = 'none';
    p.lookYaw = 0;
    p.lookPitch = 0;
    this.character.update(dt, p);
    this.sync();
  }

  sync(): void {
    this.character.root.position.copy(this.position);
    this.character.root.rotation.y = this.facing;
  }
}
