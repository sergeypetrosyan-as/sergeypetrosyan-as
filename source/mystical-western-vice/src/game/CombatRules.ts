import * as THREE from 'three';
import { Enemy } from '../enemies/Enemy';
import type { AIContext } from '../enemies/EnemyAI';
import { line } from '../npc/Lines';
import { Npc } from '../npc/Npc';
import type { NpcEvents } from '../npc/NpcSystem';
import type { CombatCallbacks, ShotResult, ShotTarget } from '../player/PlayerCombat';
import type { FleetEvents } from '../vehicles/Fleet';
import type { Blast } from '../weapons/Explosives';
import type { BoltTarget } from '../weapons/ProjectileSystem';
import { WEAPONS } from '../weapons/Weapon';
import type { PropEvents } from '../world/Props';
import { PERKS } from './Progress';
import { applyPerks } from './SaveData';
import type { Ctx } from './Context';
import { PALETTE, PLAYER } from './GameConfig';
import { PICKUP_LABEL, type PickupKind } from './Pickups';
import { SHARDS } from '../world/WorldMap';
import { enemyLabel } from '../enemies/labels';
import { frac, k, t, upper } from '../i18n';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _col = new THREE.Color();
const SCORED_GROUPS = new Set(['m:arena', 'm:night']);

/**
 * What happens when things hit other things: the consequences of shots,
 * punches, blasts, kills and pickups — damage, loot, crime, honour, feedback.
 * Systems report events here; the rules decide what they mean.
 */
export class CombatRules {
  /** Everything a bullet can strike right now, rebuilt before each shot. */
  readonly targets: ShotTarget[] = [];
  readonly targetVel = new THREE.Vector3();
  private readonly lastTargetPos = new THREE.Vector3();
  private readonly hitEnemies: Enemy[] = [];
  private readonly hitDamage: number[] = [];
  damagePulse = 0;
  private lastMelee = -10;

  constructor(private readonly c: Ctx) {}

  // ------------------------------------------------------------ callbacks
  readonly combat: CombatCallbacks = {
    onShot: (s) => this.onShot(s),
    onDryFire: () => this.c.audio.dryFire(),
    onReloadStart: (id) => this.c.audio.reload(id),
    onReloadDone: () => this.c.audio.reloadDone(),
    onSwitch: (id) => {
      const c = this.c;
      c.audio.switchWeapon();
      c.player.character.setWeapon(id);
      c.player.character.setMysticalWestern(WEAPONS[id].color);
      c.refreshLoadout();
    },
    onHolster: (drawn) => {
      const c = this.c;
      c.audio.holster(drawn);
      c.player.character.setWeapon(drawn ? c.combat.current : null);
      c.refreshLoadout();
    },
    onPunch: () => this.onPunch(),
    onThrow: () => this.onThrow(),
  };

  readonly npc: NpcEvents = {
    onBark: (n, text, alarm) => {
      const cam = this.c.camera.position;
      if (Math.hypot(n.position.x - cam.x, n.position.z - cam.z) < 32) this.c.hud.bark(n.headWorld(_v1), text, alarm);
    },
    onKilled: (n, byPlayer) => {
      const c = this.c;
      c.audio.enemyDie();
      if (!byPlayer) return;
      c.crime(2, n.position.x, n.position.z);
      c.progress.addHonor(-8);
      c.progress.count('bystanders');
      c.noise(n.position.x, n.position.z, 30);
    },
    onRobbed: (n, cash) => {
      const c = this.c;
      c.pickups.spawn('cash', n.position.x + Math.sin(n.facing) * 0.8, n.position.z + Math.cos(n.facing) * 0.8, cash);
      c.crime(1, n.position.x, n.position.z);
      c.progress.addHonor(-4);
      c.progress.count('holdUps');
    },
    onCastAttacked: (n) => {
      this.c.crime(1, n.position.x, n.position.z);
      this.c.progress.addHonor(-3);
    },
  };

  readonly fleet: FleetEvents = {
    onRoadkill: (e) => this.onEnemyKilled(e, false, true),
    onEnter: (v) => {
      this.c.hud.setContext('vehicle');
      this.c.hud.toast(v.name, 'info');
      this.c.missions.signal('enterVehicle');
    },
    onExit: () => this.c.hud.setContext('foot'),
  };

