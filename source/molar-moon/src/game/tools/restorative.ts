import { Vector3 } from 'three';
import { clamp, damp, lerp } from '../../core/math';
import { OVERFILL } from './hygiene';
import type { Tool, ToolContext } from './types';

// Scratch space for the values handed back every step.
const ANCHOR = new Vector3(), STAND = new Vector3();

/** High-speed drill: carves only where it touches, and heats up while it cuts. */
export class Drill implements Tool {
  readonly id = 'drill';
  private heat = 0;
  private jammed = false;

  update(c: ToolContext): void {
    const { hit } = c;
    const cool = c.perks.has('turbine');
    const spinning = c.pressed && !this.jammed;
    if (!spinning) this.heat = Math.max(0, this.heat - c.dt * (cool ? 0.6 : 0.42));
    if (this.jammed && this.heat < 0.35) this.jammed = false;
    if (this.heat > 0.03) c.gauge = { label: 'heat', value: this.heat, lo: 0, hi: 0.75, warn: this.heat > 0.75 };
    c.audio.loop('drill', spinning ? (cool ? 0.55 : 0.85) : 0, 0);
    if (c.instrument.spin && spinning) c.instrument.spin.rotation.y += c.dt * 90;
    if (c.instrument.glow) c.instrument.glow.emissiveIntensity = spinning ? 5 : 0.6;
    if (!spinning) return;
    c.buzz = 0.4;
    if (!hit) return;
    if (hit.kind !== 'tooth') { c.session.hurt(16 * c.dt, hit.fdi); if (c.stroke > 0.3) { c.mistake('slip', 'toast.gumDrilled'); c.spray('blood', 1); } return; }

    const t = hit.tooth, cav = t.cavity;
    const near = cav ? hit.local.distanceTo(cav.center) < cav.radius + cav.depth + 0.16 : false;
    const broken = c.session.jobsOn(hit.fdi).some((j) => j.kind === 'fracture');
    let bite = 0;
    if (near) {
      t.brush(hit.local, 0.17, (i, k) => {
        const limit = t.decay[i] > 0.004 ? t.decay[i] + 0.025 : 0;
        if (t.depth[i] >= limit) return;
        const add = Math.min(limit - t.depth[i], c.dt * 0.42 * k);
        t.depth[i] += add; bite += add;
        t.fill[i] = 0;
      });
      t.brush(hit.local, 0.36, (i, k) => { if (bite > 0.004) t.debris[i] = Math.min(0.75, t.debris[i] + c.dt * 0.55 * k); });
      c.session.hurt((cav && cav.depth > 0.26 ? 9 : 3) * c.dt * (bite > 0 ? 1 : 0.3), hit.fdi);
    } else {
      // Sound enamel: it does get cut, and it is a mistake.
      t.brush(hit.local, 0.13, (i, k) => { t.depth[i] = Math.min(0.07, t.depth[i] + c.dt * 0.05 * k); });
      c.session.damage = Math.min(2.5, c.session.damage + c.dt * 0.35);
      c.session.hurt(7 * c.dt, hit.fdi);
      c.mistake('tool', broken ? 'toast.cannotSave' : 'toast.soundTooth');
      bite = 0.02;
    }
    const load = clamp(bite * 7);
    this.heat += c.dt * (cool ? 0.13 : 0.2) * (0.4 + load);
    c.audio.loop('drill', cool ? 0.6 : 0.95, load);
    c.buzz = 0.45 + load * 0.5;
    if (Math.random() < c.dt * 40) c.spray('water', 1);
    if (load > 0.1 && Math.random() < c.dt * 34) c.spray(near ? 'crumb' : 'dust', 2);
    if (this.heat >= 1) { this.jammed = true; c.session.hurt(7, hit.fdi); c.mistake('slip', 'toast.overheat'); c.audio.play('bad'); }
  }
}

/** Composite gun: lays soft filling into whatever has been carved. */
export class Composite implements Tool {
  readonly id = 'composite';
  private squeeze = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    this.squeeze = lerp(this.squeeze, c.pressed ? 1 : 0, damp(12, c.dt));
    if (c.instrument.plunger) c.instrument.plunger.rotation.z = this.squeeze * 0.09;
    if (!c.pressed || !hit || hit.kind !== 'tooth') return;
    const t = hit.tooth;
    if (!t.cavity) { if (c.started) c.mistake('tool', 'toast.nothingToFill'); return; }
    if (t.stats.excavated < 0.92) { c.say('toast.decayLeft', 'bad'); return; }
    if (t.stats.debris > 0.008) { c.say('toast.rinseFirst', 'bad'); return; }
    if (c.session.jobsOn(hit.fdi).some((j) => j.kind === 'pulp') && c.session.of(hit.fdi).canal < 0.99) { c.say('toast.canalFirst', 'bad'); return; }
    let laid = 0;
    t.brush(hit.local, 0.24, (i, k) => {
      if (t.depth[i] < 0.012) return;
      const add = Math.min(t.depth[i] + OVERFILL - t.fill[i], c.dt * 0.4 * k);
      if (add <= 0) return;
      t.fill[i] += add; t.uncured[i] = 1; t.gloss[i] = 0; laid += add;
    });
    if (laid > 0.01 && Math.random() < c.dt * 7) c.audio.play('squish');
    c.gauge = { label: 'filling', value: t.stats.filled };
  }
}

