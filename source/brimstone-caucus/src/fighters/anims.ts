import { pose } from './pose.ts';
import type { Pose, PoseSpec } from './pose.ts';
import type { FighterId } from './types.ts';

export type StanceId = 'boxer' | 'blade' | 'caster';
export type StrikeAnim =
  | 'jab' | 'cross' | 'hook' | 'uppercut' | 'overhead' | 'slash' | 'backslash' | 'thrust' | 'kick' | 'sidekick'
  | 'charge' | 'slam' | 'cast' | 'castUp' | 'grab' | 'shove' | 'snap' | 'pull';

const GUARD: PoseSpec = {
  hips: [0, -0.5, 0], pos: [0, -0.07, 0], spine: [0.08, 0.12, 0], chest: [0.06, 0.14, 0], neck: [0, 0.12, 0], head: [-0.04, 0.14, 0],
  hpL: [-0.42, 0.45, 0.1], knL: [0.5, 0, 0], ftL: [-0.1, 0, 0], hpR: [0.22, 0.3, 0.14], knR: [0.55, 0, 0], ftR: [-0.5, 0, 0],
  shL: [-0.75, 0, 0.2], elL: [-1.75, 0, 0], shR: [-0.35, 0, 0.25], elR: [-2.1, 0, 0],
};

export const STANCES: Record<StanceId, PoseSpec> = {
  boxer: GUARD,
  blade: { ...GUARD, shR: [-0.55, 0, 0.3], elR: [-1.25, 0, 0], haR: [0.7, 0, 0], shL: [-0.5, 0, 0.3], elL: [-1.5, 0, 0], pos: [0, -0.09, 0] },
  caster: { ...GUARD, hips: [0, -0.3, 0], pos: [0, -0.03, 0], head: [-0.06, 0.02, 0], chest: [0, 0.1, 0], spine: [0.02, 0.06, 0],
    hpL: [-0.25, 0.3, 0.08], knL: [0.28, 0, 0], hpR: [0.14, 0.25, 0.1], knR: [0.3, 0, 0], ftR: [-0.3, 0, 0],
    shL: [-0.55, 0, 0.35], elL: [-1.2, 0, 0], shR: [-0.7, 0, 0.3], elR: [-1.1, 0, 0], haR: [0.5, 0, 0] },
};

