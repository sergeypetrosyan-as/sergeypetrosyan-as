import * as THREE from 'three';
import type { CollisionWorld, RayHit } from '../world/CollisionWorld';

const _hit: RayHit = { dist: 0, nx: 0, ny: 0, nz: 0 };
const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
const _origin = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _mat = new THREE.Matrix4();
const _up = new THREE.Vector3(0, 1, 0);
/** Offsets (right, up) of the probe rays that give the camera a body instead of a point. */
const PROBES: ReadonlyArray<readonly [number, number]> = [[0, 0], [0.24, 0], [-0.24, 0], [0, 0.2], [0, -0.2]];

export type CameraMode = 'foot' | 'vehicle' | 'orbit' | 'shot';

/** A scripted camera move: dolly between two points while tracking a look target. */
export interface CameraShot {
  from: THREE.Vector3;
  to: THREE.Vector3;
  lookFrom: THREE.Vector3;
  lookTo: THREE.Vector3;
  fov: number;
  duration: number;
}

export interface CameraInput {
  aiming: boolean;
  /** Horizontal speed of the followed body (m/s). */
  speed: number;
  /** Vehicle heading (vehicle mode). */
  heading: number;
  /** 0..1: how enclosed the target is; pulls the camera in indoors. */
  interior: number;
  sprinting: boolean;
  lookBack: boolean;
  /** Vehicle chase distance and lateral slip (m/s), vehicle mode only. */
  chaseDistance: number;
  slip: number;
  velX: number;
  velZ: number;
}

/**
 * Third-person camera rig. On foot: mouse orbit around a smoothed, slightly
 * leading pivot with a swappable shoulder offset and an aim zoom. Driving: a
 * chase view that trails the heading and widens with speed. Also plays scripted
 * shots and the title orbit. Every mode change cross-fades from the previous
 * pose, and the boom is collision-checked with several probe rays.
 */
export class ThirdPersonCamera {
  yaw = 0;
  pitch = 0.12;
  distance = 4.4;
  /** Extra pivot height chosen by the player (Shift + wheel). */
  height = 0;
  /** +1 looks over the right shoulder, -1 over the left. */
  side = 1;
  sensitivity = 1;
  invertY = false;
  reducedShake = false;
  baseFov = 70;
  /** True when the boom is so short the followed body would fill the screen. */
  tooClose = false;
  private current: CameraMode = 'orbit';
  private readonly pivot = new THREE.Vector3();
  private readonly lead = new THREE.Vector3();
  private currentDist = 4.4;
  private sideBlend = 1;
  private aimBlend = 0;
  private trauma = 0;
  private shakeTime = 0;
  private idle = 0;
  private bob = 0;
  private readonly blendPos = new THREE.Vector3();
  private readonly blendQuat = new THREE.Quaternion();
  private blendT = 1;
  private blendDur = 0.45;
  private readonly orbitCenter = new THREE.Vector3(10, 14, -10);
  private orbitRadius = 62;
  private orbitHeight = 16;
  private orbitSpeed = 0.05;
  private orbitAngle = 0;
  private shot: CameraShot | null = null;
  private shotT = 0;

  constructor(readonly camera: THREE.PerspectiveCamera, private readonly world: CollisionWorld) {}

  get mode(): CameraMode {
    return this.current;
  }

  get aimAmount(): number {
    return this.aimBlend;
  }

  get shotDone(): boolean {
    return this.shot === null || this.shotT >= this.shot.duration;
  }

