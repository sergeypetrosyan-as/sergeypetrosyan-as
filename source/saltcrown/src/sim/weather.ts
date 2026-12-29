/** A wandering sky: the forecast rolls on a timer and every quantity eases toward it. */
import { clamp, wrapAngle } from './math.ts';
import type { Game, Weather, WeatherId } from './types.ts';
import { SWELL_HEADING, waveParams } from './waves.ts';
import { ISLANDS } from './world.ts';

export const WEATHER: Readonly<Record<WeatherId, Omit<Weather, 'id' | 'windHeading'>>> = {
  clear: { windSpeed: 9, sea: 0.75, cloud: 0.22, fog: 0.05, rain: 0, lightning: 0 },
  cloudy: { windSpeed: 11, sea: 1, cloud: 0.62, fog: 0.12, rain: 0, lightning: 0 },
  fog: { windSpeed: 5, sea: 0.45, cloud: 0.55, fog: 1, rain: 0, lightning: 0 },
  rain: { windSpeed: 12, sea: 1.25, cloud: 0.86, fog: 0.35, rain: 0.65, lightning: 0 },
  storm: { windSpeed: 18, sea: 2.3, cloud: 0.97, fog: 0.42, rain: 0.9, lightning: 0.25 },
  thunder: { windSpeed: 21, sea: 2.8, cloud: 1, fog: 0.45, rain: 1, lightning: 1 },
};

/** Length of a full day in real seconds. */
export const DAY_SECONDS = 1200;

export function dangerAt(x: number, z: number): number {
  let best = 1;
  let near = Infinity;
  for (const isle of ISLANDS) {
    const d = Math.hypot(x - isle.x, z - isle.z);
    if (d < near) {
      near = d;
      best = isle.danger;
    }
  }
  return best;
}

export function nextWeather(g: Game): WeatherId {
  const danger = dangerAt(g.player.x, g.player.z);
  const calm: WeatherId[] = ['clear', 'clear', 'clear', 'cloudy', 'cloudy', 'fog', 'rain'];
  const rough: WeatherId[] = ['clear', 'cloudy', 'fog', 'rain', 'rain', 'storm', 'thunder'];
  return g.rng.pick(danger >= 2 ? rough : calm);
}

export function setWeather(g: Game, id: WeatherId): void {
  Object.assign(g.weather, WEATHER[id], { id });
  g.forecast = id;
  g.waves = waveParams(g.weather.sea);
  g.waveSea = g.weather.sea;
}

export function stepWeather(g: Game, dt: number): void {
  g.forecastIn -= dt;
  if (g.forecastIn <= 0) {
    g.forecast = nextWeather(g);
    g.forecastIn = g.rng.range(110, 220);
  }
  const w = g.weather;
  const to = WEATHER[g.forecast];
  const k = clamp(dt / 22, 0, 1);
  w.windSpeed += (to.windSpeed - w.windSpeed) * k;
  w.sea += (to.sea - w.sea) * k * 0.6;
  w.cloud += (to.cloud - w.cloud) * k;
  w.fog += (to.fog - w.fog) * k;
  w.rain += (to.rain - w.rain) * k;
  w.lightning += (to.lightning - w.lightning) * k;
  if (Math.abs(w.sea - WEATHER[w.id].sea) > Math.abs(w.sea - to.sea)) w.id = g.forecast;
  // The wind veers slowly about the prevailing quarter.
  const want = SWELL_HEADING + Math.sin(g.time / 140) * 0.7 + Math.sin(g.time / 53) * 0.2;
  w.windHeading = wrapAngle(w.windHeading + wrapAngle(want - w.windHeading) * clamp(dt * 0.2, 0, 1));
  if (Math.abs(w.sea - g.waveSea) > 0.008) {
    g.waves = waveParams(w.sea);
    g.waveSea = w.sea;
  }

  g.hour = (g.hour + (dt * 24) / DAY_SECONDS) % 24;
  if (w.lightning > 0.1) {
    g.strikeIn -= dt * w.lightning;
    if (g.strikeIn <= 0) {
      g.strikeIn = g.rng.range(3, 11);
      const a = g.rng.range(0, Math.PI * 2);
      const r = g.rng.range(200, 1400);
      g.events.push({ kind: 'thunder', x: g.player.x + Math.cos(a) * r, y: 260, z: g.player.z + Math.sin(a) * r, size: r, ship: 0 });
    }
  }
}
