import { clamp } from '../../core/math';
import { Tooth } from '../../models/tooth';
import type { Tool, ToolContext } from './types';

const down = (v: number, by: number) => Math.max(0, v - by);

/** Explorer: rest it on a tooth to read its condition. */
export class Probe implements Tool {
  readonly id = 'probe';
  private hold = 0;
  private tooth = 0;
  private done = false;

  update(c: ToolContext): void {
    if (!c.pressed || !c.hit || c.hit.kind === 'tongue' || c.session.diagnosis) { this.hold = 0; this.done = false; return; }
    if (c.hit.fdi !== this.tooth) { this.tooth = c.hit.fdi; this.hold = 0; this.done = false; }
    if (this.done) return;
    const before = Math.floor(this.hold * 5);
    this.hold += c.dt / 0.5;
    if (Math.floor(this.hold * 5) !== before) c.audio.play('tick');
    c.gauge = { label: 'reading', value: clamp(this.hold) };
    if (this.hold < 1) return;
    this.done = true;
    const r = c.session.examine(this.tooth);
    if (r === 'healthy') { c.say('toast.healthy', 'good'); c.audio.play('good'); }
    else if (r === 'known') c.say('toast.known');
    else c.audio.play('open');
  }
}

/** Scaler: only strokes lift tartar. Holding still does nothing, and gums dislike it. */
export class Scaler implements Tool {
  readonly id = 'scaler';
  private onGum = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    const working = c.pressed && hit;
    c.audio.loop('scale', c.pressed ? 0.35 : 0, 0);
    c.buzz = c.pressed ? 0.35 : 0;
    if (c.instrument.glow) c.instrument.glow.emissiveIntensity = c.pressed ? 3 : 0.4;
    if (!working) { this.onGum = 0; return; }
    if (hit.kind !== 'tooth') {
      this.onGum += c.dt;
      if (this.onGum > 0.3 && c.stroke > 0.4) {
        c.session.hurt(5 * c.dt * 6, hit.fdi);
        const g = hit.gums;
        g.brush(hit.arch, 0.22, (i, k) => { g.blood[i] = Math.min(0.5, g.blood[i] + k * c.dt * 1.6); });
        c.mistake('slip', 'toast.gumScraped');
        c.spray('blood', 1);
        this.onGum = 0.1;
      }
      return;
    }
    this.onGum = 0;
    const t = hit.tooth, bite = clamp(c.stroke / 5) * (c.perks.has('sonic') ? 20 : 11) * c.dt;
    if (bite <= 0) return;
    let lifted = 0;
    t.brush(hit.local, 0.29, (i, k) => {
      const was = t.tartar[i];
      t.tartar[i] = down(was, bite * k);
      t.plaque[i] = down(t.plaque[i], bite * k * 0.35);
      lifted += was - t.tartar[i];
    });
    const load = clamp(lifted * 0.6);
    c.audio.loop('scale', 0.45 + load * 0.5, clamp(c.stroke / 7) * (0.25 + load));
    c.buzz = 0.3 + load * 0.5;
    if (lifted > 0.25) c.spray('chip', Math.min(4, 1 + Math.floor(lifted)));
    c.gauge = { label: 'tartar', value: t.stats.tartar };
  }
}

/** Prophy cup: takes off plaque, levels cured filling and brings up a shine. */
export class Polisher implements Tool {
  readonly id = 'polisher';

  update(c: ToolContext): void {
    const { hit } = c;
    c.audio.loop('polish', c.pressed ? 0.7 : 0, 0);
    if (c.instrument.spin && c.pressed) c.instrument.spin.rotation.y += c.dt * 26;
    if (!c.pressed || !hit) return;
    c.buzz = 0.25;
    if (hit.kind !== 'tooth') { if (c.stroke > 1) c.session.hurt(1.4 * c.dt, hit.fdi); return; }
    const t = hit.tooth;
    let film = 0, crust = 0;
    t.brush(hit.local, 0.42, (i, k) => {
      if (t.tartar[i] > 0.25) { crust += k; return; }
      film += t.plaque[i] * k;
      t.plaque[i] = down(t.plaque[i], c.dt * 3.8 * k);
      if (t.plaque[i] < 0.06) t.plaque[i] = 0;
      t.stain[i] = down(t.stain[i], c.dt * 0.12 * k);
      t.debris[i] = down(t.debris[i], c.dt * 0.6 * k);
      if (t.uncured[i] < 0.25) {
        t.gloss[i] = Math.min(1, t.gloss[i] + c.dt * 1.5 * k);
        if (t.fill[i] > t.depth[i]) t.fill[i] = Math.max(t.depth[i], t.fill[i] - c.dt * 0.09 * k);
      }
    });
    if (crust > 12) c.say('toast.scaleFirst');
    c.audio.loop('polish', 0.9, clamp(0.3 + film * 0.08));
    if (film > 1 && Math.random() < c.dt * 20) c.spray('dust', 1);
    c.gauge = t.stats.overfill > 0.12 ? { label: 'excess', value: t.stats.overfill } : { label: 'plaque', value: t.stats.plaque };
  }
}

/** Water and air: clears debris, gel and blood. */
export class Rinse implements Tool {
  readonly id = 'rinse';

  update(c: ToolContext): void {
    c.audio.loop('water', c.pressed ? 1 : 0);
    if (!c.pressed) return;
    c.buzz = 0.08;
    c.spray('water', 4);
    const { hit } = c;
    if (!hit) return;
    const t = hit.tooth;
    if (hit.kind === 'tooth') t.brush(hit.local, 0.62, (i, k) => {
      t.debris[i] = down(t.debris[i], c.dt * 3.4 * k);
      t.gel[i] = down(t.gel[i], c.dt * 2.4 * k);
    });
    // Gel and debris on the far side of a crown wash away with it.
    if (hit.kind === 'tooth' && t.stats.gel > 0.01) t.each((i) => { t.gel[i] = down(t.gel[i], c.dt * 0.5); });
    hit.gums.brush(hit.arch, 0.95, (i, k) => { hit.gums.blood[i] = down(hit.gums.blood[i], c.dt * 2.6 * k); });
  }
}

/** Whitening gel: paint every front tooth. */
export class Gel implements Tool {
  readonly id = 'gel';
  private push = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    if (c.instrument.plunger) c.instrument.plunger.position.y = -this.push;
    if (!c.pressed || !hit) return;
    if (hit.kind !== 'tooth') { if (hit.kind === 'gum') c.session.hurt(1.5 * c.dt, hit.fdi); return; }
    const job = c.session.jobsOn(hit.fdi).find((j) => j.kind === 'stain');
    if (!job || job.done) { if (c.started) c.mistake('tool', 'toast.noGelHere'); return; }
    this.push = Math.min(3.2, this.push + c.dt * 0.12);
    const t = hit.tooth, p = hit.local;
    t.each((i) => {
      const [x, y] = t.at(i), d2 = ((x - p.x) ** 2 + (y - p.y) ** 2) / 0.115;
      if (d2 < 1) t.gel[i] = Math.min(0.8, t.gel[i] + c.dt * 3 * (1 - d2));
    });
    c.gauge = { label: 'gel', value: clamp(t.stats.gel / 0.4) };
  }
}

export const OVERFILL = Tooth.OVERFILL;
