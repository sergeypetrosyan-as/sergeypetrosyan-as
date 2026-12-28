import { CylinderGeometry, LatheGeometry, Mesh, MeshStandardMaterial, Vector2, type BufferGeometry, type Material } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/** Small constructors for furniture. All meshes cast and receive shadows. */
export const solid = (g: BufferGeometry, m: Material, x = 0, y = 0, z = 0): Mesh => {
  const o = new Mesh(g, m);
  o.castShadow = o.receiveShadow = true;
  o.position.set(x, y, z);
  return o;
};
export const block = (w: number, h: number, d: number, m: Material, x = 0, y = 0, z = 0, r = 1.2): Mesh =>
  solid(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
export const rod = (r: number, h: number, m: Material, x = 0, y = 0, z = 0, r2 = r): Mesh => solid(new CylinderGeometry(r2, r, h, 24), m, x, y, z);
export const spun = (pts: [number, number][], m: Material, x = 0, y = 0, z = 0): Mesh => solid(new LatheGeometry(pts.map(([a, b]) => new Vector2(a, b)), 40), m, x, y, z);
export const lightbulb = (color: string, k: number): MeshStandardMaterial => new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: k });
