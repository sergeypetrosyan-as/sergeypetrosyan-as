import * as THREE from 'three';
import type { Input } from '../game/Input';
import type { CollisionWorld, RayHit } from '../world/CollisionWorld';
import { WEAPON_ORDER, WEAPONS, WeaponState, type WeaponId } from '../weapons/Weapon';
import type { PlayerController } from './PlayerController';

/** Anything the player's shots can strike besides the static world. */
export interface ShotTarget {
  /** Distance along the ray to the hit, or -1. `out.head` reports a headshot. */
  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, maxDist: number, out: { head: boolean }): number;
  applyHit(damage: number, head: boolean, dirX: number, dirZ: number): void;
}

/** One projectile of a shot (buckshot fires several). */
export interface Pellet {
  to: THREE.Vector3;
  normal: THREE.Vector3;
  target: ShotTarget | null;
  head: boolean;
  damage: number;
  hitWorld: boolean;
}

export interface ShotResult {
  weapon: WeaponId;
  from: THREE.Vector3;
  pellets: Pellet[];
  count: number;
}

export interface CombatCallbacks {
  onShot(shot: ShotResult): void;
  onDryFire(): void;
  onReloadStart(weapon: WeaponId): void;
  onReloadDone(weapon: WeaponId): void;
  onSwitch(weapon: WeaponId): void;
  onHolster(drawn: boolean): void;
  /** The fist lands (mid-swing): resolve what it hit. */
  onPunch(): void;
  /** The dynamite leaves the hand. */
  onThrow(): void;
}

const PUNCH_TIME = 0.44;
const THROW_TIME = 0.6;
const MAX_PELLETS = 9;

const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };
const _camDir = new THREE.Vector3();
const _origin = new THREE.Vector3();
const _aimPoint = new THREE.Vector3();
const _muzzle = new THREE.Vector3();
const _shotDir = new THREE.Vector3();
const _base = new THREE.Vector3();
const _u = new THREE.Vector3();
const _v = new THREE.Vector3();
const _tmp = new THREE.Vector3();
const _headOut = { head: false };

/**
 * Weapon handling for the player: drawing and holstering, three firearms,
 * fists and thrown dynamite. Shots are resolved in two passes — a ray through
 * the crosshair finds what the player is pointing at, then rays from the
 * actual muzzle (with spread) decide what is hit — so cover between the gun
 * and the target is respected even when the camera can see past it.
 */
export class PlayerCombat {
  readonly weapons: Record<WeaponId, WeaponState> = {
    pistol: new WeaponState(WEAPONS.pistol),
    rifle: new WeaponState(WEAPONS.rifle),
    shotgun: new WeaponState(WEAPONS.shotgun),
  };
  readonly owned = new Set<WeaponId>(['pistol']);
  current: WeaponId = 'pistol';
  holstered = true;
  dynamite = 0;
  shotsFired = 0;
  shotsHit = 0;
  damageMultiplier = 1;
  /** Extra multiplier on revolver damage (shard perk). */
  pistolBonus = 1;
  private buffered = 0;
  private punchLeft = 0;
  private punchLanded = true;
  private throwLeft = 0;
  private thrown = true;
  private readonly result: ShotResult = {
    weapon: 'pistol',
    from: new THREE.Vector3(),
    count: 0,
    pellets: Array.from({ length: MAX_PELLETS }, () => ({ to: new THREE.Vector3(), normal: new THREE.Vector3(), target: null, head: false, damage: 0, hitWorld: false })),
  };

  get weapon(): WeaponState {
    return this.weapons[this.current];
  }

  get accuracy(): number {
    return this.shotsFired ? this.shotsHit / this.shotsFired : 0;
  }

  get swinging(): boolean {
    return this.punchLeft > 0 || this.throwLeft > 0;
  }

  reset(): void {
    for (const id of WEAPON_ORDER) this.weapons[id].reset();
    this.owned.clear();
    this.owned.add('pistol');
    this.current = 'pistol';
    this.holstered = true;
    this.dynamite = 0;
    this.resetStats();
    this.damageMultiplier = 1;
    this.buffered = 0;
    this.punchLeft = this.throwLeft = 0;
  }

  resetStats(): void {
    this.shotsFired = 0;
    this.shotsHit = 0;
  }

  give(id: WeaponId): void {
    this.owned.add(id);
  }

  private draw(cb: CombatCallbacks, player: PlayerController): void {
    if (!this.holstered) return;
    this.holstered = false;
    this.weapon.cooldown = Math.max(this.weapon.cooldown, 0.28);
    player.play('draw', 0.32);
    cb.onHolster(true);
  }

  holster(cb: CombatCallbacks): void {
    if (this.holstered) return;
    this.holstered = true;
    this.weapon.cancelReload();
    cb.onHolster(false);
  }

