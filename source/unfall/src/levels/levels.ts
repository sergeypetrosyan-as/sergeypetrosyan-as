import type { LevelDef, TileDef, TileTrigger } from '../sim/types';

const G = 400;

/** Unbreakable ground block from x0 to x1. */
const solid = (x0: number, x1: number, y = G): TileDef => ({ x: x0, y, w: x1 - x0, h: 600 - y, trigger: 'none' });

/** A run of 32-wide slabs sharing one trigger. `holes` are indices that start already fallen. */
function bridge(x0: number, n: number, trigger: TileTrigger, wait: number, y = G, holes: number[] = [], w = 32): TileDef[] {
  return Array.from({ length: n }, (_, i) => ({
    x: x0 + i * w,
    y,
    w,
    trigger: holes.includes(i) ? 'fallen' : trigger,
    wait,
  }));
}

/** Ground that the Hush swallows as it passes. */
const hushGround = (x0: number, x1: number, y = G): TileDef[] => bridge(x0, Math.round((x1 - x0) / 64), 'front', 0.15, y, [], 64).map((t) => ({ ...t, h: 40 }));

/** Slabs that give way on a schedule, as a wave. */
const timerRun = (x0: number, n: number, firstDelay: number, step: number, y = G): TileDef[] =>
  Array.from({ length: n }, (_, i) => ({ x: x0 + i * 32, y, w: 32, trigger: 'timer' as const, delay: firstDelay + i * step, wait: 1.5 }));