/** Wind-up and impact poses, written as overrides on the fighter's own stance. */
export const STRIKES: Record<StrikeAnim, { w: PoseSpec; s: PoseSpec }> = {
  jab: { w: { shL: [-0.6, 0, 0.25], elL: [-2.0, 0, 0], chest: [0.06, 0.2, 0] },
    s: { shL: [-1.5, 0, 0.05], elL: [-0.08, 0, 0], chest: [0.1, -0.2, 0], pos: [0, -0.09, 0.07] } },
  cross: { w: { shR: [-0.2, 0, 0.35], elR: [-2.2, 0, 0], chest: [0.05, -0.1, 0] },
    s: { shR: [-1.5, 0, 0], elR: [-0.05, 0, 0], chest: [0.12, 0.6, 0], spine: [0.1, 0.3, 0], hips: [0, -0.2, 0], head: [-0.04, -0.3, 0], pos: [0, -0.1, 0.12], knR: [0.3, 0, 0], shL: [-0.3, 0, 0.2], elL: [-2.1, 0, 0] } },
  hook: { w: { shL: [-0.9, 0, 0.9], elL: [-1.6, 0, 0], chest: [0.05, 0.45, 0] },
    s: { shL: [-1.45, 0, -0.35], elL: [-1.5, 0, 0], chest: [0.1, -0.5, 0], hips: [0, -0.8, 0], head: [-0.04, 0.5, 0] } },
  uppercut: { w: { pos: [0, -0.24, 0], shR: [0.3, 0, 0.15], elR: [-1.2, 0, 0], chest: [0.3, -0.2, 0], knL: [0.9, 0, 0], hpL: [-0.7, 0.45, 0.1] },
    s: { pos: [0, 0.05, 0.1], shR: [-2.55, 0, 0.1], elR: [-0.7, 0, 0], haR: [0.9, 0, 0], chest: [-0.15, 0.5, 0], head: [-0.25, -0.2, 0], hpR: [0.35, 0.3, 0.14], knR: [0.2, 0, 0], knL: [0.2, 0, 0] } },
  overhead: { w: { shR: [-2.9, 0, 0.2], elR: [-0.9, 0, 0], haR: [0.3, 0, 0], chest: [-0.15, 0.2, 0], pos: [0, -0.02, 0] },
    s: { shR: [-0.95, 0, -0.1], elR: [-0.3, 0, 0], haR: [1.0, 0, 0], chest: [0.42, 0.4, 0], spine: [0.2, 0.1, 0], pos: [0, -0.16, 0.12], head: [-0.2, -0.1, 0] } },
  slash: { w: { shR: [-1.3, 0, 1.1], elR: [-0.6, 0, 0], haR: [1.2, 0, 0], chest: [0.05, -0.55, 0] },
    s: { shR: [-1.4, 0, -0.7], elR: [-0.3, 0, 0], haR: [1.3, 0, 0], chest: [0.12, 0.8, 0], hips: [0, -0.1, 0], head: [-0.04, -0.4, 0], pos: [0, -0.1, 0.08] } },
  backslash: { w: { shR: [-1.5, 0, -0.9], elR: [-1.2, 0, 0], haR: [1.2, 0, 0], chest: [0.1, 0.8, 0] },
    s: { shR: [-1.35, 0, 1.0], elR: [-0.15, 0, 0], haR: [1.3, 0, 0], chest: [0.05, -0.5, 0], hips: [0, -0.8, 0], head: [-0.04, 0.6, 0] } },
  thrust: { w: { shR: [-0.1, 0, 0.3], elR: [-1.9, 0, 0], haR: [1.5, 0, 0], chest: [0.05, -0.3, 0], pos: [0, -0.1, -0.06] },
    s: { shR: [-1.5, 0, 0], elR: [-0.02, 0, 0], haR: [1.5, 0, 0], chest: [0.2, 0.65, 0], hips: [0, -0.15, 0], head: [-0.1, -0.35, 0], pos: [0, -0.2, 0.22], hpL: [-0.95, 0.45, 0.1], knL: [1.0, 0, 0], hpR: [0.55, 0.3, 0.14], knR: [0.15, 0, 0], shL: [0.5, 0, 0.5], elL: [-0.3, 0, 0] } },
  kick: { w: { hpR: [-1.2, 0, 0.05], knR: [1.6, 0, 0], chest: [-0.1, 0.14, 0] },
    s: { hpR: [-1.55, 0, 0], knR: [0.05, 0, 0], ftR: [0.25, 0, 0], chest: [-0.3, 0.2, 0], spine: [-0.15, 0.12, 0], shL: [-0.3, 0, 0.5], shR: [0.2, 0, 0.5], pos: [0, 0, 0.05] } },
  sidekick: { w: { hips: [0, -0.95, 0], hpR: [-0.5, 0, 0.8], knR: [1.5, 0, 0], head: [-0.04, 0.5, 0] },
    s: { hips: [0, 1.3, 0], hpR: [-0.25, 0, 1.4], knR: [0.08, 0, 0], chest: [0, -0.5, 0.4], spine: [0, 0.12, 0.25], head: [0, -0.75, -0.3], hpL: [-0.1, -0.4, 0.1], knL: [0.25, 0, 0], shL: [-0.5, 0, 0.6], shR: [-0.2, 0, 0.9] } },
  charge: { w: { pos: [0, -0.16, -0.1], chest: [0.3, -0.1, 0] },
    s: { pos: [0, -0.13, 0.22], chest: [0.55, -0.6, 0], spine: [0.3, -0.2, 0], shL: [0.2, 0, 0.1], elL: [-2.2, 0, 0], head: [0, 0.75, 0], hpL: [-0.8, 0.45, 0.1], knL: [0.9, 0, 0] } },
  slam: { w: { shL: [-2.8, 0, 0.3], elL: [-0.5, 0, 0], shR: [-2.8, 0, 0.3], elR: [-0.5, 0, 0], chest: [-0.25, 0.3, 0], pos: [0, 0.03, 0], haR: [0.2, 0, 0] },
    s: { shL: [-0.7, 0, 0.1], elL: [-0.2, 0, 0], shR: [-0.7, 0, 0.1], elR: [-0.2, 0, 0], haR: [0.9, 0, 0], chest: [0.75, 0.5, 0], spine: [0.4, 0, 0], pos: [0, -0.36, 0.1], hpL: [-1.0, 0.45, 0.1], knL: [1.3, 0, 0], hpR: [0.3, 0.3, 0.14], knR: [1.1, 0, 0], head: [-0.4, 0, 0] } },
  cast: { w: { shR: [-0.4, 0, 0.5], elR: [-2.2, 0, 0], chest: [0, -0.3, 0] },
    s: { shR: [-1.55, 0, 0.05], elR: [-0.1, 0, 0], haR: [0.4, 0, 0], chest: [0.1, 0.55, 0], head: [-0.04, -0.3, 0], shL: [0.3, 0, 0.4], elL: [-0.4, 0, 0], pos: [0, -0.08, 0.06] } },
  castUp: { w: { shL: [-0.3, 0, 0.3], elL: [-1.4, 0, 0], shR: [-0.3, 0, 0.3], elR: [-1.4, 0, 0], chest: [0.3, 0.3, 0], pos: [0, -0.15, 0] },
    s: { shL: [-2.9, 0, 0.5], elL: [-0.3, 0, 0], shR: [-2.9, 0, 0.5], elR: [-0.3, 0, 0], chest: [-0.2, 0.4, 0], head: [-0.35, 0, 0], pos: [0, 0.02, 0] } },
  grab: { w: { shL: [-0.9, 0, 0.6], elL: [-1.0, 0, 0], shR: [-0.9, 0, 0.6], elR: [-1.0, 0, 0] },
    s: { shL: [-1.45, 0, -0.05], elL: [-0.5, 0, 0], shR: [-1.45, 0, -0.05], elR: [-0.5, 0, 0], chest: [0.25, 0.4, 0], pos: [0, -0.1, 0.15] } },
  shove: { w: { shL: [-1.2, 0, 0.2], elL: [-2.0, 0, 0], shR: [-1.2, 0, 0.2], elR: [-2.0, 0, 0], chest: [-0.1, 0.4, 0], pos: [0, -0.1, -0.05] },
    s: { shL: [-1.5, 0, 0.05], elL: [-0.05, 0, 0], shR: [-1.5, 0, 0.05], elR: [-0.05, 0, 0], chest: [0.3, 0.4, 0], pos: [0, -0.12, 0.2] } },
  snap: { w: { shR: [-1.0, 0, 0.3], elR: [-1.9, 0, 0], chest: [0, 0.3, 0], hips: [0, -0.2, 0] },
    s: { shR: [-1.5, 0, 0.35], elR: [-1.0, 0, 0], chest: [-0.05, 0.3, 0], hips: [0, -0.2, 0], head: [0.1, -0.2, 0] } },
  pull: { w: { shL: [-1.5, 0, 0.3], elL: [-0.2, 0, 0], shR: [-1.5, 0, 0.3], elR: [-0.2, 0, 0], chest: [0.2, 0.4, 0] },
    s: { shL: [-0.7, 0, 0.5], elL: [-2.1, 0, 0], shR: [-0.7, 0, 0.5], elR: [-2.1, 0, 0], chest: [-0.2, 0.4, 0], pos: [0, -0.1, -0.1] } },
};

