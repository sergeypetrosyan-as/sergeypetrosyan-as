import type { MissionFactory, MissionId } from './types.ts';
import { createM1 } from './m1.ts';
import { createM2 } from './m2.ts';
import { createM3 } from './m3.ts';
import { createM4 } from './m4.ts';
import { createM5 } from './m5.ts';
import { createM6 } from './m6.ts';
import { createM7 } from './m7.ts';

export const MISSIONS: Record<MissionId, MissionFactory> = { m1: createM1, m2: createM2, m3: createM3, m4: createM4, m5: createM5, m6: createM6, m7: createM7 };
