import type { Fighter } from './fighter.ts';
import type { Action, Intent } from './types.ts';

export type AiLevel = 0 | 1 | 2 | 3;

interface Tuning { react: number; block: number; dodge: number; think: number; combo: number; punish: number; idle: number }
const LEVELS: Record<AiLevel, Tuning> = {
  0: { react: 24, block: 0.18, dodge: 0.04, think: 34, combo: 0.25, punish: 0.2, idle: 0.45 },
  1: { react: 16, block: 0.42, dodge: 0.1, think: 24, combo: 0.5, punish: 0.45, idle: 0.25 },
  2: { react: 11, block: 0.66, dodge: 0.18, think: 16, combo: 0.75, punish: 0.7, idle: 0.1 },
  3: { react: 8, block: 0.8, dodge: 0.24, think: 11, combo: 0.92, punish: 0.9, idle: 0.04 },
};

/** A reactive opponent: watches distance and the other fighter's state, then commits to short plans. */
export class Ai {
  private t: Tuning;
  private wait = 20;
  private moveX = 0; private moveZ = 0; private moveFor = 0;
  private guard = 0;
  private queue: Action[] = [];
  private queueDir = 0;
  private seen = -1;
  private chained = false;

  constructor(level: AiLevel) { this.t = LEVELS[level]; }

  think(me: Fighter, opp: Fighter, fighting: boolean): Intent {
    const out: Intent = { x: 0, z: 0, block: false, press: [] };
    if (!fighting) return out;
    const t = this.t, P = me.def.ai;
    const dx = opp.pos.x - me.pos.x, dz = opp.pos.z - me.pos.z, dist = Math.hypot(dx, dz) || 0.01;
    const tx = dx / dist, tz = dz / dist;
    const go = (f: number, s = 0): void => { out.x = tx * f - tz * s; out.z = tz * f + tx * s; };

    // Mid-combo: keep the string going once a hit has landed.
    if (me.state === 'attack') {
      if (me.connected && !this.chained && me.move?.cancel) {
        this.chained = true;
        if (Math.random() < t.combo) {
          const c = me.move.cancel;
          const pick: Action = c.includes('L2') || c.includes('L3') ? (Math.random() < 0.7 ? 'light' : 'heavy') : c.includes('ULT') && me.meter >= 100 ? 'ult' : c.includes('SP2') && me.meter >= 25 && Math.random() < 0.5 ? 'special' : 'special';
          out.press.push(pick);
          if (pick === 'special' && c.includes('SP2') && me.meter >= 25) go(1);
          if (pick === 'heavy' && c.includes('BH') && Math.random() < 0.4) go(-1);
        }
      }
      return out;
    }
    this.chained = false;
    if (!me.actionable) return out;

    // The deciding blow.
    if (opp.state === 'dazed') {
      if (dist > 1.5) go(1); else out.press.push(me.meter >= 0 ? 'ult' : 'heavy');
      return out;
    }

    // React to an incoming attack once it has been "seen".
    if (opp.state === 'attack' && opp.move) {
      const m = opp.move, threat = m.melee === false ? 9 : m.range + (m.lunge ?? 0) + 0.7;
      if (opp.frame === Math.min(t.react, m.startup) && this.seen !== opp.stats.attempts && dist < threat) {
        this.seen = opp.stats.attempts;
        const r = Math.random();
        if (m.grab || m.unblockable) { if (r < t.block) out.press.push('dodge'), go(-1); }
        else if (r < t.dodge) { out.press.push('dodge'); go(0, Math.random() < 0.5 ? 1 : -1); }
        else if (r < t.dodge + t.block) this.guard = m.startup - opp.frame + m.active + 6;
      }
    }
    if (this.guard > 0) { this.guard--; out.block = true; if (this.guard === 0 && Math.random() < t.punish && dist < 1.9) this.queue = ['light', 'light', 'heavy']; return out; }

    // Queued inputs (strings, punishes).
    if (this.queue.length) { if (this.queueDir) go(this.queueDir); out.press.push(this.queue.shift()!); this.queueDir = 0; this.wait = 8; return out; }

    if (this.moveFor > 0) { this.moveFor--; out.x = this.moveX; out.z = this.moveZ; }
    if (--this.wait > 0) return out;
    this.wait = t.think + Math.floor(Math.random() * t.think);
    if (Math.random() < t.idle) return out;

    const walk = (f: number, s: number, frames: number): void => { this.moveX = tx * f - tz * s; this.moveZ = tz * f + tx * s; this.moveFor = frames; };
    const r = Math.random();
    const helpless = opp.state === 'down' || opp.state === 'rise';
    if (me.meter >= 100 && dist < 7 && !helpless && r < 0.35 + P.aggression * 0.3) { this.queue = ['ult']; return out; }
    if (helpless) { walk(dist > 2.4 ? 1 : -0.6, 0.5, 18); return out; }

    if (dist > 3.4) {
      if (r < P.zoning) this.queue = ['special'];
      else if (r < P.zoning + 0.12 && me.meter >= 25) { this.queue = ['special']; this.queueDir = 1; }
      else if (r < 0.92) walk(1, Math.random() < 0.3 ? (Math.random() < 0.5 ? 0.7 : -0.7) : 0, 30);
      else { out.press.push('dodge'); go(1); }
    } else if (dist > 1.85) {
      if (r < 0.3 * P.aggression + 0.1) { this.queue = ['heavy']; this.queueDir = 1; }
      else if (r < 0.5 && me.meter >= 25) { this.queue = ['special']; this.queueDir = 1; }
      else if (r < 0.5 + P.zoning * 0.3) this.queue = ['special'];
      else if (r < 0.9) walk(P.aggression > Math.random() ? 1 : -0.7, Math.random() < 0.5 ? 0.8 : -0.8, 22);
      else { out.press.push('dodge'); go(0, 1); }
    } else {
      const blocking = opp.state === 'block' || opp.state === 'blockstun';
      const g = P.grabs * (blocking ? 1.6 : 0.5);
      if (r < g * 0.5) this.queue = ['grab'];
      else if (r < 0.45 + P.aggression * 0.25) this.queue = Math.random() < t.combo ? ['light', 'light'] : ['light'];
      else if (r < 0.72) { this.queue = ['heavy']; this.queueDir = Math.random() < 0.35 ? -1 : 0; }
      else if (r < 0.84) this.guard = 24;
      else walk(-1, Math.random() < 0.5 ? 0.6 : -0.6, 20);
    }
    return out;
  }
}
