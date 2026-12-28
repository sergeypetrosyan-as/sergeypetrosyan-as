import { gsap } from 'gsap';
import { Matrix4, Quaternion, Vector3, type PerspectiveCamera } from 'three';
import { clamp, damp, lerp } from '../core/math';
import { HEAD_AT, RECLINE } from '../models/chair';
import { MOUTH } from '../models/head';
import { jawMatrix, type ToothSlot } from '../models/anatomy';
import type { ArchFocus } from '../state/store';

export type Shot = 'menu' | 'desk' | 'portrait' | 'smile' | 'mouth' | 'lounge' | 'imaging' | 'surgery' | 'overview';

interface Pose { pos: Vector3; quat: Quaternion; fov: number }

/** Fixed shots of the room: camera position, target and lens. */
const SHOTS: Record<Exclude<Shot, 'mouth' | 'portrait' | 'smile'>, [Vector3, Vector3, number]> = {
  menu: [new Vector3(-168, 148, 262), new Vector3(-38, 122, -60), 40],
  desk: [new Vector3(70, 175, 230), new Vector3(20, 110, -40), 42],
  overview: [new Vector3(-262, 190, 292), new Vector3(110, 88, -10), 52],
  lounge: [new Vector3(95, 128, -112), new Vector3(420, 88, -110), 44],
  imaging: [new Vector3(95, 132, 60), new Vector3(420, 104, 60), 44],
  surgery: [new Vector3(95, 132, 226), new Vector3(420, 96, 230), 44],
};

const VIEWS: Record<ArchFocus, { yaw: number; pitch: number; dist: number; at: Vector3 }> = {
  both: { yaw: 0, pitch: 0.04, dist: 22, at: new Vector3(0, -2, -1.6) },
  upper: { yaw: 0, pitch: -0.82, dist: 16, at: new Vector3(0, 0.5, -2.3) },
  lower: { yaw: 0, pitch: 0.72, dist: 16.5, at: new Vector3(0, -4.4, -3.6) },
};

/** Mouth space → world, for a resting head. Used instead of the live matrix so breathing never shakes the view. */
export const MOUTH_TO_WORLD = new Matrix4().compose(HEAD_AT, RECLINE, new Vector3(1, 1, 1)).multiply(new Matrix4().makeTranslation(MOUTH));
const JAW_OPEN = jawMatrix(1);
const UP = new Vector3(0, 1, 0), AT = new Vector3();
const MOUTH_UP = UP.clone().transformDirection(MOUTH_TO_WORLD), FACE_UP = UP.clone().applyQuaternion(RECLINE).lerp(UP, 0.25).normalize();

/** Blends between room shots and a free orbit inside the mouth. */
export class CameraRig {
  shot: Shot = 'menu';
  sensitivity = 1;
  invertY = false;
  calm = false;
  /** Pointer position in -1..1, for a slight parallax in the menus. */
  readonly lean = { x: 0, y: 0 };
  shake = 0;

  private readonly orbit = { yaw: 0, pitch: 0.04, dist: 22, at: new Vector3(0, -2, -1.6) };
  private readonly want = { yaw: 0, pitch: 0.04, dist: 22, at: new Vector3(0, -2, -1.6) };
  private readonly from: Pose = { pos: new Vector3(), quat: new Quaternion(), fov: 40 };
  private readonly now: Pose = { pos: new Vector3(), quat: new Quaternion(), fov: 40 };
  private readonly blend = { t: 1 };
  private readonly soft = { x: 0, y: 0 };
  private readonly m = new Matrix4();

  constructor(readonly camera: PerspectiveCamera) { this.solve('menu', 0, this.now); }

  /** Flies to a shot. Resolves when the move is finished. */
  go(shot: Shot, seconds = 1.8): Promise<void> {
    this.from.pos.copy(this.camera.position);
    this.from.quat.copy(this.camera.quaternion);
    this.from.fov = this.camera.fov;
    this.shot = shot;
    gsap.killTweensOf(this.blend);
    this.blend.t = 0;
    return new Promise((done) => { gsap.to(this.blend, { t: 1, duration: this.calm ? 0.35 : seconds, ease: 'power3.inOut', onComplete: done }); });
  }

  get moving(): boolean { return this.blend.t < 1; }
  /** Current zoom in the mouth, 0 = far, 1 = close. */
  get closeness(): number { return 1 - clamp((this.orbit.dist - 6) / 18); }

  focusArch(f: ArchFocus): void {
    const v = VIEWS[f];
    this.want.yaw = v.yaw; this.want.pitch = v.pitch; this.want.dist = v.dist; this.want.at.copy(v.at);
  }

  /** Frames one tooth from the side where its problem is easiest to reach. */
  focusTooth(slot: ToothSlot, face: 'top' | 'side' = 'top', dist = 8.5): void {
    const p = slot.neck.clone();
    p.y += (slot.arch === 'upper' ? -1 : 1) * slot.spec.h * 0.5;
    if (slot.arch === 'lower') p.applyMatrix4(JAW_OPEN);
    this.want.at.copy(p);
    const back = clamp((slot.place - 3) / 4);
    const up = slot.arch === 'upper' ? -1 : 1;
    if (face === 'top') { this.want.yaw = slot.side * 0.16 * back; this.want.pitch = up * lerp(0.5, 0.86, back); }
    else { this.want.yaw = Math.atan2(slot.out.x, Math.max(0.25, slot.out.z)) * 0.8; this.want.pitch = up * 0.12; }
    this.want.dist = dist;
  }

