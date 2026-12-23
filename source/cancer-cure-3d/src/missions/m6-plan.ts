// Mission 6, step "plan": a deliberately simple 2D dose model for the beam-planning puzzle.
// Pure maths, no rendering. All "dose" values are arbitrary units of a teaching model.
//
// Geometry (body cross-section in the XY plane, units = scene units):
//   body      ellipse, radii 4.6 × 3.2, centred on the origin
//   tumour    disc r 0.70 at (0.9, 0.2)   — the isocentre: every beam axis passes through it
//   organ at risk  disc r 0.45 at (-1.0, 0.2) — directly beside the tumour on the -X side
// A beam is a straight parallel band (flat to ±0.8 of its axis, fading to nothing at ±1.0) that
// crosses the whole body and loses a little strength with depth (exp(-0.05 × depth)).
// Gantry angle 0° = the source sits above the body (+Y); angles grow clockwise (90° = source at +X).
//
// Why a single beam cannot win: one beam at full intensity (30) gives the tumour about 26, below the
// target of 45. Why horizontal beams fail: they run through the organ at risk.
// KNOWN SOLUTIONS (checked numerically, see SUGGESTED_PLAN):
//   three beams at 0°, 150° and 210°, intensity 20 each → tumour ≈ 51, organ at risk 0
//   two beams at 0° and 180°, intensity 30 each        → tumour ≈ 51, organ at risk 0 (hotter entry paths)
// Any beam whose axis is within about ±38° of vertical misses the organ at risk completely.

export const PLAN = {
  bodyRx: 4.6, bodyRy: 3.2,
  tumour: { x: 0.9, y: 0.2, r: 0.7 },
  /** Target volume = tumour + margin (only drawn; the tumour cells themselves are scored). */
  margin: 0.2,
  oar: { x: -1.0, y: 0.2, r: 0.45 },
  flat: 0.8, edge: 1.0, mu: 0.05,
  target: 45, oarLimit: 12, maxIntensity: 30, pathFrom: 2.2, pathWarn: 40,
} as const;

export interface BeamSetting { /** Gantry angle in degrees, 0 = from above, clockwise. */ angle: number; /** 0 = off … PLAN.maxIntensity. */ intensity: number }

export const SUGGESTED_PLAN: readonly BeamSetting[] = [{ angle: 0, intensity: 20 }, { angle: 150, intensity: 20 }, { angle: 210, intensity: 20 }];

export const Tissue = { Healthy: 0, Tumour: 1, Oar: 2 } as const;

export interface PlanGrid { n: number; x: Float32Array; y: Float32Array; kind: Uint8Array; dose: Float32Array }

/** Hexagonal grid of sample "cells" filling the body ellipse. */
export function buildGrid(spacing: number): PlanGrid {
  const xs: number[] = [], ys: number[] = [], ks: number[] = [];
  const rowH = spacing * 0.866;
  let row = 0;
  for (let y = -PLAN.bodyRy; y <= PLAN.bodyRy; y += rowH, row++) {
    const off = row % 2 ? spacing * 0.5 : 0;
    for (let x = -PLAN.bodyRx + off; x <= PLAN.bodyRx; x += spacing) {
      const e = (x * x) / (PLAN.bodyRx * PLAN.bodyRx) + (y * y) / (PLAN.bodyRy * PLAN.bodyRy);
      if (e > 0.97) continue;
      const t = Math.hypot(x - PLAN.tumour.x, y - PLAN.tumour.y) <= PLAN.tumour.r;
      const o = Math.hypot(x - PLAN.oar.x, y - PLAN.oar.y) <= PLAN.oar.r;
      xs.push(x); ys.push(y); ks.push(t ? Tissue.Tumour : o ? Tissue.Oar : Tissue.Healthy);
    }
  }
  return { n: xs.length, x: Float32Array.from(xs), y: Float32Array.from(ys), kind: Uint8Array.from(ks), dose: new Float32Array(xs.length) };
}

/** Unit vector from the isocentre toward the source of a beam. */
export function sourceDir(angleDeg: number): { x: number; y: number } {
  const a = (angleDeg * Math.PI) / 180;
  return { x: Math.sin(a), y: Math.cos(a) };
}

/** Dose one beam leaves at a point. */
export function beamDose(px: number, py: number, b: BeamSetting): number {
  if (b.intensity <= 0) return 0;
  const s = sourceDir(b.angle);
  const rx = px - PLAN.tumour.x, ry = py - PLAN.tumour.y;
  const perp = Math.abs(rx * s.y - ry * s.x);
  if (perp >= PLAN.edge) return 0;
  const k = perp <= PLAN.flat ? 1 : 1 - (perp - PLAN.flat) / (PLAN.edge - PLAN.flat);
  // Depth = distance from the point back toward the source until the ray leaves the body ellipse.
  const ax = PLAN.bodyRx, ay = PLAN.bodyRy;
  const A = (s.x * s.x) / (ax * ax) + (s.y * s.y) / (ay * ay);
  const B = 2 * ((px * s.x) / (ax * ax) + (py * s.y) / (ay * ay));
  const C = (px * px) / (ax * ax) + (py * py) / (ay * ay) - 1;
  const disc = Math.max(0, B * B - 4 * A * C);
  const depth = Math.max(0, (-B + Math.sqrt(disc)) / (2 * A));
  return b.intensity * k * k * (3 - 2 * k) * Math.exp(-PLAN.mu * depth);
}

export interface PlanScore { tumour: number; oar: number; healthyPeak: number; healthyMean: number; ok: boolean }

/** Fills grid.dose and returns the three headline numbers: mean tumour dose, peak organ-at-risk dose, peak dose on a healthy entry/exit path. */
export function evaluatePlan(grid: PlanGrid, beams: readonly BeamSetting[]): PlanScore {
  let tSum = 0, tN = 0, oMax = 0, hMax = 0, hSum = 0, hN = 0;
  for (let i = 0; i < grid.n; i++) {
    let d = 0;
    for (const b of beams) d += beamDose(grid.x[i]!, grid.y[i]!, b);
    grid.dose[i] = d;
    const k = grid.kind[i]!;
    if (k === Tissue.Tumour) { tSum += d; tN++; }
    else if (k === Tissue.Oar) { if (d > oMax) oMax = d; }
    else {
      // Peak is taken away from the target, where beams no longer overlap: it shows how hot a single path through healthy tissue is.
      if (d > hMax && Math.hypot(grid.x[i]! - PLAN.tumour.x, grid.y[i]! - PLAN.tumour.y) > PLAN.pathFrom) hMax = d;
      hSum += d; hN++;
    }
  }
  const tumour = tN ? tSum / tN : 0;
  return { tumour, oar: oMax, healthyPeak: hMax, healthyMean: hN ? hSum / hN : 0, ok: tumour >= PLAN.target && oMax <= PLAN.oarLimit };
}
