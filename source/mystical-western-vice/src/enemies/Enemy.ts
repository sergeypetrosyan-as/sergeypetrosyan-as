import * as THREE from 'three';
import { rayHitHumanoid } from '../characters/HitBox';
import { Humanoid, type HumanoidLook, type PoseState } from '../characters/Humanoid';
import { PALETTE } from '../game/GameConfig';
import type { ShotTarget } from '../player/PlayerCombat';

export type EnemyKind = 'enforcer' | 'gunner' | 'lawman' | 'brute' | 'wraith' | 'kane';
export type Faction = 'redhand' | 'law' | 'spirit';
/** `hunt` chases the player anywhere; `guard` holds a post until alerted. */
export type Brain = 'hunt' | 'guard';

export interface EnemyDef {
  kind: EnemyKind;
  label: string;
  faction: Faction;
  health: number;
  speed: number;
  /** Preferred distance band to the player. */
  minRange: number;
  maxRange: number;
  attackRange: number;
  damage: number;
  /** Seconds between attacks. */
  cooldown: number;
  /** Cash dropped / score awarded. */
  bounty: number;
  radius: number;
  height: number;
  ranged: boolean;
  /** Bolts per trigger pull. */
  burst: number;
  /** Aim error in metres at point blank, plus this much per metre of distance. */
  spread: number;
  /** Projectile tint index (0 red, 1 bone). */
  tint: number;
  /** How far a guard notices a standing player. */
  alertRange: number;
  look: HumanoidLook;
}

const RED = PALETTE.hostile;

export const ENEMY_DEFS: Record<EnemyKind, EnemyDef> = {
  enforcer: {
    kind: 'enforcer', label: 'RED HAND BRAWLER', faction: 'redhand', health: 95, speed: 5.3, minRange: 0, maxRange: 1.4, attackRange: 2.1,
    damage: 10, cooldown: 1.4, bounty: 30, radius: 0.5, height: 1.95, ranged: false, burst: 1, spread: 0, tint: 0, alertRange: 20,
    look: { skin: 0x8f6263, jacket: 0x2d0a0d, shirt: 0x72151d, pants: 0x150607, shoes: 0x030303, hair: 0x030303, mysticalWestern: RED, bulk: 1.28, height: 1.08, visor: true, weapon: 'knuckles', hat: 'none', coat: 'vest', coatColor: 0x2d0a0d, bandana: true, beard: true },
  },
  gunner: {
    kind: 'gunner', label: 'RED HAND GUNHAND', faction: 'redhand', health: 60, speed: 4.1, minRange: 11, maxRange: 22, attackRange: 34,
    damage: 8, cooldown: 1.9, bounty: 45, radius: 0.42, height: 1.8, ranged: true, burst: 1, spread: 0.035, tint: 0, alertRange: 26,
    look: { skin: 0xaf7d7e, jacket: 0x480e13, shirt: 0x150607, pants: 0x2d0a0d, shoes: 0x030303, hair: 0x150607, mysticalWestern: RED, bulk: 0.92, height: 1, visor: true, weapon: 'rifle', hat: 'cowboy', hatColor: 0x150607, coat: 'duster', coatColor: 0x480e13, bandana: true },
  },
  lawman: {
    kind: 'lawman', label: 'VICE MARSHAL', faction: 'law', health: 80, speed: 4.6, minRange: 8, maxRange: 18, attackRange: 32,
    damage: 10, cooldown: 1.25, bounty: 0, radius: 0.42, height: 1.8, ranged: true, burst: 1, spread: 0.028, tint: 1, alertRange: 40,
    look: { skin: 0xc49796, jacket: 0x150607, shirt: 0xd3b9b7, pants: 0x2d0a0d, shoes: 0x030303, hair: 0x2d0a0d, mysticalWestern: PALETTE.bone, bulk: 1.02, height: 1.02, visor: false, weapon: 'pistol', hat: 'cowboy', hatColor: 0xd3b9b7, coat: 'duster', coatColor: 0x150607, badge: true, beard: true },
  },
  brute: {
    kind: 'brute', label: 'RED HAND LIEUTENANT', faction: 'redhand', health: 460, speed: 4.7, minRange: 0, maxRange: 1.6, attackRange: 2.5,
    damage: 26, cooldown: 1.35, bounty: 220, radius: 0.62, height: 2.15, ranged: false, burst: 1, spread: 0, tint: 0, alertRange: 24,
    look: { skin: 0x8f6263, jacket: 0x72151d, shirt: 0x150607, pants: 0x030303, shoes: 0x030303, hair: 0x030303, mysticalWestern: RED, bulk: 1.55, height: 1.2, visor: true, weapon: 'knuckles', hat: 'bowler', hatColor: 0x150607, coat: 'vest', coatColor: 0x72151d, beard: true },
  },
  wraith: {
    kind: 'wraith', label: 'HOLLOW WRAITH', faction: 'spirit', health: 55, speed: 6, minRange: 0, maxRange: 1.3, attackRange: 2,
    damage: 12, cooldown: 1, bounty: 0, radius: 0.42, height: 1.85, ranged: false, burst: 1, spread: 0, tint: 1, alertRange: 30,
    look: { skin: 0xd3b9b7, jacket: 0xf1ede7, shirt: 0xeeb9b9, pants: 0xd3b9b7, shoes: 0xd3b9b7, hair: 0xf1ede7, mysticalWestern: PALETTE.bone, bulk: 0.9, height: 1.04, visor: true, weapon: 'none', hat: 'hood', hatColor: 0xf1ede7, coat: 'poncho', coatColor: 0xeeb9b9, spectral: true },
  },
  kane: {
    kind: 'kane', label: 'SILAS KANE', faction: 'redhand', health: 720, speed: 4.8, minRange: 9, maxRange: 19, attackRange: 36,
    damage: 11, cooldown: 1.5, bounty: 800, radius: 0.46, height: 1.95, ranged: true, burst: 3, spread: 0.03, tint: 0, alertRange: 40,
    look: { skin: 0xc49796, jacket: 0xf1ede7, shirt: 0x72151d, pants: 0x150607, shoes: 0x030303, hair: 0xe6dfd8, mysticalWestern: RED, bulk: 1.1, height: 1.1, visor: true, weapon: 'rifle', hat: 'cowboy', hatColor: 0xab0b1a, coat: 'duster', coatColor: 0xf1ede7, longHair: true, beard: true },
  },
};

