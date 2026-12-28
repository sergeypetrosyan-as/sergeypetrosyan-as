import { SLOTS, archPoint, jawMatrix } from '../src/models/anatomy';
import { toothGeometry } from '../src/models/tooth-geometry';
import { Vector3 } from 'three';
let total = 0; const t0 = performance.now();
for (const s of SLOTS) {
  const g = toothGeometry(s.arch, s.place, s.mesial < 0);
  let bad = 0;
  const v = (i: number) => new Vector3().fromArray(g.positions, i * 3), n = (i: number) => new Vector3().fromArray(g.normals, i * 3);
  for (let i = 0; i < g.index.length; i += 3) {
    const a = v(g.index[i]), f = v(g.index[i + 1]).sub(a).cross(v(g.index[i + 2]).sub(a));
    if (f.dot(n(g.index[i])) < 0) bad++;
  }
  let long = 0, bigIdx = 0; for (let i = 0; i < g.index.length; i += 3) { bigIdx = Math.max(bigIdx, g.index[i], g.index[i+1], g.index[i+2]); long = Math.max(long, v(g.index[i]).distanceTo(v(g.index[i + 1])), v(g.index[i]).distanceTo(v(g.index[i + 2]))); }
  if (s.place === 3) console.log('canine', bigIdx, long, [...g.positions].some(Number.isNaN), [...g.normals].some(Number.isNaN));
  total += g.positions.length / 3;
  if (s.side > 0) console.log(s.fdi, 'verts', g.positions.length / 3, 'tris', g.index.length / 3, 'crown', g.crownCount / 3, 'flipped', bad, 'mesial', s.mesial, 'neck', s.neck.toArray().map((q) => q.toFixed(2)).join(' '));
}
console.log('total', total, 'ms', (performance.now() - t0).toFixed(0));
console.log(archPoint('upper', 6.4), new Vector3(0, 0, 0).applyMatrix4(jawMatrix(1)));
