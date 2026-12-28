import { Color, Mesh, MeshStandardMaterial, PerspectiveCamera, Quaternion, Scene, TorusGeometry, Vector3, WebGLRenderTarget, DirectionalLight, SRGBColorSpace } from 'three';
import { clamp, damp, lerp } from '../core/math';
import type { Job, Session } from '../game/session';
import type { Finding, ToolId } from '../game/types';
import { SLOTS } from '../models/anatomy';
import { HEAD_AT, RECLINE } from '../models/chair';
import { Clinic } from '../models/clinic';
import { createInstrument } from '../models/instruments';
import type { Look } from '../models/look';
import { Patient } from '../models/patient';
import type { RoomId } from '../models/rooms';
import { CameraRig, MOUTH_TO_WORLD } from './camera-rig';
import { Engine } from './engine';
import { Particles } from './particles';

const THROAT = new Vector3(0, -2, -2).applyMatrix4(MOUTH_TO_WORLD), UPRIGHT = RECLINE.clone().invert();
// Scratch space for the lamp and the patient's gaze.
const NEAR = new Vector3(), OFFSET = new Vector3(), LAMP_AT = new Vector3(), LAMP_TO = new Vector3();

/** One colour per finding, shared by the 3D highlights and the chart. */
export const FINDING_COLORS: Record<Finding, string> = {
  healthy: '#8fbf8a', deposits: '#e0a030', cavity: '#d2452f', pulp: '#a3305f', fracture: '#6a57c2', gum: '#e8667a', stain: '#c9b23f', gap: '#2f86c9',
};

/** Everything visible: clinic, patient, lights and effects. Knows nothing about rules. */
export class Stage {
  readonly engine: Engine;
  readonly rig: CameraRig;
  readonly particles = new Particles();
  readonly clinic: Clinic;
  patient: Patient | null = null;
  hints = true;
  /** Tooth under the pointer. */
  hover = 0;

  private readonly rings = new Map<number, Mesh<TorusGeometry, MeshStandardMaterial>>();
  private readonly lampAt = new Vector3();
  private readonly lampTo = new Vector3(0, 105, 12);
  private inMouth = 0;
  private close = 0;
  private beat = false;

  constructor(canvas: HTMLCanvasElement) {
    this.engine = new Engine(canvas);
    this.rig = new CameraRig(this.engine.camera);
    this.clinic = new Clinic();
    this.lampAt.copy(this.clinic.lampHead.position);
    this.engine.scene.add(this.clinic.group, ...this.particles.objects);
    this.clinic.cushions.quaternion.copy(RECLINE);
    this.clinic.cushions.position.copy(HEAD_AT);
    this.engine.scene.add(this.clinic.cushions);
  }

  /** Builds a patient and seats them. Heavy: call it behind a curtain. */
  seat(look: Look, missing: ReadonlySet<number>): Patient {
    this.clear();
    const p = new Patient(look, missing);
    p.group.quaternion.copy(RECLINE);
    p.group.position.copy(HEAD_AT);
    this.engine.scene.add(p.group);
    this.patient = p;
    for (const fdi of missing) {
      const slot = SLOTS.find((s) => s.fdi === fdi);
      if (!slot) continue;
      const ring = new Mesh(new TorusGeometry(0.42, 0.035, 10, 40), new MeshStandardMaterial({ color: FINDING_COLORS.gap, emissive: new Color(FINDING_COLORS.gap), emissiveIntensity: 2, transparent: true }));
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.22;
      p.tooth(fdi).group.add(ring);
      this.rings.set(fdi, ring);
    }
    this.clinic.room.shadow.needsUpdate = true;
    return p;
  }
  clear(): void { this.patient?.dispose(); this.patient = null; this.rings.clear(); this.clinic.room.shadow.needsUpdate = true; }

  setRooms(owned: readonly string[], instant = false): void { for (const b of this.clinic.bays) b.setOpen(owned.includes(b.id), instant); }
  openRoom(id: RoomId): void { this.clinic.bays.find((b) => b.id === id)?.setOpen(true); }

  /** Rim-lights the teeth that matter right now. */
  private highlight(session: Session | null, time: number, dt: number): void {
    const p = this.patient;
    if (!p) return;
    const active = session?.phase === 'treat' ? session.activeJob : undefined;
    for (const t of p.teeth.values()) {
      let k = 0;
      if (session) {
        let job: Job | undefined;
        for (const j of session.jobs) if (j.charted && !j.done && j.teeth.includes(t.fdi)) { job = j; break; }
        if (active?.teeth.includes(t.fdi)) { k = this.hints ? 0.42 + 0.16 * Math.sin(time * 3.2) : 0; t.uniforms.uGlow.value.set(FINDING_COLORS[active.kind]); }
        else if (session.phase === 'exam' && job) { k = 0.5; t.uniforms.uGlow.value.set(FINDING_COLORS[job.kind]); }
        else if (this.hover === t.fdi) t.uniforms.uGlow.value.set('#7fd3ff');
        if (this.hover === t.fdi) k = Math.max(k, 0.55);
      }
      t.uniforms.uGlowK.value = lerp(t.uniforms.uGlowK.value, k, damp(12, dt));
    }
    for (const [fdi, ring] of this.rings) {
      const done = session?.of(fdi).implant === 1, on = !!session && !done;
      ring.visible = on && p.fade[fdi < 30 ? 'upper' : 'lower'] < 0.5;
      ring.scale.setScalar(1 + 0.07 * Math.sin(time * 3.2));
      ring.material.opacity = active?.teeth.includes(fdi) || this.hover === fdi ? 1 : 0.45;
    }
  }

