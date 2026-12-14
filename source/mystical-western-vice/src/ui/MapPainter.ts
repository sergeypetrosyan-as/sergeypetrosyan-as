import { BOUNDS, BUTTES, CITY, DESERT_ROADS, RAIL } from '../world/WorldMap';
import type { MapBlock } from '../world/WorldLayout';
import type { BlipKind } from './UiApi';

/** Shared cartography for the minimap and the pause-menu map. Colours follow the 19_mystical-western tokens. */
const INK = {
  outskirts: '#120506',
  desert: '#2b0c0f',
  city: '#1d0709',
  promenade: '#3a1518',
  sand: '#6b4441',
  ocean: '#0b0304',
  butte: '#431317',
  butteRim: 'rgba(175, 125, 126, 0.35)',
  asphalt: 'rgba(211, 185, 183, 0.34)',
  dirt: 'rgba(175, 125, 126, 0.3)',
  rail: 'rgba(241, 237, 231, 0.55)',
  building: 'rgba(110, 108, 106, 0.42)',
  interior: 'rgba(211, 185, 183, 0.6)',
  rock: 'rgba(72, 14, 19, 0.9)',
  structure: 'rgba(175, 125, 126, 0.45)',
} as const;

const COAST = 113;
const OCEAN = 120;
const CITY_EDGE = -112;

