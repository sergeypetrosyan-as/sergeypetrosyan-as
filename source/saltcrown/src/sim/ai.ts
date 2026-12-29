/** Captains: patrol, trade, fight from the beam, coordinate, board a weaker prize and run when beaten. */
import { AMMO_SPEC, BROADSIDE_ARC, bearing, fireBroadside } from './combat.ts';
import { clamp, dist2d, wrapAngle } from './math.ts';
import { forwardSpeed } from './sailing.ts';
import { SHIPS } from './ships.ts';
import type { Ammo, Game, Ship } from './types.ts';
import { terrainHeight } from './world.ts';

/** Steers toward a heading, beating to windward in tacks and keeping off the shoals. */
export function steer(g: Game, s: Ship, desired: number): void {
  const spec = SHIPS[s.cls];
  let want = desired;
  const off = wrapAngle(want - g.weather.windHeading);
  if (Math.abs(off) > 2.15) {
    const tack = wrapAngle(s.heading - g.weather.windHeading) >= 0 ? 1 : -1;
    want = wrapAngle(g.weather.windHeading + 2.1 * tack);
  }
  const look = spec.length * 2 + Math.max(0, forwardSpeed(s)) * 9;
  const shoal = (a: number): boolean => {
    for (const f of [0.35, 0.7, 1]) {
      if (terrainHeight(s.x + Math.sin(a) * look * f, s.z + Math.cos(a) * look * f) > -spec.draft - 2) return true;
    }
    return false;
  };
  if (shoal(want)) {
    for (const d of [0.5, -0.5, 1.0, -1.0, 1.6, -1.6, 2.4, -2.4]) {
      if (!shoal(want + d)) {
        want += d;
        break;
      }
    }
  }
  s.controls.helm = clamp(-wrapAngle(want - s.heading) * 1.8, -1, 1);
}

function pickAmmo(g: Game, s: Ship, t: Ship, d: number): Ammo {
  if (d < 90 && t.crew > 12) return 'grape';
  if (t.sails > 0.55 && Math.hypot(t.vx, t.vz) > 7 && d < 260) return 'chain';
  if ((s.cls === 'warship' || s.cls === 'galleon') && g.rng.chance(0.25)) return 'shell';
  return 'round';
}

export function stepAi(g: Game, s: Ship, dt: number): void {
  if (s === g.player || s.sinking > 0) return;
  if (s.boarding !== null || s.captured) {
    s.controls.sail = 0;
    s.controls.helm = 0;
    return;
  }
  const spec = SHIPS[s.cls];
  const p = g.player;
  const d = dist2d(s.x, s.z, p.x, p.z);
  const ai = s.ai;
  if (s.faction === 'choir' && d < 620) ai.hostile = true;
  if (s.faction === 'crown' && g.profile.reputation.crown < -10 && d < 620) ai.hostile = true;

  ai.think -= dt;
  if (ai.think <= 0) {
    ai.think = g.rng.range(1.5, 3);
    const hurt = s.hp < s.maxHp * 0.3 || s.crew < spec.crew * 0.25 || s.water > 0.55;
    if (ai.hostile && p.sinking === 0) {
      if (hurt || s.cls === 'merchant') ai.mode = 'flee';
      else if (s.crew > p.crew * 1.6 && p.hp < p.maxHp * 0.45 && d < 260) ai.mode = 'board';
      else ai.mode = 'engage';
    } else ai.mode = s.cls === 'merchant' ? 'trade' : 'patrol';
    if ((ai.mode === 'patrol' || ai.mode === 'trade') && dist2d(s.x, s.z, ai.goalX, ai.goalZ) < 90) {
      ai.goalX = s.x + g.rng.range(-800, 800);
      ai.goalZ = s.z + g.rng.range(-800, 800);
    }
  }

  const toPlayer = Math.atan2(p.x - s.x, p.z - s.z);
  s.controls.sail = 2;
  if (ai.mode === 'flee') {
    // Run for the fairest wind that still opens the range.
    const away = wrapAngle(toPlayer + Math.PI);
    steer(g, s, wrapAngle(away + wrapAngle(g.weather.windHeading - away) * 0.4));
    s.controls.sail = 3;
  } else if (ai.mode === 'board') {
    steer(g, s, Math.atan2(p.x + p.vx * 4 - s.x, p.z + p.vz * 4 - s.z));
    s.controls.sail = d > 90 ? 3 : 1;
  } else if (ai.mode === 'engage') {
    const hull = s.hp / s.maxHp;
    const range = hull > 0.6 ? 150 : 250;
    if (d > range * 2.2) {
      // Fleet mates come in from different quarters rather than in one file.
      const lead = range * 0.9;
      steer(g, s, Math.atan2(p.x + Math.sin(p.heading + ai.flank) * lead - s.x, p.z + Math.cos(p.heading + ai.flank) * lead - s.z));
      s.controls.sail = 3;
    } else {
      // Present a broadside, leaning in or out to hold the range. Show the freshly loaded side.
      const lean = clamp((d - range) / range, -0.7, 0.9);
      let sign = Math.sign(wrapAngle(s.heading - toPlayer)) || 1;
      const side = sign > 0 ? 'starboard' : 'port';
      const other = sign > 0 ? 'port' : 'starboard';
      if (s.reload[side] > 4 && s.reload[other] <= 0 && d > 110) sign = -sign;
      steer(g, s, wrapAngle(toPlayer + sign * (Math.PI / 2 - lean)));
    }
  } else {
    steer(g, s, Math.atan2(ai.goalX - s.x, ai.goalZ - s.z));
    s.controls.sail = ai.mode === 'trade' ? 2 : 1;
  }

  if (ai.hostile && p.sinking === 0 && p.boarding === null) {
    const b = bearing(s, p.x, p.z);
    if (b.off < BROADSIDE_ARC * 0.8 && s.reload[b.side] <= 0) {
      const ammo = pickAmmo(g, s, p, d);
      const reach = ammo === 'grape' ? 140 : ammo === 'chain' ? 260 : 340;
      if (d < reach) {
        const flight = d / (AMMO_SPEC[ammo].speed * 0.85);
        // Gunners of dangerous waters shoot straighter than harbour rabble.
        const slop = d * (s.cls === 'sloop' ? 0.05 : 0.032);
        const aimY = p.y + (ammo === 'chain' ? SHIPS[p.cls].masts[0]!.height * 0.5 : SHIPS[p.cls].free * 0.5);
        fireBroadside(g, s, ammo,
          p.x + p.vx * flight + g.rng.range(-slop, slop), aimY, p.z + p.vz * flight + g.rng.range(-slop, slop));
        s.reload[b.side] *= 1.25;
      }
    }
  }
}
