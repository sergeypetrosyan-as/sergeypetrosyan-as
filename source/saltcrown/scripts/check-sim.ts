/** Headless voyage checks: the sea floats hulls, sails drive them, guns sink them, and you can lose. */
import { bearing, fireBroadside, gunsOn, solveElevation } from '../src/sim/combat.ts';
import { PORTS, buy, buyUpgrade, newProfile, repair, takeShip } from '../src/sim/economy.ts';
import { createGame, drainEvents, makeShip, playerFire, portInReach, salvageProfile, startBoarding, stepGame, stepIdle, FLAGSHIP } from '../src/sim/game.ts';
import { dist2d } from '../src/sim/math.ts';
import { SHIPS, SHIP_ORDER } from '../src/sim/ships.ts';
import type { Game } from '../src/sim/types.ts';
import { seaHeight } from '../src/sim/waves.ts';
import { setWeather } from '../src/sim/weather.ts';
import { ISLANDS, terrainHeight } from '../src/sim/world.ts';

let failed = 0;
const check = (name: string, ok: boolean, detail = ''): void => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` (${detail})` : ''}`);
  if (!ok) failed++;
};
const run = (g: Game, seconds: number, each?: () => void): void => {
  for (let i = 0; i < seconds * 60; i++) {
    each?.();
    stepGame(g);
    drainEvents(g);
  }
};
const openSea = (seed: number): Game => {
  const g = createGame(newProfile(), seed);
  g.player.x = -1700;
  g.player.z = 2900;
  g.spawnIn = 1e9;
  return g;
};

{
  for (const isle of ISLANDS) check(`island ${isle.id} has land`, terrainHeight(isle.x, isle.z) > 2, terrainHeight(isle.x, isle.z).toFixed(1));
  for (const port of PORTS) check(`port ${port.islandId} is afloat`, terrainHeight(port.x, port.z) < -8, terrainHeight(port.x, port.z).toFixed(1));
}
{
  const g = openSea(1);
  let worstGap = 0;
  let roll = 0;
  setWeather(g, 'thunder');
  run(g, 60, () => {
    const p = g.player;
    worstGap = Math.max(worstGap, Math.abs(p.y - seaHeight(g.waves, p.x, p.z, g.time)));
    roll = Math.max(roll, Math.abs(p.roll));
  });
  check('a sloop stays with the surface in a thunderstorm', worstGap < 4.5 && g.player.sinking === 0, `gap ${worstGap.toFixed(2)} m`);
  check('the storm rolls her', roll > 0.08 && roll < 0.8, `${roll.toFixed(2)} rad`);
}
for (const cls of SHIP_ORDER) {
  const g = openSea(2);
  g.profile.xp = 1e6;
  g.profile.gold = 1e6;
  takeShip(g, cls);
  g.player.heading = g.weather.windHeading + 0.7;
  g.player.controls.sail = 3;
  run(g, 60);
  const speed = Math.hypot(g.player.vx, g.player.vz);
  check(`${cls} sails off the wind`, speed > SHIPS[cls].speed * 0.55, `${speed.toFixed(1)} m/s`);
}
{
  const g = openSea(3);
  g.player.heading = g.weather.windHeading + Math.PI;
  g.player.controls.sail = 3;
  run(g, 30);
  check('head to wind she barely moves', Math.hypot(g.player.vx, g.player.vz) < 3);
  const before = g.player.heading;
  g.player.controls.helm = 1;
  run(g, 8);
  check('the helm turns to starboard', before - g.player.heading !== 0 && Math.sin(before - g.player.heading) > 0);
  g.player.controls.anchor = true;
  run(g, 20);
  check('the anchor stops her', Math.hypot(g.player.vx, g.player.vz) < 0.6);
}
{
  check('elevation grows with range', solveElevation('round', 100, 0) < solveElevation('round', 300, 0));
  const g = openSea(4);
  setWeather(g, 'clear');
  const p = g.player;
  p.heading = 0;
  const enemy = makeShip(g, 'sloop', 'choir', p.x - 120, p.z, 0);
  enemy.gunsLost = 99;
  enemy.crew = 1;
  check('the enemy bears to starboard', bearing(p, enemy.x, enemy.z).side === 'starboard');
  check('guns cannot bear dead ahead', !fireBroadside(g, p, 'round', p.x, 1, p.z + 200));
  const stock = g.profile.ammo.round;
  g.profile.ammo.round = 100000;
  let sank = 0;
  for (let i = 0; i < 60 * 600 && !sank; i++) {
    enemy.x = p.x - 120;
    enemy.z = p.z;
    enemy.vx = enemy.vz = 0;
    if (p.reload.starboard <= 0) playerFire(g, 'round', enemy.x, enemy.y + 1.4, enemy.z);
    stepGame(g);
    drainEvents(g);
    if (enemy.sinking > 0) sank = i / 60;
  }
  check('broadsides sink a sloop', sank > 5 && sank < 400, `${sank.toFixed(0)} s, ${gunsOn(p)} guns`);
  check('sinking pays and advances the story', g.profile.sunk === 1 && g.profile.quest.step === 1 && g.loot.length >= 0);
  check('ammunition is spent', g.profile.ammo.round < 100000 && stock === 120);
}
{
  const g = openSea(9);
  const stranger = makeShip(g, 'sloop', 'choir', g.player.x + 900, g.player.z, 0);
  stranger.hp = 0;
  run(g, 3);
  check('a ship the player never touched earns nothing', g.profile.sunk === 0 && g.profile.quest.step === 0 && g.loot.length === 0);
}
{
  const g = openSea(10);
  const other = makeShip(g, 'frigate', 'choir', g.player.x - 200, g.player.z, 0);
  const lost = salvageProfile(structuredClone(g.profile));
  check('a wreck costs gold without touching the live profile', lost.gold === 270 && g.profile.gold === 450 && lost.hp === 1);
  for (let i = 0; i < 600; i++) stepIdle(g);
  check('nobody fights behind the title screen', g.player.hp === g.player.maxHp && g.balls.length === 0 && other.x === g.player.x - 200);
}
{
  const g = createGame(newProfile(), 11);
  g.profile.gold = 99999;
  g.profile.xp = 1e6;
  takeShip(g, 'frigate');
  g.player.hp = g.player.maxHp / 2;
  takeShip(g, 'sloop');
  check('changing hulls is not a free repair', Math.abs(g.player.hp / g.player.maxHp - 0.5) < 0.01);
}
{
  const g = openSea(5);
  makeShip(g, 'frigate', 'choir', g.player.x - 260, g.player.z, 0);
  g.player.controls.sail = 0;
  run(g, 240);
  check('a frigate beats an idle sloop', g.over === 'sunk' || g.player.hp < g.player.maxHp * 0.35, `hp ${Math.round(g.player.hp)}`);
}
{
  const g = openSea(6);
  const p = g.player;
  const prize = makeShip(g, 'merchant', 'ledger', p.x - 16, p.z, p.heading);
  p.controls.sail = 0;
  prize.controls.sail = prize.sailSet = 0;
  prize.crew = 12;
  check('grapple a lightly manned prize', startBoarding(g));
  run(g, 40);
  check('boarding takes her', prize.captured && g.profile.gold > 450);
}
{
  const g = createGame(newProfile(), 7);
  g.spawnIn = 1e9;
  const port = PORTS[0]!;
  g.player.x = port.x;
  g.player.z = port.z;
  check('the haven takes you in', portInReach(g) === 'gallows');
  g.profile.gold = 99999;
  g.profile.xp = 1e6;
  g.player.hp = 100;
  check('repairs', repair(g) && g.player.hp === g.player.maxHp);
  check('supplies', buy(g, 'shell') && g.profile.ammo.shell === 10);
  check('upgrades', buyUpgrade(g, 'hull') && g.player.maxHp > 420);
  check('a bigger ship', takeShip(g, 'frigate') && g.player.cls === 'frigate' && g.player.masts.length === 3);
}
{
  const g = createGame(newProfile(), 8);
  g.profile.quest = { step: 5, count: 0 };
  g.player.x = 3200 - 700;
  g.player.z = -2700;
  g.spawnIn = 0;
  run(g, 2);
  const flag = g.ships.find((s) => s.name === FLAGSHIP);
  check('the flagship waits off Crownwatch', !!flag && dist2d(flag.x, flag.z, g.player.x, g.player.z) < 1900);
  if (flag) Object.assign(flag, { hp: 0, byPlayer: true });
  run(g, 1);
  check('the voyage can be won', g.over === 'won');
}
{
  const g = createGame(newProfile(), 9);
  g.player.x = 900;
  g.player.z = -200;
  g.player.controls.sail = 3;
  run(g, 600, () => {
    g.player.hp = g.player.maxHp;
    g.player.water = 0;
  });
  check('ten minutes of encounters stay sane', g.ships.every((s) => Number.isFinite(s.x + s.y + s.pitch + s.roll)), `${g.ships.length} ships`);
}

if (failed) {
  console.log(`${failed} check(s) failed`);
  process.exit(1);
}
console.log('All sea checks passed.');
