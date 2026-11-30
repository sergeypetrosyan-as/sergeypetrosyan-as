import type { WeatherKind } from '../../game/Types';
import { WEATHER, type WeatherParams } from './SkyPalette';

const BLEND_FIELDS = ['cloud', 'rain', 'wind', 'sun', 'fog', 'dust', 'blood'] as const;

/** Odds of each state when the weather rolls over, by night and by day. */
const ODDS: Array<[WeatherKind, number, number]> = [
  ['clear', 54, 50],
  ['overcast', 16, 14],
  ['rain', 13, 14],
  ['storm', 6, 9],
  ['dust', 11, 6],
  ['bloodmoon', 0, 7],
];

/**
 * Weather as a slowly blended parameter set. A new state is rolled every few
 * in-game hours (or forced by missions); everything visual and audible reads
 * the blended `now` values so transitions are never abrupt.
 */
export class Weather {
  kind: WeatherKind = 'clear';
  readonly now: WeatherParams = { ...WEATHER.clear };
  /** 0 = bone dry .. 1 = soaked; lags behind the rain. */
  wetness = 0;
  private hoursLeft = 3;
  private locked = false;

  /** Jumps straight to a state (load, title screen). */
  set(kind: WeatherKind, wetness = WEATHER[kind].rain > 0 ? 1 : 0): void {
    this.kind = kind;
    Object.assign(this.now, WEATHER[kind]);
    this.wetness = wetness;
    this.hoursLeft = 2.5 + Math.random() * 3;
  }

  /** Starts a transition; `lock` keeps it until `release()` (mission weather). */
  change(kind: WeatherKind, lock = false): void {
    this.kind = kind;
    this.locked = lock;
    this.hoursLeft = 2.5 + Math.random() * 3.5;
  }

  release(): void {
    this.locked = false;
    this.hoursLeft = Math.min(this.hoursLeft, 0.5);
  }

  /** @param hours in-game hours elapsed this frame */
  update(dt: number, hours: number, isNight: boolean): void {
    const target = WEATHER[this.kind];
    const k = 1 - Math.exp(-dt / 9);
    for (const f of BLEND_FIELDS) this.now[f] += (target[f] - this.now[f]) * k;
    this.now.lightning = target.lightning && this.now.rain > 0.7;
    this.now.label = target.label;
    if (this.now.rain > 0.15) this.wetness = Math.min(1, this.wetness + dt * 0.035 * this.now.rain);
    else this.wetness = Math.max(0, this.wetness - dt * 0.006);

    if (this.locked) return;
    if (this.kind === 'bloodmoon' && !isNight) this.hoursLeft = 0;
    this.hoursLeft -= hours;
    if (this.hoursLeft <= 0) this.change(this.roll(isNight));
  }

  private roll(isNight: boolean): WeatherKind {
    let total = 0;
    for (const o of ODDS) if (o[0] !== this.kind) total += isNight ? o[2] : o[1];
    let r = Math.random() * total;
    for (const o of ODDS) {
      if (o[0] === this.kind) continue;
      r -= isNight ? o[2] : o[1];
      if (r <= 0) return o[0];
    }
    return 'clear';
  }
}
