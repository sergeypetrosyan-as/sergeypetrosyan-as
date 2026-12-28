import { gsap } from 'gsap';
import { Matrix4, Quaternion, Vector3, type Group } from 'three';
import { clamp, damp, lerp } from '../../core/math';
import { implantScrew } from '../../models/instruments';
import type { Tooth } from '../../models/tooth';
import type { Hit, Tool, ToolContext } from './types';

// Scratch space for the values handed back every step.
const ANCHOR = new Vector3(), STAND = new Vector3(), LEAN = new Vector3(0, 0.5, 0.86);
const TILT = new Matrix4(), PART = new Matrix4();

/** Anaesthetic: pulse the plunger so the pressure stays in the comfortable band. */
export class Syringe implements Tool {
  readonly id = 'syringe';
  private pressure = 0;
  private spot: { at: Vector3; stand: Vector3; fdi: number } | null = null;
  private travel = 0;

  update(c: ToolContext): void {
    const { hit } = c, fine = c.perks.has('needle');
    if (this.spot) {
      const s = c.session.of(this.spot.fdi);
      this.travel += Math.hypot(c.dx, c.dy) * (c.pressed ? 0.3 : 1);
      if (this.travel > 190 || (s.numb >= 1 && !c.pressed)) { this.spot = null; this.pressure = 0; return; }
      this.pressure = clamp(this.pressure + c.dt * (c.pressed ? 0.75 : -0.62));
      const hi = fine ? 0.86 : 0.7, lo = 0.32;
      const good = this.pressure >= lo && this.pressure <= hi;
      if (this.pressure > 0.03 && s.numb < 1) s.numb = Math.min(1, s.numb + c.dt * (good ? 0.34 : 0.12));
      if (this.pressure > hi) { c.session.hurt((fine ? 5 : 11) * c.dt); if (this.pressure > 0.97) c.mistake('slip', 'toast.tooFast'); }
      for (const n of [this.spot.fdi, this.spot.fdi - 1, this.spot.fdi + 1]) {
        if (!c.patient.teeth.has(n)) continue;
        const v = s.numb * (n === this.spot.fdi ? 1 : 0.7), q = c.session.of(n);
        q.numb = Math.max(q.numb, v);
        c.patient.gums[n < 30 ? 'upper' : 'lower'].setNumb(n, v);
      }
      if (c.instrument.plunger) c.instrument.plunger.position.y = -s.numb * 2.6;
      c.anchor = this.spot.at; c.stand = this.spot.stand;
      c.gauge = { label: 'pressure', value: this.pressure, lo, hi, warn: this.pressure > hi };
      if (s.numb >= 1) { c.say('toast.numb', 'good'); if (!c.pressed) this.spot = null; }
      return;
    }
    if (c.instrument.plunger) c.instrument.plunger.position.y = lerp(c.instrument.plunger.position.y, 0, damp(6, c.dt));
    if (!c.started || !hit) return;
    if (hit.kind !== 'gum') { c.say('toast.aimGum'); return; }
    if (c.session.of(hit.fdi).numb >= 1) { c.say('toast.alreadyNumb'); return; }
    this.spot = { at: hit.world.clone().addScaledVector(hit.normal, -0.25), stand: hit.normal.clone().multiplyScalar(0.8).add(new Vector3(0, 0.6, 0.5)).normalize(), fdi: hit.fdi };
    this.pressure = 0; this.travel = 0;
    c.session.hurt(fine ? 0.8 : 3);
    c.audio.play('squish');
  }
  stop(): void { this.spot = null; }
}

/** Extraction forceps: grip at the neck, rock until the ligament gives, then draw the tooth out. */
export class Forceps implements Tool {
  readonly id = 'forceps';
  private grip: { tooth: Tooth; quality: number; loose: number; tilt: number; roll: number; pull: number; side: number; strain: number } | null = null;
  private squeeze = 0;
  private readonly memory = new Map<number, number>();