/** Curing light: hardens composite and activates whitening gel. */
export class Lamp implements Tool {
  readonly id = 'lamp';
  private beep = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    if (c.instrument.glow) c.instrument.glow.emissiveIntensity = lerp(c.instrument.glow.emissiveIntensity, c.pressed ? 9 : 0.5, damp(14, c.dt));
    if (!c.pressed) { this.beep = 0; return; }
    this.beep -= c.dt;
    if (this.beep <= 0) { this.beep = 0.8; c.audio.play('beep'); }
    if (!hit || hit.kind !== 'tooth') return;
    const t = hit.tooth, s = c.session.of(hit.fdi), rate = c.perks.has('led') ? 1.1 : 0.55;
    if (t.stats.gel > 0.02) {
      const job = c.session.jobsOn(hit.fdi).find((j) => j.kind === 'stain');
      s.light = Math.min(1, s.light + c.dt * rate * 1.3);
      t.each((i) => { t.stain[i] = Math.max(0, t.stain[i] - c.dt * rate * 1.3); });
      t.uniforms.uShade.value = lerp(0.85, 0, s.light);
      if (job) c.gauge = { label: 'light', value: s.light };
      if (s.light < 1 && Math.random() < c.dt * 14) c.spray('spark', 1);
      return;
    }
    let soft = 0;
    t.brush(hit.local, 0.8, (i, k) => { soft += t.uncured[i]; t.uncured[i] = Math.max(0, t.uncured[i] - c.dt * rate * (0.5 + k)); });
    if (soft > 0) c.gauge = { label: 'curing', value: t.stats.cured };
    else if (c.started && !t.cavity) c.say('toast.nothingToCure');
  }
}

/** Root canal file: worked in and out, right to the working length and no further. */
export class File implements Tool {
  readonly id = 'file';
  private depth = 0;
  private reached = false;
  private tooth = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    if (c.started && hit) {
      const job = c.session.jobsOn(hit.fdi).find((j) => j.kind === 'pulp');
      if (hit.kind !== 'tooth' || !job || job.done) { c.mistake('tool', 'toast.noCanal'); return; }
      if (hit.tooth.stats.excavated < 0.92) { c.say('toast.openFirst', 'bad'); return; }
      this.tooth = hit.fdi; this.depth = 0; this.reached = false;
    }
    if (!c.pressed || !this.tooth) { this.release(c); return; }
    const s = c.session.of(this.tooth);
    const t = c.patient.tooth(this.tooth);
    if (s.canal >= 0.99) { this.release(c); return; }
    c.patient.xrayWant = 0.72;
    this.depth = clamp(this.depth + c.dy * 0.0062, 0, 1.12);
    const speed = clamp(Math.abs(c.dy) / 14);
    c.audio.loop('scale', speed * 0.4, speed * 0.6);
    if (c.instrument.spin) c.instrument.spin.rotation.y += c.dy * 0.05;
    if (this.depth > 0.8 && !this.reached) { this.reached = true; c.audio.play('tick'); }
    if (this.depth < 0.34 && this.reached) {
      this.reached = false;
      s.canal = Math.min(1, s.canal + 0.2);
      c.audio.play('good');
      t.each((i) => { if (t.depth[i] > 0.05) t.debris[i] = Math.min(0.7, t.debris[i] + 0.2); });
      c.spray('crumb', 6);
    }
    if (this.depth > 1.0) { c.session.hurt(9, this.tooth); c.mistake('slip', 'toast.tooDeep'); this.depth = 0.7; }
    c.gauge = { label: 'depth', value: this.depth / 1.12, lo: 0.8 / 1.12, hi: 0.97 / 1.12, warn: this.depth > 0.97 };
    const top = t.cavity ? ANCHOR.copy(t.cavity.center) : ANCHOR.set(0, t.height, 0);
    top.y -= 0.15 + this.depth * (t.height + t.slot.spec.r - 0.5);
    top.x += t.slot.spec.kind === 'molar' ? 0.12 : 0;
    c.anchor = top.applyMatrix4(t.mesh.matrixWorld);
    c.stand = STAND.set(0, 1, 0).transformDirection(t.mesh.matrixWorld);
  }

  private release(c: { patient: { xrayWant: number }; audio?: ToolContext['audio'] }): void {
    if (this.tooth) { c.patient.xrayWant = 0; c.audio?.loop('scale', 0); }
    this.tooth = 0;
    this.depth = 0;
  }
  stop(c: { patient: { xrayWant: number } }): void { this.release(c); }
}
