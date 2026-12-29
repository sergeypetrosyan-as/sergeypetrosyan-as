/** Wind, sails, keel, rudder and buoyancy for one hull. */
import { G, clamp, lerp, wrapAngle } from './math.ts';
import { SHIPS, hullWidth } from './ships.ts';
import type { Game, Ship, Upgrade } from './types.ts';
import { seaHeight } from './waves.ts';
import { terrainHeight } from './world.ts';

const SAIL_AREA = [0, 0.42, 0.72, 1];
const ALONG = [-0.4, -0.2, 0, 0.2, 0.4];
const ACROSS = [-0.42, 0, 0.42];

export const upgradeLevel = (g: Game, s: Ship, u: Upgrade): number => (s === g.player ? g.profile.upgrades[u] : 0);

/** Fraction of top speed by point of sail. `off` is the angle between heading and downwind. */
export function polar(off: number): number {
  const a = Math.abs(off);
  if (a > 2.62) return 0.06; // in irons: within 30° of the wind's eye
  if (a > 2.1) return lerp(0.62, 0.06, (a - 2.1) / 0.52);
  if (a > 1.0) return lerp(1, 0.62, (a - 1.0) / 1.1);
  return lerp(0.82, 1, a);
}

/** The yard angle that draws best for a heading relative to the wind. */
export const bestYard = (off: number): number => clamp(off * 0.5, -1.05, 1.05);

export function driveFraction(s: Ship): number {
  const spec = SHIPS[s.cls];
  let standing = 0;
  let total = 0;
  spec.masts.forEach((m, i) => {
    total += m.height;
    standing += m.height * ((s.masts[i] ?? 0) > 0 ? 1 : 0);
  });
  return (standing / total) * lerp(0.2, 1, s.sails);
}

export function forwardSpeed(s: Ship): number {
  return s.vx * Math.sin(s.heading) + s.vz * Math.cos(s.heading);
}

export function stepSailing(g: Game, s: Ship, dt: number): void {
  const spec = SHIPS[s.cls];
  const sin = Math.sin(s.heading);
  const cos = Math.cos(s.heading);
  let fwd = s.vx * sin + s.vz * cos;
  // Positive side is port (local +x).
  let lat = s.vx * cos - s.vz * sin;

  const alive = s.sinking === 0;
  const off = wrapAngle(g.weather.windHeading - s.heading);
  const want = bestYard(off);
  const target = s.controls.trim ?? want;
  const trimRate = 0.5 * clamp(s.crew / spec.crew, 0.35, 1);
  s.yard += clamp(target - s.yard, -trimRate * dt, trimRate * dt);
  s.trimEfficiency = clamp(1 - Math.abs(s.yard - want) * 0.9, 0.25, 1);
  s.sailSet += clamp((alive ? s.controls.sail : 0) - s.sailSet, -dt * 0.9, dt * 0.9);
  const area = lerp(SAIL_AREA[Math.floor(s.sailSet)] ?? 1, SAIL_AREA[Math.ceil(s.sailSet)] ?? 1, s.sailSet % 1);

  const windFactor = clamp(g.weather.windSpeed / 11, 0.35, 1.45);
  const sailBonus = 1 + upgradeLevel(g, s, 'sails') * 0.07;
  const flooded = 1 - clamp(s.water, 0, 1) * 0.55;
  let top = spec.speed * sailBonus * flooded * windFactor * polar(off) * s.trimEfficiency * area * driveFraction(s);
  if (s.controls.anchor || s.aground || !alive) top = 0;
  const rate = top > fwd ? 1 / spec.inertia : 1 / (spec.inertia * (s.controls.anchor ? 0.22 : 1.5));
  fwd += (top - fwd) * rate * dt;
  // The keel resists sideways drift; the wind still pushes a hull to leeward.
  lat += -lat * clamp(dt * (s.controls.anchor ? 2 : 0.9), 0, 1);
  lat += Math.sin(off) * area * g.weather.windSpeed * 0.006 * dt * (s.controls.anchor ? 0 : 1);

  const helm = alive ? s.controls.helm : 0;
  s.rudder += clamp(helm - s.rudder, -dt * 1.4, dt * 1.4);
  const authority = clamp(Math.abs(fwd) / (spec.speed * 0.45), 0.16, 1) * lerp(0.25, 1, s.rudderHp);
  const turnBonus = 1 + upgradeLevel(g, s, 'rudder') * 0.1;
  const yawTarget = -s.rudder * spec.turn * turnBonus * authority * (fwd < -0.3 ? -1 : 1) * (s.aground ? 0.3 : 1);
  s.yawRate += (yawTarget - s.yawRate) * clamp(dt * (3 / Math.sqrt(spec.inertia)), 0, 1);
  s.heading = wrapAngle(s.heading + s.yawRate * dt);

  const ns = Math.sin(s.heading);
  const nc = Math.cos(s.heading);
  s.vx = fwd * ns + lat * nc;
  s.vz = fwd * nc - lat * ns;
  const nx = s.x + s.vx * dt;
  const nz = s.z + s.vz * dt;

  const bowX = nx + ns * spec.length * 0.46;
  const bowZ = nz + nc * spec.length * 0.46;
  const aft = fwd < 0 ? -1 : 1;
  const probeX = aft > 0 ? bowX : nx - ns * spec.length * 0.46;
  const probeZ = aft > 0 ? bowZ : nz - nc * spec.length * 0.46;
  if (terrainHeight(probeX, probeZ) > -spec.draft || terrainHeight(nx, nz) > -spec.draft) {
    const hit = Math.abs(fwd);
    if (!s.aground && hit > 2.5) {
      s.hp -= hit * hit * 0.9;
      s.leaks += 1;
      g.events.push({ kind: 'aground', x: probeX, y: 0, z: probeZ, size: hit, ship: s.id });
    }
    s.aground = true;
    s.vx *= -0.25;
    s.vz *= -0.25;
    // Warp off toward deeper water so a grounding is never a dead end.
    const gx = terrainHeight(s.x + 25, s.z) - terrainHeight(s.x - 25, s.z);
    const gz = terrainHeight(s.x, s.z + 25) - terrainHeight(s.x, s.z - 25);
    const len = Math.hypot(gx, gz) || 1;
    s.x -= (gx / len) * dt * 3;
    s.z -= (gz / len) * dt * 3;
  } else {
    s.x = nx;
    s.z = nz;
    s.aground = false;
  }

  stepBuoyancy(g, s, off, area, dt);
}