  rotate(dx: number, dy: number): void {
    const k = 0.0052 * this.sensitivity;
    this.want.yaw = clamp(this.want.yaw - dx * k, -1.35, 1.35);
    this.want.pitch = clamp(this.want.pitch + dy * k * (this.invertY ? -1 : 1), -1.15, 1.15);
  }

  pan(dx: number, dy: number): void {
    const k = this.want.dist * 0.0011;
    const right = new Vector3(Math.cos(this.want.yaw), 0, -Math.sin(this.want.yaw));
    this.want.at.addScaledVector(right, -dx * k);
    this.want.at.y += dy * k;
    this.want.at.clamp(new Vector3(-3.6, -8, -6.5), new Vector3(3.6, 2.6, 1));
  }

  zoom(delta: number, toward?: Vector3): void {
    const before = this.want.dist;
    this.want.dist = clamp(before * Math.exp(delta), 5.2, 27);
    if (toward && delta < 0) this.want.at.lerp(toward, 1 - this.want.dist / before);
    if (delta > 0) this.want.at.lerp(VIEWS.both.at, (this.want.dist / before - 1) * 0.5);
  }

  private solve(shot: Shot, time: number, out: Pose): void {
    const sway = this.calm ? 0 : 1;
    if (shot === 'mouth') {
      const o = this.orbit, c = Math.cos(o.pitch);
      const pos = out.pos.set(Math.sin(o.yaw) * c, Math.sin(o.pitch), Math.cos(o.yaw) * c).multiplyScalar(o.dist).add(o.at);
      pos.applyMatrix4(MOUTH_TO_WORLD);
      out.fov = 32;
      out.quat.setFromRotationMatrix(this.m.lookAt(pos, AT.copy(o.at).applyMatrix4(MOUTH_TO_WORLD), MOUTH_UP));
    } else if (shot === 'portrait' || shot === 'smile') {
      const face = shot === 'portrait', at = AT.set(face ? -9 : 7, -5, 5), off = face ? out.pos.set(15, 1, 63) : out.pos.set(-12, -2, 54);
      // On an upright phone the card sits below the face, not beside it.
      if (this.camera.aspect < 0.8) { at.x = 0; at.y = face ? -7 : -21; off.x *= 0.4; off.z *= face ? 1.35 : 1.7; }
      off.x += Math.sin(time * 0.23) * 2 * sway + this.soft.x * 4; off.y += this.soft.y * 3;
      off.add(at).applyQuaternion(RECLINE).add(HEAD_AT);
      at.applyQuaternion(RECLINE).add(HEAD_AT);
      out.fov = 32;
      out.quat.setFromRotationMatrix(this.m.lookAt(off, at, FACE_UP));
    } else {
      const [p, t, fov] = SHOTS[shot];
      const pos = out.pos.copy(p);
      pos.x += (Math.sin(time * 0.11) * 9 + this.soft.x * 9) * sway;
      pos.y += (Math.sin(time * 0.17) * 3 - this.soft.y * 5) * sway;
      // Portrait-shaped windows need a wider lens to keep the room in frame.
      out.fov = this.camera.aspect < 1.2 ? Math.min(75, fov * (1.2 / this.camera.aspect) ** 0.7) : fov;
      out.quat.setFromRotationMatrix(this.m.lookAt(pos, t, UP));
    }
  }

  update(dt: number, time: number): void {
    const k = damp(this.calm ? 30 : 9, dt), o = this.orbit, w = this.want;
    o.yaw = lerp(o.yaw, w.yaw, k); o.pitch = lerp(o.pitch, w.pitch, k); o.dist = lerp(o.dist, w.dist, k); o.at.lerp(w.at, k);
    this.soft.x = lerp(this.soft.x, this.lean.x, damp(2.5, dt)); this.soft.y = lerp(this.soft.y, this.lean.y, damp(2.5, dt));
    this.solve(this.shot, time, this.now);
    const t = this.blend.t;
    this.camera.position.lerpVectors(this.from.pos, this.now.pos, t);
    this.camera.quaternion.slerpQuaternions(this.from.quat, this.now.quat, t);
    const fov = lerp(this.from.fov, this.now.fov, t);
    if (Math.abs(fov - this.camera.fov) > 0.001) { this.camera.fov = fov; }
    this.camera.near = this.shot === 'mouth' && t > 0.5 ? 0.6 : 3;
    this.camera.updateProjectionMatrix();
    if (this.shake > 0.001 && !this.calm) {
      this.camera.position.x += Math.sin(time * 71) * this.shake * 0.05;
      this.camera.position.y += Math.sin(time * 83) * this.shake * 0.05;
      this.shake *= 1 - damp(9, dt);
    }
    this.camera.updateMatrixWorld();
  }
}
