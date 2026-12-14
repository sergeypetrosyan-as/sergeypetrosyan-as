import * as THREE from 'three';
import type { Enemy, EnemyKind } from '../enemies/Enemy';
import type { Ctx } from '../game/Context';
import { ARENA, PALETTE } from '../game/GameConfig';
import type { RayHit } from '../world/CollisionWorld';
import type { MissionRun, Step } from './MissionSystem';
import { enemyLabel } from '../enemies/labels';
import { formatNumber } from '../../../../i18n/src';
import { frac, num, t } from '../i18n';

interface WaveSpec {
  total: number;
  maxAlive: number;
  gunnerRatio: number;
  healthScale: number;
  dmgScale: number;
  speedScale: number;
  interval: number;
}

function waveSpec(n: number): WaveSpec {
  return {
    total: 5 + n * 3,
    maxAlive: Math.min(10, 3 + n),
    gunnerRatio: Math.min(0.6, 0.2 + n * 0.07),
    healthScale: 1 + (n - 1) * 0.12,
    dmgScale: 1 + (n - 1) * 0.1,
    speedScale: 1 + (n - 1) * 0.035,
    interval: Math.max(0.6, 1.6 - n * 0.15),
  };
}

interface Pending {
  kind: EnemyKind;
  x: number;
  z: number;
  delay: number;
}

export interface WaveConfig {
  waves: number;
  /** Mission group tag (without the `m:` prefix). */
  group: string;
}

const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };
const _c = { x: 0, z: 0 };
const _col = new THREE.Color();

/**
 * Wave survival: escalating drops of Red Hand telegraphed by light beams and
 * placed out of the player's sight, with a combo-driven score. Results are
 * left in the run's data (`score`, `kills`, `heads`, `combo`, `wave`).
 */
