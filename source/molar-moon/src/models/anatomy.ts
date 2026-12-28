import { Matrix4, Quaternion, Vector3 } from 'three';
import { clamp, lerp } from '../core/math';

/*
 * Units: 1 = 1 cm. Mouth space: origin between the closed upper incisor edges,
 * +X the patient's left, +Y towards the crown of the head, +Z out of the mouth.
 */

export type ArchName = 'upper' | 'lower';
export type ToothKind = 'incisor' | 'canine' | 'premolar' | 'molar';

export interface ToothSpec {
  kind: ToothKind;
  /** Mesiodistal width, buccolingual depth, crown height, root length. */
  w: number;
  d: number;
  h: number;
  r: number;
}

const s = (kind: ToothKind, w: number, d: number, h: number, r: number): ToothSpec => ({ kind, w, d, h, r });

/** Average adult crown and root dimensions, midline to wisdom tooth. */
export const SPECS: Record<ArchName, ToothSpec[]> = {
  upper: [
    s('incisor', 0.86, 0.72, 1.05, 1.3), s('incisor', 0.67, 0.62, 0.94, 1.3), s('canine', 0.78, 0.82, 1.06, 1.7),
    s('premolar', 0.72, 0.92, 0.86, 1.4), s('premolar', 0.7, 0.92, 0.82, 1.4),
    s('molar', 1.03, 1.12, 0.78, 1.25), s('molar', 0.97, 1.1, 0.74, 1.15), s('molar', 0.86, 1.0, 0.68, 1.0),
  ],
  lower: [
    s('incisor', 0.55, 0.62, 0.92, 1.2), s('incisor', 0.61, 0.64, 0.96, 1.3), s('canine', 0.7, 0.78, 1.1, 1.6),
    s('premolar', 0.71, 0.79, 0.88, 1.4), s('premolar', 0.73, 0.84, 0.82, 1.4),
    s('molar', 1.12, 1.06, 0.8, 1.35), s('molar', 1.06, 1.04, 0.75, 1.25), s('molar', 1.0, 0.98, 0.7, 1.05),
  ],
};

export interface ToothSlot {
  /** Two-digit FDI number, e.g. 26. */
  fdi: number;
  arch: ArchName;
  /** +1 on the patient's left. */
  side: 1 | -1;
  /** 1 (central incisor) … 8 (wisdom tooth). */
  place: number;
  spec: ToothSpec;
  /** Tooth space → mouth space (jaw closed). */
  matrix: Matrix4;
  /** Neck of the tooth in mouth space. */
  neck: Vector3;
  /** Outward (cheek side) direction. */
  out: Vector3;
  /** +1 when local +X points to the midline. */
  mesial: 1 | -1;
  /** Arc length from the midline, signed by side. */
  arc: number;
}

const CURVE: Record<ArchName, { a: number; b: number }> = { upper: { a: 2.75, b: 4.3 }, lower: { a: 2.55, b: 4.05 } };

/** Position on the half arch at a given distance from the midline. */
export function archPoint(arch: ArchName, dist: number): { x: number; z: number; tx: number; tz: number } {
  const { a, b } = CURVE[arch];
  const sgn = dist < 0 ? -1 : 1;
  let left = Math.abs(dist);
  let x = 0, z = 0, t = 0;
  const dt = 0.01;
  let tx = 1, tz = 0;
  while (left > 0) {
    if (t < Math.PI * 0.47) {
      const nx = a * Math.sin(t + dt), nz = b * Math.cos(t + dt) - b;
      const l = Math.hypot(nx - x, nz - z);
      tx = (nx - x) / l; tz = (nz - z) / l;
      const f = Math.min(1, left / l);
      x += (nx - x) * f; z += (nz - z) * f;
      left -= l;
      t += dt;
    } else {
      x += tx * left; z += tz * left;
      left = 0;
    }
  }
  return { x: x * sgn, z, tx: tx * sgn, tz };
}

function buildSlots(): ToothSlot[] {
  const slots: ToothSlot[] = [];
  for (const arch of ['upper', 'lower'] as const) {
    for (const side of [-1, 1] as const) {
      let run = 0.005;
      SPECS[arch].forEach((spec, i) => {
        const mid = run + spec.w / 2;
        run += spec.w * 0.985;
        const p = archPoint(arch, mid * side);
        const out = new Vector3(-p.tz * side, 0, Math.abs(p.tx)).normalize();
        const up = arch === 'upper' ? -1 : 1;
        // Incisors lean towards the lips, molars slightly towards the cheek (upper) or tongue (lower).
        const lean = i < 3 ? lerp(0.2, 0.1, i / 2) : arch === 'upper' ? 0.07 : -0.1;
        const y = new Vector3(0, up, 0).addScaledVector(out, lean).normalize();
        const z = out.clone().addScaledVector(y, -out.dot(y)).normalize();
        const x = new Vector3().crossVectors(y, z);
        const neck = new Vector3(p.x, -up * spec.h * 0.98, p.z).addScaledVector(out, -lean * spec.h * 0.6);
        const matrix = new Matrix4().makeBasis(x, y, z).setPosition(neck);
        const quadrant = arch === 'upper' ? (side < 0 ? 1 : 2) : side > 0 ? 3 : 4;
        slots.push({
          fdi: quadrant * 10 + i + 1, arch, side, place: i + 1, spec, matrix, neck, out,
          mesial: x.x * p.tx + x.z * p.tz > 0 ? -1 : 1, arc: mid * side,
        });
      });
    }
  }
  return slots;
}

export const SLOTS: readonly ToothSlot[] = buildSlots();
export const slotOf = (fdi: number): ToothSlot => {
  const found = SLOTS.find((q) => q.fdi === fdi);
  if (!found) throw new Error(`No tooth ${fdi}`);
  return found;
};

/** The hinge of the jaw in mouth space, and how the jaw travels as it opens. */
const HINGE = new Vector3(0, 4.4, -8);
export const JAW_ANGLE = 0.5;

export function jawMatrix(open: number, target = new Matrix4()): Matrix4 {
  const o = clamp(open, 0, 1.2);
  const q = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), JAW_ANGLE * o);
  const slide = new Vector3(0, -0.7 * o, 1.35 * o);
  const p = HINGE.clone().add(slide).sub(HINGE.clone().applyQuaternion(q));
  return target.compose(p, q, new Vector3(1, 1, 1));
}
