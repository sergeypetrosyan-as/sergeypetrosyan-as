import type { Look } from '../models/look';
import type { CaseSpec } from './types';

const look = (o: Partial<Look> & Pick<Look, 'seed' | 'skin' | 'hair' | 'hairStyle' | 'top' | 'trousers' | 'voice'>): Look => ({
  lips: '#b5645c', beard: 'none', eyes: '#5b7a5a', width: 1, jaw: 1, chin: 1, nose: 1, noseWidth: 1,
  cheeks: 1, brow: 1, ears: 1, age: 0.3, freckles: 0, girth: 1, ...o,
});

/** The campaign: twelve neighbours, in the order they knock on the door. */
export const PATIENTS: readonly CaseSpec[] = [
  {
    id: 'pip', who: 'pip', difficulty: 1, nerves: 0.6, par: 150, fee: 90, exam: true, needs: [],
    look: look({ seed: 11, skin: '#e7b594', hair: '#b4522a', hairStyle: 'curls', top: '#d9a441', trousers: '#3f5468', voice: 210, freckles: 1, age: 0.02, eyes: '#4c8a6a', jaw: 0.92, chin: 0.86, nose: 0.85, ears: 1.15, lips: '#c06a60', girth: 0.86 }),
    problems: [{ kind: 'deposits', teeth: [11, 21], plaque: 0.75, tartar: 0 }],
  },
  {
    id: 'odile', who: 'odile', difficulty: 1, nerves: 0.7, par: 210, fee: 130, exam: true, needs: [],
    look: look({ seed: 23, skin: '#d99f7c', hair: '#3b231a', hairStyle: 'bun', top: '#efe3cf', trousers: '#8a4b3a', voice: 190, cheeks: 1.16, width: 1.05, noseWidth: 1.1, age: 0.35, eyes: '#6b4426', girth: 1.22, lips: '#b34f4e' }),
    problems: [{ kind: 'deposits', teeth: [31, 32, 33, 41, 42, 43], plaque: 0.7, tartar: 0.75 }],
  },
  {
    id: 'bruno', who: 'bruno', difficulty: 2, nerves: 0.8, par: 270, fee: 180, exam: true, needs: [],
    look: look({ seed: 37, skin: '#c98e6a', hair: '#4a4038', hairStyle: 'beanie', hat: '#8c3b2e', beard: 'full', top: '#2f5a6b', trousers: '#4a4436', voice: 98, jaw: 1.12, chin: 1.12, nose: 1.15, noseWidth: 1.25, brow: 1.2, width: 1.07, age: 0.65, eyes: '#3f6a86', girth: 1.18 }),
    problems: [
      { kind: 'deposits', teeth: [11, 12, 13, 21, 22, 23], plaque: 0.8, tartar: 0.6 },
      { kind: 'deposits', teeth: [31, 32, 41, 42], plaque: 0.6, tartar: 0.95 },
    ],
  },
  {
    id: 'wren', who: 'wren', difficulty: 2, nerves: 1, par: 210, fee: 220, exam: true, needs: ['drill'],
    look: look({ seed: 41, skin: '#8a5a3e', hair: '#17110f', hairStyle: 'bob', top: '#53407a', trousers: '#23222c', voice: 200, jaw: 0.94, cheeks: 1.06, noseWidth: 1.18, eyes: '#4a2c18', lips: '#8c4746', age: 0.15, girth: 0.88 }),
    problems: [{ kind: 'cavity', tooth: 46, site: 'occlusal', radius: 0.3, depth: 0.24 }],
  },
  {
    id: 'rook', who: 'rook', difficulty: 3, nerves: 1.1, par: 330, fee: 310, exam: true, needs: ['drill', 'syringe'],
    look: look({ seed: 53, skin: '#cf9474', hair: '#d8d4cb', hairStyle: 'captain', hat: '#1f3347', beard: 'full', top: '#1f3347', trousers: '#2c2f38', voice: 88, brow: 1.25, nose: 1.2, noseWidth: 1.2, ears: 1.2, age: 0.95, eyes: '#5c88a8', girth: 1.1 }),
    problems: [
      { kind: 'cavity', tooth: 16, site: 'occlusal', radius: 0.34, depth: 0.32, numb: true },
      { kind: 'cavity', tooth: 13, site: 'neck', radius: 0.22, depth: 0.16 },
    ],
  },
  {
    id: 'mirabel', who: 'mirabel', difficulty: 3, nerves: 0.9, par: 300, fee: 340, exam: true, needs: ['laser'],
    look: look({ seed: 67, skin: '#efc6ab', hair: '#7a2f33', hairStyle: 'long', glasses: '#2f6b5e', top: '#3f6b5a', trousers: '#5a4a3c', voice: 205, width: 0.95, jaw: 0.92, nose: 1.1, noseWidth: 0.88, freckles: 0.7, age: 0.3, eyes: '#6f8a4c', girth: 0.92 }),
    problems: [
      { kind: 'deposits', teeth: [31, 32, 41, 42], plaque: 0.5, tartar: 0.7 },
      { kind: 'gum', teeth: [31, 32, 33, 41, 42, 43], level: 1 },
    ],
  },
  {
    id: 'tobias', who: 'tobias', difficulty: 3, nerves: 1.1, par: 240, fee: 420, exam: true, needs: ['forceps', 'syringe'],
    look: look({ seed: 71, skin: '#6b432e', hair: '#1b1513', hairStyle: 'crop', beard: 'goatee', top: '#b5672f', trousers: '#4b4f52', voice: 104, jaw: 1.14, width: 1.05, noseWidth: 1.35, brow: 1.15, eyes: '#3a2213', lips: '#7c4340', age: 0.45, girth: 1.15 }),
    problems: [{ kind: 'fracture', tooth: 24 }],
  },
  {
    id: 'celestine', who: 'celestine', difficulty: 2, nerves: 1.3, par: 260, fee: 480, exam: true, needs: ['gel'],
    look: look({ seed: 83, skin: '#f0cdb6', hair: '#e2c48a', hairStyle: 'quiff', top: '#a8324a', trousers: '#2a1a22', voice: 215, cheeks: 1.14, jaw: 0.93, nose: 0.92, noseWidth: 0.85, eyes: '#4a86a0', lips: '#b3212f', age: 0.4, girth: 0.9 }),
    problems: [{ kind: 'stain', teeth: [11, 12, 13, 21, 22, 23], level: 0.95 }],
  },
  {
    id: 'dov', who: 'dov', difficulty: 4, nerves: 1.2, par: 400, fee: 620, exam: true, needs: ['file', 'crown', 'syringe', 'drill'],
    look: look({ seed: 97, skin: '#d8a888', hair: '#5d5750', hairStyle: 'bald', beard: 'moustache', top: '#4c5a3a', trousers: '#33302b', voice: 92, width: 1.02, ears: 1.3, nose: 1.25, age: 0.85, eyes: '#6d6a52', girth: 1.05 }),
    problems: [{ kind: 'pulp', tooth: 25 }, { kind: 'deposits', teeth: [23, 24, 26], plaque: 0.7, tartar: 0.3 }],
  },
  {
    id: 'zuzu', who: 'zuzu', difficulty: 4, nerves: 0.8, par: 380, fee: 760, exam: true, needs: ['driver', 'crown', 'syringe'],
    look: look({ seed: 103, skin: '#c78d68', hair: '#ece8e0', hairStyle: 'bun', glasses: '#8c3b2e', top: '#7a5a93', trousers: '#3d3a4a', voice: 180, cheeks: 1.12, chin: 0.94, ears: 1.2, noseWidth: 1.1, age: 1, eyes: '#5a3b22', girth: 1.08 }),
    problems: [{ kind: 'gap', tooth: 44 }, { kind: 'deposits', teeth: [41, 42, 43], plaque: 0.6, tartar: 0.6 }],
  },
  {
    id: 'sal', who: 'sal', difficulty: 5, nerves: 1.2, par: 520, fee: 940, exam: true, needs: ['forceps', 'driver', 'crown', 'syringe', 'drill'],
    look: look({ seed: 113, skin: '#a86b48', hair: '#1a1512', hairStyle: 'mohawk', top: '#2b2b30', trousers: '#8a2230', voice: 110, jaw: 1.18, chin: 1.2, brow: 1.3, noseWidth: 1.45, nose: 0.9, ears: 1.1, eyes: '#4f3a20', age: 0.35, girth: 1.12 }),
    problems: [
      { kind: 'fracture', tooth: 22 },
      { kind: 'cavity', tooth: 36, site: 'occlusal', radius: 0.36, depth: 0.32, numb: true },
      { kind: 'gap', tooth: 14 },
    ],
  },
  {
    id: 'augusta', who: 'augusta', difficulty: 5, nerves: 1.4, par: 720, fee: 1500, exam: true, needs: ['file', 'crown', 'driver', 'laser', 'gel', 'forceps', 'syringe', 'drill'],
    look: look({ seed: 127, skin: '#54331f', hair: '#8d8680', hairStyle: 'curls', glasses: '#c9a24a', top: '#1f5c57', trousers: '#1d2a33', voice: 170, cheeks: 1.08, noseWidth: 1.25, jaw: 1.02, eyes: '#2f1a0e', lips: '#8a3b3f', age: 0.75, girth: 1.12 }),
    problems: [
      { kind: 'deposits', teeth: [31, 32, 33, 41, 42, 43], plaque: 0.7, tartar: 0.8 },
      { kind: 'gum', teeth: [31, 32, 41, 42], level: 0.9 },
      { kind: 'pulp', tooth: 47 },
      { kind: 'cavity', tooth: 26, site: 'occlusal', radius: 0.34, depth: 0.3, numb: true },
      { kind: 'gap', tooth: 15 },
      { kind: 'stain', teeth: [11, 12, 13, 21, 22, 23], level: 0.8 },
    ],
  },
];
