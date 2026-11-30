import * as THREE from 'three';
import type { WeatherKind } from '../game/Types';
import type { CollisionWorld, PushResult, RayHit } from '../world/CollisionWorld';
import { ANCHORS, HANGOUTS, SEATS, inCity } from '../world/WorldMap';
import { CAST, withinHours } from './Cast';
import { greeting, line } from './Lines';
import { randomLook } from './Looks';
import { Npc, NPC_RADIUS } from './Npc';
import { nodePos, randomNodeNear, stepNode } from './Sidewalks';

/** What the brain needs to know about the world this frame. */
export interface NpcFrame {
  px: number;
  pz: number;
  playerSpeed: number;
  playerArmed: boolean;
  aiming: boolean;
  /** Camera position and forward (xz), for spawn hiding and hold-ups. */
  camX: number;
  camZ: number;
  fwdX: number;
  fwdZ: number;
  inVehicle: boolean;
  vehVX: number;
  vehVZ: number;
  hour: number;
  night: boolean;
  weather: WeatherKind;
  rain: number;
  honor: number;
  flags: ReadonlySet<string>;
}

export interface NpcEvents {
  onBark(npc: Npc, text: string, alarm: boolean): void;
  onKilled(npc: Npc, byPlayer: boolean): void;
  /** A hold-up paid out: the victim dropped `cash`. */
  onRobbed(npc: Npc, cash: number): void;
  /** A named character was shot at. */
  onCastAttacked(npc: Npc): void;
}

const POOL_SIZE = 28;
const DESPAWN = 105;
const FAR = 52;
const _push: PushResult = { hit: false, nx: 0, nz: 0 };
const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };
const _p = { x: 0, z: 0 };

