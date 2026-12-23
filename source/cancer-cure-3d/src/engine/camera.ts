import * as THREE from 'three';
import { clamp, damp, easeInOut } from '../core/util.ts';

interface Flight { fromPos: THREE.Vector3; fromLook: THREE.Vector3; toPos: THREE.Vector3; toLook: THREE.Vector3; fromFov: number; toFov: number; t: number; dur: number; done: () => void; arc: number }

/**
 * One camera, two behaviours: a free orbit the player steers (drag to rotate, wheel or pinch to zoom,
 * right-drag or WASD to move the focus point, Q/E for height) and scripted cinematic flights.
 */
export class CameraRig {
  /** The point the camera looks at and orbits. */
  readonly target = new THREE.Vector3();
  private yaw = 0; private pitch = 0.2; private dist = 8;
  private goalYaw = 0; private goalPitch = 0.2; private goalDist = 8;
  private goalTarget = new THREE.Vector3();
  /** Player input allowed. Flights and cinematics lock it. */
  free = true;
  minDist = 0.6; maxDist = 60;
  /** Free movement stays within this radius of `boundsCenter`. */
  bounds = 40; readonly boundsCenter = new THREE.Vector3();
  private flight: Flight | null = null;
  private shakeAmt = 0;
  private keys = new Set<string>();
  private pointers = new Map<number, { x: number; y: number; button: number }>();
  private pinch = 0;
  /** True while the last pointer interaction moved enough to be a drag rather than a click. */
  dragged = false;
  private moved = 0;
  /** Slow automatic orbit when idle (radians/second); 0 disables. */
  drift = 0;

