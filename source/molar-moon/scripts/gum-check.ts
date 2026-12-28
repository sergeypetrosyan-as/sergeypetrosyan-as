import { Gums } from '../src/models/gums';
for (const a of ['upper', 'lower'] as const) {
  const g = new Gums(a, new Set()); const p = g.mesh.geometry.attributes.position, ix = g.mesh.geometry.index!.array;
  let bad = 0, long = 0;
  for (let i = 0; i < ix.length; i += 3) for (let k = 0; k < 3; k++) { const q = ix[i + k], r = ix[i + (k + 1) % 3]; if (q >= p.count) bad++; else { const d = Math.hypot(p.getX(q) - p.getX(r), p.getY(q) - p.getY(r), p.getZ(q) - p.getZ(r)); if (d > long) long = d; } }
  console.log(a, p.count, ix.length / 3, bad, long);
}