const UPRIGHT: PoseSpec = { hpL: [0, 0.15, 0.05], hpR: [0, 0.15, 0.05], shL: [0.05, 0, 0.1], elL: [-0.15, 0, 0], shR: [0.05, 0, 0.1], elR: [-0.15, 0, 0] };

/** Reactions and shared states. `full` poses replace the stance entirely. */
export const REACT = {
  block: { shL: [-1.25, 0, -0.25], elL: [-2.15, 0, 0], shR: [-1.2, 0, -0.25], elR: [-2.2, 0, 0], haR: [0.2, 0, 0], chest: [0.18, 0.3, 0], pos: [0, -0.13, -0.03], head: [0.12, 0.14, 0] },
  hitHigh: { chest: [-0.4, 0.3, 0], spine: [-0.2, 0.12, 0], head: [-0.5, 0.3, 0.2], shL: [-0.2, 0, 0.6], elL: [-0.8, 0, 0], shR: [0.1, 0, 0.6], elR: [-0.9, 0, 0], pos: [0, -0.05, -0.1] },
  hitMid: { chest: [0.6, 0.2, 0], spine: [0.45, 0.12, 0], head: [0.3, 0.1, 0], shL: [-0.5, 0, 0.2], elL: [-1.6, 0, 0], shR: [-0.4, 0, 0.2], elR: [-1.7, 0, 0], pos: [0, -0.17, -0.12], knL: [0.8, 0, 0], knR: [0.8, 0, 0] },
  stunned: { chest: [-0.2, 0.5, 0], shL: [0.3, 0, 0.9], elL: [-0.4, 0, 0], shR: [0.2, 0, 1.0], elR: [-0.5, 0, 0], head: [-0.3, 0, 0.2], pos: [0, -0.05, -0.05] },
  dazed: { hips: [0, -0.2, 0], chest: [0.25, 0.3, 0.1], spine: [0.15, 0, 0], head: [0.45, 0.1, 0.25], shL: [0.05, 0, 0.12], elL: [-0.2, 0, 0], shR: [0.05, 0, 0.12], elR: [-0.2, 0, 0], pos: [0, -0.12, 0], knL: [0.6, 0, 0], knR: [0.6, 0, 0], hpL: [-0.3, 0.3, 0.12], hpR: [-0.1, 0.3, 0.12], ftR: [-0.2, 0, 0] },
  grabbed: { chest: [-0.2, 0.3, 0], head: [-0.3, 0.1, 0.1], shL: [-0.4, 0, 0.9], elL: [-1.2, 0, 0], shR: [-0.4, 0, 0.9], elR: [-1.2, 0, 0], pos: [0, 0, 0], knL: [0.3, 0, 0], knR: [0.3, 0, 0] },
  dashF: { chest: [0.4, 0.14, 0], pos: [0, -0.18, 0.1], hpL: [-0.9, 0.45, 0.1], knL: [0.9, 0, 0], hpR: [0.6, 0.3, 0.14], knR: [0.4, 0, 0] },
  dashB: { chest: [-0.15, 0.14, 0], pos: [0, -0.16, -0.1], hpL: [-0.7, 0.45, 0.1], knL: [0.3, 0, 0], hpR: [0.4, 0.3, 0.14], knR: [1.0, 0, 0] },
  dashS: { chest: [0.15, 0.14, 0.2], pos: [0, -0.22, 0], hpL: [-0.4, 0.45, 0.4], knL: [0.9, 0, 0], hpR: [0.2, 0.3, 0.4], knR: [0.9, 0, 0] },
} satisfies Record<string, PoseSpec>;