  update(dt: number, time: number, session: Session | null): void {
    const { rig, engine, clinic, patient } = this;
    rig.update(dt, time);
    clinic.update(time, dt);
    const mouth = rig.shot === 'mouth';
    this.inMouth = lerp(this.inMouth, mouth ? 1 : 0, damp(3.5, dt));
    engine.wantAO = !mouth && !rig.moving;

    if (patient) {
      if (mouth) patient.gaze.set(4, 9, 40); else patient.gaze.lerp(NEAR.copy(engine.camera.position).sub(HEAD_AT).applyQuaternion(UPRIGHT), damp(4, dt));
      patient.update(dt, time);
      engine.hurt = mouth ? patient.pain : 0;
    }
    this.highlight(session, time, dt);

    // The lamp leaves its arm's rest position and follows the dentist's eyes, slightly off-axis.
    const near = NEAR.copy(engine.camera.position).sub(THROAT).setLength(38).add(THROAT).add(OFFSET.set(-9, 10, 0).applyQuaternion(engine.camera.quaternion));
    const at = LAMP_AT.copy(this.lampAt).lerp(near, this.inMouth), to = LAMP_TO.copy(this.lampTo).lerp(THROAT, this.inMouth);
    clinic.lamp.position.copy(at);
    clinic.lamp.target.position.copy(to);
    clinic.lamp.angle = lerp(0.36, 0.3, this.inMouth);
    clinic.lamp.intensity = at.distanceToSquared(to) * lerp(lerp(5.2, 2.7, this.close), 4.1, this.inMouth);
    this.close = lerp(this.close, mouth || rig.shot === 'portrait' || rig.shot === 'smile' ? 1 : 0, damp(3, dt));
    clinic.dim(this.close);
    engine.scene.environmentIntensity = lerp(0.55, 0.4, this.close);
    const d = at.distanceTo(to), sc = clinic.lamp.shadow.camera;
    if (Math.abs(sc.near - d * 0.4) > 1) { sc.near = d * 0.4; sc.far = d * 2.2; sc.updateProjectionMatrix(); }
    // Every other frame is enough for a lamp that only drifts.
    clinic.lamp.shadow.autoUpdate = false;
    if ((this.beat = !this.beat)) clinic.lamp.shadow.needsUpdate = true;
    this.particles.update(dt, engine.renderer.domElement.height, engine.camera.fov);
  }

  /** Renders an instrument on a transparent ground for the tray. */
  thumbnail(id: ToolId): string {
    const w = 152, h = 152, { renderer } = this.engine;
    const scene = new Scene(), cam = new PerspectiveCamera(20, 1, 1, 200);
    scene.environment = this.engine.scene.environment;
    const light = new DirectionalLight('#fff2dc', 4.5);
    light.position.set(-4, 8, 9);
    const inst = createInstrument(id), g = inst.group;
    if (inst.glow) inst.glow.emissiveIntensity = 1.6;
    if (inst.mode === 'angled') g.quaternion.setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2).premultiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 0.62));
    // Split instruments are turned to show both halves.
    else g.quaternion.setFromAxisAngle(new Vector3(0, 0, 1), -0.72).multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), id === 'forceps' || id === 'gauze' ? Math.PI / 2 : 0.3));
    scene.add(g, light);
    const small = id === 'file' ? [0.9, 1.4, 14] : inst.mode === 'angled' ? [3.4, 3.8, 30] : id === 'crown' || id === 'gauze' ? [2.6, 3, 24] : id === 'forceps' ? [4.6, 5.2, 44] : id === 'syringe' ? [4.5, 5.1, 38] : id === 'rinse' || inst.mode === 'axial' ? [3.2, 3.7, 27] : [3.4, 3.9, 32];
    cam.position.set(small[0], small[1], small[2]);
    const target = new WebGLRenderTarget(w, h, { samples: 4 });
    target.texture.colorSpace = SRGBColorSpace;
    const back = scene.background, ratio = renderer.getClearAlpha();
    renderer.setClearAlpha(0);
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, cam);
    const px = new Uint8Array(w * h * 4);
    renderer.readRenderTargetPixels(target, 0, 0, w, h, px);
    renderer.setRenderTarget(null);
    renderer.setClearAlpha(ratio);
    scene.background = back;
    target.dispose();
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d') as CanvasRenderingContext2D, img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w * 4; x += 4) {
      const s = (h - 1 - y) * w * 4 + x, o = y * w * 4 + x, a = px[s + 3] / 255 || 1;
      // Render targets hold linear light: encode by hand for the 2D canvas.
      for (let k = 0; k < 3; k++) img.data[o + k] = 255 * clamp((px[s + k] / 255 / a)) ** (1 / 2.2);
      img.data[o + 3] = px[s + 3];
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  }
}
