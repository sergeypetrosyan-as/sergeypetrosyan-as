/**
 * Poses are flat float arrays: 17 joints × 3 Euler angles, then hips offset (3) and body tilt (3).
 *
 * Conventions (model faces +Z, left side is +X):
 *  - spine/chest/neck/head: +x leans forward, +y turns to the left, +z tips toward the right shoulder
 *  - shoulders: -x raises the arm forward, +z lifts it out to the side (mirrored for the right arm)
 *  - elbows: -x bends · hips: -x swings the leg forward, +z spreads it · knees: +x bends
 *  - `pos`: hips offset in metres · `tilt`: [pitch (+ = face down), extra height, roll] of the whole body
 * Right-side joints mirror y and z automatically, so a symmetric pose uses identical numbers.
 */
export const JOINTS = ['hips', 'spine', 'chest', 'neck', 'head', 'shL', 'elL', 'haL', 'shR', 'elR', 'haR', 'hpL', 'knL', 'ftL', 'hpR', 'knR', 'ftR'] as const;
export type JointName = (typeof JOINTS)[number];
export type V3 = readonly [number, number, number];
export type PoseSpec = Partial<Record<JointName | 'pos' | 'tilt', V3>>;
export type Pose = Float32Array;

export const POSE_SIZE = JOINTS.length * 3 + 6;
export const POS_AT = JOINTS.length * 3;
export const TILT_AT = POS_AT + 3;
const INDEX = new Map<string, number>(JOINTS.map((j, i) => [j, i * 3]));
INDEX.set('pos', POS_AT); INDEX.set('tilt', TILT_AT);

/** Compiles a spec on top of `base` (or zero). */
export function pose(spec: PoseSpec, base?: Pose): Pose {
  const p = new Float32Array(POSE_SIZE);
  if (base) p.set(base);
  for (const [k, v] of Object.entries(spec)) {
    const at = INDEX.get(k)!;
    p[at] = v![0]; p[at + 1] = v![1]; p[at + 2] = v![2];
  }
  return p;
}

export function mix(out: Pose, a: Pose, b: Pose, t: number): Pose {
  for (let i = 0; i < POSE_SIZE; i++) out[i] = a[i]! + (b[i]! - a[i]!) * t;
  return out;
}

/** Adds `b * w` onto `out` (for additive layers such as breathing or walk cycles). */
export function addPose(out: Pose, b: Pose, w: number): Pose {
  for (let i = 0; i < POSE_SIZE; i++) out[i] = out[i]! + b[i]! * w;
  return out;
}

/** A clip is a list of [time, pose] keys with times in 0..1 (or frames; any monotonic unit). */
export type Clip = ReadonlyArray<readonly [number, Pose]>;

export function sample(out: Pose, clip: Clip, t: number): Pose {
  if (t <= clip[0]![0]) { out.set(clip[0]![1]); return out; }
  for (let i = 1; i < clip.length; i++) {
    const [t1, p1] = clip[i]!;
    if (t <= t1) {
      const [t0, p0] = clip[i - 1]!;
      const k = (t - t0) / Math.max(1e-6, t1 - t0);
      return mix(out, p0, p1, k * k * (3 - 2 * k));
    }
  }
  out.set(clip[clip.length - 1]![1]);
  return out;
}
