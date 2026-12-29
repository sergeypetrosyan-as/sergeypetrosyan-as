/** Gunnery, ballistics, localized damage, fire, flooding, collisions and boarding. */
import { G, clamp, dist2d, wrapAngle } from './math.ts';
import { upgradeLevel } from './sailing.ts';
import { SHIPS, hullWidth } from './ships.ts';
import type { Ammo, Ball, Game, Ship, Side } from './types.ts';
import { seaHeight } from './waves.ts';
import { terrainHeight } from './world.ts';

export const AMMO_SPEC: Readonly<Record<Ammo, { speed: number; drag: number; damage: number; pellets: number; spread: number }>> = {
  round: { speed: 112, drag: 0.0007, damage: 27, pellets: 1, spread: 0.011 },
  chain: { speed: 88, drag: 0.0012, damage: 8, pellets: 1, spread: 0.018 },
  grape: { speed: 84, drag: 0.0028, damage: 3.2, pellets: 6, spread: 0.055 },
  shell: { speed: 98, drag: 0.0009, damage: 34, pellets: 1, spread: 0.016 },
};

export const MAX_ELEVATION = 0.27;
export const BROADSIDE_ARC = 0.62;

export const gunsOn = (s: Ship): number => Math.max(1, SHIPS[s.cls].guns - Math.floor(s.gunsLost / 2));
export const reloadTime = (g: Game, s: Ship): number =>
  SHIPS[s.cls].reload * (1 - upgradeLevel(g, s, 'reload') * 0.09) * (1 + 1.4 * clamp(1 - s.crew / (SHIPS[s.cls].crew * 0.7), 0, 1));

/** World position of a gun muzzle on the given broadside. */
export function muzzle(s: Ship, side: Side, gun: number): { x: number; y: number; z: number } {
  const spec = SHIPS[s.cls];
  const u = -0.3 + (0.6 * (gun + 0.5)) / spec.guns;
  const sign = side === 'port' ? 1 : -1;
  const lx = sign * (spec.beam / 2) * hullWidth(u);
  const lz = u * spec.length;
  const sin = Math.sin(s.heading);
  const cos = Math.cos(s.heading);
  return {
    x: s.x + lz * sin + lx * cos,
    y: s.y + spec.free * 0.72 + lz * Math.sin(s.pitch) + lx * Math.sin(s.roll),
    z: s.z + lz * cos - lx * sin,
  };
}

/** Which broadside bears on a point, and how far off the beam it lies. */
export function bearing(s: Ship, x: number, z: number): { side: Side; off: number; angle: number } {
  const angle = Math.atan2(x - s.x, z - s.z);
  const rel = wrapAngle(angle - s.heading);
  const side: Side = rel > 0 ? 'port' : 'starboard';
  return { side, off: Math.abs(Math.abs(rel) - Math.PI / 2), angle };
}

function dropAt(ammo: Ammo, elevation: number, range: number): number {
  const spec = AMMO_SPEC[ammo];
  let x = 0;
  let y = 0;
  let vx = Math.cos(elevation) * spec.speed;
  let vy = Math.sin(elevation) * spec.speed;
  const dt = 1 / 30;
  for (let i = 0; i < 300 && x < range; i++) {
    const v = Math.hypot(vx, vy);
    vx -= spec.drag * v * vx * dt;
    vy -= (spec.drag * v * vy + G) * dt;
    x += vx * dt;
    y += vy * dt;
    if (y < -60) break;
  }
  return x >= range ? y : -1000;
}

