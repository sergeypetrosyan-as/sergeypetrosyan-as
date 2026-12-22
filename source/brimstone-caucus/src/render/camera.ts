import * as THREE from 'three';
import { angleDelta, clamp, damp, rnd } from '../core/util.ts';

const tmp = new THREE.Vector3();

/** Drives the camera: a dynamic side-on fight view, or scripted shots for cinematics. */
export class CameraRig {
  private pos = new THREE.Vector3(0, 1.8, 8);
  private look = new THREE.Vector3(0, 1.1, 0);
  private fov = 40;
  private yaw = 0;
  private shakeAmt = 0;
  private punchAmt = 0;
  private goalPos = new THREE.Vector3(0, 1.8, 8);
  private goalLook = new THREE.Vector3(0, 1.1, 0);
  private goalFov = 40;
  private rate = 5;
  private orbit: { center: THREE.Vector3; radius: number; height: number; angle: number; speed: number } | null = null;
  /** Keep the camera inside this radius (arena walls). */
  limit = 11.2;

  constructor(private camera: THREE.PerspectiveCamera) {}

  get yawAngle(): number { return this.yaw; }
  get position(): THREE.Vector3 { return this.pos; }

  /** Frames both fighters from the side, swinging around as they circle each other. */
  fight(a: THREE.Vector3, b: THREE.Vector3, liftA: number, liftB: number): void {
    this.orbit = null;
    const dx = b.x - a.x, dz = b.z - a.z, dist = Math.hypot(dx, dz);
    const axis = Math.atan2(dx, dz);
    // Two perpendiculars; keep the one closer to where the camera already is.
    let want = axis + Math.PI / 2;
    if (Math.abs(angleDelta(this.yaw, want)) > Math.PI / 2) want = axis - Math.PI / 2;
    this.yaw += angleDelta(this.yaw, want) * 0.045;
    const aspectFix = Math.max(1, 1.55 / this.camera.aspect);
    const d = clamp((3.5 + dist * 0.92) * aspectFix, 4.3, 11);
    const midY = 1.02 + Math.max(liftA, liftB) * 0.4;
    this.goalLook.set((a.x + b.x) / 2, midY + 0.12, (a.z + b.z) / 2);
    this.goalPos.set(this.goalLook.x + Math.sin(this.yaw) * d, midY + 0.5 + dist * 0.07, this.goalLook.z + Math.cos(this.yaw) * d);
    this.goalFov = 40; this.rate = 6;
  }

  /** A scripted shot. `snap` cuts instantly instead of easing. */
  shot(pos: THREE.Vector3, look: THREE.Vector3, fov = 36, snap = false, rate = 3): void {
    this.orbit = null;
    this.goalPos.copy(pos); this.goalLook.copy(look); this.goalFov = fov; this.rate = rate;
    if (snap) { this.pos.copy(pos); this.look.copy(look); this.fov = fov; }
  }

  /** A slow circling shot around a point. */
  orbitShot(center: THREE.Vector3, radius: number, height: number, angle: number, speed: number, fov = 34, snap = true): void {
    this.orbit = { center: center.clone(), radius, height, angle, speed };
    this.goalFov = fov; this.rate = 4;
    if (snap) { this.stepOrbit(0); this.pos.copy(this.goalPos); this.look.copy(this.goalLook); this.fov = fov; }
  }

  private stepOrbit(dt: number): void {
    const o = this.orbit!;
    o.angle += o.speed * dt;
    this.goalLook.copy(o.center);
    this.goalPos.set(o.center.x + Math.sin(o.angle) * o.radius, o.center.y + o.height, o.center.z + Math.cos(o.angle) * o.radius);
  }

  shake(power: number): void { this.shakeAmt = Math.max(this.shakeAmt, power); }
  /** A quick zoom kick on impact. */
  punch(amount: number): void { this.punchAmt = Math.max(this.punchAmt, amount); }

  /** Distance from the camera to a point, for depth of field. */
  distanceTo(p: THREE.Vector3): number { return this.pos.distanceTo(p); }

  update(dt: number): void {
    if (this.orbit) this.stepOrbit(dt);
    this.pos.x = damp(this.pos.x, this.goalPos.x, this.rate, dt);
    this.pos.y = damp(this.pos.y, this.goalPos.y, this.rate, dt);
    this.pos.z = damp(this.pos.z, this.goalPos.z, this.rate, dt);
    this.look.x = damp(this.look.x, this.goalLook.x, this.rate * 1.3, dt);
    this.look.y = damp(this.look.y, this.goalLook.y, this.rate * 1.3, dt);
    this.look.z = damp(this.look.z, this.goalLook.z, this.rate * 1.3, dt);
    this.fov = damp(this.fov, this.goalFov, this.rate, dt);
    const r = Math.hypot(this.pos.x, this.pos.z);
    if (r > this.limit) { this.pos.x *= this.limit / r; this.pos.z *= this.limit / r; }
    if (this.pos.y < 0.25) this.pos.y = 0.25;
    this.shakeAmt = Math.max(0, this.shakeAmt - dt * 2.6);
    this.punchAmt = Math.max(0, this.punchAmt - dt * 5);
    const s = this.shakeAmt * this.shakeAmt * 0.35;
    this.camera.position.set(this.pos.x + rnd(-s, s), this.pos.y + rnd(-s, s), this.pos.z + rnd(-s, s));
    this.camera.lookAt(tmp.copy(this.look).add(new THREE.Vector3(rnd(-s, s) * 0.5, rnd(-s, s) * 0.5, 0)));
    const fov = this.fov - this.punchAmt * 5;
    if (Math.abs(this.camera.fov - fov) > 0.01) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
  }
}
