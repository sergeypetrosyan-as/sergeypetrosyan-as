// Scene helpers shared by missions 3 and 4: hover highlight for molecular props, path flights and pointer maths.
import * as THREE from 'three';
import type { OrganicMaterial } from '../bio/common.ts';
import { clamp01, smooth } from '../core/util.ts';

interface GlowEntry { rims: { u: { value: number }; base: number; last: number }[]; k: number; shown: number }

/**
 * Hover / selection feedback for props that have no highlight of their own: brightens the rim light of
 * every organic material under an object. Call `apply()` once per frame, after the props have updated.
 * Works whether or not the prop rewrites its rim strength every frame: a value that differs from the one
 * written here last frame is taken as the prop's own, and the boost is added on top of it.
 */
export class Highlighter {
  private entries: GlowEntry[] = [];
  add(obj: THREE.Object3D): (k: number) => void {
    const e: GlowEntry = { rims: [], k: 0, shown: 0 };
    const seen = new Set<THREE.Material>();
    obj.traverse((o) => {
      const mat = (o as THREE.Mesh).material as OrganicMaterial | OrganicMaterial[] | undefined;
      if (!mat || Array.isArray(mat) || !mat.organic || seen.has(mat)) return;
      seen.add(mat);
      const u = mat.organic.uRimStrength;
      e.rims.push({ u, base: u.value, last: u.value });
    });
    this.entries.push(e);
    return (k: number) => { e.k = k; };
  }
  apply(dt: number): void {
    for (const e of this.entries) {
      e.shown += (e.k - e.shown) * (1 - Math.exp(-14 * dt));
      if (e.shown < 0.002 && e.k === 0) e.shown = 0;
      for (const r of e.rims) {
        if (r.u.value !== r.last) r.base = r.u.value;
        r.last = r.u.value = r.base + e.shown * 0.9;
      }
    }
  }
}

/** Moves `v` toward `goal` by at most `step`; true on arrival. */
export function approach(v: THREE.Vector3, goal: THREE.Vector3, step: number): boolean {
  const dx = goal.x - v.x, dy = goal.y - v.y, dz = goal.z - v.z, d = Math.hypot(dx, dy, dz);
  if (d <= step || d < 1e-5) { v.copy(goal); return true; }
  const k = step / d;
  v.x += dx * k; v.y += dy * k; v.z += dz * k;
  return false;
}

/** A point travelling along a polyline with eased timing. */
export class PathFlight {
  private pts: THREE.Vector3[] = [];
  private lens: number[] = [];
  private total = 0;
  private t = 1; private dur = 1;
  private done: (() => void) | null = null;
  get active(): boolean { return this.t < 1; }
  cancel(): void { this.t = 1; this.done = null; }
  /** Starts (or restarts) a flight through `pts` (copied) taking `seconds`. */
  start(pts: THREE.Vector3[], seconds: number, onDone?: () => void): void {
    this.pts = pts.map((p) => p.clone());
    this.lens = [0]; this.total = 0;
    for (let i = 1; i < this.pts.length; i++) { this.total += this.pts[i]!.distanceTo(this.pts[i - 1]!); this.lens.push(this.total); }
    this.t = 0; this.dur = Math.max(0.01, seconds); this.done = onDone ?? null;
  }
  /** Advances and writes the current point to `out`. Returns false when no flight is running. */
  step(dt: number, out: THREE.Vector3): boolean {
    if (this.t >= 1 || this.pts.length === 0) return false;
    this.t = Math.min(1, this.t + dt / this.dur);
    const s = smooth(clamp01(this.t)) * this.total;
    let i = 1;
    while (i < this.lens.length - 1 && this.lens[i]! < s) i++;
    const a = this.lens[i - 1] ?? 0, b = this.lens[i] ?? 0, k = b > a ? (s - a) / (b - a) : 1;
    out.lerpVectors(this.pts[i - 1]!, this.pts[i] ?? this.pts[i - 1]!, clamp01(k));
    if (this.t >= 1) { const f = this.done; this.done = null; f?.(); }
    return true;
  }
}

/** Pointer position of an event in normalized device coordinates (the engine's canvas fills the window). */
export function pointerNdc(e: PointerEvent, out: THREE.Vector2): THREE.Vector2 {
  return out.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
}

/** Every coloured material under an object (each once), e.g. to dim a whole cell after it has painted itself. */
export function dimMaterials(root: THREE.Object3D): THREE.MeshPhysicalMaterial[] {
  const out: THREE.MeshPhysicalMaterial[] = [];
  root.traverse((o) => {
    const mat = (o as THREE.Mesh).material as THREE.MeshPhysicalMaterial | THREE.Material[] | undefined;
    if (mat && !Array.isArray(mat) && (mat as THREE.MeshPhysicalMaterial).color && !out.includes(mat)) out.push(mat);
  });
  return out;
}

const _sphere = new THREE.Sphere(), _scale = new THREE.Vector3(), _hit = new THREE.Vector3();
/**
 * An invisible pick target (no draw call): a sphere of `radius` around the object's origin. `priority`
 * (world units) is subtracted from the reported distance so it wins over the surface it sits in.
 */
export function pickProxy(radius: number, priority = 0): THREE.Object3D {
  const o = new THREE.Object3D();
  o.raycast = (raycaster: THREE.Raycaster, intersects: THREE.Intersection[]): void => {
    o.getWorldPosition(_sphere.center);
    _sphere.radius = radius * o.getWorldScale(_scale).x;
    if (!raycaster.ray.intersectSphere(_sphere, _hit)) return;
    const d = raycaster.ray.origin.distanceTo(_hit);
    if (d < raycaster.near || d > raycaster.far) return;
    intersects.push({ distance: Math.max(0, d - priority), point: _hit.clone(), object: o });
  };
  return o;
}

const _base = new THREE.Color(), _want = new THREE.Color();
/** The instance tint that turns a swarm's base colour into `wanted` (tints multiply the base colour). */
export function tintToward(base: THREE.ColorRepresentation, wanted: THREE.ColorRepresentation, out = new THREE.Color()): THREE.Color {
  _base.set(base); _want.set(wanted);
  return out.setRGB(_want.r / Math.max(0.02, _base.r), _want.g / Math.max(0.02, _base.g), _want.b / Math.max(0.02, _base.b));
}