const _v = new THREE.Vector3();

/**
 * One hostile: rig + gameplay state. Movement decisions live in EnemyAI;
 * this class owns health, hit boxes and presentation.
 */
export class Enemy implements ShotTarget {
  readonly character: Humanoid;
  readonly position = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();
  facing = 0;
  health = 0;
  maxHealth = 0;
  alive = false;
  active = false;
  attackTimer = 0;
  swing = 0;
  /** Seconds since spawn; enemies hold fire briefly after dropping in. */
  age = 0;
  stagger = 0;
  strafeDir = 1;
  strafeTimer = 0;
  seesPlayer = false;
  losTimer = 0;
  aimTimer = 0;
  burstLeft = 0;
  burstTimer = 0;
  kick = 0;
  brain: Brain = 'hunt';
  alerted = true;
  /** Stands idle no matter what it sees (duel rivals, scripted extras). */
  passive = false;
  /** Seconds a guard has gone without seeing the player. */
  lostTimer = 0;
  homeX = 0;
  homeZ = 0;
  /** Tag used by camps and missions to address a set of enemies. */
  group = '';
  lastHitHead = false;
  pendingDamage = 0;
  pendingHead = false;
  knockX = 0;
  knockZ = 0;
  dmgScale = 1;
  speedScale = 1;
  readonly def: EnemyDef;
  private readonly healthBar: THREE.Sprite;
  private readonly barCanvas: HTMLCanvasElement;
  private readonly barTex: THREE.CanvasTexture;
  private barShown = 0;
  private fade = 0;
  private readonly pose: PoseState = { speed: 0, grounded: true, aim: 0, aimPitch: 0, kick: 0, swing: 0 };