/** The elevation that lands a shot `rise` metres above the muzzle at `range`, clamped to the carriage. */
export function solveElevation(ammo: Ammo, range: number, rise: number): number {
  let lo = -0.12;
  let hi = MAX_ELEVATION;
  for (let i = 0; i < 16; i++) {
    const mid = (lo + hi) / 2;
    if (dropAt(ammo, mid, range) < rise) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Queues a rippling broadside at a world point. Returns false if the guns cannot bear or are not ready. */
export function fireBroadside(g: Game, s: Ship, ammo: Ammo, tx: number, ty: number, tz: number): boolean {
  if (s.sinking > 0 || s.boarding !== null) return false;
  const b = bearing(s, tx, tz);
  if (b.off > BROADSIDE_ARC || s.reload[b.side] > 0) return false;
  let count = gunsOn(s);
  if (s === g.player) {
    count = Math.min(count, g.profile.ammo[ammo]);
    if (count <= 0) {
      g.events.push({ kind: 'empty', x: s.x, y: s.y, z: s.z, size: 1, ship: s.id });
      return false;
    }
    g.profile.ammo[ammo] -= count;
  }
  s.reload[b.side] = reloadTime(g, s);
  s.recoil[b.side] = 0;
  for (let i = 0; i < count; i++) {
    g.pending.push({ delay: i * 0.05 + g.rng.range(0, 0.08), ship: s.id, side: b.side, gun: i, ammo, tx, ty, tz });
  }
  return true;
}

export function stepPending(g: Game, dt: number): void {
  for (const shot of g.pending) {
    shot.delay -= dt;
    if (shot.delay > 0) continue;
    const s = g.ships.find((v) => v.id === shot.ship);
    if (!s || s.sinking > 0) continue;
    const spec = AMMO_SPEC[shot.ammo];
    const m = muzzle(s, shot.side, shot.gun);
    const range = dist2d(m.x, m.z, shot.tx, shot.tz);
    const b = bearing(s, shot.tx, shot.tz);
    const aim = range > 1 ? Math.atan2(shot.tx - m.x, shot.tz - m.z) : b.angle;
    // A rolling deck throws the gunlayer off: the harder she rolls, the wider the salvo.
    const sea = (shot.side === 'port' ? 1 : -1) * s.rollRate * 0.09;
    const elevation = solveElevation(shot.ammo, range, shot.ty - m.y) + sea;
    const damage = spec.damage * (1 + upgradeLevel(g, s, 'guns') * 0.12);
    for (let p = 0; p < spec.pellets; p++) {
      const yaw = aim + g.rng.range(-spec.spread, spec.spread);
      const pitch = elevation + g.rng.range(-spec.spread, spec.spread) * 0.45;
      const v = spec.speed * g.rng.range(0.97, 1.03);
      g.balls.push({
        id: g.nextId++, ammo: shot.ammo, owner: s.id, faction: s.faction,
        x: m.x, y: m.y, z: m.z,
        vx: Math.sin(yaw) * Math.cos(pitch) * v + s.vx,
        vy: Math.sin(pitch) * v,
        vz: Math.cos(yaw) * Math.cos(pitch) * v + s.vz,
        life: 12, damage, hitSails: [],
      });
    }
    g.events.push({ kind: 'fire', x: m.x, y: m.y, z: m.z, size: Math.atan2(Math.sin(aim), Math.cos(aim)), ship: s.id });
  }
  g.pending = g.pending.filter((p) => p.delay > 0);
}

export function damageCrew(g: Game, s: Ship, n: number): void {
  s.crew = Math.max(0, s.crew - n);
  if (s === g.player) g.profile.morale = clamp(g.profile.morale - n * 0.4, 0, 100);
}

function ignite(g: Game, s: Ship, at: number, chance: number): void {
  if (s.fires.length >= 4 || !g.rng.chance(chance)) return;
  s.fires.push({ at: clamp(at, -0.45, 0.45), heat: 0.35 });
  g.events.push({ kind: 'ignite', x: s.x, y: s.y, z: s.z, size: 1, ship: s.id });
}

export function damageHull(g: Game, s: Ship, amount: number): void {
  const armour = 1 - upgradeLevel(g, s, 'hull') * 0.1;
  s.hp = Math.max(0, s.hp - amount * armour);
}

export function makeHostile(g: Game, victim: Ship, attacker: number): void {
  if (attacker !== g.player.id || victim === g.player) return;
  victim.byPlayer = true;
  for (const s of g.ships) {
    if (s === victim || (s.faction === victim.faction && dist2d(s.x, s.z, victim.x, victim.z) < 700)) s.ai.hostile = true;
  }
}

/** Tests a ball against one hull, spar by spar. Returns true when the ball is stopped. */
export function hitShip(g: Game, ball: Ball, s: Ship, x: number, y: number, z: number, prevX: number, prevZ: number): boolean {
  const spec = SHIPS[s.cls];
  const sin = Math.sin(s.heading);
  const cos = Math.cos(s.heading);
  const lz = (x - s.x) * sin + (z - s.z) * cos;
  const lx = (x - s.x) * cos - (z - s.z) * sin;
  if (Math.abs(lz) > spec.length * 0.62 || Math.abs(lx) > spec.beam * 1.2) return false;
  const rel = y - (s.y + lz * Math.sin(s.pitch) + lx * Math.sin(s.roll));
  const u = lz / spec.length;
  const emit = (kind: 'hitHull' | 'hitMast' | 'mastFall' | 'hitSail' | 'hitRudder' | 'hitGun' | 'explode', size = 1): void => {
    g.events.push({ kind, x, y, z, size, ship: s.id });
  };

  for (let i = 0; i < spec.masts.length; i++) {
    const m = spec.masts[i]!;
    const mz = m.at * spec.length;
    const health = s.masts[i] ?? 0;
    if (health <= 0 || rel < spec.free || rel > spec.free + m.height) continue;
    const reach = ball.ammo === 'chain' ? 2.2 : 0.75;
    if (Math.hypot(lx, lz - mz) < reach) {
      s.masts[i] = health - (ball.ammo === 'chain' ? 0.3 : ball.ammo === 'grape' ? 0.01 : 0.34);
      s.sails = Math.max(0, s.sails - 0.02);
      makeHostile(g, s, ball.owner);
      if ((s.masts[i] ?? 0) <= 0) {
        s.masts[i] = 0;
        s.sails = Math.max(0, s.sails - 0.12);
        g.events.push({ kind: 'mastFall', x, y, z, size: i, ship: s.id });
        damageCrew(g, s, g.rng.int(1, 5));
      } else emit('hitMast');
      return true;
    }
    // Canvas does not stop a ball; it tears and the shot flies on.
    if (ball.hitSails.includes(s.id * 8 + i) || rel < spec.free + 4) continue;
    const px = prevX - s.x;
    const pz = prevZ - s.z;
    const crossed = m.squares > 0
      ? (px * sin + pz * cos - mz) * (lz - mz) <= 0 && Math.abs(lx) < spec.beam * 0.75
      : (px * cos - pz * sin) * lx <= 0 && Math.abs(lz - mz) < spec.length * 0.22;
    if (crossed) {
      ball.hitSails.push(s.id * 8 + i);
      const tear = ball.ammo === 'chain' ? 0.085 : ball.ammo === 'grape' ? 0.006 : 0.018;
      s.sails = Math.max(0, s.sails - tear * (30 / spec.length));
      makeHostile(g, s, ball.owner);
      emit('hitSail', tear * 20);
    }
  }

  const castle = u < -0.24 ? spec.castle : 0;
  if (Math.abs(lz) > spec.length / 2 || Math.abs(lx) > (spec.beam / 2) * hullWidth(u) + 0.35) return false;
  if (rel < -1.3 || rel > spec.free + castle + 0.9) return false;

  makeHostile(g, s, ball.owner);
  if (u < -0.45 && rel < 1.2) {
    s.rudderHp = Math.max(0, s.rudderHp - (ball.ammo === 'grape' ? 0.01 : 0.25));
    damageHull(g, s, ball.damage * 0.5);
    emit('hitRudder');
    return true;
  }
  if (ball.ammo === 'grape') {
    damageHull(g, s, ball.damage * 0.35);
    if (rel > spec.free * 0.5 && g.rng.chance(0.2)) damageCrew(g, s, 1);
    emit('hitHull', 0.25);
    return true;
  }
  // Raking fire down the length of a ship does far more harm than a hit on the broadside.
  const along = Math.abs(ball.vx * sin + ball.vz * cos) / (Math.hypot(ball.vx, ball.vz) || 1);
  const rake = along > 0.8 ? 1.6 : 1;
  damageHull(g, s, ball.damage * rake);
  if (rel < 0.7 && ball.ammo !== 'chain' && g.rng.chance(0.3)) s.leaks = Math.min(8, s.leaks + 1);
  else if (rel > spec.free * 0.45 && rel < spec.free * 1.1 && g.rng.chance(0.14)) {
    s.gunsLost += 1;
    emit('hitGun');
  }
  if (g.rng.chance(0.28 * rake)) damageCrew(g, s, g.rng.int(1, 3));
  if (ball.ammo === 'shell') {
    emit('explode', 1.4);
    ignite(g, s, u, 0.45);
  } else {
    emit('hitHull', 1);
    ignite(g, s, u, 0.015);
  }
  if (s.hp < s.maxHp * 0.3 && g.rng.chance(0.012)) {
    damageHull(g, s, s.maxHp * 0.3);
    g.events.push({ kind: 'explode', x: s.x, y: s.y + spec.free, z: s.z, size: 5, ship: s.id });
  }
  return true;
}

export function stepBalls(g: Game, dt: number): void {
  for (const ball of g.balls) {
    const spec = AMMO_SPEC[ball.ammo];
    const v = Math.hypot(ball.vx, ball.vy, ball.vz);
    ball.vx -= spec.drag * v * ball.vx * dt;
    ball.vy -= (spec.drag * v * ball.vy + G) * dt;
    ball.vz -= spec.drag * v * ball.vz * dt;
    ball.life -= dt;
    const steps = Math.max(1, Math.ceil((v * dt) / 0.9));
    const h = dt / steps;
    for (let i = 0; i < steps && ball.life > 0; i++) {
      const px = ball.x;
      const pz = ball.z;
      ball.x += ball.vx * h;
      ball.y += ball.vy * h;
      ball.z += ball.vz * h;
      for (const s of g.ships) {
        if (s.id !== ball.owner && !s.sunk && hitShip(g, ball, s, ball.x, ball.y, ball.z, px, pz)) {
          ball.life = 0;
          break;
        }
      }
      if (ball.life <= 0) break;
      for (const f of g.forts) {
        if (ball.faction === 'player' && f.hp > 0 && dist2d(ball.x, ball.z, f.x, f.z) < 17 && ball.y > f.y - 3 && ball.y < f.y + 13) {
          f.hp = Math.max(0, f.hp - ball.damage * (ball.ammo === 'grape' || ball.ammo === 'chain' ? 0.2 : 1));
          g.events.push({ kind: f.hp > 0 ? 'hitLand' : 'fortDown', x: ball.x, y: ball.y, z: ball.z, size: 2, ship: 0 });
          ball.life = 0;
        }
      }
      if (ball.life <= 0) break;
      if (ball.y < 6 && ball.y < seaHeight(g.waves, ball.x, ball.z, g.time)) {
        g.events.push({ kind: 'splash', x: ball.x, y: ball.y, z: ball.z, size: ball.ammo === 'grape' ? 0.25 : 1, ship: 0 });
        ball.life = 0;
      } else if (ball.y > -1 && ball.y < terrainHeight(ball.x, ball.z)) {
        g.events.push({ kind: 'hitLand', x: ball.x, y: ball.y, z: ball.z, size: ball.ammo === 'grape' ? 0.25 : 1, ship: 0 });
        ball.life = 0;
      }
    }
  }
  g.balls = g.balls.filter((b) => b.life > 0);
}

/** Fire, flooding, repairs, reloads and the long death of a holed ship. */
export function stepCondition(g: Game, s: Ship, dt: number): void {
  s.reload.port = Math.max(0, s.reload.port - dt);
  s.reload.starboard = Math.max(0, s.reload.starboard - dt);
  s.recoil.port += dt;
  s.recoil.starboard += dt;
  if (s.sinking > 0) {
    s.sinking += dt;
    if (s.sinking > 34) s.sunk = true;
    return;
  }
  const spec = SHIPS[s.cls];
  const hands = clamp(s.crew / spec.crew, 0, 1);
  const rain = g.weather.rain;
  let spread = false;
  for (const f of s.fires) {
    damageHull(g, s, f.heat * 4.2 * dt);
    s.sails = Math.max(0, s.sails - f.heat * 0.006 * dt);
    f.heat = Math.min(1, f.heat + (0.05 - hands * 0.11 - rain * 0.08) * dt);
    if (f.heat > 0.8 && g.rng.chance(dt * 0.05)) spread = true;
  }
  if (spread) ignite(g, s, (s.fires[0]?.at ?? 0) + g.rng.range(-0.3, 0.3), 1);
  s.fires = s.fires.filter((f) => f.heat > 0);

  const pumps = (0.012 + upgradeLevel(g, s, 'pumps') * 0.007) * hands;
  s.water = clamp(s.water + (s.leaks * 0.0035 - pumps * (s.leaks > 0 ? 0.6 : 1)) * dt, 0, 1);
  if (s.leaks > 0 && g.rng.chance(dt * 0.05 * hands)) s.leaks -= 1;

  if (s.hp <= 0 || s.water >= 1) {
    s.sinking = dt;
    s.hp = 0;
    s.boarding = null;
    g.events.push({ kind: 'sink', x: s.x, y: s.y, z: s.z, size: spec.length, ship: s.id });
  }
}

export function collide(g: Game): void {
  for (let i = 0; i < g.ships.length; i++) {
    for (let j = i + 1; j < g.ships.length; j++) {
      const a = g.ships[i]!;
      const b = g.ships[j]!;
      if (a.sunk || b.sunk || a.boarding !== null || b.boarding !== null) continue;
      const sa = SHIPS[a.cls];
      const sb = SHIPS[b.cls];
      if (dist2d(a.x, a.z, b.x, b.z) > (sa.length + sb.length) / 2) continue;
      // Each hull is three circles along its keel.
      let worst = 0;
      let nx = 0;
      let nz = 0;
      for (const ua of [-0.32, 0, 0.32]) {
        for (const ub of [-0.32, 0, 0.32]) {
          const ax = a.x + Math.sin(a.heading) * ua * sa.length;
          const az = a.z + Math.cos(a.heading) * ua * sa.length;
          const bx = b.x + Math.sin(b.heading) * ub * sb.length;
          const bz = b.z + Math.cos(b.heading) * ub * sb.length;
          const d = Math.hypot(bx - ax, bz - az) || 1;
          const overlap = (sa.beam + sb.beam) / 2 - d;
          if (overlap > worst) {
            worst = overlap;
            nx = (bx - ax) / d;
            nz = (bz - az) / d;
          }
        }
      }
      if (worst <= 0) continue;
      const ma = sa.hull;
      const mb = sb.hull;
      const wa = mb / (ma + mb);
      const wb = ma / (ma + mb);
      a.x -= nx * worst * wa;
      a.z -= nz * worst * wa;
      b.x += nx * worst * wb;
      b.z += nz * worst * wb;
      const closing = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
      if (closing <= 0) continue;
      a.vx -= nx * closing * wa;
      a.vz -= nz * closing * wa;
      b.vx += nx * closing * wb;
      b.vz += nz * closing * wb;
      if (closing > 2) {
        if (a === g.player) b.byPlayer = true;
        if (b === g.player) a.byPlayer = true;
        damageHull(g, a, closing * closing * 1.6 * wa);
        damageHull(g, b, closing * closing * 1.6 * wb);
        a.rollRate += 0.05 * closing * wa;
        b.rollRate -= 0.05 * closing * wb;
        g.events.push({ kind: 'collide', x: (a.x + b.x) / 2, y: 1, z: (a.z + b.z) / 2, size: closing, ship: a.id });
      }
    }
  }
}

export function boardable(g: Game): Ship | null {
  const p = g.player;
  for (const s of g.ships) {
    if (s === p || s.sinking > 0 || s.captured) continue;
    const reach = (SHIPS[p.cls].beam + SHIPS[s.cls].beam) / 2 + 12;
    const dv = Math.hypot(p.vx - s.vx, p.vz - s.vz);
    const d = dist2d(p.x, p.z, s.x, s.z);
    if (dv < 5 && d < reach + Math.min(SHIPS[p.cls].length, SHIPS[s.cls].length) * 0.3) return s;
  }
  return null;
}