  constructor(readonly camera: THREE.PerspectiveCamera, dom: HTMLElement) {
    dom.addEventListener('pointerdown', (e) => {
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });
      this.moved = 0; this.dragged = false;
      if (this.pointers.size === 2) this.pinch = this.pinchDistance();
      dom.setPointerCapture?.(e.pointerId);
    });
    dom.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      this.moved += Math.abs(dx) + Math.abs(dy);
      if (this.moved > 6) this.dragged = true;
      if (!this.free || this.flight) return;
      if (this.pointers.size === 2) {
        const d = this.pinchDistance();
        if (this.pinch > 0) this.zoom(this.pinch / Math.max(1, d));
        this.pinch = d;
      } else if (p.button === 2 || p.button === 1 || e.shiftKey) this.pan(-dx, dy);
      else { this.goalYaw -= dx * 0.0052; this.goalPitch = clamp(this.goalPitch + dy * 0.0045, -1.45, 1.45); }
    });
    const up = (e: PointerEvent): void => { this.pointers.delete(e.pointerId); this.pinch = 0; };
    dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', up);
    dom.addEventListener('wheel', (e) => { e.preventDefault(); if (this.free && !this.flight) this.zoom(Math.exp(e.deltaY * 0.0011)); }, { passive: false });
    dom.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('keydown', (e) => { if ((e.target as HTMLElement | null)?.tagName !== 'INPUT') this.keys.add(e.code); });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.pointers.clear(); });
  }

  private pinchDistance(): number { const [a, b] = [...this.pointers.values()]; return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0; }
  private zoom(f: number): void { this.goalDist = clamp(this.goalDist * f, this.minDist, this.maxDist); }
  private pan(dx: number, dy: number): void {
    const k = this.goalDist * 0.0016;
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0), upv = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1);
    this.goalTarget.addScaledVector(right, dx * k).addScaledVector(upv, dy * k);
  }

  get position(): THREE.Vector3 { return this.camera.position; }
  get distance(): number { return this.dist; }
  get flying(): boolean { return this.flight !== null; }

  /** Places the camera immediately. */
  set(pos: THREE.Vector3, look: THREE.Vector3, fov?: number): void {
    this.flight = null;
    this.adopt(pos, look);
    if (fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
    this.apply();
  }

  private adopt(pos: THREE.Vector3, look: THREE.Vector3): void {
    const d = new THREE.Vector3().subVectors(pos, look);
    this.dist = this.goalDist = Math.max(0.01, d.length());
    this.yaw = this.goalYaw = Math.atan2(d.x, d.z);
    this.pitch = this.goalPitch = Math.asin(clamp(d.y / this.dist, -1, 1));
    this.target.copy(look); this.goalTarget.copy(look);
  }

  /** Cinematic move. `arc` lifts the path sideways for a sweeping feel (0 = straight). Resolves on arrival. */
  flyTo(pos: THREE.Vector3, look: THREE.Vector3, seconds = 1.6, opts: { fov?: number; arc?: number } = {}): Promise<void> {
    this.flight?.done();
    return new Promise((resolve) => {
      this.flight = {
        fromPos: this.camera.position.clone(), fromLook: this.target.clone(), toPos: pos.clone(), toLook: look.clone(),
        fromFov: this.camera.fov, toFov: opts.fov ?? this.camera.fov, t: 0, dur: Math.max(0.01, seconds), done: resolve, arc: opts.arc ?? 0,
      };
    });
  }

  /** Frames a world point from the current viewing direction at the given distance. */
  focus(point: THREE.Vector3, distance: number, seconds = 1.2): Promise<void> {
    const dir = new THREE.Vector3().subVectors(this.camera.position, point);
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
    dir.normalize();
    return this.flyTo(point.clone().addScaledVector(dir, distance), point, seconds);
  }

  shake(amount: number): void { this.shakeAmt = Math.max(this.shakeAmt, amount); }

  update(dt: number): void {
    const f = this.flight;
    if (f) {
      f.t += dt / f.dur;
      const k = easeInOut(Math.min(1, f.t));
      const pos = new THREE.Vector3().lerpVectors(f.fromPos, f.toPos, k), look = new THREE.Vector3().lerpVectors(f.fromLook, f.toLook, k);
      if (f.arc) {
        const side = new THREE.Vector3().subVectors(f.toPos, f.fromPos).cross(new THREE.Vector3(0, 1, 0)).normalize();
        pos.addScaledVector(side, Math.sin(k * Math.PI) * f.arc);
      }
      this.camera.fov = f.fromFov + (f.toFov - f.fromFov) * k; this.camera.updateProjectionMatrix();
      this.adopt(pos, look);
      if (f.t >= 1) { this.flight = null; f.done(); }
    } else {
      if (this.free) {
        const k = this.keys, sp = this.goalDist * 0.9 * dt;
        const fwd = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)), right = new THREE.Vector3(fwd.z * -1, 0, fwd.x);
        if (k.has('KeyW') || k.has('ArrowUp')) this.goalTarget.addScaledVector(fwd, sp);
        if (k.has('KeyS') || k.has('ArrowDown')) this.goalTarget.addScaledVector(fwd, -sp);
        if (k.has('KeyD') || k.has('ArrowRight')) this.goalTarget.addScaledVector(right, sp);
        if (k.has('KeyA') || k.has('ArrowLeft')) this.goalTarget.addScaledVector(right, -sp);
        if (k.has('KeyE')) this.goalTarget.y += sp;
        if (k.has('KeyQ')) this.goalTarget.y -= sp;
        if (k.has('Equal') || k.has('NumpadAdd')) this.zoom(Math.exp(-1.4 * dt));
        if (k.has('Minus') || k.has('NumpadSubtract')) this.zoom(Math.exp(1.4 * dt));
        if (this.drift && this.pointers.size === 0) this.goalYaw += this.drift * dt;
      }
      const off = new THREE.Vector3().subVectors(this.goalTarget, this.boundsCenter);
      if (off.length() > this.bounds) this.goalTarget.copy(this.boundsCenter).addScaledVector(off.normalize(), this.bounds);
      this.yaw = damp(this.yaw, this.goalYaw, 9, dt); this.pitch = damp(this.pitch, this.goalPitch, 9, dt);
      this.dist = damp(this.dist, this.goalDist, 7, dt);
      this.target.x = damp(this.target.x, this.goalTarget.x, 8, dt); this.target.y = damp(this.target.y, this.goalTarget.y, 8, dt); this.target.z = damp(this.target.z, this.goalTarget.z, 8, dt);
    }
    this.apply();
    if (this.shakeAmt > 0.001) {
      const s = this.shakeAmt * 0.05 * Math.max(0.3, this.dist * 0.2);
      this.camera.position.x += (Math.random() - 0.5) * s; this.camera.position.y += (Math.random() - 0.5) * s;
      this.shakeAmt *= Math.exp(-6 * dt);
    }
  }

  private apply(): void {
    const c = Math.cos(this.pitch);
    this.camera.position.set(this.target.x + Math.sin(this.yaw) * c * this.dist, this.target.y + Math.sin(this.pitch) * this.dist, this.target.z + Math.cos(this.yaw) * c * this.dist);
    this.camera.lookAt(this.target);
  }
}
