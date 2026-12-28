export interface NetMesh { pos: Float32Array; nor: Float32Array; idx: Uint32Array }

/**
 * Naive surface nets. `airNegative`: the field is negative in air and the mesh
 * faces into it; otherwise it is negative inside a body and faces outwards.
 */
export function surfaceNets(f: (x: number, y: number, z: number) => number, x0: number, y0: number, z0: number, nx: number, ny: number, nz: number, v: number, airNegative: boolean): NetMesh | null {
  const sx = nx + 2, sy = ny + 2, sz = nz + 2; // one extra cell so neighbours share vertices
  const g = new Float32Array(sx * sy * sz);
  let neg = false, posi = false, k = 0;
  for (let z = 0; z < sz; z++) for (let y = 0; y < sy; y++) for (let x = 0; x < sx; x++) {
    const d = f(x0 + x * v, y0 + y * v, z0 + z * v);
    g[k++] = d; if (d < 0) neg = true; else posi = true;
  }
  if (!neg || !posi) return null;
  const at = (x: number, y: number, z: number) => g[x + sx * (y + sy * z)]!;
  const cx = nx + 1, cy = ny + 1, cz = nz + 1;
  const vid = new Int32Array(cx * cy * cz).fill(-1);
  const P: number[] = [], Q: number[] = [], I: number[] = [];
  const s = airNegative ? -1 : 1, e = v * 0.45;
  for (let z = 0; z < cz; z++) for (let y = 0; y < cy; y++) for (let x = 0; x < cx; x++) {
    const c = [at(x, y, z), at(x + 1, y, z), at(x, y + 1, z), at(x + 1, y + 1, z), at(x, y, z + 1), at(x + 1, y, z + 1), at(x, y + 1, z + 1), at(x + 1, y + 1, z + 1)];
    let m = 0;
    for (let i = 0; i < 8; i++) if (c[i]! < 0) m |= 1 << i;
    if (m === 0 || m === 255) continue;
    let ax = 0, ay = 0, az = 0, n = 0;
    for (let a = 0; a < 3; a++) for (let i = 0; i < 8; i++) {
      if (i & (1 << a)) continue;
      const j = i | (1 << a), p = c[i]!, q = c[j]!;
      if (p < 0 === q < 0) continue;
      const t = p / (p - q);
      ax += (i & 1) + (a === 0 ? t : 0); ay += ((i >> 1) & 1) + (a === 1 ? t : 0); az += ((i >> 2) & 1) + (a === 2 ? t : 0); n++;
    }
    const px = x0 + (x + ax / n) * v, py = y0 + (y + ay / n) * v, pz = z0 + (z + az / n) * v;
    let gx = f(px + e, py, pz) - f(px - e, py, pz), gy = f(px, py + e, pz) - f(px, py - e, pz), gz = f(px, py, pz + e) - f(px, py, pz - e);
    const l = (Math.hypot(gx, gy, gz) || 1) * s; gx /= l; gy /= l; gz /= l;
    vid[x + cx * (y + cy * z)] = P.length / 3;
    P.push(px, py, pz); Q.push(gx, gy, gz);
  }
  const V = (x: number, y: number, z: number) => vid[x + cx * (y + cy * z)]!;
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) I.push(a, c, b, a, d, c); else I.push(a, b, c, a, c, d);
  };
  for (let z = 0; z < cz; z++) for (let y = 0; y < cy; y++) for (let x = 0; x < cx; x++) {
    const d = at(x, y, z) < 0;
    // Edges on the low faces belong to the neighbouring chunk.
    if (y > 0 && z > 0 && x < nx && d !== at(x + 1, y, z) < 0) quad(V(x, y - 1, z - 1), V(x, y, z - 1), V(x, y, z), V(x, y - 1, z), d !== airNegative ? false : true);
    if (x > 0 && z > 0 && y < ny && d !== at(x, y + 1, z) < 0) quad(V(x - 1, y, z - 1), V(x - 1, y, z), V(x, y, z), V(x, y, z - 1), d !== airNegative ? false : true);
    if (x > 0 && y > 0 && z < nz && d !== at(x, y, z + 1) < 0) quad(V(x - 1, y - 1, z), V(x, y - 1, z), V(x, y, z), V(x - 1, y, z), d !== airNegative ? false : true);
  }
  return { pos: new Float32Array(P), nor: new Float32Array(Q), idx: new Uint32Array(I) };
}