  switchTo(id: WeaponId, cb: CombatCallbacks, player: PlayerController): void {
    if (!this.owned.has(id)) return;
    if (id === this.current) {
      this.draw(cb, player);
      return;
    }
    this.weapon.cancelReload();
    this.current = id;
    this.weapon.cooldown = Math.max(this.weapon.cooldown, 0.25);
    if (this.holstered) this.draw(cb, player);
    cb.onSwitch(id);
  }

  private next(cb: CombatCallbacks, player: PlayerController): void {
    const list = WEAPON_ORDER.filter((w) => this.owned.has(w));
    this.switchTo(list[(list.indexOf(this.current) + 1) % list.length], cb, player);
  }

  update(
    dt: number,
    input: Input,
    /** False on extra sub-steps of a frame, so key presses are handled once. */
    edges: boolean,
    camera: THREE.PerspectiveCamera,
    player: PlayerController,
    world: CollisionWorld,
    targets: readonly ShotTarget[],
    aiming: boolean,
    cb: CombatCallbacks,
    /** Driver's window position when shooting from a vehicle, else null. */
    driveBy: THREE.Vector3 | null,
  ): void {
    for (const id of WEAPON_ORDER) {
      if (this.weapons[id].update(dt) && id === this.current) cb.onReloadDone(id);
    }
    this.updateSwings(dt, cb);
    if (!player.alive || player.frozen) return;

    if (driveBy) {
      // From the driver's seat only the sidearm is usable.
      const w = this.weapons.pistol;
      if (edges && input.firePressed) this.buffered = 0.2;
      else this.buffered = Math.max(0, this.buffered - dt);
      if (this.buffered <= 0 || w.reloading) return;
      if (w.mag === 0) {
        if (w.startReload()) cb.onReloadStart('pistol');
        return;
      }
      if (!w.canFire()) return;
      w.fire();
      this.buffered = 0;
      this.shotsFired++;
      this.fire('pistol', camera, driveBy, null, world, targets, false, 2.2);
      cb.onShot(this.result);
      return;
    }

    if (edges) {
      if (input.wasPressed('Digit1')) this.switchTo('pistol', cb, player);
      if (input.wasPressed('Digit2')) this.switchTo('rifle', cb, player);
      if (input.wasPressed('Digit3')) this.switchTo('shotgun', cb, player);
      if (input.wasPressed('KeyQ')) this.next(cb, player);
      if (input.wasPressed('KeyH')) {
        if (this.holstered) this.draw(cb, player);
        else this.holster(cb);
      }
      if (input.wasPressed('KeyG') && this.dynamite > 0 && !this.swinging && !player.rolling) {
        this.dynamite--;
        this.throwLeft = THROW_TIME;
        this.thrown = false;
        player.play('throw', THROW_TIME);
      }
    }
    player.armed = !this.holstered;
    if (this.swinging || player.rolling) return;

    if (this.holstered) {
      if (aiming) this.draw(cb, player);
      else if (edges && input.firePressed) {
        this.punchLeft = PUNCH_TIME;
        this.punchLanded = false;
        player.play('punch', PUNCH_TIME);
        player.combatTimer = 10;
      }
      return;
    }

    const w = this.weapon;
    if (edges && input.wasPressed('KeyR') && w.startReload()) cb.onReloadStart(this.current);

    // Semi-auto clicks are buffered briefly so a press during cooldown still fires.
    const pressed = edges && input.firePressed;
    if (pressed) this.buffered = 0.2;
    else this.buffered = Math.max(0, this.buffered - dt);
    const trigger = w.def.automatic ? input.fireHeld : this.buffered > 0;
    if (!trigger || w.reloading) return;
    if (w.mag === 0) {
      if (pressed) cb.onDryFire();
      if (w.startReload()) cb.onReloadStart(this.current);
      return;
    }
    if (!w.canFire()) return;

    w.fire();
    this.buffered = 0;
    this.shotsFired++;
    player.combatTimer = 0;
    player.kick = 1;
    this.fire(this.current, camera, null, player, world, targets, aiming, player.crouching ? 0.6 : 1);
    cb.onShot(this.result);
    if (w.mag === 0 && w.startReload()) cb.onReloadStart(this.current);
  }

  private updateSwings(dt: number, cb: CombatCallbacks): void {
    if (this.punchLeft > 0) {
      this.punchLeft -= dt;
      if (!this.punchLanded && this.punchLeft <= PUNCH_TIME * 0.55) {
        this.punchLanded = true;
        cb.onPunch();
      }
    }
    if (this.throwLeft > 0) {
      this.throwLeft -= dt;
      if (!this.thrown && this.throwLeft <= THROW_TIME * 0.5) {
        this.thrown = true;
        cb.onThrow();
      }
    }
  }