  update(c: ToolContext): void {
    const { hit } = c, g = this.grip;
    this.squeeze = lerp(this.squeeze, g ? 1 : 0, damp(12, c.dt));
    c.instrument.beaks?.forEach((b, i) => { b.rotation.x = (i ? -1 : 1) * lerp(0.09, 0.0, this.squeeze); });
    if (c.started && hit) this.take(c, hit);
    if (!g) return;
    if (!c.pressed) { this.letGo(c); return; }

    const steady = c.perks.has('surgery') ? 1.35 : 1;
    const speed = Math.abs(c.dx) / Math.max(c.dt, 0.004);
    const room = 0.05 + 0.24 * g.loose;
    const before = g.tilt;
    g.tilt = clamp(g.tilt + c.dx * 0.0022, -room, room);
    const swing = Math.abs(g.tilt - before);
    if (g.loose < 1) {
      // Each full swing to the other side counts more than nudging the same wall.
      if (Math.abs(g.tilt) > room * 0.85 && Math.sign(g.tilt) !== g.side) { g.side = Math.sign(g.tilt); g.loose = Math.min(1, g.loose + 0.085 * g.quality * steady); c.audio.play('tick'); }
      g.loose = Math.min(1, g.loose + swing * 0.35 * steady);
      if (speed > 1900) { g.strain += c.dt * 2.4; c.session.hurt(10 * c.dt, g.tooth.fdi); }
      else g.strain = Math.max(0, g.strain - c.dt * 0.5);
      c.session.hurt(18 * c.dt * clamp(speed / 900) * (c.session.of(g.tooth.fdi).numb > 0.9 ? 0.4 : 1), g.tooth.fdi);
      if (g.strain > 1) { g.strain = 0; c.mistake('slip', 'toast.tooRough'); }
      c.gauge = { label: 'loosen', value: g.loose, warn: g.strain > 0.5 };
      c.audio.loop('creak', clamp(swing * 40), clamp(speed / 1500));
      if (g.loose >= 1) { c.say('toast.nowPull', 'good'); c.audio.play('good'); }
    } else {
      const out = g.tooth.slot.arch === 'upper' ? 1 : -1;
      g.pull = clamp(g.pull + c.dy * out * 0.0038, 0, 1);
      c.audio.loop('creak', clamp(Math.abs(c.dy) * 0.08), 0.8);
      c.gauge = { label: 'pull', value: g.pull };
    }
    this.pose(c, g);
    if (g.pull >= 1) this.extract(c, g.tooth);
  }

  private take(c: ToolContext, hit: Hit): void {
    const job = c.session.jobsOn(hit.fdi).find((j) => j.kind === 'fracture');
    if (!job || job.done || !hit.tooth.present) { c.mistake('tool', 'toast.keepTooth'); return; }
    // Beaks belong at the neck: the closer to the gum line, the better the purchase.
    const y = hit.kind === 'tooth' ? hit.local.y / hit.tooth.height : 0;
    const quality = clamp(1.25 - y * 1.6, 0.2, 1);
    if (quality < 0.45) { c.mistake('slip', 'toast.gripLower'); c.audio.play('clink'); return; }
    this.grip = { tooth: hit.tooth, quality, loose: this.memory.get(hit.fdi) ?? 0, tilt: 0, roll: 0, pull: 0, side: 0, strain: 0 };
    hit.tooth.loose = true;
    c.audio.play('clink');
    if (c.session.of(hit.fdi).numb < 0.9) c.say('toast.notNumb', 'bad');
  }

  private pose(c: ToolContext, g: NonNullable<Forceps['grip']>): void {
    const t = g.tooth, pivot = -t.slot.spec.r * 0.7;
    const lift = g.pull * (t.slot.spec.r + 0.5) + Math.sin(c.time * 40) * 0.006 * (1 - g.pull);
    TILT.makeTranslation(0, pivot + lift, 0).multiply(PART.makeRotationX(g.tilt)).multiply(PART.makeTranslation(0, -pivot, 0));
    t.group.matrix.multiplyMatrices(t.slot.matrix, TILT);
    t.group.updateMatrixWorld(true);
    c.anchor = ANCHOR.set(0, t.height * 0.18, 0).applyMatrix4(t.mesh.matrixWorld);
    c.stand = STAND.set(0, 1, 0).transformDirection(t.mesh.matrixWorld).lerp(LEAN, 0.28).normalize();
  }