  readonly props: PropEvents = {
    onBottle: (x, y, z) => {
      const c = this.c;
      c.particles.burst(x, y, z, 14, 5, _col.setRGB(0.8, 0.75, 0.7), 0.06, 0.5, 12, 0.4);
      c.audio.bottleSmash(Math.min(1, Math.hypot(x - c.player.position.x, z - c.player.position.z) / 60));
    },
    onBlast: (x, z, big) => this.c.explosives.detonate(x, 0.8, z, big ? 10 : 6.5, big ? 170 : 120, true),
    onShard: (i, x, z) => this.onShard(i, x, z),
  };

  ai!: AIContext;

  /** Wires the enemy AI context. Call once every system exists. */
  init(): void {
    const c = this.c;
    this.ai = {
      world: c.collision,
      target: c.player.position,
      targetAlive: true,
      targetInVehicle: false,
      targetCrouched: false,
      targetVel: this.targetVel,
      projectiles: c.bolts,
      enemies: c.hostiles.pool,
      onMelee: (e, dmg) => {
        // Only one blow lands at a time: a crowd takes turns instead of stacking damage.
        if (c.player.dodging || c.time - this.lastMelee < 0.55) return;
        this.lastMelee = c.time;
        c.audio.melee();
        c.damagePlayer(c.fleet.current ? dmg * 0.5 : dmg, e.position.x, e.position.z);
      },
      onShoot: (e) => c.audio.enemyShoot(e.position.distanceTo(c.player.position)),
      onAlert: (e) => {
        c.hostiles.alertGroup(e.group);
        if (e.def.faction === 'redhand' && Math.random() < 0.5) c.hud.bark(e.character.headWorld(_v1), line('redhand'), true);
        else if (e.def.faction === 'law') c.hud.bark(e.character.headWorld(_v1), line('law'), true);
      },
    };
  }

  // ---------------------------------------------------------------- per step
  /** Keeps the AI's view of the player current. Call once per sim step, after movement. */
  trackTarget(dt: number, live: boolean): void {
    const c = this.c;
    this.targetVel.subVectors(c.player.position, this.lastTargetPos).divideScalar(Math.max(dt, 1e-4));
    this.lastTargetPos.copy(c.player.position);
    const ai = this.ai;
    ai.targetAlive = c.player.alive && live;
    ai.targetInVehicle = c.fleet.current !== null;
    ai.targetCrouched = c.player.crouching && !c.fleet.current;
  }

  snapTarget(): void {
    this.lastTargetPos.copy(this.c.player.position);
    this.targetVel.set(0, 0, 0);
  }

  boltTarget(): BoltTarget | null {
    const c = this.c;
    const p = c.player.position;
    if (!c.player.alive || c.player.dodging) return null;
    if (c.fleet.current) return { x: p.x, y0: 0, y1: 1.6, z: p.z, radius: 1.3 };
    return { x: p.x, y0: p.y, y1: p.y + c.player.bodyHeight, z: p.z, radius: PLAYER.radius + 0.08 };
  }

  /** Collects everything shootable. Cheap enough to do right before each shot or punch. */
  refreshTargets(): readonly ShotTarget[] {
    const c = this.c;
    const t = this.targets;
    t.length = 0;
    for (const e of c.hostiles.pool) if (e.alive) t.push(e);
    for (const n of c.npcs.targets) t.push(n);
    for (const v of c.fleet.vehicles) if (v !== c.fleet.current) t.push(v);
    for (const p of c.props.targets) t.push(p);
    for (const x of c.extraTargets) t.push(x);
    return t;
  }