  private fire(id: WeaponId, camera: THREE.PerspectiveCamera, fixedMuzzle: THREE.Vector3 | null, player: PlayerController | null, world: CollisionWorld, targets: readonly ShotTarget[], aiming: boolean, spreadScale: number): void {
    const w = this.weapons[id];
    const def = w.def;
    camera.getWorldDirection(_camDir);
    if (fixedMuzzle) {
      _muzzle.copy(fixedMuzzle);
      _origin.copy(camera.position).addScaledVector(_camDir, Math.max(0, _tmp.subVectors(fixedMuzzle, camera.position).dot(_camDir)));
    } else {
      const p = player!;
      // Start the crosshair ray level with the player so nothing behind them is hit.
      _tmp.set(p.position.x, p.position.y + 1.5, p.position.z).sub(camera.position);
      _origin.copy(camera.position).addScaledVector(_camDir, Math.max(0, _tmp.dot(_camDir)));
      p.character.muzzle.getWorldPosition(_muzzle);
      // Before the arm has swung up, fire from roughly where the raised gun will be.
      const f = Math.atan2(_camDir.x, _camDir.z);
      _tmp.set(p.position.x - Math.cos(f) * 0.25 + Math.sin(f) * 0.6, p.position.y + p.bodyHeight - 0.38, p.position.z + Math.sin(f) * 0.25 + Math.cos(f) * 0.6);
      _muzzle.lerp(_tmp, 1 - p.aimBlend);
    }
    const aimDist = this.castAll(_origin, _camDir, def.range, world, targets);
    _aimPoint.copy(_origin).addScaledVector(_camDir, aimDist);
    _base.subVectors(_aimPoint, _muzzle).normalize();
    _tmp.set(1, 0, 0);
    if (Math.abs(_base.x) > 0.9) _tmp.set(0, 1, 0);
    _u.crossVectors(_base, _tmp).normalize();
    _v.crossVectors(_base, _u).normalize();
    const spread = ((aiming ? def.aimSpread : def.spread) + w.bloom) * spreadScale;
    const bonus = this.damageMultiplier * (id === 'pistol' ? this.pistolBonus : 1);

    const res = this.result;
    res.weapon = id;
    res.from.copy(_muzzle);
    res.count = def.pellets;
    let anyHit = false;
    for (let n = 0; n < def.pellets; n++) {
      const pellet = res.pellets[n];
      _shotDir.copy(_base);
      if (spread > 0) {
        // Uniform sample inside a cone.
        const r = Math.sqrt(Math.random()) * Math.tan(spread);
        const a = Math.random() * Math.PI * 2;
        _shotDir.addScaledVector(_u, Math.cos(a) * r).addScaledVector(_v, Math.sin(a) * r).normalize();
      }
      pellet.target = null;
      pellet.head = false;
      pellet.hitWorld = false;
      pellet.damage = 0;
      let best = def.range;
      if (world.raycast(_muzzle.x, _muzzle.y, _muzzle.z, _shotDir.x, _shotDir.y, _shotDir.z, best, _hit)) {
        best = _hit.dist;
        pellet.hitWorld = true;
        pellet.normal.set(_hit.nx, _hit.ny, _hit.nz);
      }
      for (const t of targets) {
        const d = t.rayHit(_muzzle.x, _muzzle.y, _muzzle.z, _shotDir.x, _shotDir.y, _shotDir.z, best, _headOut);
        if (d >= 0 && d < best) {
          best = d;
          pellet.target = t;
          pellet.head = _headOut.head;
          pellet.hitWorld = false;
        }
      }
      pellet.to.copy(_muzzle).addScaledVector(_shotDir, best);
      if (pellet.target) {
        const falloff = def.pellets > 1 ? THREE.MathUtils.clamp(1.25 - best / def.range, 0.35, 1) : 1;
        pellet.damage = Math.round(def.damage * (pellet.head ? def.headMultiplier : 1) * bonus * falloff);
        pellet.target.applyHit(pellet.damage, pellet.head, _shotDir.x, _shotDir.z);
        anyHit = true;
      }
    }
    if (anyHit) this.shotsHit++;
  }

  private castAll(o: THREE.Vector3, d: THREE.Vector3, range: number, world: CollisionWorld, targets: readonly ShotTarget[]): number {
    let best = range;
    if (world.raycast(o.x, o.y, o.z, d.x, d.y, d.z, best, _hit)) best = _hit.dist;
    for (const t of targets) {
      const h = t.rayHit(o.x, o.y, o.z, d.x, d.y, d.z, best, _headOut);
      if (h >= 0 && h < best) best = h;
    }
    return best;
  }
}
