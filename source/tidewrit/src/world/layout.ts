/**
 * Where everything on the Shelf stands. Pure data: no rendering imports, so the
 * simulation, the path-finder and the map can all share it.
 *
 * Axes: +x east, +z south (out to sea), y up. The mean sea level is y = 0.
 */

export type SiteKind =
  | 'stilt' | 'cottage' | 'townhouse' | 'manor' | 'lighthouse' | 'markethall' | 'yardmarket' | 'quaymarket' | 'bank' | 'hall' | 'glassworks'
  | 'bakery' | 'chandlery' | 'carriers' | 'tavern' | 'saltworks' | 'shed' | 'jetty' | 'hulk' | 'cellar';

export interface Site {
  id: string;
  kind: SiteKind;
  x: number;
  z: number;
  /** Facing, radians; 0 = door faces +z (south, toward the sea). */
  rot: number;
  label: string;
  /** Path node an NPC uses to reach this site. */
  node: string;
}

const S = (id: string, kind: SiteKind, x: number, z: number, rot: number, label: string, node: string): Site => ({ id, kind, x, z, rot, label, node });
const E = Math.PI / 2;
const W = -Math.PI / 2;
const N = Math.PI;

export const SITES: Site[] = [
  // Sluicegate — the terraced town
  S('exchange', 'markethall', 170, -115, 0, 'Sluicegate Exchange', 't_ex'),
  S('cellar', 'cellar', 207, -128, 0, 'Exchange Cellar', 't_ex'),
  S('bank', 'bank', 250, -192, 0, 'The Sluice Bank', 't_ne'),
  S('reevehall', 'hall', 110, -197, 0, "Tide-Reeve's Hall", 't_nw'),
  S('glassworks', 'glassworks', 300, -98, W, 'Emberwell Glassworks', 't_e'),
  S('bakery', 'bakery', 118, -76, 0, 'Tallow & Crumb', 't_bak'),
  S('chandlery', 'chandlery', 216, -62, 0, 'Wick & Render', 't_s'),
  S('carriers', 'carriers', 72, -140, E, "Carriers' Yard", 't_w'),
  S('town1', 'townhouse', 312, -160, W, 'Halloran House', 't_e'),
  S('town2', 'townhouse', 256, -112, W, 'Kiln Row', 't_e'),
  S('town3', 'townhouse', 178, -196, 0, "Clerks' Lodging", 't_n'),
  S('town4', 'townhouse', 58, -196, 0, "Reeve's House", 't_nw'),
  S('deepdock', 'jetty', 344, -70, E, 'Halloran Dock', 'dock'),
  S('tavern', 'tavern', 30, -34, 0, 'The Slack Water', 'tav'),
  // The Low Rows — stilt houses over the mud
  S('row1', 'stilt', -250, -36, 0, 'No. 1 Low Rows', 'lr4'),
  S('row2', 'stilt', -250, 16, N, 'No. 2 Low Rows', 'lr4'),
  S('row3', 'stilt', -190, -36, 0, 'No. 3 Low Rows', 'lr3'),
  S('row4', 'stilt', -190, 16, N, 'No. 4 Low Rows', 'lr3'),
  S('row5', 'stilt', -130, -36, 0, 'No. 5 Low Rows', 'lr2'),
  S('row6', 'stilt', -130, 16, N, 'No. 6 Low Rows', 'lr2'),
  S('row7', 'stilt', -70, -36, 0, 'No. 7 Low Rows', 'lr1'),
  S('row8', 'stilt', -70, 16, N, 'No. 8 Low Rows', 'lr1'),
  S('vask', 'stilt', -22, 14, N, 'The Vask House', 'lr_e'),
  S('quay', 'quaymarket', -160, 34, N, 'Low Rows Quay', 'lr_quay'),
  S('quayshed', 'shed', -100, 38, N, 'Quay Shed', 'lr_quay'),
  S('driftquay', 'jetty', -218, 44, 0, 'Drift Quay', 'lr_quay'),
  S('kelpbeds', 'shed', -42, 44, N, 'Greenline Sheds', 'lr_e'),
  // The Rakers' Yard — a berm in the flats
  S('yard', 'yardmarket', -468, 50, 0, "Rakers' Yard", 'yard'),
  S('yardshed', 'shed', -436, 78, W, 'Yard Salt-Loft', 'yard'),
  S('cot1', 'cottage', -512, 36, E, 'Raker Cottage East', 'yard'),
  S('cot2', 'cottage', -500, 84, E, 'Raker Cottage West', 'yard'),
  S('saltworks', 'saltworks', -520, 150, 0, 'Combine Pans', 'pans'),
  S('mottpans', 'saltworks', -410, 160, 0, 'Mott Pans', 'pans'),
  // Drycrown — the headland
  S('manor', 'manor', 600, -150, W, 'Mott Manor', 'head_n'),
  S('light', 'lighthouse', 604, 104, 0, 'The Drycrown Light', 'head_s'),
  // Out on the water
  S('hulk', 'hulk', 420, 330, 0.5, 'The Hulk', 'hulk'),
];