export function waveStep(cfg: WaveConfig): Step {
  const tag = `m:${cfg.group}`;
  let wave = 0, spawned = 0, killed = 0, spawnTimer = 0, timer = 0;
  let phase: 'intro' | 'active' | 'intermission' = 'intro';
  let spec = waveSpec(1);
  let combo = 0, comboTimer = 0;
  const pending: Pending[] = [];
  let onKill: ((e: Enemy, head: boolean, roadkill: boolean) => void) | null = null;

  const multiplier = () => Math.min(ARENA.maxCombo, 1 + Math.floor(combo / 2));

  const pick = (c: Ctx): boolean => {
    const p = c.player.position;
    let found = false;
    for (let attempt = 0; attempt < 10; attempt++) {
      if (!c.collision.nav.sampleRing(p.x, p.z, 22, 52, _c)) continue;
      found = true;
      // Prefer drops the player can't currently see — flanking, not popping in.
      if (attempt < 7 && c.collision.lineOfSight(_c.x, 1.5, _c.z, p.x, p.y + 1.5, p.z, _hit)) continue;
      return true;
    }
    return found;
  };

  const startWave = (c: Ctx, n: number) => {
    wave = n;
    spec = waveSpec(n);
    spawned = 0;
    killed = 0;
    pending.length = 0;
    spawnTimer = 0.5;
    phase = 'active';
    const final = n === cfg.waves;
    c.hud.banner({ kicker: final ? t('waves.final') : t('waves.waveOf', { n: frac(n, cfg.waves) }), title: final ? t('waves.lastStand') : t('waves.inbound'), sub: t('waves.targets', { count: spec.total }), tone: 'arena' });
    c.audio.missionStart();
  };

  return {
    text: () => t(phase === 'active' ? (wave === cfg.waves ? 'waves.obj.final' : 'waves.obj.hold') : phase === 'intro' ? 'waves.obj.intro' : 'waves.obj.breather'),
    progress: () => (phase === 'active' ? t('objectives.left', { count: spec.total - killed }) : t('waves.nextIn', { n: num(Math.ceil(Math.max(0, timer))) })),
    enter: (c, r: MissionRun) => {
      wave = 0;
      phase = 'intro';
      timer = 3.2;
      combo = 0;
      comboTimer = 0;
      pending.length = 0;
      for (const k of ['score', 'kills', 'heads', 'wave']) r.data.set(k, 0);
      r.data.set('combo', 1);
      c.combat.resetStats();
      onKill = (e, head, roadkill) => {
        if (e.group !== tag) return;
        killed++;
        combo++;
        comboTimer = ARENA.comboWindow;
        const mult = multiplier();
        r.data.set('combo', Math.max(r.num('combo'), mult));
        const pts = Math.round((e.def.bounty * 3 + (head ? 50 : 0) + (roadkill ? 75 : 0)) * mult);
        r.add('score', pts);
        r.add('kills');
        if (head) r.add('heads');
        c.hud.feed(`+${formatNumber(pts)}  ${enemyLabel(e.def)}`, roadkill ? t('hud.feed.roadkill') : head ? t('hud.feed.headshot') : mult > 1 ? `x${num(mult)}` : '');
        if (mult > 1) c.audio.combo(mult);
      };
      c.listeners.kill.add(onKill);
      r.cleanups.push(() => {
        if (onKill) c.listeners.kill.delete(onKill);
        onKill = null;
        c.hud.setArena(null);
      });
      c.audio.setMusicState('combat');
    },
    update: (c, r, dt) => {
      if (comboTimer > 0) {
        comboTimer -= dt;
        if (comboTimer <= 0) combo = 0;
      }
      if (phase !== 'active') {
        timer -= dt;
        if (timer <= 0) startWave(c, wave + 1);
      } else {
        for (let i = pending.length - 1; i >= 0; i--) {
          const p = pending[i];
          p.delay -= dt;
          if (p.delay > 0) continue;
          pending.splice(i, 1);
          const e = c.hostiles.spawn(p.kind, p.x, p.z, { health: spec.healthScale, damage: spec.dmgScale, speed: spec.speedScale, group: tag })
            ?? c.hostiles.spawn(p.kind === 'gunner' ? 'enforcer' : 'gunner', p.x, p.z, { health: spec.healthScale, damage: spec.dmgScale, speed: spec.speedScale, group: tag });
          if (!e) { spawned--; continue; }
          c.particles.burst(p.x, 1, p.z, 18, 6, _col.set(PALETTE.hostile), 0.14, 0.6, 2, 0.6);
        }
        const alive = c.hostiles.alive(tag) + pending.length;
        spawnTimer -= dt;
        if (spawned < spec.total && alive < spec.maxAlive && spawnTimer <= 0) {
          spawnTimer = spec.interval * (0.7 + Math.random() * 0.6);
          if (pick(c)) {
            const kind: EnemyKind = Math.random() < spec.gunnerRatio ? 'gunner' : 'enforcer';
            pending.push({ kind, x: _c.x, z: _c.z, delay: 0.85 });
            spawned++;
            _col.set(kind === 'gunner' ? PALETTE.hostile : PALETTE.ember);
            c.fx.spawnBeam(_c.x, _c.z, _col);
            c.fx.ring(_c.x, 0.05, _c.z, _col, 4, 0.9);
            if (Math.hypot(_c.x - c.player.position.x, _c.z - c.player.position.z) < 45) c.audio.spawnWhoosh();
          }
        }
        if (killed >= spec.total) {
          const bonus = 250 * wave + Math.round(c.player.health) * 2;
          r.add('score', bonus);
          r.data.set('wave', wave);
          c.player.heal(25);
          c.audio.waveClear();
          if (wave >= cfg.waves) {
            c.hud.setArena(null);
            return true;
          }
          phase = 'intermission';
          timer = 7;
          c.hud.banner({ kicker: t('waves.cleared', { n: wave }), title: t('waves.quiet'), sub: `+${formatNumber(bonus)} · ${t('waves.healthBonus', { n: 25 })}`, tone: 'arena' });
        }
      }
      c.hud.setArena({
        wave: Math.max(1, wave), total: cfg.waves, hostiles: phase === 'active' ? spec.total - killed : 0,
        score: r.num('score'), best: Math.max(c.progress.stats.arenaBest ?? 0, r.num('score')),
        multiplier: multiplier(), comboT: Math.max(0, comboTimer / ARENA.comboWindow),
      });
      return false;
    },
  };
}