export const FULL = {
  air: { tilt: [-1.15, 0, 0], chest: [-0.3, 0, 0], head: [-0.4, 0, 0], shL: [-0.6, 0, 1.2], elL: [-0.6, 0, 0], shR: [-0.9, 0, 1.0], elR: [-0.6, 0, 0], hpL: [-0.8, 0, 0.2], knL: [0.9, 0, 0], hpR: [-0.3, 0, 0.25], knR: [0.5, 0, 0] },
  down: { tilt: [-1.52, 0, 0], head: [0.1, 0.3, 0], shL: [0.1, 0, 1.2], elL: [-0.5, 0, 0], shR: [0.2, 0, 0.8], elR: [-0.9, 0, 0], hpL: [-0.6, 0, 0.2], knL: [1.0, 0, 0], hpR: [-0.05, 0, 0.2], knR: [0.15, 0, 0] },
  rise: { tilt: [-0.2, 0, 0], pos: [0, -0.45, 0], chest: [0.5, 0, 0], head: [-0.2, 0, 0], shL: [-0.4, 0, 0.3], elL: [-0.8, 0, 0], shR: [-0.6, 0, 0.3], elR: [-0.6, 0, 0], hpL: [-1.4, 0.2, 0.15], knL: [1.7, 0, 0], hpR: [-0.3, 0.2, 0.15], knR: [1.8, 0, 0] },
  kneel: { pos: [0, -0.5, 0], chest: [0.3, 0, 0], spine: [0.2, 0, 0], head: [0.5, 0, 0], shL: [0.05, 0, 0.15], elL: [-0.3, 0, 0], shR: [0.05, 0, 0.15], elR: [-0.3, 0, 0], hpL: [-1.4, 0, 0.1], knL: [1.5, 0, 0], hpR: [0.1, 0, 0.1], knR: [1.6, 0, 0], ftR: [0.6, 0, 0] },
  stand: UPRIGHT,
  tpose: { ...UPRIGHT, shL: [0, 0, 1.3], shR: [0, 0, 1.3], head: [-0.3, 0, 0] },
  rigid: { ...UPRIGHT, shL: [0, 0, 0.02], shR: [0, 0, 0.02], elL: [0, 0, 0], elR: [0, 0, 0], head: [-0.2, 0, 0] },
  salute: { ...UPRIGHT, shR: [-1.5, 0, 0.9], elR: [-2.2, 0, 0], head: [-0.1, 0, 0] },
  dance: { ...UPRIGHT, shL: [-0.4, 0, 1.4], elL: [-1.4, 0, 0], shR: [-2.4, 0, 0.6], elR: [-1.0, 0, 0], hpL: [-1.0, 0, 0.3], knL: [1.4, 0, 0], head: [0.2, 0, 0.5], chest: [0, 0, 0.2] },
  dance2: { ...UPRIGHT, shR: [-0.4, 0, 1.4], elR: [-1.4, 0, 0], shL: [-2.4, 0, 0.6], elL: [-1.0, 0, 0], hpR: [-1.0, 0, 0.3], knR: [1.4, 0, 0], head: [0.2, 0, -0.5], chest: [0, 0, -0.2] },
  limp: { pos: [0, -0.1, 0], chest: [0.5, 0, 0], head: [0.7, 0, 0.2], shL: [-0.3, 0, 0.05], elL: [-0.1, 0, 0], shR: [-0.3, 0, 0.05], elR: [-0.1, 0, 0], hpL: [-0.2, 0, 0.05], knL: [0.5, 0, 0], hpR: [-0.1, 0, 0.05], knR: [0.4, 0, 0], ftL: [0.7, 0, 0], ftR: [0.7, 0, 0] },
  walkaway: { ...UPRIGHT, hpL: [-0.4, 0, 0.05], knL: [0.3, 0, 0], hpR: [0.35, 0, 0.05], knR: [0.5, 0, 0], shL: [0.3, 0, 0.1], shR: [-0.3, 0, 0.1], chest: [0.05, 0, 0] },
  walkaway2: { ...UPRIGHT, hpR: [-0.4, 0, 0.05], knR: [0.3, 0, 0], hpL: [0.35, 0, 0.05], knL: [0.5, 0, 0], shR: [0.3, 0, 0.1], shL: [-0.3, 0, 0.1], chest: [0.05, 0, 0] },
} satisfies Record<string, PoseSpec>;