export const SITE: Record<string, Site> = Object.fromEntries(SITES.map((s) => [s.id, s]));

/** Named places that are not buildings. */
export const PLACES = {
  spawn: { x: -8, z: -10 },
  ferry: { x: 338, z: -34 },
  weirWest: { x: 350, z: 50 },
  weirEast: { x: 516, z: 50 },
  weirGallery: { x: 433, z: 50 },
  drowned: { x: 60, z: 400 },
  countingHouse: { x: 72, z: 408 },
  kelpField: { x: -90, z: 215 },
  panField: { x: -465, z: 195 },
  cistern: { x: -300, z: -470 },
  stones: { x: -60, z: -430 },
  skimmer: { x: -6, z: 30 },
} as const;

// The gallery floor stands above the highest spring tide plus surge: the sea never gets inside the dam.
export const WEIR = { x0: 350, x1: 516, z: 50, top: 10, gallery: 5.7, halfWidth: 4.5 };

/** Flat or evenly sloped pads the terrain is shaped around: [cx, cz, halfX, halfZ, height, feather]. */
export const PADS: [number, number, number, number, number, number][] = [
  [190, -130, 150, 95, 9.5, 28], // Sluicegate terrace
  [-128, -10, 152, 46, 0.7, 16], // Low Rows shelf: mud that most high tides cover
  [-470, 60, 70, 46, 3.0, 14], // Yard berm
  [-465, 190, 118, 62, -0.6, 22], // salt pans
  [60, 400, 86, 66, -3.9, 26], // Drowned Quarter
  [432, -40, 74, 78, -7, 14], // inner harbour
  [600, -40, 62, 170, 26, 34], // Drycrown headland
  [420, 330, 34, 34, -1.8, 26], // Hulk shoal
  [30, -34, 20, 16, 4.6, 12], // tavern knoll
  [338, 50, 9, 9, 5.8, 13], // west abutment of the Weir: the gallery door
];

/** Raised strips (causeways, shoal paths): [x0, z0, x1, z1, height, halfWidth]. */
export const STRIPS: [number, number, number, number, number, number][] = [
  [-285, 0, -400, 50, 0.6, 5], // the Causeway
  [350, 64, 416, 300, -1.8, 5], // the Hulk shoal path
];

export interface PathNode {
  id: string;
  x: number;
  z: number;
}

const P = (id: string, x: number, z: number): PathNode => ({ id, x, z });

