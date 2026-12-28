import type { Bounds, Field } from './sdf';
import { cull, field, fieldRough } from './sdf';
import { FIELD, LIGHTS } from './layout';
import { surfaceNets } from './nets';

const VOX = 0.25, N = 32;

/** Direct light with traced shadows, a cheap bounce, and occlusion from the field. */
function bake(pos: Float32Array, nor: Float32Array, b: Bounds, wrap: number): Uint8Array {
  const n = pos.length / 3, out = new Uint8Array(n * 4);
  const f: Field = cull(FIELD, b, 1.5);
  const lights = LIGHTS.filter((l) => l.p[0] + l.r > b.x0 && l.p[0] - l.r < b.x1 && l.p[1] + l.r > b.y0 && l.p[1] - l.r < b.y1 && l.p[2] + l.r > b.z0 && l.p[2] - l.r < b.z1);
  const lf = lights.map((l) => cull(FIELD, {
    x0: Math.min(b.x0, l.p[0]), x1: Math.max(b.x1, l.p[0]), y0: Math.min(b.y0, l.p[1]), y1: Math.max(b.y1, l.p[1]),
    z0: Math.min(b.z0, l.p[2]), z1: Math.max(b.z1, l.p[2]) }, 0.5));
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3]!, y = pos[i * 3 + 1]!, z = pos[i * 3 + 2]!, nx = nor[i * 3]!, ny = nor[i * 3 + 1]!, nz = nor[i * 3 + 2]!;
    let occ = 0, w = 1;
    for (let k = 1; k <= 5; k++) {
      const h = 0.09 * k * k * 0.6 + 0.08;
      const d = -field(f, x + nx * h, y + ny * h, z + nz * h);
      occ += Math.max(0, h - Math.max(d, 0)) * w; w *= 0.72;
    }
    const ao = Math.max(0, Math.min(1, 1 - occ * 0.75));
    let r = 0, g = 0, bl = 0;
    for (let q = 0; q < lights.length; q++) {
      const l = lights[q]!;
      const dx = l.p[0] - x, dy = l.p[1] - y, dz = l.p[2] - z, d = Math.hypot(dx, dy, dz);
      if (d > l.r) continue;
      const fall = Math.pow(1 - (d / l.r) ** 2, 2) / (d * d * 0.55 + 0.5) * l.i;
      const nl = (nx * dx + ny * dy + nz * dz) / (d + 1e-4);
      const lam = Math.max(0, (nl + wrap) / (1 + wrap));
      let sh = 0;
      if (lam > 0 && fall > 0.004) {
        sh = 1;
        let t = 0.22;
        const ox = x + nx * 0.12, oy = y + ny * 0.12, oz = z + nz * 0.12, ff = lf[q]!;
        for (let s = 0; s < 26 && t < d - 0.35; s++) {
          const h = -field(ff, ox + (dx * t) / d, oy + (dy * t) / d, oz + (dz * t) / d);
          if (h < 0.004) { sh = 0; break; }
          sh = Math.min(sh, (9 * h) / t);
          t += Math.max(h * 0.85, 0.08);
        }
        sh = Math.min(1, sh);
      }
      const e = fall * (lam * sh + 0.07 * ao);
      r += e * l.c[0]; g += e * l.c[1]; bl += e * l.c[2];
    }
    out[i * 4] = Math.min(255, Math.sqrt(r / 4) * 255);
    out[i * 4 + 1] = Math.min(255, Math.sqrt(g / 4) * 255);
    out[i * 4 + 2] = Math.min(255, Math.sqrt(bl / 4) * 255);
    out[i * 4 + 3] = ao * 255;
  }
  return out;
}

export type Job =
  | { kind: 'chunk'; id: number; x: number; y: number; z: number }
  | { kind: 'bake'; id: number; pos: Float32Array; nor: Float32Array };

self.onmessage = (e: MessageEvent<Job>) => {
  const j = e.data;
  if (j.kind === 'chunk') {
    const S = N * VOX, x0 = j.x * S, y0 = j.y * S, z0 = j.z * S;
    const b: Bounds = { x0, y0, z0, x1: x0 + S + VOX, y1: y0 + S + VOX, z1: z0 + S + VOX };
    const f = cull(FIELD, b, 1.2);
    if (!f.airs.length) { self.postMessage({ id: j.id }); return; }
    const m = surfaceNets((x, y, z) => fieldRough(f, x, y, z), x0, y0, z0, N, N, N, VOX, true);
    if (!m) { self.postMessage({ id: j.id }); return; }
    const bk = bake(m.pos, m.nor, b, 0.25);
    self.postMessage({ id: j.id, pos: m.pos, nor: m.nor, idx: m.idx, bake: bk }, { transfer: [m.pos.buffer, m.nor.buffer, m.idx.buffer, bk.buffer] });
  } else {
    // Props can span a whole zone; bake in local runs so culling stays tight.
    const n = j.pos.length / 3, out = new Uint8Array(n * 4), RUN = 384;
    for (let s = 0; s < n; s += RUN) {
      const e2 = Math.min(n, s + RUN), p = j.pos.subarray(s * 3, e2 * 3), q = j.nor.subarray(s * 3, e2 * 3);
      const b: Bounds = { x0: 1e9, y0: 1e9, z0: 1e9, x1: -1e9, y1: -1e9, z1: -1e9 };
      for (let i = 0; i < p.length; i += 3) {
        b.x0 = Math.min(b.x0, p[i]!); b.x1 = Math.max(b.x1, p[i]!);
        b.y0 = Math.min(b.y0, p[i + 1]!); b.y1 = Math.max(b.y1, p[i + 1]!);
        b.z0 = Math.min(b.z0, p[i + 2]!); b.z1 = Math.max(b.z1, p[i + 2]!);
      }
      out.set(bake(p, q, b, 0.15), s * 4);
    }
    self.postMessage({ id: j.id, bake: out }, { transfer: [out.buffer] });
  }
};
