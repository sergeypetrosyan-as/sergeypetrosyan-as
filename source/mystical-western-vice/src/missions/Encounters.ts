import type { Ctx } from '../game/Context';
import { line } from '../npc/Lines';
import { t } from '../i18n';
import type { RayHit } from '../world/CollisionWorld';
import { inCity, roadAt } from '../world/WorldMap';

const GROUP = 'enc';
const _c = { x: 0, z: 0 };
const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };

type Kind = 'ambush' | 'shakedown' | 'haunting';

/**
 * Unscripted trouble while free-roaming: Red Hand ambushes on the desert
 * roads, a thug leaning on a townsperson, and wraiths drifting in on dark
 * nights. Quiet while a mission is running or the law is after the player.
 */
export class Encounters {
  private timer = 70;
  private active: Kind | null = null;
  private age = 0;

  constructor(private readonly c: Ctx) {}

  update(dt: number): void {
    const c = this.c;
    if (this.active) {
      this.age += dt;
      const left = c.hostiles.alive(GROUP);
      if (left === 0) this.resolve(true);
      else if (this.age > 120 || Math.hypot(this.cx - c.player.position.x, this.cz - c.player.position.z) > 150) this.resolve(false);
      return;
    }
    if (c.missions.active || c.wanted.level > 0 || !c.player.alive || !c.progress.missionsDone.has('m1')) return;
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 80 + Math.random() * 90;
    const p = c.player.position;
    const night = c.env.isNight;
    const city = inCity(p.x, p.z);
    const calm = c.progress.flags.has('nightfall_done');
    if (!city && night && Math.random() < (c.env.weather.kind === 'bloodmoon' ? 0.8 : 0.3)) this.haunting();
    else if (!city && roadAt(p.x, p.z, 12) && c.progress.missionsDone.has('m2') && Math.random() < (calm ? 0.25 : 0.65)) this.ambush();
    else if (Math.random() < (calm ? 0.3 : 0.6)) this.shakedown();
  }

  private cx = 0;
  private cz = 0;

  private begin(kind: Kind, x: number, z: number): void {
    this.active = kind;
    this.age = 0;
    this.cx = x;
    this.cz = z;
  }

  /** Finds an open spot out of the player's sight at the given range. */
  private hiddenSpot(min: number, max: number): boolean {
    const p = this.c.player.position;
    for (let i = 0; i < 8; i++) {
      if (!this.c.collision.nav.sampleRing(p.x, p.z, min, max, _c)) continue;
      if (i < 6 && this.c.collision.lineOfSight(_c.x, 1.5, _c.z, p.x, 1.5, p.z, _hit)) continue;
      return true;
    }
    return false;
  }

  private ambush(): void {
    const c = this.c;
    if (!this.hiddenSpot(40, 58)) return;
    const x = _c.x, z = _c.z;
    c.hostiles.spawn('gunner', x, z, { group: GROUP });
    c.hostiles.spawn('enforcer', x + 2, z + 1.5, { group: GROUP });
    c.hostiles.spawn('gunner', x - 2, z + 2, { group: GROUP });
    c.hud.subtitle(t('speakers.redHand'), line('redhand'), 3);
    c.hud.toast(t('toasts.ambush'), 'warn');
    this.begin('ambush', x, z);
  }

  private shakedown(): void {
    const c = this.c;
    const p = c.player.position;
    let victim = null;
    for (const n of c.npcs.crowd) {
      if (!n.active || !n.alive || n.leaving || n.state === 'flee') continue;
      const d = Math.hypot(n.position.x - p.x, n.position.z - p.z);
      if (d > 28 && d < 60) { victim = n; break; }
    }
    if (!victim) return;
    const thug = c.hostiles.spawn('enforcer', victim.position.x + 1.3, victim.position.z + 0.6, { group: GROUP, brain: 'guard' });
    if (!thug) return;
    thug.facing = Math.atan2(victim.position.x - thug.position.x, victim.position.z - thug.position.z);
    victim.state = 'cower';
    victim.action = 'cower';
    victim.timer = 60;
    this.begin('shakedown', victim.position.x, victim.position.z);
  }

  private haunting(): void {
    const c = this.c;
    if (!this.hiddenSpot(20, 34)) return;
    const n = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < n; i++) c.hostiles.spawn('wraith', _c.x + i * 1.5, _c.z + (i % 2) * 2, { group: GROUP });
    c.audio.spirit();
    c.hud.toast(t('toasts.haunting'), 'warn');
    this.begin('haunting', _c.x, _c.z);
  }

  private resolve(won: boolean): void {
    const c = this.c;
    const kind = this.active;
    this.active = null;
    if (!won) {
      c.hostiles.retireGroup(GROUP);
      return;
    }
    c.progress.count('encounters');
    if (kind === 'shakedown') {
      c.progress.addHonor(4);
      c.addCash(40, t('toasts.gratefulStranger'));
    } else if (kind === 'ambush') c.progress.addHonor(1);
    else if (kind === 'haunting') c.addCash(60, t('toasts.graveSilver'));
  }

  reset(): void {
    this.active = null;
    this.timer = 70;
    this.c.hostiles.retireGroup(GROUP);
  }
}