  // ----------------------------------------------------------------- shots
  private onShot(s: ShotResult): void {
    const c = this.c;
    const def = WEAPONS[s.weapon];
    _col.set(def.color);
    _v1.subVectors(s.pellets[0].to, s.from).normalize();
    c.fx.muzzleFlash(s.from, _v1, _col, s.weapon === 'pistol' ? 0.34 : s.weapon === 'rifle' ? 0.42 : 0.6);
    c.audio.shoot(s.weapon);
    c.cam.addTrauma(def.shake);
    c.cam.pitch -= def.recoil * (0.6 + Math.random() * 0.4);
    for (const fn of c.listeners.shot) fn();

    const enemies = this.hitEnemies, totals = this.hitDamage;
    enemies.length = 0;
    totals.length = 0;
    let head = false, hitSomething = false;
    for (let i = 0; i < s.count; i++) {
      const p = s.pellets[i];
      if (i < 5) c.fx.tracer(s.from, p.to, _col.set(def.color), def.tracerWidth, def.tracerSpeed);
      if (p.hitWorld) {
        c.particles.sparks(p.to.x, p.to.y, p.to.z, p.normal.x, p.normal.y, p.normal.z, s.count > 1 ? 3 : s.weapon === 'rifle' ? 5 : 8, _col.set(def.color));
        if (p.normal.y > 0.5 && i === 0) c.particles.dust(p.to.x, 0.1, p.to.z, 2, 0.5, _col.setRGB(0.5, 0.36, 0.3), 0.3, 0.3);
      }
      const t = p.target;
      if (!t) continue;
      hitSomething = true;
      if (t instanceof Enemy) {
        const at = enemies.indexOf(t);
        if (at < 0) { enemies.push(t); totals.push(p.damage); } else totals[at] += p.damage;
        head = head || p.head;
        c.particles.burst(p.to.x, p.to.y, p.to.z, p.head ? 8 : 4, 4, _col.set(t.def.look.mysticalWestern), 0.09, 0.35, 8);
      } else if (t instanceof Npc) {
        c.particles.burst(p.to.x, p.to.y, p.to.z, 5, 3, _col.set(PALETTE.ember), 0.08, 0.3, 8);
      } else {
        c.particles.sparks(p.to.x, p.to.y, p.to.z, -_v1.x, 0.4, -_v1.z, 4, _col.set(PALETTE.tan));
      }
    }
    let killedAny = false;
    for (let i = 0; i < enemies.length; i++) {
      const e = enemies[i];
      const killed = e.resolveDamage();
      c.hud.damageNumber(_v2.set(e.position.x, e.position.y + 1.6, e.position.z), totals[i], head && enemies.length === 1);
      if (killed) {
        killedAny = true;
        this.onEnemyKilled(e, e.lastHitHead, false);
      } else if (!e.alerted || e.brain === 'guard') c.hostiles.alertGroup(e.group);
    }
    if (hitSomething) {
      c.audio.hitMarker(head);
      c.hud.hitMarker(killedAny ? 'kill' : head ? 'head' : 'hit');
    }

    // Gunfire carries. It is only a crime when nobody was already trying to kill you.
    const p = c.player.position;
    c.noise(p.x, p.z, 48);
    if (!this.underAttack()) c.crime(0.5, p.x, p.z);
  }

  /** True when an alerted hostile is close: shooting back is self-defence. */
  private underAttack(): boolean {
    const p = this.c.player.position;
    for (const e of this.c.hostiles.pool) {
      if (e.alive && e.alerted && e.def.faction !== 'law' && Math.hypot(e.position.x - p.x, e.position.z - p.z) < 55) return true;
    }
    return this.c.extraTargets.length > 0;
  }

  private onPunch(): void {
    const c = this.c;
    const p = c.player;
    const fx = Math.sin(p.facing), fz = Math.cos(p.facing);
    let best: Enemy | Npc | null = null;
    let bestD: number = PLAYER.punchReach;
    const consider = (t: Enemy | Npc) => {
      const dx = t.position.x - p.position.x, dz = t.position.z - p.position.z;
      const d = Math.hypot(dx, dz);
      if (d < bestD && (dx * fx + dz * fz) / (d || 1) > 0.35) { bestD = d; best = t; }
    };
    for (const e of c.hostiles.pool) if (e.alive) consider(e);
    for (const n of c.npcs.targets) if (n.alive) consider(n);
    const hit = best as Enemy | Npc | null;
    if (!hit) {
      c.audio.whoosh();
      return;
    }
    c.audio.punch();
    c.cam.addTrauma(0.14);
    c.particles.burst(hit.position.x, 1.4, hit.position.z, 6, 3, _col.set(PALETTE.bone), 0.07, 0.25, 6);
    if (hit instanceof Enemy) {
      hit.applyHit(PLAYER.punchDamage * c.combat.damageMultiplier, false, fx * 1.6, fz * 1.6);
      c.hud.damageNumber(_v2.set(hit.position.x, 1.6, hit.position.z), PLAYER.punchDamage, false);
      c.hud.hitMarker('hit');
      if (hit.resolveDamage()) this.onEnemyKilled(hit, false, false);
      else c.hostiles.alertGroup(hit.group);
    } else {
      hit.applyHit(14, false, fx, fz);
      c.crime(1, hit.position.x, hit.position.z);
      c.progress.addHonor(-2);
    }
  }