export const LEVELS: LevelDef[] = [
  {
    id: 'tram',
    name: 'levels.tram.name',
    line: 'levels.tram.line',
    seed: 11,
    length: 1500,
    start: 90,
    goal: 1440,
    budget: 10,
    tiles: [solid(-200, 620), ...bridge(620, 5, 'fallen', 3.2), solid(780, 1700)],
    sparks: [[330, 372], [1120, 372]],
    billboards: [
      { x: 300, y: 210, text: 'billboards.lastTram', color: 'amber' },
      { x: 1180, y: 250, text: 'VESPER', literal: true, size: 64, color: 'coral' },
    ],
    hints: [
      { atX: 0, text: 'levels.tram.hints.walk', untilX: 520 },
      { atX: 520, text: 'levels.tram.hints.hold', untilX: 790 },
      { atX: 790, text: 'levels.tram.hints.release', untilX: 1150 },
    ],
  },
  {
    id: 'signs',
    name: 'levels.signs.name',
    line: 'levels.signs.line',
    seed: 23,
    length: 1900,
    start: 90,
    goal: 1840,
    budget: 12,
    tiles: [solid(-200, 1000), solid(1180, 2100)],
    signs: [
      { text: 'signs.stay', hx: 640, hy: 290, w: 110, h: 40, rx: 640, ry: 345, upright: true, nearX: 560, hold: 0.5 },
      { text: 'signs.leave', hx: 1090, hy: 230, w: 210, h: 34, rx: 1090, ry: 417, nearX: 860, hold: 0.8 },
    ],
    sparks: [[400, 372], [1400, 372]],
    billboards: [
      { x: 250, y: 200, text: 'billboards.serviceEnds', color: 'amber' },
      { x: 1500, y: 180, text: 'billboards.thankYou', color: 'coral' },
    ],
    hints: [
      { atX: 600, text: 'levels.signs.hints.lift', untilX: 700 },
      { atX: 880, text: 'levels.signs.hints.letFall', untilX: 1100 },
    ],
  },
  {
    id: 'glass',
    name: 'levels.glass.name',
    line: 'levels.glass.line',
    seed: 37,
    length: 2000,
    start: 90,
    goal: 1940,
    budget: 12,
    tiles: [solid(-200, 500), ...bridge(500, 28, 'step', 0.55, G, [12, 22]), solid(1396, 2200)],
    sparks: [[700, 360], [1250, 360]],
    billboards: [
      { x: 900, y: 170, text: 'billboards.mindGap', color: 'ice' },
      { x: 1600, y: 210, text: 'billboards.harborClosed', color: 'amber' },
    ],
    hints: [
      { atX: 520, text: 'levels.glass.hints.rebuild', untilX: 760 },
      { atX: 760, text: 'levels.glass.hints.touch', untilX: 1000 },
    ],
  },
  {
    id: 'hush',
    name: 'levels.hush.name',
    line: 'levels.hush.line',
    seed: 41,
    length: 2600,
    start: 140,
    goal: 2540,
    budget: 18,
    front: { x0: -80, speed: 34, delay: 2.5 },
    tiles: [...hushGround(-256, 896), ...bridge(896, 5, 'fallen', 2.6), ...hushGround(1056, 2080), ...hushGround(2080, 2848)],
    signs: [{ text: 'signs.noWayBack', hx: 1520, hy: 280, w: 150, h: 38, rx: 1520, ry: 325, upright: true, nearX: 1440, hold: 0.35 }],
    crushers: [{ x: 2000, w: 56, top: 220, bottom: G, period: 2.6, phase: 0.2 }],
    sparks: [[600, 372], [1250, 372], [1800, 372], [2300, 372]],
    billboards: [
      { x: 500, y: 200, text: 'billboards.evacuate', color: 'coral' },
      { x: 1700, y: 170, text: 'billboards.alreadyQuiet', color: 'ice' },
    ],
    hints: [
      { atX: 140, text: 'levels.hush.hints.behind', untilX: 700 },
    ],
  },
  {
    id: 'market',
    name: 'levels.market.name',
    line: 'levels.market.line',
    seed: 53,
    length: 2600,
    start: 90,
    goal: 2540,
    budget: 16,
    tiles: [solid(-200, 1300), solid(1400, 2800, 300)],
    crushers: [
      { x: 560, w: 52, top: 210, bottom: G, period: 2.2, phase: 0 },
      { x: 740, w: 52, top: 210, bottom: G, period: 2.2, phase: 0.33 },
      { x: 920, w: 52, top: 210, bottom: G, period: 2.2, phase: 0.66 },
    ],
    elevators: [{ x: 1301, w: 98, yA: G, yB: 300, period: 6, phase: 0.5 }],
    sparks: [[660, 372], [1130, 372], [1900, 272]],
    billboards: [
      { x: 700, y: 150, text: 'billboards.openUntilEnd', color: 'amber' },
      { x: 2000, y: 160, text: 'billboards.clocksHalfPrice', color: 'coral' },
    ],
    hints: [
      { atX: 420, text: 'levels.market.hints.press', untilX: 640 },
      { atX: 1150, text: 'levels.market.hints.lift', untilX: 1350 },
    ],
  },
  {
    id: 'freefall',
    name: 'levels.freefall.name',
    line: 'levels.freefall.line',
    seed: 67,
    length: 2400,
    start: 90,
    goal: 2340,
    budget: 16,
    tiles: [solid(-200, 700), ...bridge(700, 16, 'step', 0.1), solid(1212, 1500), ...timerRun(1500, 10, 20, 0.35), solid(1820, 2600)],
    signs: [{ text: 'signs.fall', hx: 960, hy: 290, w: 100, h: 40, rx: 960, ry: 350, upright: true, nearX: 830, hold: 0.25 }],
    sparks: [[600, 372], [1350, 372], [2050, 372]],
    billboards: [
      { x: 950, y: 140, text: 'billboards.dontLookDown', color: 'ice' },
      { x: 1700, y: 200, text: 'billboards.lightYouSave', color: 'amber', size: 22 },
    ],
    hints: [
      { atX: 640, text: 'levels.freefall.hints.catch', untilX: 1000 },
    ],
  },
  {
    id: 'reveal',
    name: 'levels.reveal.name',
    line: 'levels.reveal.line',
    seed: 79,
    length: 3200,
    start: 150,
    goal: 3140,
    budget: 22,
    front: { x0: -60, speed: 40, delay: 1 },
    tiles: [
      ...hushGround(-256, 704),
      ...bridge(704, 6, 'fallen', 2.2),
      ...hushGround(896, 1536),
      ...bridge(1536, 14, 'step', 0.45, G, [7]),
      ...hushGround(1984, 2368),
      ...hushGround(2560, 3400),
    ],
    signs: [{ text: 'signs.rememberUs', hx: 2464, hy: 220, w: 230, h: 36, rx: 2464, ry: 418, nearX: 2250, hold: 0.9 }],
    crushers: [{ x: 1200, w: 56, top: 220, bottom: G, period: 2.4 }],
    sparks: [[500, 372], [1100, 372], [1700, 360], [2200, 372], [2800, 372]],
    billboards: [
      { x: 600, y: 160, text: 'billboards.everySecond', color: 'ice', size: 24 },
      { x: 1300, y: 200, text: 'billboards.fromLantern', color: 'coral', size: 24 },
      { x: 2700, y: 170, text: 'billboards.spendWell', color: 'amber' },
    ],
  },
  {
    id: 'lighthouse',
    name: 'levels.lighthouse.name',
    line: 'levels.lighthouse.line',
    seed: 97,
    length: 2100,
    start: 160,
    goal: 1880,
    budget: 14,
    final: true,
    front: { x0: -40, speed: 44, delay: 0.5 },
    tiles: [...hushGround(-256, 704), solid(800, 1200, 320), ...bridge(1200, 5, 'fallen', 2.4, 320), solid(1360, 2300, 320)],
    elevators: [{ x: 705, w: 94, yA: G, yB: 320, period: 4.4, phase: 0.1 }],
    sparks: [[450, 372], [1000, 292], [1600, 292]],
    billboards: [{ x: 1500, y: 130, text: 'billboards.keepLight', color: 'amber', size: 30 }],
  },
];
