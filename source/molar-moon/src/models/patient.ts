import { Group, Vector3 } from 'three';
import { clamp, damp, lerp, noise3 } from '../core/math';
import { SLOTS, type ArchName } from './anatomy';
import { Body } from './body';
import { createTongue, Gums } from './gums';
import { Head } from './head';
import type { Look } from './look';
import { Tooth } from './tooth';

export type Mood = 'calm' | 'happy' | 'worried';

/** A complete patient: animated head, body, gums, tongue and up to 32 individually editable teeth. */
export class Patient {
  readonly group = new Group();
  readonly head: Head;
  readonly body: Body;
  readonly gums: Record<ArchName, Gums>;
  readonly teeth = new Map<number, Tooth>();
  readonly tongue = createTongue();

  /** Targets the animation eases towards. */
  openTarget = 0;
  mood: Mood = 'calm';
  /** 0..1, decays by itself. */
  pain = 0;
  talking = 0;
  gaze = new Vector3(0, 4, 60);
  /** Per-arch dissolve and x-ray, eased by the stage. */
  readonly fade: Record<ArchName, number> = { upper: 0, lower: 0 };
  /** X-ray strength: the current value eases towards the wanted one. */
  xray = 0;
  xrayWant = 0;
  readonly fadeWant: Record<ArchName, number> = { upper: 0, lower: 0 };
  cutWant = 0;
  cut = 0;

  private blink = 2;
  private lid = 1;
  private readonly seed: number;

  constructor(readonly look: Look, readonly missing: ReadonlySet<number> = new Set()) {
    this.seed = look.seed;
    this.head = new Head(look);
    this.body = new Body(look);
    this.gums = { upper: new Gums('upper', missing), lower: new Gums('lower', missing) };
    this.head.mouth.add(this.gums.upper.mesh);
    this.head.jaw.add(this.gums.lower.mesh, this.tongue);
    for (const slot of SLOTS) {
      const tooth = new Tooth(slot);
      if (missing.has(slot.fdi)) tooth.setPresent(false);
      this.teeth.set(slot.fdi, tooth);
      (slot.arch === 'upper' ? this.head.mouth : this.head.jaw).add(tooth.group);
    }
    this.group.add(this.head.group, this.body.group);
  }

  tooth(fdi: number): Tooth {
    const t = this.teeth.get(fdi);
    if (!t) throw new Error(`No tooth ${fdi}`);
    return t;
  }

  hurt(amount: number): void { this.pain = clamp(this.pain + amount); }

  update(dt: number, time: number): void {
    const { head } = this;
    const x = head.expression;
    const ease = damp(6, dt), snap = (v: number, w: number) => (Math.abs(v - w) < 0.004 ? w : lerp(v, w, ease));
    this.xray = snap(this.xray, this.xrayWant);
    this.cut = snap(this.cut, this.cutWant);
    this.fade.upper = snap(this.fade.upper, this.fadeWant.upper);
    this.fade.lower = snap(this.fade.lower, this.fadeWant.lower);
    this.pain = Math.max(0, this.pain - dt * 0.55);
    this.talking = Math.max(0, this.talking - dt);

    const babble = this.talking > 0 ? 0.16 * noise3(time * 9, this.seed, 0) + 0.02 : 0;
    x.open = lerp(x.open, clamp(this.openTarget + (this.openTarget < 0.3 ? babble : 0) - this.pain * 0.1 * this.openTarget), damp(this.talking > 0 ? 16 : 5, dt));
    x.pain = lerp(x.pain, this.pain, damp(14, dt));
    x.smile = lerp(x.smile, this.openTarget > 0.3 ? 0 : this.mood === 'happy' ? 1 : this.mood === 'worried' ? -0.35 : 0.22, damp(4, dt));
    x.brow = lerp(x.brow, this.mood === 'happy' ? 0.7 : this.mood === 'worried' ? 1 : 0.2, damp(5, dt));

    this.blink -= dt;
    if (this.blink < 0) this.blink = 1.6 + 3.5 * noise3(time, this.seed, 7);
    const blinking = this.blink < 0.14 ? 0 : 1;
    const wide = clamp((this.mood === 'happy' ? 0.78 : 0.92) - x.pain * 1.1);
    this.lid = lerp(this.lid, blinking * wide, damp(26, dt));
    x.lids = this.lid;
    head.lookAt(this.gaze, damp(9, dt));

    const breath = Math.sin(time * 1.35 + this.seed);
    const shiver = x.pain * 0.012;
    head.group.rotation.set(noise3(time * 0.35, this.seed, 1) * 0.016 + Math.sin(time * 41) * shiver * 0.4, (noise3(time * 0.3, this.seed, 2) - 0.5) * 0.03 + Math.sin(time * 37) * shiver, 0);
    this.body.pose(x.pain, breath);
    const lift = clamp(x.open);
    this.tongue.position.set((noise3(time * 0.5, 3, this.seed) - 0.5) * 0.16, -0.18 * lift + breath * 0.02, -0.25 * lift);
    this.tongue.rotation.x = 0.05 * lift + x.pain * 0.05;
    head.uniforms.uFlush.value = 0.15 + x.pain * 0.6;
    head.uniforms.uCut.value = this.cut;
    head.uniforms.uXray.value = this.xray;
    head.apply();

    // Behind closed lips nothing is drawn: that is two thirds of a patient's triangles.
    const mouthShut = x.open < 0.012 && this.cut < 0.01 && this.xray < 0.01;
    for (const t of this.teeth.values()) {
      t.uniforms.uDissolve.value = this.fade[t.slot.arch];
      t.uniforms.uXray.value = this.xray;
      t.mesh.visible = !mouthShut && this.fade[t.slot.arch] < 0.99 && (t.present || t.group.userData.leaving === true);
      t.showRoots(this.xray > 0.02 || t.loose);
      t.commit();
    }
    for (const arch of ['upper', 'lower'] as const) {
      const g = this.gums[arch];
      g.uniforms.uDissolve.value = this.fade[arch];
      g.uniforms.uXray.value = this.xray;
      g.mesh.visible = !mouthShut && this.fade[arch] < 0.99;
      g.commit();
    }
    this.tongue.material.u.uDissolve.value = this.fade.lower;
    this.tongue.material.u.uXray.value = this.xray;
    this.tongue.visible = !mouthShut && this.fade.lower < 0.99 && this.xray < 0.99;
  }

  dispose(): void {
    this.group.removeFromParent();
    this.head.dispose();
    this.body.dispose();
    for (const t of this.teeth.values()) t.dispose();
    this.gums.upper.dispose();
    this.gums.lower.dispose();
    this.tongue.geometry.dispose();
    this.tongue.material.dispose();
  }
}
