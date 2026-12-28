import type { Sdf } from './sdf';

export interface Mesh {
  positions: Float32Array;
  normals: Float32Array;
  index: Uint32Array;
}

export interface Bounds {
  min: readonly [number, number, number];
  max: readonly [number, number, number];
}

/**
 * Naive surface nets. Produces an even, quad-based triangulation of a distance field, which is
 * what the treatment tools need: vertices are spread uniformly, so painting and carving look the
 * same everywhere on a tooth.
 */
export function meshField(field: Sdf, bounds: Bounds, cell: number): Mesh {
  const [x0, y0, z0] = bounds.min;
  const nx = Math.ceil((bounds.max[0] - x0) / cell) + 1;
  const ny = Math.ceil((bounds.max[1] - y0) / cell) + 1;
  const nz = Math.ceil((bounds.max[2] - z0) / cell) + 1;
  const sx = 1, sy = nx, sz = nx * ny;

  const v = new Float32Array(nx * ny * nz);
  for (let k = 0, i = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let n = 0; n < nx; n++, i++) v[i] = field(x0 + n * cell, y0 + j * cell, z0 + k * cell);
    }
  }

  const ids = new Int32Array(nx * ny * nz).fill(-1);
  const pos: number[] = [];
  const corner = [0, sx, sy, sx + sy, sz, sx + sz, sy + sz, sx + sy + sz];
  const edges = [0, 1, 0, 2, 0, 4, 1, 3, 1, 5, 2, 3, 2, 6, 3, 7, 4, 5, 4, 6, 5, 7, 6, 7];

  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let n = 0; n < nx - 1; n++) {
        const c = n + j * sy + k * sz;
        let mask = 0;
        for (let q = 0; q < 8; q++) if ((v[c + corner[q]!] as number) < 0) mask |= 1 << q;
        if (mask === 0 || mask === 255) continue;
        let px = 0, py = 0, pz = 0, count = 0;
        for (let e = 0; e < 24; e += 2) {
          const a = edges[e]!, b = edges[e + 1]!;
          if (((mask >> a) & 1) === ((mask >> b) & 1)) continue;
          const va = v[c + corner[a]!]!, vb = v[c + corner[b]!]!;
          const t = va / (va - vb);
          px += (a & 1) + ((b & 1) - (a & 1)) * t;
          py += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
          pz += ((a >> 2) & 1) + (((b >> 2) & 1) - ((a >> 2) & 1)) * t;
          count++;
        }
        ids[c] = pos.length / 3;
        pos.push(x0 + (n + px / count) * cell, y0 + (j + py / count) * cell, z0 + (k + pz / count) * cell);
      }
    }
  }

  const idx: number[] = [];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (!flip) idx.push(a, c, b, a, d, c);
    else idx.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let n = 1; n < nx - 1; n++) {
        const c = n + j * sy + k * sz;
        const inside = v[c]! < 0;
        if (inside !== v[c + sx]! < 0) quad(ids[c]!, ids[c - sy]!, ids[c - sy - sz]!, ids[c - sz]!, inside);
        if (inside !== v[c + sy]! < 0) quad(ids[c]!, ids[c - sz]!, ids[c - sz - sx]!, ids[c - sx]!, inside);
        if (inside !== v[c + sz]! < 0) quad(ids[c]!, ids[c - sx]!, ids[c - sx - sy]!, ids[c - sy]!, inside);
      }
    }
  }

  const positions = new Float32Array(pos);
  const normals = new Float32Array(pos.length);
  const h = cell * 0.5;
  for (let i = 0; i < pos.length; i += 3) {
    const x = pos[i]!, y = pos[i + 1]!, z = pos[i + 2]!;
    const gx = field(x + h, y, z) - field(x - h, y, z);
    const gy = field(x, y + h, z) - field(x, y - h, z);
    const gz = field(x, y, z + h) - field(x, y, z - h);
    const l = Math.hypot(gx, gy, gz) || 1;
    normals[i] = gx / l;
    normals[i + 1] = gy / l;
    normals[i + 2] = gz / l;
  }
  return { positions, normals, index: new Uint32Array(idx) };
}
