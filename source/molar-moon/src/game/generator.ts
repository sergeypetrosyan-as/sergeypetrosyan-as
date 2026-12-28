import { clamp, pick, rng, shuffled, type Rng } from '../core/math';
import type { BeardStyle, HairStyle, Look } from '../models/look';
import type { CaseSpec, ProblemSpec, ToolId } from './types';

const SKINS = ['#f0cdb6', '#e7b594', '#d8a888', '#c98e6a', '#a86b48', '#8a5a3e', '#6b432e', '#54331f'];
const LIPS = ['#c4756a', '#c06a60', '#b5645c', '#a85a50', '#8c4746', '#7c4340', '#6f3a38', '#6a3436'];
const HAIRS = ['#17110f', '#3b231a', '#5b3a22', '#8a4b26', '#b4522a', '#d3a65a', '#8d8680', '#e6e2da'];
const CLOTH = ['#d9a441', '#2f5a6b', '#a8324a', '#3f6b5a', '#53407a', '#b5672f', '#1f5c57', '#7c2f2a', '#efe3cf', '#4c5a3a'];
const EYES = ['#4a2c18', '#6b4426', '#5c88a8', '#4c8a6a', '#6f8a4c', '#2f1a0e'];
const STYLES: HairStyle[] = ['crop', 'short', 'quiff', 'bob', 'long', 'bun', 'curls', 'mohawk', 'beanie', 'bald'];

function randomLook(r: Rng): Look {
  const s = Math.floor(r() * SKINS.length);
  const low = r() > 0.5;
  const beard: BeardStyle = low ? pick(r, ['none', 'none', 'moustache', 'full', 'goatee'] as const) : 'none';
  const v = (spread: number) => 1 + (r() - 0.5) * 2 * spread;
  const age = r();
  return {
    seed: Math.floor(r() * 900) + 200, skin: SKINS[s], lips: LIPS[s], hair: age > 0.75 ? '#d8d4cb' : pick(r, HAIRS), hairStyle: pick(r, STYLES), hat: pick(r, CLOTH),
    beard, eyes: pick(r, EYES), width: v(0.07), jaw: v(0.13), chin: v(0.14), nose: v(0.22), noseWidth: 0.85 + r() * 0.55, cheeks: v(0.13), brow: v(0.2), ears: v(0.2),
    age, freckles: s < 3 && r() > 0.6 ? 1 : 0, glasses: r() > 0.7 ? pick(r, ['#2f6b5e', '#8c3b2e', '#c9a24a', '#22262a']) : undefined,
    top: pick(r, CLOTH), trousers: pick(r, ['#33302b', '#3f5468', '#5a4a3c', '#23222c']), girth: v(0.2), voice: low ? 85 + r() * 40 : 165 + r() * 50,
  };
}

/** Builds a walk-in whose problems only need instruments the clinic owns. */
export function generateCase(seed: number, tools: ReadonlySet<ToolId>, difficulty: number, daily = false): CaseSpec {
  const r = rng(seed);
  const used = new Set<number>();
  const free = (pool: number[]) => { const q = shuffled(r, pool).find((t) => !used.has(t)) ?? pool[0]; used.add(q); return q; };
  const back = [16, 17, 26, 27, 36, 37, 46, 47, 14, 15, 24, 25, 34, 35, 44, 45];
  const options: (() => ProblemSpec)[] = [];
  if (tools.has('drill')) options.push(
    () => ({ kind: 'cavity', tooth: free(back), site: 'occlusal', radius: 0.27 + r() * 0.08, depth: 0.2 + r() * 0.12, numb: tools.has('syringe') }),
    () => ({ kind: 'cavity', tooth: free([13, 23, 33, 43, 11, 21]), site: r() > 0.5 ? 'buccal' : 'neck', radius: 0.2, depth: 0.15 }),
  );
  if (tools.has('laser')) options.push(() => ({ kind: 'gum', teeth: pick(r, [[31, 32, 41, 42], [11, 12, 13], [21, 22, 23], [33, 34, 35]]), level: 0.9 }));
  if (tools.has('forceps') && tools.has('syringe')) options.push(() => ({ kind: 'fracture', tooth: free([12, 22, 14, 24, 34, 44, 35, 45]) }));
  if (tools.has('file') && tools.has('syringe') && tools.has('drill')) options.push(() => ({ kind: 'pulp', tooth: free([15, 25, 36, 46, 37]) }));
  if (tools.has('driver') && tools.has('syringe')) options.push(() => ({ kind: 'gap', tooth: free([14, 15, 24, 25, 34, 44, 35, 45]) }));
  if (tools.has('gel')) options.push(() => ({ kind: 'stain', teeth: [11, 12, 13, 21, 22, 23], level: 0.9 }));

  const count = clamp(difficulty, 1, 5);
  const problems: ProblemSpec[] = [];
  const row = pick(r, [[31, 32, 33, 41, 42, 43], [11, 12, 13, 21, 22, 23], [31, 32, 41, 42]]);
  problems.push({ kind: 'deposits', teeth: row, plaque: 0.55 + r() * 0.25, tartar: 0.4 + r() * 0.5 });
  for (const make of shuffled(r, options).slice(0, Math.max(0, Math.ceil(count * 0.7)))) problems.push(make());

  const weight: Record<ProblemSpec['kind'], [time: number, fee: number]> = { deposits: [90, 80], cavity: [85, 120], pulp: [190, 260], fracture: [110, 170], gum: [70, 110], stain: [110, 150], gap: [120, 240] };
  return {
    id: daily ? `daily-${seed}` : `walkin-${seed}`, who: `walkin${Math.floor(r() * 8)}`, look: randomLook(r), difficulty: count, nerves: 0.75 + r() * 0.6,
    par: 45 + problems.reduce((a, p) => a + weight[p.kind][0], 0), fee: 20 + problems.reduce((a, p) => a + weight[p.kind][1], 0), exam: true, problems, needs: [],
  };
}

export const dayKey = (d = new Date()): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const daySeed = (key = dayKey()): number => [...key].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 17);
export type DailyGoal = 'swift' | 'gentle' | 'exact';
export const dailyGoal = (key = dayKey()): DailyGoal => (['swift', 'gentle', 'exact'] as const)[daySeed(key) % 3];