  constructor(kind: EnemyKind) {
    this.def = ENEMY_DEFS[kind];
    this.character = new Humanoid(this.def.look);
    this.barCanvas = document.createElement('canvas');
    this.barCanvas.width = 64;
    this.barCanvas.height = 8;
    this.barTex = new THREE.CanvasTexture(this.barCanvas);
    this.healthBar = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.barTex, depthTest: true, depthWrite: false, toneMapped: false, transparent: true }));
    const big = this.def.health > 300 ? 1.7 : 1;
    this.healthBar.scale.set(0.9 * big, 0.11, 1);
    this.healthBar.position.y = this.def.height + 0.45;
    this.healthBar.visible = false;
    this.character.root.add(this.healthBar);
    this.healthBar.scale.divideScalar(this.character.root.scale.x);
    this.healthBar.position.y /= this.character.root.scale.x;
    this.character.root.visible = false;
  }

  spawn(x: number, z: number, healthScale: number, dmgScale: number, speedScale: number, brain: Brain, group: string): void {
    this.position.set(x, 0, z);
    this.velocity.set(0, 0, 0);
    this.maxHealth = this.health = Math.round(this.def.health * healthScale);
    this.dmgScale = dmgScale;
    this.speedScale = speedScale;
    this.brain = brain;
    this.alerted = brain === 'hunt';
    this.passive = false;
    this.lostTimer = 0;
    this.homeX = x;
    this.homeZ = z;
    this.group = group;
    this.alive = true;
    this.active = true;
    this.age = 0;
    this.attackTimer = 0.8 + Math.random() * 1.2;
    this.swing = 0;
    this.stagger = 0;
    this.aimTimer = 0;
    this.burstLeft = 0;
    this.seesPlayer = false;
    this.losTimer = Math.random() * 0.3;
    this.strafeDir = Math.random() < 0.5 ? -1 : 1;
    this.strafeTimer = 1 + Math.random() * 2;
    this.pendingDamage = 0;
    this.barShown = 0;
    this.fade = 0;
    this.facing = Math.random() * Math.PI * 2;
    this.healthBar.visible = false;
    this.character.reset();
    this.character.setMysticalWestern(this.def.look.mysticalWestern);
    this.character.setOpacity(0);
    this.character.root.position.copy(this.position);
    this.character.root.rotation.y = this.facing;
  }

  /** Removes the enemy without a death (camp despawn, mission clean-up). */
  retire(): void {
    this.alive = false;
    this.active = false;
    this.healthBar.visible = false;
    this.character.root.visible = false;
  }

  /** Ray vs head sphere and body box, in world space. */
  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number {
    if (!this.alive) return -1;
    return rayHitHumanoid(this.position.x, this.position.y, this.position.z, this.character.root.scale.x / 0.88, this.def.radius * 0.85, ox, oy, oz, dx, dy, dz, maxDist, out);
  }

  applyHit(damage: number, head: boolean, dirX: number, dirZ: number): void {
    if (!this.alive) return;
    this.pendingDamage += damage;
    this.pendingHead = this.pendingHead || head;
    this.knockX += dirX;
    this.knockZ += dirZ;
  }

  /** Consumes queued damage; returns true when this hit killed the enemy. */
  resolveDamage(): boolean {
    if (!this.pendingDamage || !this.alive) return false;
    this.health -= this.pendingDamage;
    this.lastHitHead = this.pendingHead;
    this.pendingDamage = 0;
    this.pendingHead = false;
    this.character.hitFlash();
    const heavy = this.def.health > 300;
    if (!heavy && this.def.faction !== 'spirit') this.stagger = 0.18;
    const kx = this.knockX, kz = this.knockZ;
    this.velocity.x += kx * (heavy ? 0.4 : 1.6);
    this.velocity.z += kz * (heavy ? 0.4 : 1.6);
    this.knockX = this.knockZ = 0;
    this.barShown = 3;
    this.drawBar();
    if (this.health <= 0) {
      this.kill(kx, kz);
      return true;
    }
    // Being hurt always reveals the attacker.
    this.seesPlayer = true;
    this.alerted = true;
    return false;
  }

  kill(dirX = 0, dirZ = 0): void {
    if (!this.alive) return;
    this.alive = false;
    this.health = 0;
    this.healthBar.visible = false;
    this.character.root.rotation.y = this.facing;
    if (dirX || dirZ) this.character.startDeath(dirX, dirZ);
    else this.character.startDeath();
  }

  private drawBar(): void {
    const g = this.barCanvas.getContext('2d')!;
    const pct = Math.max(0, this.health / this.maxHealth);
    g.clearRect(0, 0, 64, 8);
    g.fillStyle = 'rgba(21, 6, 7, 0.85)';
    g.fillRect(0, 0, 64, 8);
    g.fillStyle = this.def.faction === 'redhand' ? '#E30016' : '#F1EDE7';
    g.fillRect(1, 1, Math.round(62 * pct), 6);
    this.barTex.needsUpdate = true;
  }

  /** Presentation update; returns true when the corpse should be recycled. */
  updateVisual(dt: number, cameraPos: THREE.Vector3, time: number): boolean {
    this.kick = Math.max(0, this.kick - dt * 6);
    if (this.swing > 0) this.swing = Math.min(1, this.swing + dt * 2.6);
    if (this.swing >= 1) this.swing = 0;
    const root = this.character.root;
    if (this.fade < 1 && this.alive) {
      this.fade = Math.min(1, this.fade + dt * 2.5);
      this.character.setOpacity(this.fade);
    }
    const p = this.pose;
    p.speed = Math.hypot(this.velocity.x, this.velocity.z);
    const engaged = this.alerted && this.seesPlayer;
    p.aim = this.def.ranged && engaged ? 1 : 0;
    p.armed = this.def.ranged && this.alerted;
    p.kick = this.kick;
    p.swing = this.swing;
    p.lookYaw = this.alerted ? 0 : Math.sin(time * 0.6 + this.homeX) * 0.8;
    p.moveAngle = p.speed > 0.4 ? Math.atan2(Math.sin(Math.atan2(this.velocity.x, this.velocity.z) - this.facing), Math.cos(Math.atan2(this.velocity.x, this.velocity.z) - this.facing)) : 0;
    this.character.update(dt, p);
    if (this.alive) root.position.copy(this.position);
    else { root.position.x = this.position.x; root.position.z = this.position.z; }
    if (this.alive) root.rotation.y = this.facing;
    this.barShown = Math.max(0, this.barShown - dt);
    this.healthBar.visible = this.alive && this.barShown > 0 && _v.copy(this.position).distanceTo(cameraPos) < 45;
    if (!this.alive && this.character.deathTime > 2.6) {
      this.active = false;
      root.visible = false;
      return true;
    }
    return false;
  }

  dispose(): void {
    this.character.dispose();
    this.barTex.dispose();
    (this.healthBar.material as THREE.Material).dispose();
  }
}