  private onThrow(): void {
    const c = this.c;
    c.camera.getWorldDirection(_v1);
    _v2.set(c.player.position.x + _v1.x * 0.5, c.player.position.y + 1.7, c.player.position.z + _v1.z * 0.5);
    c.explosives.throw(_v2, _v1, c.player.velocity.x, c.player.velocity.z);
    c.audio.throwWhoosh();
    c.audio.dynamiteFuse();
    c.refreshLoadout();
  }

  // ----------------------------------------------------------------- kills
  onEnemyKilled(e: Enemy, head: boolean, roadkill: boolean): void {
    const c = this.c;
    for (const fn of c.listeners.kill) fn(e, head, roadkill);
    c.audio.enemyDie();
    _col.set(e.def.look.mysticalWestern);
    c.particles.burst(e.position.x, 1.1, e.position.z, 26, 7, _col, 0.16, 0.8, 9, 0.5);
    c.fx.ring(e.position.x, 0.06, e.position.z, _col, 3.5, 0.5);
    c.progress.count('kills');
    if (head) c.progress.count('headshots');
    if (e.def.faction === 'law') {
      c.crime(2, e.position.x, e.position.z);
      c.progress.addHonor(-6);
    } else if (e.def.faction === 'redhand') c.progress.addHonor(0.5);
    if (!SCORED_GROUPS.has(e.group)) c.hud.feed(enemyLabel(e.def), roadkill ? t('hud.feed.roadkill') : head ? t('hud.feed.headshot') : '');

    // Loot: the Red Hand carry cash; everyone might drop something useful.
    const r = Math.random();
    let kind: PickupKind | null = null;
    if (c.player.health < c.player.maxHealth * 0.45 && r < 0.4) kind = 'health';
    else if (r < 0.12) kind = 'health';
    else if (r < 0.3 && c.combat.owned.size > 1) kind = 'ammo';
    else if (r < 0.37) kind = 'armor';
    else if (r < 0.41) kind = 'boost';
    if (kind) c.pickups.spawn(kind, e.position.x + 0.6, e.position.z + 0.3);
    if (e.def.bounty > 0 && !SCORED_GROUPS.has(e.group)) c.pickups.spawn('cash', e.position.x, e.position.z, Math.round(e.def.bounty * (0.7 + Math.random() * 0.6)));
  }

  onPickup(kind: PickupKind, value: number): void {
    const c = this.c;
    let label: string = PICKUP_LABEL[kind];
    switch (kind) {
      case 'health': c.player.heal(40); break;
      case 'armor': c.player.addArmor(25); break;
      case 'ammo':
        if (c.combat.owned.has('rifle')) c.combat.weapons.rifle.addAmmo(32);
        if (c.combat.owned.has('shotgun')) c.combat.weapons.shotgun.addAmmo(8);
        break;
      case 'boost': c.boost = 10; break;
      case 'cash':
        c.addCash(value);
        label = '';
        break;
    }
    c.audio.pickup(kind);
    if (label) c.hud.feed(t(label));
    c.fx.ring(c.player.position.x, 0.06, c.player.position.z, _col.set(PALETTE.collectible), 2.5, 0.4);
  }