  private extract(c: ToolContext, t: Tooth): void {
    this.grip = null;
    const s = c.session.of(t.fdi);
    s.extracted = true;
    c.patient.gums[t.slot.arch].openSocket(t.fdi);
    c.spray('blood', 10, new Vector3().setFromMatrixPosition(t.group.matrixWorld));
    c.audio.loop('creak', 0);
    c.audio.play('pop');
    c.say('toast.extracted', 'good');
    // The tooth travels with the forceps, then drops into the dish.
    t.present = false;
    t.group.userData.leaving = true;
    const from = t.group.matrix.clone(), p = new Vector3(), q = new Quaternion(), k = new Vector3();
    from.decompose(p, q, k);
    const o = { t: 0 }, axis = new Vector3(0.3, 1, 0.2).normalize(), spin = new Quaternion(), at = new Vector3();
    gsap.to(o, {
      t: 1, duration: 1.15, ease: 'power2.in',
      onUpdate: () => {
        spin.setFromAxisAngle(axis, o.t * 4).premultiply(q);
        t.group.matrix.compose(at.set(p.x - 9 * o.t, p.y - 7 * o.t, p.z + 13 * o.t), spin, k);
        t.group.matrixWorldNeedsUpdate = true;
      },
      onComplete: () => { t.group.userData.leaving = false; c.audio.play('clink'); },
    });
  }

  private letGo(c: ToolContext): void {
    const g = this.grip;
    if (!g) return;
    this.grip = null;
    this.memory.set(g.tooth.fdi, g.loose);
    c.audio.loop('creak', 0);
    // Loosening is kept in the tooth: gripping again starts from where the ligament was.
    gsap.to(g, { tilt: 0, pull: 0, duration: 0.25, onUpdate: () => this.settle(g) });
  }
  private settle(g: NonNullable<Forceps['grip']>): void {
    g.tooth.group.matrix.multiplyMatrices(g.tooth.slot.matrix, TILT.makeRotationX(g.tilt));
    g.tooth.group.matrixWorldNeedsUpdate = true;
  }
  stop(): void { if (this.grip) { const g = this.grip; this.grip = null; g.tilt = 0; this.settle(g); } }
}

/** Gauze: firm, still pressure stops the bleeding. */
export class Gauze implements Tool {
  readonly id = 'gauze';
  update(c: ToolContext): void {
    const { hit } = c;
    if (!c.pressed || !hit || hit.kind === 'tongue') return;
    if (c.started) c.audio.play('squish');
    const still = clamp(1.3 - c.stroke / 4, 0.25, 1);
    hit.gums.brush(hit.arch, 1.0, (i, k) => { hit.gums.blood[i] = Math.max(0, hit.gums.blood[i] - c.dt * 0.62 * (0.4 + k) * still); });
    if (c.session.of(hit.fdi).extracted) c.gauge = { label: 'bleeding', value: hit.gums.bleeding(hit.fdi) };
  }
}

/** Periodontal laser: sweeps inflammation out of the gum margin. */
export class Laser implements Tool {
  readonly id = 'laser';
  update(c: ToolContext): void {
    const { hit } = c;
    c.audio.loop('laser', c.pressed ? 0.8 : 0, c.pressed && hit?.kind === 'gum' ? 1 : 0);
    if (c.instrument.glow) c.instrument.glow.emissiveIntensity = c.pressed ? 7 + Math.sin(c.time * 50) * 2 : 0.5;
    if (!c.pressed || !hit || hit.kind === 'tongue') return;
    const g = hit.gums;
    let healed = 0, red = 0;
    g.brush(hit.arch, 0.52, (i, k) => {
      const was = g.inflamed[i];
      red += was * k;
      g.inflamed[i] = Math.max(0, was - c.dt * 2.1 * k);
      const d = was - g.inflamed[i];
      healed += d;
      if (d > 0) g.blood[i] = Math.min(0.55, g.blood[i] + d * 0.5);
    });
    if (healed > 0.05 && Math.random() < c.dt * 22) c.spray('spark', 1);
    c.session.hurt((red > 0.3 ? 0.8 : 1.3) * c.dt, hit.fdi);
    const job = c.session.jobsOn(hit.fdi).find((j) => j.kind === 'gum');
    if (job) c.gauge = { label: 'inflamed', value: g.inflammation(hit.fdi) };
    else if (c.started) c.mistake('tool', 'toast.gumHealthy');
  }
}