/** Character moments: intro flourish, victory pose and an idle quirk layered over the stance now and then. */
export const SHOW: Record<FighterId, { intro: PoseSpec; victory: PoseSpec; quirk: PoseSpec }> = {
  vane: {
    intro: { ...UPRIGHT, head: [-0.22, 0, 0], chest: [-0.1, 0, 0], shL: [0.5, 0, 0.1], elL: [-1.5, 0, 0], shR: [-0.2, 0, 0.25], elR: [-0.3, 0, 0], haR: [1.5, 0, 0] },
    victory: { ...UPRIGHT, shR: [-2.95, 0, 0.25], elR: [-0.15, 0, 0], haR: [0.2, 0, 0], shL: [0.5, 0, 0.15], elL: [-1.6, 0, 0], chest: [-0.15, 0, 0], head: [-0.25, 0, 0] },
    quirk: { head: [-0.25, 0.5, 0], shL: [0.4, 0, 0.1], elL: [-1.5, 0, 0] },
  },
  crowe: {
    intro: { ...UPRIGHT, shL: [-0.3, 0, 0.5], elL: [-1.9, 0, 0], shR: [-0.6, 0, 0.3], elR: [-2.0, 0, 0], chest: [-0.12, 0, 0], head: [-0.1, 0, 0.1] },
    victory: { ...UPRIGHT, shL: [-0.4, 0, 1.3], elL: [-0.6, 0, 0], shR: [-0.4, 0, 1.3], elR: [-0.6, 0, 0], chest: [-0.28, 0, 0], head: [-0.35, 0, 0], hpL: [0, 0.3, 0.2], hpR: [0, 0.3, 0.2] },
    quirk: { shR: [-0.9, 0, 0.1], elR: [-2.3, 0, 0], head: [0, 0.3, 0.15] },
  },
  rook: {
    intro: { ...UPRIGHT, shL: [-2.7, 0, 0.5], elL: [-0.3, 0, 0], shR: [-2.7, 0, 0.5], elR: [-0.3, 0, 0], head: [-0.4, 0, 0], chest: [-0.15, 0, 0] },
    victory: { ...UPRIGHT, shR: [-2.3, 0, 0.3], elR: [-1.3, 0, 0], haR: [0.6, 0, 0], shL: [-0.7, 0, -0.35], elL: [-2.0, 0, 0], head: [-0.3, 0, 0], chest: [-0.12, 0, 0] },
    quirk: { shL: [-0.9, 0, -0.3], elL: [-1.9, 0, 0], head: [0.2, 0.14, 0] },
  },
  thorne: {
    intro: { ...UPRIGHT, chest: [0.55, 0, 0], spine: [0.3, 0, 0], head: [-0.3, 0, 0], shR: [-0.3, 0, 1.2], elR: [-0.2, 0, 0], shL: [-0.8, 0, -0.5], elL: [-1.6, 0, 0], hpR: [0.35, 0.3, 0.05], knR: [0.3, 0, 0] },
    victory: { ...UPRIGHT, shR: [-0.5, 0, 0.5], elR: [-0.6, 0, 0], haR: [-0.6, 0, 0], shL: [-1.7, 0, -0.1], elL: [-2.3, 0, 0], head: [-0.15, 0, -0.15], hips: [0, 0.3, 0], hpL: [0, 0.3, 0.12] },
    quirk: { shL: [-1.7, 0, -0.1], elL: [-2.3, 0, 0], head: [-0.1, 0.14, -0.12] },
  },
  ash: {
    intro: { ...UPRIGHT, head: [0.45, 0, 0], shL: [-0.9, 0, -0.5], elL: [-1.9, 0, 0], shR: [-0.9, 0, -0.5], elR: [-1.9, 0, 0], haR: [0.9, 0, 0] },
    victory: { ...UPRIGHT, head: [0.3, 0.6, 0], hips: [0, 0.9, 0], shL: [0.1, 0, 0.1], shR: [-0.4, 0, 0.6], elR: [-0.4, 0, 0], haR: [1.2, 0, 0] },
    quirk: { head: [0.2, -0.5, 0], chest: [0.06, -0.1, 0] },
  },
  vega: {
    intro: { ...UPRIGHT, shR: [-1.5, 0, 0.1], elR: [-0.1, 0, 0], haR: [1.5, 0, 0], shL: [-0.2, 0, 0.6], elL: [-1.8, 0, 0], hips: [0, -0.4, 0], head: [-0.1, 0.4, 0] },
    victory: { ...UPRIGHT, shR: [-3.0, 0, 0.2], elR: [-0.05, 0, 0], haR: [1.5, 0, 0], shL: [-0.2, 0, 0.7], elL: [-1.9, 0, 0], head: [-0.3, 0, 0], chest: [-0.15, 0, 0], hpL: [0, 0.3, 0.2], hpR: [0, 0.3, 0.2] },
    quirk: { shR: [-1.0, 0, 0.6], elR: [-1.5, 0, 0], haR: [1.2, 0, 0], head: [-0.04, 0.3, 0.1] },
  },
  coil: {
    intro: { ...UPRIGHT, shL: [-1.9, 0, -0.2], elL: [-2.3, 0, 0], shR: [-1.2, 0, 0.3], elR: [-1.2, 0, 0], head: [0.1, 0, 0.15], chest: [0.15, 0, 0] },
    victory: { ...UPRIGHT, shR: [-2.6, 0, 0.5], elR: [-0.5, 0, 0], shL: [-1.9, 0, -0.2], elL: [-2.3, 0, 0], head: [-0.25, 0, 0.1], chest: [-0.1, 0, 0] },
    quirk: { shL: [-1.9, 0, -0.2], elL: [-2.3, 0, 0], head: [0.05, 0.14, 0.1] },
  },
  hollis: {
    intro: { ...UPRIGHT, shL: [-1.2, 0, 0.9], elL: [-0.9, 0, 0], shR: [-1.2, 0, 0.9], elR: [-0.9, 0, 0], head: [0.2, 0, 0.2], chest: [0.1, 0, 0] },
    victory: { ...UPRIGHT, shL: [-1.3, 0, 0.3], elL: [-0.9, 0, 0], shR: [-1.6, 0, 0.3], elR: [-0.7, 0, 0], haR: [0.6, 0, 0], head: [0.15, 0, -0.3], chest: [0.1, 0, 0] },
    quirk: { head: [0.1, 0.14, 0.35], shR: [-1.0, 0, 0.3], elR: [-1.0, 0, 0] },
  },
};

export interface AnimSet {
  stance: Pose;
  strikes: Record<StrikeAnim, { w: Pose; s: Pose }>;
  react: Record<keyof typeof REACT, Pose>;
  full: Record<keyof typeof FULL, Pose>;
  intro: Pose; victory: Pose; quirk: Pose;
}

export function buildAnimSet(id: FighterId, stance: StanceId): AnimSet {
  const base = pose(STANCES[stance]);
  const strikes = {} as AnimSet['strikes'];
  for (const [k, v] of Object.entries(STRIKES)) strikes[k as StrikeAnim] = { w: pose(v.w, base), s: pose(v.s, base) };
  const react = {} as AnimSet['react'];
  for (const [k, v] of Object.entries(REACT)) react[k as keyof typeof REACT] = pose(v, base);
  const full = {} as AnimSet['full'];
  for (const [k, v] of Object.entries(FULL)) full[k as keyof typeof FULL] = pose(v);
  const show = SHOW[id];
  return { stance: base, strikes, react, full, intro: pose(show.intro), victory: pose(show.victory), quirk: pose(show.quirk, base) };
}
