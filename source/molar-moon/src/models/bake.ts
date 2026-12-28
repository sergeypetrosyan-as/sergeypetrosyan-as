import { BufferAttribute, BufferGeometry, Mesh, type Group, type Material, type Object3D } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Merges still furniture into one mesh per material: hundreds of draw calls become a dozen.
 * Objects in `moving` (and everything below them) are left alone.
 */
export function bake(root: Group, moving: readonly Object3D[] = []): void {
  root.updateMatrixWorld(true);
  const toRoot = root.matrixWorld.clone().invert();
  const piles = new Map<string, { material: Material; cast: boolean; receive: boolean; parts: BufferGeometry[] }>();
  const spent: Mesh[] = [];
  const visit = (o: Object3D) => {
    if (moving.includes(o)) return;
    if (o instanceof Mesh && !Array.isArray(o.material) && o.visible && o.matrixWorld.determinant() > 0) {
      const src = o.geometry as BufferGeometry, g = new BufferGeometry();
      for (const n of ['position', 'normal', 'uv'] as const) if (src.attributes[n]) g.setAttribute(n, src.attributes[n].clone());
      const count = g.attributes.position.count;
      if (!g.attributes.uv) g.setAttribute('uv', new BufferAttribute(new Float32Array(count * 2), 2));
      g.setIndex(src.index ? src.index.clone() : [...Array(count).keys()]);
      g.applyMatrix4(o.matrixWorld.clone().premultiply(toRoot));
      const key = `${o.material.uuid}|${o.castShadow}|${o.receiveShadow}`;
      let p = piles.get(key);
      if (!p) piles.set(key, (p = { material: o.material as Material, cast: o.castShadow, receive: o.receiveShadow, parts: [] }));
      p.parts.push(g);
      spent.push(o);
    }
    for (const c of o.children) visit(c);
  };
  visit(root);
  for (const m of spent) { if (m.children.length) { m.geometry = new BufferGeometry(); m.visible = true; } else m.removeFromParent(); }
  for (const p of piles.values()) {
    const g = mergeGeometries(p.parts);
    for (const q of p.parts) q.dispose();
    if (!g) continue;
    const m = new Mesh(g, p.material);
    m.castShadow = p.cast; m.receiveShadow = p.receive;
    root.add(m);
  }
}