function wrap(a: number): number {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

/**
 * The people of Vice and the basin. A pooled crowd is kept alive around the
 * player: walkers follow the pavement graph, loiterers hold hang-outs and
 * seats, and everyone reacts — greeting, chatting in pairs, flinching from
 * bumps, dodging cars, surrendering at gunpoint, fleeing from violence. Named
 * cast members stand at their posts and keep their own hours. Distant NPCs
 * think and animate at a reduced rate.
 */
export class NpcSystem {
  readonly group = new THREE.Group();
  readonly crowd: Npc[] = [];
  readonly cast: Npc[] = [];
  /** Live shot targets (rebuilt as NPCs come and go). */
  readonly targets: Npc[] = [];
  private readonly spotTaken = new Uint8Array(HANGOUTS.length);
  private readonly seatTaken = new Uint8Array(SEATS.length);
  private limit = 16;
  private spawnTimer = 0;
  private frame = 0;
  private alarmAge = 100;

  constructor(private readonly world: CollisionWorld, private readonly events: NpcEvents) {
    for (let i = 0; i < POOL_SIZE; i++) {
      const n = new Npc(randomLook(false));
      this.crowd.push(n);
      this.group.add(n.character.root);
    }
    for (const def of CAST) {
      const n = new Npc(def.look, def);
      n.state = 'post';
      this.cast.push(n);
      this.group.add(n.character.root);
    }
  }

  setCrowdLimit(n: number): void {
    this.limit = Math.min(POOL_SIZE, n);
  }

  castById(id: string): Npc {
    const n = this.cast.find((c) => c.cast!.id === id);
    if (!n) throw new Error(`Unknown cast member: ${id}`);
    return n;
  }

  countNear(x: number, z: number, radius: number): number {
    let c = 0;
    for (const n of this.crowd) if (n.active && n.alive && Math.hypot(n.position.x - x, n.position.z - z) < radius) c++;
    for (const n of this.cast) if (n.active && Math.hypot(n.position.x - x, n.position.z - z) < radius) c++;
    return c;
  }

  /** Nearest living NPC (crowd or cast) within `maxDist`, or null. */
  nearest(x: number, z: number, maxDist: number, castOnly = false): Npc | null {
    let best: Npc | null = null;
    let bestD = maxDist;
    const scan = (list: Npc[]) => {
      for (const n of list) {
        if (!n.active || !n.alive || n.leaving) continue;
        const d = Math.hypot(n.position.x - x, n.position.z - z);
        if (d < bestD) { bestD = d; best = n; }
      }
    };
    scan(this.cast);
    if (!castOnly) scan(this.crowd);
    return best;
  }

  /** Loud danger at a point: nearby people run or duck. */
  alarm(x: number, z: number, radius: number): void {
    this.alarmAge = 0;
    for (const n of this.crowd) {
      if (!n.active || !n.alive || n.state === 'flee') continue;
      if (Math.hypot(n.position.x - x, n.position.z - z) > radius) continue;
      this.startFlee(n, x, z, 7 + Math.random() * 5, true);
    }
    for (const n of this.cast) {
      if (!n.active || Math.hypot(n.position.x - x, n.position.z - z) > radius * 0.7) continue;
      n.state = 'cower';
      n.action = 'cower';
      n.timer = 8;
    }
  }

  /** A car horn: pedestrians in front of it step aside. */
  honk(x: number, z: number, dirX: number, dirZ: number): void {
    for (const n of this.crowd) {
      if (!n.active || !n.alive || n.state === 'flee' || n.state === 'cower') continue;
      const dx = n.position.x - x, dz = n.position.z - z;
      const ahead = dx * dirX + dz * dirZ;
      if (ahead < 0 || ahead > 16 || Math.abs(dx * dirZ - dz * dirX) > 3) continue;
      const side = Math.sign(dx * dirZ - dz * dirX) || 1;
      this.startFlee(n, n.position.x - dirZ * side * 3, n.position.z + dirX * side * 3, 1.4, false);
      if (Math.random() < 0.5) this.bark(n, line('honk'), false);
    }
  }

  /** Puts a frightened pedestrian at a point (e.g. the driver thrown out of a stolen car). */
  spawnFleeing(x: number, z: number, fromX: number, fromZ: number): Npc | null {
    const n = this.crowd.find((c) => !c.active);
    if (!n) return null;
    this.activate(n, x, z, Math.random() * 6.28, inCity(x, z) === false);
    this.startFlee(n, fromX, fromZ, 10, false);
    return n;
  }

  /** A vehicle ran into this NPC. */
  struck(n: Npc, vx: number, vz: number, byPlayer: boolean): void {
    if (!n.alive || n.cast) return;
    n.velocity.set(vx * 0.5, 0, vz * 0.5);
    n.die(vx, vz);
    this.rebuildTargets();
    this.events.onKilled(n, byPlayer);
  }

  private bark(n: Npc, text: string, alarm: boolean): void {
    if (n.barkCooldown > 0) return;
    n.barkCooldown = 3.5;
    this.events.onBark(n, text, alarm);
  }

  private startFlee(n: Npc, fromX: number, fromZ: number, seconds: number, shout: boolean): void {
    this.release(n);
    n.state = 'flee';
    n.timer = seconds;
    n.threatX = fromX;
    n.threatZ = fromZ;
    n.action = 'none';
    n.seated = false;
    if (shout && Math.random() < 0.55) this.bark(n, line('scared'), true);
  }

  /** Frees the hang-out or seat an NPC was occupying. */
  private release(n: Npc): void {
    if (n.spot >= 0) {
      if (n.seated) this.seatTaken[n.spot] = 0;
      else this.spotTaken[n.spot] = 0;
      n.spot = -1;
    }
    if (n.partner) {
      n.partner.partner = null;
      n.partner = null;
    }
  }

  private activate(n: Npc, x: number, z: number, facing: number, desert: boolean): void {
    n.desert = desert;
    n.character.setLook(randomLook(desert));
    n.walkSpeed = 1.3 + Math.random() * 0.5;
    n.seated = false;
    n.spot = -1;
    n.place(x, z, facing);
    this.rebuildTargets();
  }

  private rebuildTargets(): void {
    this.targets.length = 0;
    for (const n of this.crowd) if (n.active && n.alive) this.targets.push(n);
    for (const n of this.cast) if (n.active) this.targets.push(n);
  }

  // ------------------------------------------------------------ population
  private populate(f: NpcFrame): void {
    let active = 0;
    for (const n of this.crowd) {
      if (!n.active) continue;
      const d = Math.hypot(n.position.x - f.px, n.position.z - f.pz);
      if (d > DESPAWN && !n.leaving) {
        this.release(n);
        n.retire();
        this.rebuildTargets();
        continue;
      }
      active++;
    }
    const city = inCity(f.px, f.pz);
    let density = city ? (f.night ? 0.6 : 1) : 0.75;
    if (f.rain > 0.4) density *= 0.55;
    if (f.weather === 'dust') density *= 0.4;
    if (this.alarmAge < 25) density *= 0.3;
    const want = Math.round(this.limit * density);
    if (active >= want) return;
    const n = this.crowd.find((c) => !c.active);
    if (!n) return;
    if (this.fillSpot(n, f)) return;
    if (!city) return;
    if (!randomNodeNear(f.px, f.pz, 30, 82, n.node)) return;
    nodePos(n.node, _p);
    if (!this.hidden(_p.x, _p.z, f) || !this.world.nav.isOpen(_p.x, _p.z)) return;
    this.activate(n, _p.x, _p.z, Math.random() * 6.28, false);
    n.sense = Math.random() < 0.5 ? 1 : -1;
    n.state = 'walk';
    stepNode(n.node, n.sense);
    nodePos(n.node, _p);
    n.targetX = _p.x;
    n.targetZ = _p.z;
  }

  /** Spawn points must be far enough or behind the camera so nobody pops into view. */
  private hidden(x: number, z: number, f: NpcFrame): boolean {
    const dx = x - f.camX, dz = z - f.camZ;
    const d = Math.hypot(dx, dz);
    return d > 58 || (d > 22 && (dx * f.fwdX + dz * f.fwdZ) / d < 0.25);
  }

  private fillSpot(n: Npc, f: NpcFrame): boolean {
    // Seats first (saloon regulars after dark, porch sitters by day), then hang-outs.
    for (let i = 0; i < SEATS.length; i++) {
      if (this.seatTaken[i]) continue;
      const s = SEATS[i];
      const d = Math.hypot(s.x - f.px, s.z - f.pz);
      const indoor = i < 4;
      if (d > 95 || d < 14 || indoor !== (f.hour >= 17 || f.hour < 3)) continue;
      this.activate(n, s.x, s.z, s.yaw, true);
      n.state = 'sit';
      n.action = 'sit';
      n.seated = true;
      n.spot = i;
      this.seatTaken[i] = 1;
      return true;
    }
    const start = Math.floor(Math.random() * HANGOUTS.length);
    for (let k = 0; k < HANGOUTS.length; k++) {
      const i = (start + k) % HANGOUTS.length;
      if (this.spotTaken[i]) continue;
      const h = HANGOUTS[i];
      const d = Math.hypot(h.x - f.px, h.z - f.pz);
      if (d > 95 || !this.hidden(h.x, h.z, f)) continue;
      const desert = !inCity(h.x, h.z);
      if (Math.random() > (desert ? (f.night ? 0.85 : 0.6) : f.night ? 0.45 : 0.8)) continue;
      this.activate(n, h.x, h.z, h.yaw, desert);
      n.state = 'hang';
      n.timer = 3 + Math.random() * 6;
      n.spot = i;
      this.spotTaken[i] = 1;
      return true;
    }
    return false;
  }

  // ------------------------------------------------------------------ cast
  private updateCast(dt: number, f: NpcFrame): void {
    for (const n of this.cast) {
      const def = n.cast!;
      const a = ANCHORS[def.anchor(f.flags)];
      const d = Math.hypot(a.x - f.px, a.z - f.pz);
      const present = withinHours(f.hour, def.hours) && d < 115;
      if (present !== n.active) {
        if (present) {
          n.place(a.x, a.z, a.yaw);
          n.state = def.seated ? 'sit' : 'post';
          n.action = def.seated ? 'sit' : 'none';
          n.seated = !!def.seated;
        } else if (d > 40 || !withinHours(f.hour, def.hours)) n.retire();
        this.rebuildTargets();
      }
      if (!n.active) continue;
      if (n.position.x !== a.x || n.position.z !== a.z) {
        // Story moved their post: reappear there when unobserved.
        if (d > 60) { n.position.set(a.x, 0, a.z); n.facing = a.yaw; }
      }
      n.barkCooldown = Math.max(0, n.barkCooldown - dt);
      if (n.hurt) {
        n.hurt = false;
        n.state = 'cower';
        n.action = 'cower';
        n.timer = 9;
        this.events.onCastAttacked(n);
      }
      if (n.state === 'cower') {
        n.timer -= dt;
        if (n.timer <= 0) { n.state = def.seated ? 'sit' : 'post'; n.action = def.seated ? 'sit' : 'none'; }
      }
      const pd = Math.hypot(f.px - n.position.x, f.pz - n.position.z);
      const want = pd < 7 && n.state !== 'cower' ? THREE.MathUtils.clamp(wrap(Math.atan2(f.px - n.position.x, f.pz - n.position.z) - n.facing), -1.1, 1.1) : 0;
      n.lookYaw += (want - n.lookYaw) * Math.min(1, dt * 5);
      if (pd < 70) n.updateVisual(dt);
    }
  }

  // ----------------------------------------------------------------- crowd
  update(dt: number, f: NpcFrame): void {
    this.frame++;
    this.alarmAge += dt;
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = 0.35;
      this.populate(f);
    }
    this.updateCast(dt, f);

    for (let i = 0; i < this.crowd.length; i++) {
      const n = this.crowd[i];
      if (!n.active) continue;
      const far = Math.hypot(n.position.x - f.px, n.position.z - f.pz) > FAR;
      n.lodTime += dt;
      // Distant NPCs think and animate every third frame, staggered across the pool.
      if (far && (this.frame + i) % 3 !== 0) continue;
      const step = n.lodTime;
      n.lodTime = 0;
      if (n.alive) this.think(n, step, f);
      else {
        n.velocity.multiplyScalar(Math.max(0, 1 - step * 5));
        n.position.addScaledVector(n.velocity, step);
        n.timer -= step;
        if (n.timer <= 0) n.leaving = true;
      }
      if (n.updateVisual(step)) {
        this.release(n);
        n.retire();
        this.rebuildTargets();
      }
    }
  }

  private think(n: Npc, dt: number, f: NpcFrame): void {
    n.greetCooldown = Math.max(0, n.greetCooldown - dt);
    n.barkCooldown = Math.max(0, n.barkCooldown - dt);
    const toPX = f.px - n.position.x, toPZ = f.pz - n.position.z;
    const pd = Math.hypot(toPX, toPZ);

    if (n.hurt) {
      n.hurt = false;
      if (n.health <= 0) {
        n.die(n.hitX, n.hitZ);
        this.release(n);
        this.rebuildTargets();
        this.events.onKilled(n, n.killedByPlayer);
        return;
      }
      this.startFlee(n, f.px, f.pz, 12, true);
    }

    const calm = n.state === 'walk' || n.state === 'pause' || n.state === 'hang' || n.state === 'chat' || n.state === 'sit';
    if (calm && pd < 9) {
      // Looking down a barrel: hands up.
      if (f.aiming && f.playerArmed && !f.inVehicle) {
        const dot = (-toPX * f.fwdX - toPZ * f.fwdZ) / (pd || 1);
        if (dot > 0.985) {
          this.release(n);
          n.state = 'surrender';
          n.action = 'handsUp';
          n.seated = false;
          n.timer = 2.2;
          n.heldUp = 0;
          n.facing = Math.atan2(toPX, toPZ);
          this.bark(n, line('surrender'), true);
        }
      } else if (pd < 0.8 && f.playerSpeed > 3.2 && !f.inVehicle && n.state !== 'sit') {
        this.release(n);
        n.state = 'stumble';
        n.timer = 0.7;
        n.velocity.set((-toPX / (pd || 1)) * 3, 0, (-toPZ / (pd || 1)) * 3);
        this.bark(n, line('bump'), false);
      } else if (pd < 3.6 && n.greetCooldown <= 0 && !f.inVehicle) {
        n.greetCooldown = 22 + Math.random() * 14;
        if (Math.random() < 0.6) this.bark(n, greeting(f.honor, f.night, f.weather), false);
      }
    }
    // A car bearing down: get out of its lane.
    if (f.inVehicle && calm && n.state !== 'sit') {
      const sp = Math.hypot(f.vehVX, f.vehVZ);
      if (sp > 6) {
        const dx = -toPX, dz = -toPZ;
        const ahead = (dx * f.vehVX + dz * f.vehVZ) / sp;
        const side = (dx * f.vehVZ - dz * f.vehVX) / sp;
        if (ahead > 0 && ahead < 4 + sp * 0.9 && Math.abs(side) < 2.4) {
          const s = Math.sign(side) || 1;
          this.startFlee(n, n.position.x - (f.vehVZ / sp) * s * 4, n.position.z + (f.vehVX / sp) * s * 4, 1.3, false);
        }
      }
    }

    let wantX = 0, wantZ = 0, speed = 0;
    let fear = 0;
    switch (n.state) {
      case 'walk': {
        const dx = n.targetX - n.position.x, dz = n.targetZ - n.position.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.9) {
          if (Math.random() < 0.22) {
            n.state = 'pause';
            n.timer = 2 + Math.random() * 4;
          } else {
            stepNode(n.node, n.sense);
            nodePos(n.node, _p);
            n.targetX = _p.x + (Math.random() - 0.5) * 0.8;
            n.targetZ = _p.z + (Math.random() - 0.5) * 0.8;
          }
        } else {
          wantX = dx / d;
          wantZ = dz / d;
          speed = n.walkSpeed * (f.rain > 0.4 ? 2.3 : 1);
        }
        break;
      }
      case 'pause':
        n.timer -= dt;
        n.lookYaw = Math.sin(n.position.x + n.timer * 0.9) * 0.7;
        if (!n.partner) this.findPartner(n);
        if (n.timer <= 0) { n.state = 'walk'; n.lookYaw = 0; }
        break;
      case 'chat': {
        n.timer -= dt;
        const p = n.partner;
        if (!p || !p.alive || p.state !== 'chat' || n.timer <= 0) {
          if (p) p.partner = null;
          n.partner = null;
          n.action = 'none';
          n.state = n.spot >= 0 ? 'hang' : 'walk';
          n.timer = 4 + Math.random() * 6;
        } else {
          n.facing += wrap(Math.atan2(p.position.x - n.position.x, p.position.z - n.position.z) - n.facing) * Math.min(1, dt * 6);
        }
        break;
      }
      case 'hang':
        n.timer -= dt;
        if (pd < 6) n.lookYaw += (THREE.MathUtils.clamp(wrap(Math.atan2(toPX, toPZ) - n.facing), -1, 1) - n.lookYaw) * Math.min(1, dt * 4);
        else n.lookYaw *= 1 - Math.min(1, dt * 2);
        if (n.timer <= 0) {
          n.timer = 4 + Math.random() * 7;
          n.action = pd < 8 && f.honor > 30 && Math.random() < 0.4 ? 'wave' : 'none';
          if (!n.partner) this.findPartner(n);
        }
        break;
      case 'sit':
        break;
      case 'surrender': {
        n.timer -= dt;
        const dot = (-toPX * f.fwdX - toPZ * f.fwdZ) / (pd || 1);
        const covered = f.aiming && f.playerArmed && pd < 11 && dot > 0.96;
        if (covered) {
          n.timer = Math.max(n.timer, 0.6);
          n.heldUp += dt;
          if (n.heldUp > 1.8 && !n.robbed) {
            n.robbed = true;
            this.events.onRobbed(n, 6 + Math.floor(Math.random() * 22));
            this.bark(n, line('robbed'), true);
            this.startFlee(n, f.px, f.pz, 9, false);
          }
        } else if (n.timer <= 0) this.startFlee(n, f.px, f.pz, 6, false);
        break;
      }
      case 'stumble':
        n.timer -= dt;
        if (n.timer <= 0) {
          n.state = 'walk';
          if (!inCity(n.position.x, n.position.z)) this.startFlee(n, f.px, f.pz, 2, false);
        }
        break;
      case 'flee': {
        n.timer -= dt;
        const dx = n.position.x - n.threatX, dz = n.position.z - n.threatZ;
        const d = Math.hypot(dx, dz) || 1;
        wantX = dx / d;
        wantZ = dz / d;
        speed = 5.6;
        fear = n.timer > 1.5 ? 1 : 0.4;
        if (n.timer <= 0) {
          if (this.alarmAge < 6 && Math.random() < 0.5) {
            n.state = 'cower';
            n.action = 'cower';
            n.timer = 3 + Math.random() * 4;
          } else this.resumeWalk(n);
        }
        break;
      }
      case 'cower':
        n.timer -= dt;
        fear = 1;
        if (n.timer <= 0) { n.action = 'none'; this.resumeWalk(n); }
        break;
    }
    n.fear += (fear - n.fear) * Math.min(1, dt * 6);

    // Sidestep the player and other pedestrians.
    if (speed > 0) {
      if (pd < 1.5 && !f.inVehicle) { wantX -= (toPX / (pd || 1)) * 0.9; wantZ -= (toPZ / (pd || 1)) * 0.9; }
      for (const o of this.crowd) {
        if (o === n || !o.active || !o.alive) continue;
        const sx = n.position.x - o.position.x, sz = n.position.z - o.position.z;
        const d2 = sx * sx + sz * sz;
        if (d2 < 1.1 && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          wantX += (sx / d) * (1.05 - d) * 1.5;
          wantZ += (sz / d) * (1.05 - d) * 1.5;
        }
      }
      const wl = Math.hypot(wantX, wantZ);
      if (wl > 1) { wantX /= wl; wantZ /= wl; }
    }

    const tvx = wantX * speed - n.velocity.x, tvz = wantZ * speed - n.velocity.z;
    const tl = Math.hypot(tvx, tvz);
    if (tl > 0) {
      const k = Math.min(1, ((speed > 3 ? 16 : 7) * dt) / tl);
      n.velocity.x += tvx * k;
      n.velocity.z += tvz * k;
    }
    const moving = Math.hypot(n.velocity.x, n.velocity.z);
    if (moving > 0.02) {
      n.position.x += n.velocity.x * dt;
      n.position.z += n.velocity.z * dt;
      this.world.resolveCircle(n.position, NPC_RADIUS, 0.45, 1.7, _push);
      if (_push.hit) {
        const vn = n.velocity.x * _push.nx + n.velocity.z * _push.nz;
        if (vn < 0) { n.velocity.x -= vn * _push.nx; n.velocity.z -= vn * _push.nz; }
      }
      if (moving > 0.4 && n.state !== 'chat') n.facing += wrap(Math.atan2(n.velocity.x, n.velocity.z) - n.facing) * Math.min(1, dt * 9);
    }

    // Walkers that make no headway (blocked pavement, parked car) quietly leave.
    if (speed > 0) {
      n.stuck += dt;
      if (n.stuck > 2.5) {
        if (Math.hypot(n.position.x - n.lastX, n.position.z - n.lastZ) < 0.7) {
          if (n.state === 'walk') { stepNode(n.node, n.sense); nodePos(n.node, _p); n.targetX = _p.x; n.targetZ = _p.z; }
          if (pd > 30) n.leaving = true;
        }
        n.stuck = 0;
        n.lastX = n.position.x;
        n.lastZ = n.position.z;
      }
    }
  }

  private resumeWalk(n: Npc): void {
    if (inCity(n.position.x, n.position.z) && n.position.x < 107) {
      // Rejoin the pavement at the nearest corner of the nearest block.
      let best = Infinity;
      for (let bi = 0; bi < 4; bi++) for (let bj = 0; bj < 4; bj++) for (let c = 0; c < 4; c++) {
        nodePos({ bi, bj, corner: c }, _p);
        const d = Math.hypot(_p.x - n.position.x, _p.z - n.position.z);
        if (d < best) { best = d; n.node.bi = bi; n.node.bj = bj; n.node.corner = c; }
      }
      nodePos(n.node, _p);
      n.targetX = _p.x;
      n.targetZ = _p.z;
      n.state = 'walk';
    } else {
      // Out in the basin there is nowhere to stroll: stand a while, then drift off.
      n.state = 'pause';
      n.timer = 6 + Math.random() * 6;
      n.leaving = n.spot < 0 && Math.random() < 0.5;
    }
  }

  /** Two idle neighbours with a clear line between them strike up a conversation. */
  private findPartner(n: Npc): void {
    for (const o of this.crowd) {
      if (o === n || !o.active || !o.alive || o.partner || (o.state !== 'pause' && o.state !== 'hang')) continue;
      const d = Math.hypot(o.position.x - n.position.x, o.position.z - n.position.z);
      if (d > 3.2 || d < 0.6) continue;
      if (!this.world.lineOfSight(n.position.x, 1.2, n.position.z, o.position.x, 1.2, o.position.z, _hit)) continue;
      const len = 5 + Math.random() * 5;
      n.partner = o;
      o.partner = n;
      n.state = o.state = 'chat';
      n.timer = o.timer = len;
      n.action = o.action = 'talk';
      this.bark(n, line('chatA'), false);
      o.barkCooldown = 0;
      window.setTimeout(() => { if (o.alive && o.state === 'chat') this.bark(o, line('chatB'), false); }, 1700);
      return;
    }
  }

  reset(): void {
    for (const n of this.crowd) n.retire();
    for (const n of this.cast) n.retire();
    this.spotTaken.fill(0);
    this.seatTaken.fill(0);
    this.targets.length = 0;
    this.alarmAge = 100;
  }

  dispose(): void {
    for (const n of this.crowd) n.dispose();
    for (const n of this.cast) n.dispose();
  }
}