  addTrauma(amount: number): void {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  /** Switches rig, cross-fading from the current view over `blend` seconds. */
  setMode(mode: CameraMode, blend = 0.45): void {
    if (mode === this.current && mode !== 'shot') return;
    this.blendPos.copy(this.camera.position);
    this.blendQuat.copy(this.camera.quaternion);
    this.blendT = blend > 0 ? 0 : 1;
    this.blendDur = blend;
    this.current = mode;
    this.idle = 0;
  }

  playShot(shot: CameraShot, blend = 0.6): void {
    this.shot = shot;
    this.shotT = 0;
    this.setMode('shot', blend);
  }

  setOrbit(center: THREE.Vector3, radius: number, height: number, speed: number, angle = this.orbitAngle): void {
    this.orbitCenter.copy(center);
    this.orbitRadius = radius;
    this.orbitHeight = height;
    this.orbitSpeed = speed;
    this.orbitAngle = angle;
  }

  snapTo(target: THREE.Vector3, yaw: number): void {
    this.pivot.copy(target).y += 1.55;
    this.lead.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = 0.12;
    this.currentDist = this.distance;
  }

  swapShoulder(): void {
    this.side = -this.side;
  }

  /** Mouse input in pixels; wheel in notches (`heightMod` turns the wheel into a height control). */
  rotate(dx: number, dy: number, wheel: number, heightMod: boolean): void {
    const s = 0.0022 * this.sensitivity * (this.aimBlend > 0.5 ? 0.65 : 1);
    this.yaw -= dx * s;
    this.pitch += dy * s * (this.invertY ? -1 : 1);
    this.pitch = THREE.MathUtils.clamp(this.pitch, -0.8, 1.15);
    if (wheel) {
      if (heightMod) this.height = THREE.MathUtils.clamp(this.height - wheel * 0.1, -0.35, 0.9);
      else this.distance = THREE.MathUtils.clamp(this.distance + wheel * 0.5, 2.4, 8);
    }
    if (dx || dy) this.idle = 0;
  }

  update(dt: number, target: THREE.Vector3, input: CameraInput): void {
    this.shakeTime += dt;
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
    this.aimBlend += ((input.aiming ? 1 : 0) - this.aimBlend) * Math.min(1, dt * 12);
    const cam = this.camera;
    let fov = this.baseFov;

    if (this.current === 'orbit') {
      this.orbitAngle += dt * this.orbitSpeed;
      _pos.set(
        this.orbitCenter.x + Math.cos(this.orbitAngle) * this.orbitRadius,
        this.orbitCenter.y + this.orbitHeight + Math.sin(this.orbitAngle * 0.7) * this.orbitHeight * 0.12,
        this.orbitCenter.z + Math.sin(this.orbitAngle) * this.orbitRadius,
      );
      _look.copy(this.orbitCenter);
      fov = 58;
    } else if (this.current === 'shot' && this.shot) {
      const sh = this.shot;
      this.shotT = Math.min(sh.duration, this.shotT + dt);
      const t = sh.duration > 0 ? this.shotT / sh.duration : 1;
      const e = t * t * (3 - 2 * t);
      _pos.lerpVectors(sh.from, sh.to, e);
      _pos.y += Math.sin(this.shakeTime * 0.9) * 0.015;
      _look.lerpVectors(sh.lookFrom, sh.lookTo, e);
      fov = sh.fov;
    } else {
      fov = this.followRig(dt, target, input);
    }

    if (this.current === 'orbit' || this.current === 'shot') {
      _quat.setFromRotationMatrix(_mat.lookAt(_pos, _look, _up));
    }

    if (this.blendT < 1) {
      this.blendT = Math.min(1, this.blendT + dt / this.blendDur);
      const e = this.blendT * this.blendT * (3 - 2 * this.blendT);
      cam.position.lerpVectors(this.blendPos, _pos, e);
      cam.quaternion.slerpQuaternions(this.blendQuat, _quat, e);
    } else {
      cam.position.copy(_pos);
      cam.quaternion.copy(_quat);
    }

    const shake = this.trauma * this.trauma * (this.reducedShake ? 0.2 : 1);
    if (shake > 0.001) {
      const t = this.shakeTime * 30;
      cam.position.x += (Math.sin(t * 1.3) + Math.sin(t * 2.9)) * 0.06 * shake;
      cam.position.y += (Math.sin(t * 1.7 + 1) + Math.sin(t * 3.1)) * 0.06 * shake;
      cam.rotateZ(Math.sin(this.shakeTime * 40) * 0.012 * shake);
    }
    if (Math.abs(cam.fov - fov) > 0.05) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * 7);
      cam.updateProjectionMatrix();
    }
  }

  /** Orbit rig shared by the on-foot and chase views. Writes `_pos` / `_quat`, returns the wanted FOV. */
  private followRig(dt: number, target: THREE.Vector3, input: CameraInput): number {
    const vehicle = this.current === 'vehicle';
    let pivotHeight: number, dist: number, shoulder: number, fov: number;
    if (vehicle) {
      const ratio = Math.min(1, input.speed / 40);
      pivotHeight = 1.75 + this.height * 0.6;
      dist = input.chaseDistance + ratio * 1.8 + (this.distance - 4.4) * 0.8;
      shoulder = 0;
      fov = this.baseFov - 2 + ratio * 15;
      if (input.lookBack) {
        this.yaw = input.heading;
        this.pitch = 0.16;
        this.idle = 0;
      } else {
        // Auto-recentre behind the car once the mouse goes idle; counter-steer the view into a slide.
        this.idle += dt;
        if (this.idle > 1.1) {
          const behind = input.heading + Math.PI + THREE.MathUtils.clamp(input.slip * 0.035, -0.3, 0.3);
          const d = Math.atan2(Math.sin(behind - this.yaw), Math.cos(behind - this.yaw));
          this.yaw += d * Math.min(1, dt * (2.2 + ratio * 2));
          this.pitch += (0.2 - this.pitch) * Math.min(1, dt * 2);
        }
      }
    } else {
      const indoor = input.interior;
      const far = Math.min(this.distance, THREE.MathUtils.lerp(8, 3.1, indoor));
      dist = THREE.MathUtils.lerp(far, 2.05, this.aimBlend);
      shoulder = THREE.MathUtils.lerp(THREE.MathUtils.lerp(0.5, 0.32, indoor), 0.7, this.aimBlend);
      pivotHeight = THREE.MathUtils.lerp(1.55, 1.62, this.aimBlend) + this.height;
      fov = THREE.MathUtils.lerp(this.baseFov + (input.sprinting ? 4 : 0), this.baseFov - 16, this.aimBlend);
      this.bob += dt * input.speed * 1.6;
    }
    this.sideBlend += (this.side - this.sideBlend) * Math.min(1, dt * 9);

    // Pivot follow (vertical softer to absorb jumps/steps) with a small lead in the travel direction.
    const k = 1 - Math.exp(-dt * (vehicle ? 20 : 15));
    const ky = 1 - Math.exp(-dt * 9);
    const leadScale = vehicle ? 0.05 : 0.11 * (1 - this.aimBlend);
    const lk = 1 - Math.exp(-dt * 3);
    this.lead.x += (input.velX * leadScale - this.lead.x) * lk;
    this.lead.z += (input.velZ * leadScale - this.lead.z) * lk;
    this.pivot.x += (target.x - this.pivot.x) * k;
    this.pivot.z += (target.z - this.pivot.z) * k;
    this.pivot.y += (target.y + pivotHeight - this.pivot.y) * ky;

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const fx = -Math.sin(this.yaw) * cp, fy = -sp, fz = -Math.cos(this.yaw) * cp;
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);

    _origin.set(this.pivot.x + this.lead.x, this.pivot.y, this.pivot.z + this.lead.z);
    if (!vehicle && input.speed > 5) _origin.y += Math.sin(this.bob) * 0.012;
    // The shoulder offset is collision-checked too, so the camera never pokes into walls.
    const want = shoulder * this.sideBlend;
    let side = want;
    const sgn = Math.sign(want);
    if (sgn !== 0 && this.world.raycast(_origin.x, _origin.y, _origin.z, rx * sgn, 0, rz * sgn, Math.abs(want) + 0.3, _hit)) {
      side = sgn * Math.max(0, _hit.dist - 0.3);
    }
    _origin.x += rx * side;
    _origin.z += rz * side;

    let free = dist;
    for (const [pr, pu] of PROBES) {
      const ox = _origin.x + rx * pr, oy = _origin.y + pu, oz = _origin.z + rz * pr;
      if (this.world.raycast(ox, oy, oz, -fx, -fy, -fz, dist + 0.3, _hit)) free = Math.min(free, Math.max(0.5, _hit.dist - 0.3));
    }
    // Pull in instantly, ease back out.
    this.currentDist = free < this.currentDist ? free : this.currentDist + (free - this.currentDist) * Math.min(1, dt * 4);
    this.tooClose = !vehicle && this.currentDist < 0.95;

    _pos.set(_origin.x - fx * this.currentDist, _origin.y - fy * this.currentDist, _origin.z - fz * this.currentDist);
    if (_pos.y < 0.25) _pos.y = 0.25;
    _look.set(_pos.x + fx, _pos.y + fy, _pos.z + fz);
    _quat.setFromRotationMatrix(_mat.lookAt(_pos, _look, _up));
    return fov;
  }
}