/** Samples the sea under fifteen points of the hull and integrates heave, pitch and roll. */
export function stepBuoyancy(g: Game, s: Ship, windOff: number, area: number, dt: number): void {
  const spec = SHIPS[s.cls];
  const sin = Math.sin(s.heading);
  const cos = Math.cos(s.heading);
  let heave = 0;
  let pitchM = 0;
  let rollM = 0;
  let weight = 0;
  let pitchI = 0;
  let rollI = 0;
  for (const u of ALONG) {
    const half = (spec.beam / 2) * hullWidth(u);
    const lz = u * spec.length;
    for (const a of ACROSS) {
      const lx = a * 2 * half;
      const w = hullWidth(u);
      const wx = s.x + lz * sin + lx * cos;
      const wz = s.z + lz * cos - lx * sin;
      const sea = seaHeight(g.waves, wx, wz, g.time);
      // Height of this part of the waterline. Positive pitch lifts the bow, positive roll lifts port.
      const hullY = s.y + lz * Math.sin(s.pitch) + lx * Math.sin(s.roll);
      const sub = clamp(sea - hullY, -spec.draft, spec.free);
      heave += sub * w;
      pitchM += sub * w * lz;
      rollM += sub * w * lx;
      weight += w;
      pitchI += w * lz * lz;
      rollI += w * lx * lx;
    }
  }
  // Longer, heavier hulls answer the sea more slowly.
  const stiff = G / (spec.draft * 0.55);
  const sinkDrop = s.sinking > 0 ? s.sinking * 0.09 : 0;
  const floodDrop = s.water * spec.free * 0.8 + sinkDrop * spec.free;
  const heaveA = (heave / weight - floodDrop) * stiff;
  s.vy += (heaveA - s.vy * 1.5) * dt;
  s.y += s.vy * dt;

  const pitchA = (pitchM / pitchI) * stiff * 0.75;
  s.pitchRate += (pitchA - s.pitchRate * 1.5) * dt;
  s.pitch = clamp(s.pitch + s.pitchRate * dt, -0.5, 0.5);

  const windHeel = Math.sin(windOff) * area * clamp(g.weather.windSpeed / 14, 0, 1.6) * 0.16;
  const turnHeel = s.yawRate * forwardSpeed(s) * 0.012;
  const list = s.sinking > 0 ? Math.min(0.9, s.sinking * 0.05) * (s.id % 2 ? 1 : -1) : s.water * 0.18;
  const recoil = (s.recoil.port < 1 ? -(1 - s.recoil.port) : 0) + (s.recoil.starboard < 1 ? 1 - s.recoil.starboard : 0);
  const rollA = (rollM / rollI) * stiff * 0.55 + (windHeel + turnHeel + list + recoil * 0.05 - s.roll * 0.15) * 2.2;
  s.rollRate += (rollA - s.rollRate * 1.1) * dt;
  s.roll = clamp(s.roll + s.rollRate * dt, -0.9, 0.9);
}
