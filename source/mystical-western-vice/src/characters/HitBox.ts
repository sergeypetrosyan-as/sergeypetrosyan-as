/**
 * Ray vs a standing humanoid: a head sphere and an axis-aligned body box, in
 * world space. Returns the distance to the nearest hit or -1; `out.head`
 * reports whether the head was struck first.
 *
 * @param scale  rig scale relative to the standard 1.8 m character
 * @param radius body half-width
 */
export function rayHitHumanoid(
  px: number, py: number, pz: number, scale: number, radius: number,
  ox: number, oy: number, oz: number, dx: number, dy: number, dz: number,
  maxDist: number, out: { head: boolean },
): number {
  const headY = py + 1.69 * scale;
  const headR = 0.24 * scale;
  let best = -1;
  const hx = ox - px, hy = oy - headY, hz = oz - pz;
  const b = hx * dx + hy * dy + hz * dz;
  const c = hx * hx + hy * hy + hz * hz - headR * headR;
  const disc = b * b - c;
  if (disc >= 0) {
    const t = -b - Math.sqrt(disc);
    if (t > 0 && t < maxDist) { best = t; out.head = true; }
  }
  let tmin = 0, tmax = best >= 0 ? best : maxDist;
  // X, Y, Z slabs of the body box.
  for (let axis = 0; axis < 3; axis++) {
    const o = axis === 0 ? ox : axis === 1 ? oy : oz;
    const d = axis === 0 ? dx : axis === 1 ? dy : dz;
    const lo = axis === 0 ? px - radius : axis === 1 ? py : pz - radius;
    const hi = axis === 0 ? px + radius : axis === 1 ? headY - headR * 0.8 : pz + radius;
    if (Math.abs(d) < 1e-9) {
      if (o < lo || o > hi) return best;
    } else {
      let t1 = (lo - o) / d, t2 = (hi - o) / d;
      if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return best;
    }
  }
  if (tmin > 0 && (best < 0 || tmin < best)) { out.head = false; return tmin; }
  return best;
}
