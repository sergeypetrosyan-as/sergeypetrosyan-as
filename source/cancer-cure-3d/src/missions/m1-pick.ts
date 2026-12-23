// Small scene helpers shared by missions 1 and 2: invisible pick targets, glow halos and tint maths.
import * as THREE from 'three';
import { glowTexture } from '../bio/common.ts';

const _sphere = new THREE.Sphere();
const _scale = new THREE.Vector3();

/**
 * An invisible pick target (no draw call): a sphere of `radius` around the object's origin.
 * `priority` (world units) is subtracted from the reported hit distance, so a target inside a
 * translucent body (a nucleus inside its membrane) wins over the surface in front of it.
 */
export function pickSphere(radius: number, priority = 0): THREE.Object3D {
  const o = new THREE.Object3D();
  o.raycast = (raycaster: THREE.Raycaster, intersects: THREE.Intersection[]): void => {
    o.getWorldPosition(_sphere.center);
    _sphere.radius = radius * o.getWorldScale(_scale).x;
    const hit = raycaster.ray.intersectSphere(_sphere, new THREE.Vector3());
    if (!hit) return;
    const d = raycaster.ray.origin.distanceTo(hit);
    if (d < raycaster.near || d > raycaster.far) return;
    intersects.push({ distance: Math.max(0, d - priority), point: hit, object: o });
  };
  return o;
}

/** Soft additive glow used as hover/selection feedback for things that have no highlight of their own. Never picked. */
export function makeHalo(color: THREE.ColorRepresentation, size: number): { sprite: THREE.Sprite; set(k: number): void } {
  const mat = new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(size);
  sprite.raycast = () => { /* decorative */ };
  sprite.visible = false;
  return { sprite, set: (k) => { mat.opacity = 0.55 * k; sprite.visible = k > 0.01; } };
}

const _a = new THREE.Color(), _b = new THREE.Color();
/** The instance tint that turns a swarm's base colour into `wanted` (tints multiply the base colour in linear space). */
export function tintTo(base: THREE.ColorRepresentation, wanted: THREE.ColorRepresentation, out = new THREE.Color()): THREE.Color {
  _a.set(base); _b.set(wanted);
  return out.setRGB(_b.r / Math.max(0.02, _a.r), _b.g / Math.max(0.02, _a.g), _b.b / Math.max(0.02, _a.b));
}

/** Pointer position of an event in normalized device coordinates (the engine's canvas fills the window). */
export function ndc(e: PointerEvent, out: THREE.Vector2): THREE.Vector2 {
  return out.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
}