export const NODES: PathNode[] = [
  P('t_ex', 170, -98), P('t_w', 88, -128), P('t_nw', 100, -178), P('t_n', 178, -176), P('t_ne', 250, -172), P('t_e', 286, -128),
  P('t_se', 286, -76), P('t_s', 216, -46), P('t_bak', 124, -60), P('dock', 336, -70), P('slope', 280, -8), P('weirW', 346, 50), P('weirE', 520, 50),
  P('head_s', 590, 80), P('head_n', 584, -130), P('tav', 36, -22), P('lr_e', -4, -10), P('lr1', -70, -10), P('lr2', -130, -10),
  P('lr3', -190, -10), P('lr4', -250, -10), P('lr_quay', -160, 26), P('cw1', -285, 0), P('cw2', -400, 50), P('yard', -456, 58),
  P('pans', -468, 132), P('hulkpath', 384, 190), P('hulk', 412, 312),
];

export const NODE: Record<string, PathNode> = Object.fromEntries(NODES.map((n) => [n.id, n]));

/** [a, b, floodElevation]. An edge is impassable on foot while the sea stands above its elevation. */
export const EDGES: [string, string, number][] = [
  ['t_ex', 't_w', 99], ['t_ex', 't_n', 99], ['t_ex', 't_s', 99], ['t_ex', 't_bak', 99], ['t_ex', 't_e', 99], ['t_w', 't_nw', 99], ['t_w', 't_bak', 99],
  ['t_nw', 't_n', 99], ['t_n', 't_ne', 99], ['t_ne', 't_e', 99], ['t_e', 't_se', 99], ['t_se', 't_s', 99], ['t_se', 'dock', 99], ['t_s', 'slope', 99],
  ['slope', 'weirW', 99], ['weirW', 'weirE', 99], ['weirE', 'head_s', 99], ['head_s', 'head_n', 99], ['t_bak', 'tav', 99], ['t_s', 'tav', 99],
  ['tav', 'lr_e', 99], ['lr_e', 'lr1', 99], ['lr1', 'lr2', 99], ['lr2', 'lr3', 99], ['lr3', 'lr4', 99], ['lr2', 'lr_quay', 99], ['lr3', 'lr_quay', 99],
  ['lr4', 'cw1', 99], ['cw1', 'cw2', 0.6], ['cw2', 'yard', 99], ['yard', 'pans', -0.2], ['weirW', 'hulkpath', -1.8], ['hulkpath', 'hulk', -1.8],
];

/** Road ribbons drawn on the ground: lists of node ids. */
export const ROADS: string[][] = [
  ['t_w', 't_ex', 't_e'], ['t_w', 't_nw', 't_n', 't_ne', 't_e', 't_se', 't_s', 't_ex'], ['t_ex', 't_n'], ['t_ex', 't_bak', 't_w'], ['t_se', 'dock'],
  ['t_s', 'slope', 'weirW'], ['weirE', 'head_s', 'head_n'], ['t_bak', 'tav', 'lr_e'], ['t_s', 'tav'], ['lr4', 'cw1', 'cw2', 'yard', 'pans'],
];

/** Shortest walkable route between two nodes at the given sea level (Dijkstra over a tiny graph). */
export function findRoute(from: string, to: string, seaLevel: number): string[] | null {
  if (from === to) return [from];
  const dist = new Map<string, number>([[from, 0]]);
  const prev = new Map<string, string>();
  const open = new Set<string>([from]);
  while (open.size) {
    let cur = '';
    let best = Infinity;
    for (const id of open) {
      const d = dist.get(id)!;
      if (d < best) {
        best = d;
        cur = id;
      }
    }
    open.delete(cur);
    if (cur === to) break;
    for (const [a, b, flood] of EDGES) {
      const other = a === cur ? b : b === cur ? a : null;
      if (!other || seaLevel > flood - 0.25) continue;
      const na = NODE[cur];
      const nb = NODE[other];
      const nd = best + Math.hypot(na.x - nb.x, na.z - nb.z);
      if (nd < (dist.get(other) ?? Infinity)) {
        dist.set(other, nd);
        prev.set(other, cur);
        open.add(other);
      }
    }
  }
  if (!prev.has(to)) return null;
  const path = [to];
  while (path[0] !== from) path.unshift(prev.get(path[0])!);
  return path;
}

export const WORLD_HALF = 900;