/** Implant motor: keep it centred and let go while the torque is in the green. */
export class Driver implements Tool {
  readonly id = 'driver';
  private readonly placed = new Map<number, Group>();
  private torque = 0;
  private fdi = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    if (c.started && hit) {
      const job = c.session.jobsOn(hit.fdi).find((j) => j.kind === 'gap'), s = c.session.of(hit.fdi);
      if (!job) { c.mistake('tool', 'toast.noImplantHere'); return; }
      if (s.implant >= 1) { c.say('toast.implantFirm'); return; }
      if (s.numb < 0.9) c.say('toast.notNumb', 'bad');
      this.fdi = hit.fdi;
    }
    const screw = this.fdi ? this.screw(c) : null;
    if (!screw || !this.fdi) { c.audio.loop('motor', 0); return; }
    const t = c.patient.tooth(this.fdi), s = c.session.of(this.fdi);
    if (c.pressed && s.implant < 1) {
      const off = hit && hit.fdi === this.fdi ? Math.hypot(hit.local.x, hit.local.z) : 9;
      const centred = off < (c.perks.has('surgery') ? 0.55 : 0.4);
      if (centred) this.torque = Math.min(1.05, this.torque + c.dt * (this.torque < 0.6 ? 0.3 : 0.2));
      else c.say('toast.centre');
      c.audio.loop('motor', 0.9, this.torque);
      c.buzz = 0.2 + this.torque * 0.3;
      if (c.instrument.spin) c.instrument.spin.rotation.y -= c.dt * lerp(9, 2.4, this.torque);
      screw.rotation.y -= c.dt * lerp(9, 2.4, this.torque);
      c.session.hurt(10 * c.dt, this.fdi);
      if (Math.random() < c.dt * 9) c.spray('blood', 1);
      if (this.torque > 1) { this.torque = 0.5; c.session.hurt(12, this.fdi); c.session.hurt(3); c.mistake('slip', 'toast.overTorque'); c.audio.play('bad'); }
      c.anchor = ANCHOR.set(0, 0.12 + 1.05 * (1 - clamp(this.torque / 0.8)), 0).applyMatrix4(t.mesh.matrixWorld);
      c.stand = STAND.set(0, 1, 0).transformDirection(t.mesh.matrixWorld);
    } else {
      c.audio.loop('motor', 0);
      if (c.released && this.torque >= 0.78) { s.implant = 1; this.torque = 0; this.fdi = 0; c.audio.play('clink'); c.say('toast.implantFirm', 'good'); screw.position.y = 0.08; return; }
    }
    screw.position.y = 0.08 + 1.05 * (1 - clamp(this.torque / 0.8));
    screw.visible = c.pressed || this.torque > 0.05;
    c.gauge = { label: 'torque', value: this.torque / 1.05, lo: 0.78 / 1.05, hi: 1 / 1.05, warn: this.torque > 0.97 };
  }

  private screw(c: ToolContext): Group {
    let g = this.placed.get(this.fdi);
    if (!g) {
      g = implantScrew();
      c.patient.tooth(this.fdi).group.add(g);
      this.placed.set(this.fdi, g);
    }
    return g;
  }
}

/** Ceramic crown: line it up, press, and hold until the cement grabs. */
export class Crown implements Tool {
  readonly id = 'crown';
  private seat = 0;
  private fdi = 0;

  update(c: ToolContext): void {
    const { hit } = c;
    if (c.started && hit) {
      const s = c.session.of(hit.fdi), jobs = c.session.jobsOn(hit.fdi);
      const gap = jobs.find((j) => j.kind === 'gap'), pulp = jobs.find((j) => j.kind === 'pulp');
      if ((!gap && !pulp) || s.crowned) { c.mistake('tool', 'toast.noCrownHere'); return; }
      if (gap && s.implant < 1) { c.say('toast.implantFirst', 'bad'); return; }
      if (pulp && c.session.current(pulp)?.tool !== 'crown') { c.say('toast.finishFilling', 'bad'); return; }
      this.fdi = hit.fdi; this.seat = 0;
    }
    if (!c.pressed || !this.fdi) { this.fdi = 0; this.seat = 0; return; }
    const t = c.patient.tooth(this.fdi);
    const steady = hit?.fdi === this.fdi && c.stroke < 3;
    this.seat = clamp(this.seat + c.dt * (steady ? 0.62 : -0.8));
    c.gauge = { label: 'seating', value: this.seat };
    c.anchor = ANCHOR.set(0, t.height + 0.55 * (1 - this.seat), 0).applyMatrix4(t.mesh.matrixWorld);
    c.stand = STAND.set(0, 1, 0).transformDirection(t.mesh.matrixWorld);
    if (this.seat < 1) return;
    c.session.of(this.fdi).crowned = true;
    t.setPresent(true);
    t.makeCeramic();
    c.audio.play('clink');
    c.spray('spark', 16, c.anchor);
    c.say('toast.crowned', 'good');
    this.fdi = 0;
  }
}