  private onShard(i: number, x: number, z: number): void {
    const c = this.c;
    if (c.progress.shards.has(i)) return;
    c.progress.shards.add(i);
    const n = c.progress.shards.size;
    c.audio.shard();
    c.fx.ring(x, 0.06, z, _col.set(PALETTE.bone), 4, 0.7);
    c.particles.burst(x, 1, z, 24, 4, _col.set(PALETTE.bone), 0.1, 0.9, 1, 0.8);
    c.addCash(25);
    const perk = PERKS.find((p) => p.shards === n);
    if (perk) {
      applyPerks(c);
      const pi = PERKS.indexOf(perk);
      c.hud.banner({ kicker: upper(t('hud.moonShard', { n: frac(n, SHARDS.length) })), title: upper(t(k('perks', pi, 'name'))), sub: upper(t(k('perks', pi, 'blurb'))), tone: 'discover' });
    } else c.hud.toast(t('hud.moonShard', { n: frac(n, SHARDS.length) }), 'item');
  }

  // ---------------------------------------------------------------- blasts
  onBlast(b: Blast): void {
    const c = this.c;
    const cam = c.camera.position;
    const d = Math.hypot(b.x - cam.x, b.z - cam.z);
    const near = Math.max(0, 1 - d / 90);
    c.audio.explosion(Math.min(1, d / 160));
    c.cam.addTrauma(near * 0.9);
    if (d < 120) {
      c.fx.flash(b.x, b.y + 1.5, b.z, _col.setRGB(1, 0.55, 0.2), 60, b.radius * 4, 0.5);
      c.fx.ring(b.x, 0.08, b.z, _col.setRGB(1, 0.6, 0.3), b.radius * 1.6, 0.5);
      for (let i = 0; i < 34; i++) {
        _col.setRGB(1, 0.3 + Math.random() * 0.4, 0.06);
        const a = Math.random() * Math.PI * 2, s = Math.random() * b.radius * 0.9;
        c.particles.emit(b.x, b.y + 0.4, b.z, Math.cos(a) * s, 2 + Math.random() * 7, Math.sin(a) * s, _col, 0.5 + Math.random() * 0.5, 0.5 + Math.random() * 0.5, 4, 1.5, 1.4);
      }
      for (let i = 0; i < 12; i++) {
        _col.setRGB(0.09, 0.07, 0.07);
        c.particles.puff(b.x + (Math.random() - 0.5) * 3, b.y + 0.6 + Math.random() * 1.5, b.z + (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 2, 2 + Math.random() * 2, (Math.random() - 0.5) * 2, _col, 1.2, 3.2, 0.55, 2.6);
      }
    }
    const fall = (x: number, z: number) => Math.max(0, 1 - Math.hypot(x - b.x, z - b.z) / b.radius);

    const p = c.player.position;
    const pf = fall(p.x, p.z);
    if (pf > 0 && c.player.alive) {
      if (c.fleet.current) c.fleet.current.hit(b.damage * pf * 0.8);
      else if (!c.player.dodging) c.damagePlayer(b.damage * pf * 0.75, b.x, b.z);
    }
    for (const e of c.hostiles.pool) {
      if (!e.alive) continue;
      const f = fall(e.position.x, e.position.z);
      if (f <= 0) continue;
      const dx = e.position.x - b.x, dz = e.position.z - b.z, dl = Math.hypot(dx, dz) || 1;
      e.applyHit(b.damage * f, false, (dx / dl) * 4, (dz / dl) * 4);
      if (e.resolveDamage()) this.onEnemyKilled(e, false, false);
    }
    for (const n of c.npcs.targets) {
      if (!n.alive || n.cast) continue;
      if (fall(n.position.x, n.position.z) > 0.25) c.npcs.struck(n, (n.position.x - b.x) * 2, (n.position.z - b.z) * 2, b.byPlayer);
    }
    for (const v of c.fleet.vehicles) {
      const f = fall(v.position.x, v.position.z);
      if (f <= 0 || v === c.fleet.current) continue;
      const dx = v.position.x - b.x, dz = v.position.z - b.z, dl = Math.hypot(dx, dz) || 1;
      v.impulse((dx / dl) * 9 * f, (dz / dl) * 9 * f, (Math.random() - 0.5) * 4 * f);
      v.hit(b.damage * f * 0.7);
    }
    c.noise(b.x, b.z, 80);
    if (b.byPlayer) c.crime(1, b.x, b.z);
  }
}