export interface WorldView {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/**
 * Paints the static world. The context must already be transformed so that one
 * unit equals one metre and (x, z) world coordinates map to canvas (x, y).
 * `view` culls building footprints outside the visible rectangle.
 */
export function paintWorld(g: CanvasRenderingContext2D, blocks: readonly MapBlock[], view: WorldView): void {
  const B = BOUNDS;
  const far = 400;
  g.fillStyle = INK.outskirts;
  g.fillRect(B.minX - far, B.minZ - far, B.maxX - B.minX + far * 2, B.maxZ - B.minZ + far * 2);
  g.fillStyle = INK.desert;
  g.fillRect(B.minX, B.minZ, CITY_EDGE - B.minX, B.maxZ - B.minZ);
  g.fillStyle = INK.city;
  g.fillRect(CITY_EDGE, -CITY.half - 2, 107 - CITY_EDGE, CITY.half * 2 + 4);
  g.fillStyle = INK.promenade;
  g.fillRect(107, -CITY.half - 2, COAST - 107, CITY.half * 2 + 4);
  g.fillStyle = INK.sand;
  g.fillRect(COAST, -CITY.half - 2, OCEAN - COAST, CITY.half * 2 + 4);
  g.fillStyle = INK.ocean;
  g.fillRect(OCEAN, B.minZ - far, far, B.maxZ - B.minZ + far * 2);

  g.fillStyle = INK.butte;
  g.strokeStyle = INK.butteRim;
  g.lineWidth = 1.2;
  for (const b of BUTTES) {
    if (b.x + b.r < view.minX || b.x - b.r > view.maxX || b.z + b.r < view.minZ || b.z - b.r > view.maxZ) continue;
    g.beginPath();
    g.arc(b.x, b.z, b.r, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.beginPath();
    g.arc(b.x, b.z, b.r * 0.55, 0, Math.PI * 2);
    g.stroke();
  }

  for (const r of DESERT_ROADS) {
    g.fillStyle = r.surface === 'asphalt' ? INK.asphalt : INK.dirt;
    const vertical = r.x0 === r.x1;
    const x = Math.min(r.x0, r.x1) - (vertical ? r.half : 0);
    const z = Math.min(r.z0, r.z1) - (vertical ? 0 : r.half);
    g.fillRect(x, z, Math.abs(r.x1 - r.x0) + (vertical ? r.half * 2 : 0), Math.abs(r.z1 - r.z0) + (vertical ? 0 : r.half * 2));
  }
  g.fillStyle = INK.asphalt;
  const span = 107;
  for (const r of CITY.roads) {
    g.fillRect(r - CITY.roadHalf, -span, CITY.roadHalf * 2, span * 2);
    g.fillRect(-span, r - CITY.roadHalf, span * 2, CITY.roadHalf * 2);
  }

  g.strokeStyle = INK.rail;
  g.lineWidth = 1.6;
  g.setLineDash([3, 3]);
  g.beginPath();
  g.moveTo(RAIL.x, RAIL.minZ);
  g.lineTo(RAIL.x, RAIL.maxZ);
  g.stroke();
  g.setLineDash([]);

  for (const b of blocks) {
    const hw = b.w / 2, hd = b.d / 2;
    if (b.x + hw < view.minX || b.x - hw > view.maxX || b.z + hd < view.minZ || b.z - hd > view.maxZ) continue;
    g.fillStyle = INK[b.kind];
    g.fillRect(b.x - hw, b.z - hd, b.w, b.d);
  }
}

const BONE = '#F1EDE7';
const RED = '#E30016';
const ROSE = '#E96B74';
const TAN = '#D3B9B7';
const ASH = '#A5A29E';
const NIGHT = '#150607';

function diamond(g: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  g.beginPath();
  g.moveTo(x, y - r);
  g.lineTo(x + r, y);
  g.lineTo(x, y + r);
  g.lineTo(x - r, y);
  g.closePath();
}

/** Draws one blip glyph in screen space, centred on (x, y). `s` scales the glyph. */
export function paintBlip(g: CanvasRenderingContext2D, kind: BlipKind, x: number, y: number, s = 1): void {
  g.lineWidth = 1.5 * s;
  g.lineJoin = 'round';
  switch (kind) {
    case 'enemy':
      g.fillStyle = RED;
      g.beginPath(); g.arc(x, y, 3.2 * s, 0, Math.PI * 2); g.fill();
      break;
    case 'law':
      g.fillStyle = BONE;
      g.strokeStyle = RED;
      g.beginPath();
      g.moveTo(x - 4 * s, y - 4 * s); g.lineTo(x + 4 * s, y - 4 * s); g.lineTo(x + 4 * s, y + 1 * s); g.lineTo(x, y + 5 * s); g.lineTo(x - 4 * s, y + 1 * s);
      g.closePath(); g.fill(); g.stroke();
      break;
    case 'npc':
      g.fillStyle = 'rgba(211, 185, 183, 0.7)';
      g.beginPath(); g.arc(x, y, 1.8 * s, 0, Math.PI * 2); g.fill();
      break;
    case 'vehicle':
      g.fillStyle = ASH;
      g.fillRect(x - 2.6 * s, y - 2.6 * s, 5.2 * s, 5.2 * s);
      break;
    case 'pickup':
      g.strokeStyle = ROSE;
      g.beginPath(); g.arc(x, y, 2.6 * s, 0, Math.PI * 2); g.stroke();
      break;
    case 'shard':
      g.fillStyle = BONE;
      g.strokeStyle = ROSE;
      g.beginPath();
      g.moveTo(x, y - 5 * s); g.lineTo(x + 1.6 * s, y - 1.6 * s); g.lineTo(x + 5 * s, y); g.lineTo(x + 1.6 * s, y + 1.6 * s);
      g.lineTo(x, y + 5 * s); g.lineTo(x - 1.6 * s, y + 1.6 * s); g.lineTo(x - 5 * s, y); g.lineTo(x - 1.6 * s, y - 1.6 * s);
      g.closePath(); g.fill(); g.stroke();
      break;
    case 'train':
      g.fillStyle = BONE;
      g.fillRect(x - 2 * s, y - 6 * s, 4 * s, 12 * s);
      break;
    case 'objective':
      g.fillStyle = ROSE;
      g.strokeStyle = NIGHT;
      diamond(g, x, y, 6 * s); g.fill(); g.stroke();
      break;
    case 'waypoint':
      g.strokeStyle = NIGHT;
      g.lineWidth = 4 * s;
      diamond(g, x, y, 5.5 * s); g.stroke();
      g.strokeStyle = BONE;
      g.lineWidth = 2 * s;
      diamond(g, x, y, 5.5 * s); g.stroke();
      break;
    case 'quest':
      g.fillStyle = BONE;
      g.strokeStyle = NIGHT;
      g.beginPath(); g.arc(x, y, 5.5 * s, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = NIGHT;
      g.fillRect(x - 0.9 * s, y - 3.6 * s, 1.8 * s, 4.4 * s);
      g.fillRect(x - 0.9 * s, y + 1.8 * s, 1.8 * s, 1.8 * s);
      break;
    case 'shop':
      g.fillStyle = TAN;
      g.strokeStyle = NIGHT;
      g.fillRect(x - 4 * s, y - 2 * s, 8 * s, 6.5 * s);
      g.strokeRect(x - 4 * s, y - 2 * s, 8 * s, 6.5 * s);
      g.strokeStyle = TAN;
      g.beginPath(); g.arc(x, y - 2 * s, 2.4 * s, Math.PI, 0); g.stroke();
      break;
    case 'safehouse':
      g.fillStyle = BONE;
      g.strokeStyle = NIGHT;
      g.beginPath();
      g.moveTo(x, y - 5.5 * s); g.lineTo(x + 5 * s, y - 0.5 * s); g.lineTo(x + 3.6 * s, y - 0.5 * s); g.lineTo(x + 3.6 * s, y + 4.5 * s);
      g.lineTo(x - 3.6 * s, y + 4.5 * s); g.lineTo(x - 3.6 * s, y - 0.5 * s); g.lineTo(x - 5 * s, y - 0.5 * s);
      g.closePath(); g.fill(); g.stroke();
      break;
    case 'garage':
      g.strokeStyle = TAN;
      g.lineWidth = 2.4 * s;
      g.beginPath(); g.arc(x, y, 4 * s, 0, Math.PI * 2); g.stroke();
      g.fillStyle = TAN;
      g.beginPath(); g.arc(x, y, 1.3 * s, 0, Math.PI * 2); g.fill();
      break;
    case 'activity':
      g.strokeStyle = BONE;
      g.beginPath(); g.moveTo(x - 3 * s, y + 5.5 * s); g.lineTo(x - 3 * s, y - 5.5 * s); g.stroke();
      g.fillStyle = ROSE;
      g.beginPath(); g.moveTo(x - 3 * s, y - 5.5 * s); g.lineTo(x + 5 * s, y - 2.5 * s); g.lineTo(x - 3 * s, y + 0.5 * s); g.closePath(); g.fill();
      break;
  }
}

/** Player arrow pointing along `angle` (0 = up the screen). */
export function paintPlayer(g: CanvasRenderingContext2D, x: number, y: number, angle: number, s = 1): void {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.fillStyle = BONE;
  g.strokeStyle = NIGHT;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(0, -8 * s); g.lineTo(5.5 * s, 6 * s); g.lineTo(0, 2.6 * s); g.lineTo(-5.5 * s, 6 * s);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
}

/** Map legend; labels are translation keys. */
export const LEGEND: Array<{ kind: BlipKind; label: string }> = [
  { kind: 'objective', label: 'map.legend.objective' },
  { kind: 'waypoint', label: 'map.legend.waypoint' },
  { kind: 'quest', label: 'map.legend.quest' },
  { kind: 'safehouse', label: 'map.legend.safehouse' },
  { kind: 'shop', label: 'map.legend.shop' },
  { kind: 'garage', label: 'map.legend.garage' },
  { kind: 'activity', label: 'map.legend.activity' },
  { kind: 'shard', label: 'map.legend.shard' },
  { kind: 'law', label: 'map.legend.law' },
  { kind: 'enemy', label: 'map.legend.enemy' },
];
