import * as THREE from 'three';
import { Rng, hash2 } from '../core/util.ts';
import type { Collision } from './collision.ts';
import type { HeightField } from './heightfield.ts';
import { Kit } from './kit.ts';
import { NODE, PLACES, ROADS, SITES, WEIR } from './layout.ts';
import type { Site } from './layout.ts';
import type { MatKey, Materials } from './materials.ts';

/** A place in the world the player can use. */
export interface InteractPoint {
  id: string;
  kind: 'market' | 'bank' | 'deed' | 'bed' | 'notices' | 'console' | 'bell' | 'strongbox' | 'page' | 'lore';
  pos: THREE.Vector3;
  label: string;
  /** Site, plot, market or page id this point refers to. */
  ref: string;
}

export interface Built {
  group: THREE.Group;
  lamps: THREE.Vector3[];
  smoke: THREE.Vector3[];
  /** Where a person steps to go indoors at a site. */
  doors: Record<string, THREE.Vector3>;
  /** Places to stand and work at a site. */
  spots: Record<string, THREE.Vector3[]>;
  interact: InteractPoint[];
  clock: THREE.Vector3;
  lightTop: THREE.Vector3;
  mills: THREE.Vector3[];
  bell: THREE.Vector3;
  galleryLights: THREE.Vector3[];
}

export const SPINE = { x0: -276, x1: 6, z: -10, y: 3.4, width: 4 };
const DOOR_PAINT: MatKey[] = ['red', 'ochre', 'teal'];

export function buildArchitecture(mats: Materials, col: Collision, field: HeightField, elevOf: (site: string) => number | undefined): Built {
  const out: Built = {
    group: new THREE.Group(), lamps: [], smoke: [], doors: {}, spots: {}, interact: [], clock: new THREE.Vector3(), lightTop: new THREE.Vector3(),
    mills: [], bell: new THREE.Vector3(), galleryLights: [],
  };
  const district = (name: string): Kit => {
    const k = new Kit(mats, col);
    kits.push([name, k]);
    return k;
  };
  const kits: [string, Kit][] = [];
  const ground = (x: number, z: number): number => field.at(x, z);
  const use = (kind: InteractPoint['kind'], ref: string, label: string, pos: THREE.Vector3): void => {
    out.interact.push({ id: `${kind}:${ref}`, kind, ref, label, pos });
  };

  // ── small parts ──
  const windowAt = (k: Kit, x: number, y: number, z: number, ry = 0, w = 0.9, h = 1.2): void => {
    k.box('drift', w + 0.22, h + 0.22, 0.1, x, y - 0.11, z, ry);
    k.box('window', w, h, 0.14, x, y, z, ry);
    k.box('drift', 0.06, h, 0.16, x, y, z, ry);
  };
  const lampPost = (k: Kit, x: number, y: number, z: number, h = 3.2): void => {
    k.cyl('iron', 0.06, 0.09, h, x, y, z, 6);
    k.box('iron', 0.5, 0.05, 0.05, x + 0.2, y + h - 0.1, z);
    k.box('lamp', 0.26, 0.36, 0.26, x + 0.42, y + h - 0.52, z);
    k.cone('iron', 0.24, 0.16, x + 0.42, y + h - 0.16, z, 4);
    out.lamps.push(k.point(x + 0.42, y + h - 0.34, z));
  };
  const deedPost = (k: Kit, site: Site, x: number, y: number, z: number): void => {
    k.cyl('tar', 0.07, 0.08, 1.3, x, y, z, 6);
    k.box('drift', 0.6, 0.42, 0.06, x, y + 1.0, z);
    k.box('paper', 0.42, 0.28, 0.07, x, y + 1.07, z);
    use('deed', site.id, site.label, k.point(x, y + 1.1, z));
  };
  const barrel = (k: Kit, x: number, y: number, z: number): void => {
    k.cyl('deck', 0.36, 0.34, 0.95, x, y, z, 10);
    k.cyl('iron', 0.375, 0.375, 0.06, x, y + 0.2, z, 10).cyl('iron', 0.375, 0.375, 0.06, x, y + 0.7, z, 10);
  };
  const crate = (k: Kit, x: number, y: number, z: number, s = 0.8, ry = 0): void => {
    k.box('drift', s, s * 0.8, s, x, y, z, ry);
  };
  const sacks = (k: Kit, x: number, y: number, z: number, n: number, rng: Rng): void => {
    for (let i = 0; i < n; i++) k.sphere('sack', 0.36, x + rng.range(-0.5, 0.5), y + 0.22 + (i > 2 ? 0.4 : 0), z + rng.range(-0.4, 0.4), false, 0.62);
  };
  const stall = (k: Kit, x: number, y: number, z: number, ry: number, goods: 'salt' | 'fish' | 'kelp' | 'glass' | 'sack', rng: Rng): void => {
    k.box('deck', 2.6, 0.1, 1.2, x, y + 0.85, z, ry);
    for (const [dx, dz] of [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]]) {
      const c = Math.cos(ry);
      const s = Math.sin(ry);
      k.box('tar', 0.1, 0.85, 0.1, x + dx * c + dz * s, y, z - dx * s + dz * c);
    }
    for (let i = -1; i <= 1; i++) {
      const px = x + i * 0.8 * Math.cos(ry);
      const pz = z - i * 0.8 * Math.sin(ry);
      if (goods === 'salt') k.cone('salt', 0.3, 0.42, px, y + 0.95, pz, 8);
      else if (goods === 'glass') k.box('lamp', 0.5, 0.6, 0.05, px, y + 0.95, pz, ry + rng.range(-0.3, 0.3), -0.2);
      else if (goods === 'kelp') k.sphere('kelp', 0.3, px, y + 1.08, pz, false, 0.5);
      else if (goods === 'fish') k.box('iron', 0.6, 0.12, 0.4, px, y + 0.95, pz, ry);
      else k.sphere('sack', 0.3, px, y + 1.1, pz, false, 0.6);
    }
  };

  // ── buildings ──
  const stiltHouse = (k: Kit, s: Site, floorAbs: number, filler = false): void => {
    const g = ground(s.x, s.z);
    const rng = new Rng(Math.floor(hash2(s.x, s.z) * 1e9));
    k.at(s.x, g, s.z, s.rot);
    const f = floorAbs - g;
    const spine = SPINE.y - g;
    const wallMat: MatKey = rng.pick<MatKey>(['tar', 'tar', 'drift']);
    const paint = rng.pick(DOOR_PAINT);
    for (const px of [-4.6, 0, 4.6]) for (const pz of [-4.2, 0, 4.2]) k.cyl('tar', 0.2, 0.26, f + 1.4, px, -1.4, pz, 7);
    k.box('tar', 0.14, 0.14, 9.6, -4.6, f * 0.45, 0, 0, 0.42).box('tar', 0.14, 0.14, 9.6, 4.6, f * 0.45, 0, 0, -0.42);
    k.box('deck', 11, 0.24, 10, 0, f - 0.24, 0).walk(11, 10, 0, f, 0);
    k.box(wallMat, 7.6, 3, 6, 0, f, -1).wall(7.6, 3, 6, 0, f, -1);
    k.gable(rng.chance(0.5) ? 'shingle' : 'thatch', 8.8, 7.6, 2.3, 0, f + 3, -1, 0, wallMat);
    k.box(paint, 1, 2, 0.12, -1.6, f, 2.04);
    windowAt(k, 1.7, f + 1.15, 2.06);
    windowAt(k, 3.84, f + 1.15, -1, Math.PI / 2);
    windowAt(k, -3.84, f + 1.15, -1.6, Math.PI / 2);
    k.cyl('iron', 0.16, 0.16, 1.7, 2.3, f + 3.7, -2, 6);
    // Rail with a gap for the gangway.
    for (const rx of [-5.3, 5.3]) k.box('drift', 0.08, 0.08, 9.8, rx, f + 0.95, 0).wall(0.2, 1, 9.8, rx, f, 0);
    k.box('drift', 4.2, 0.08, 0.08, -3.2, f + 0.95, 4.9).box('drift', 4.2, 0.08, 0.08, 3.2, f + 0.95, 4.9);
    k.wall(4.2, 1, 0.2, -3.2, f, 4.9).wall(4.2, 1, 0.2, 3.2, f, 4.9).wall(11, 1, 0.2, 0, f, -4.95);
    for (const rx of [-5.3, -1.1, 1.1, 5.3]) k.box('drift', 0.1, 0.95, 0.1, rx, f, 4.9);
    // Gangway down (or up) to the boardwalk spine.
    const len = Math.abs(s.z - SPINE.z) - 5 - SPINE.width / 2 + 0.3;
    const tilt = Math.atan2(spine - f, len);
    k.box('deck', 1.8, 0.14, Math.hypot(len, spine - f), 0, (f + spine) / 2 - 0.14, 5 + len / 2, 0, -tilt);
    k.walk(1.8, len, 0, f, 5 + len / 2, 'wood', 0, spine);
    for (let i = 1; i < 3; i++) k.cyl('tar', 0.12, 0.14, f + 1, 0.8, -1, 5 + (len * i) / 3, 6);
    barrel(k, 4.2, f, 3.6);
    if (rng.chance(0.6)) sacks(k, -4.2, f, 3.4, 3, rng);
    if (rng.chance(0.5)) k.box('cloth', 2.4, 1.3, 0.04, -3.4, f + 1.1, -4.6);
    if (!filler) {
      out.doors[s.id] = k.point(-1.6, f, 3);
      out.spots[s.id] = [k.point(2.5, f, 3.6), k.point(-3.8, f, 1)];
      deedPost(k, s, 1.3, spine, 5 + len - 0.6);
    }
    // Under every house: the things that have to survive being wet.
    k.cyl('tar', 0.1, 0.1, 2.4, 3.2, 0, -3.4, 6).cyl('tar', 0.1, 0.1, 2.4, 0.6, 0, -3.4, 6).box('tar', 2.8, 0.08, 0.08, 1.9, 2.2, -3.4);
    for (let i = 0; i < 4; i++) k.box('kelp', 0.5, 1.4, 0.05, 0.9 + i * 0.66, 0.8, -3.4, 0, 0, rng.range(-0.1, 0.1));
    out.lamps.push(k.point(-0.9, f + 2.3, 2.2));
    k.box('lamp', 0.2, 0.3, 0.2, -0.9, f + 2.15, 2.2);
    if (s.id === 'vask') use('bed', 'vask', 'Your bed', k.point(-1.6, f + 0.9, 2.6));
  };

  const house = (k: Kit, s: Site, opt: { w: number; d: number; h: number; wall: MatKey; roof: MatKey; rise: number; floors: number }): number => {
    const g = ground(s.x, s.z);
    k.at(s.x, g, s.z, s.rot);
    const { w, d, h } = opt;
    k.box('stone', w + 0.5, 1.6, d + 0.5, 0, -1, 0);
    k.box(opt.wall, w, h, d, 0, 0.6, 0).wall(w + 0.4, h + 2, d + 0.4, 0, -1, 0);
    k.gable(opt.roof, w + 1.1, d + 1.2, opt.rise, 0, h + 0.6, 0, 0, opt.wall);
    k.box('brick', 0.9, opt.rise + 1.2, 0.9, w * 0.28, h + 0.6, -d * 0.2);
    const paint = DOOR_PAINT[Math.floor(hash2(s.x, s.z) * 3)];
    k.box(paint, 1.1, 2.1, 0.14, 0, 0.6, d / 2 + 0.02).box('stone', 1.8, 0.3, 1.2, 0, 0.3, d / 2 + 0.6);
    for (let fl = 0; fl < opt.floors; fl++) {
      const wy = 1.6 + fl * 2.9;
      for (const wx of [-w * 0.32, w * 0.32]) windowAt(k, wx, wy, d / 2 + 0.04);
      windowAt(k, w / 2 + 0.04, wy, 0, Math.PI / 2);
      windowAt(k, -w / 2 - 0.04, wy, d * 0.2, Math.PI / 2);
      if (fl > 0) windowAt(k, 0, wy, d / 2 + 0.04);
    }
    out.doors[s.id] = k.point(0, 0.3, d / 2 + 1.3);
    return g;
  };

  const town = district('town');
  const rows = district('rows');
  const yard = district('yard');
  const head = district('headland');
  const sea = district('sea');
  const moor = district('moor');

  for (const s of SITES) {
    const rng = new Rng(Math.floor(hash2(s.x * 3, s.z * 7) * 1e9));
    switch (s.kind) {
      case 'stilt':
        stiltHouse(rows, s, elevOf(s.id) ?? 3.8);
        break;
      case 'townhouse': {
        house(town, s, { w: 10, d: 9, h: 6, wall: rng.chance(0.5) ? 'plaster' : 'plasterWarm', roof: 'slate', rise: 3.2, floors: 2 });
        deedPost(town, s, 3.4, 0, 6.2);
        out.spots[s.id] = [town.point(-2.5, 0, 6.4)];
        break;
      }
      case 'cottage': {
        house(yard, s, { w: 9, d: 6, h: 2.6, wall: 'stone', roof: 'thatch', rise: 2.4, floors: 1 });
        deedPost(yard, s, 3.2, 0, 4.4);
        barrel(yard, -3.6, 0, 3.6);
        out.spots[s.id] = [yard.point(2, 0, 4.6)];
        break;
      }
      case 'bakery':
      case 'chandlery': {
        const k = town;
        house(k, s, { w: 11, d: 8, h: 3.4, wall: s.kind === 'bakery' ? 'plasterWarm' : 'tar', roof: 'slate', rise: 3, floors: 1 });
        k.box('cloth', 5, 0.06, 2.2, -2.4, 3.0, 5.0, 0, 0.22);
        k.box('tar', 0.1, 2.9, 0.1, -4.8, 0, 6).box('tar', 0.1, 2.9, 0.1, 0, 0, 6);
        stall(k, -2.4, 0, 5.4, 0, s.kind === 'bakery' ? 'sack' : 'fish', rng);
        for (let i = 0; i < 3; i++) barrel(k, 3.4 + i * 0.8, 0, 4.8 + (i % 2) * 0.5);
        out.smoke.push(k.point(11 * 0.28, 8.4, -1.6));
        out.spots[s.id] = [k.point(-2.4, 0, 4.4), k.point(3.6, 0, 6)];
        deedPost(k, s, 5.2, 0, 6.6);
        lampPost(k, -6.4, 0, 6);
        break;
      }
      case 'carriers': {
        const k = town;
        house(k, s, { w: 8, d: 7, h: 3.2, wall: 'drift', roof: 'shingle', rise: 2.6, floors: 1 });
        k.box('stone', 14, 0.25, 10, 12, 0, 0);
        for (const [cx, cz] of [[6, -4.5], [18, -4.5], [6, 4.5], [18, 4.5]]) k.cyl('tar', 0.2, 0.2, 3.4, cx, 0, cz, 6);
        k.gable('shingle', 14.6, 10.6, 1.8, 12, 3.4, 0);
        for (const cx of [9, 14]) {
          k.box('deck', 3, 0.5, 1.6, cx, 0.7, 1).cyl('tar', 0.6, 0.6, 0.12, cx - 1, 0.1, 1.9, 10, Math.PI / 2).cyl('tar', 0.6, 0.6, 0.12, cx + 1, 0.1, 1.9, 10, Math.PI / 2);
          k.box('tar', 0.08, 0.08, 2.4, cx, 0.9, 2.6, 0, 0.2);
        }
        sacks(k, 16, 0.25, -2, 5, rng);
        crate(k, 8, 0.25, -3);
        k.wall(1, 2, 1, 8, 0, -3);
        out.spots[s.id] = [k.point(11, 0.25, 3.4), k.point(16, 0.25, 0), k.point(7, 0.25, -1)];
        deedPost(k, s, 5.4, 0, 5.4);
        break;
      }
      case 'tavern': {
        const k = town;
        house(k, s, { w: 15, d: 10, h: 5.4, wall: 'tar', roof: 'thatch', rise: 3.6, floors: 2 });
        k.box('deck', 15, 0.3, 4, 0, 0, 7).walk(15, 4, 0, 0.3, 7);
        for (const px of [-7, -2.4, 2.4, 7]) k.cyl('tar', 0.16, 0.16, 3, px, 0.3, 8.8, 6);
        k.box('shingle', 15.6, 0.14, 4.6, 0, 3.3, 7, 0, 0.12);
        for (const px of [-5, 5]) {
          k.box('deck', 2.6, 0.1, 0.9, px, 1.0, 7.4).box('tar', 2.4, 0.1, 0.4, px, 0.75, 8.3).box('tar', 0.1, 0.7, 0.8, px - 1.1, 0.3, 7.4).box('tar', 0.1, 0.7, 0.8, px + 1.1, 0.3, 7.4);
          k.box('lamp', 0.2, 0.3, 0.2, px, 2.8, 8.6);
          out.lamps.push(k.point(px, 2.9, 8.6));
        }
        k.box('ochre', 1.8, 0.9, 0.08, 0, 3.6, 5.1);
        barrel(k, -7.8, 0, 5.6);
        barrel(k, 8, 0, 5.8);
        out.spots[s.id] = [k.point(-5, 0.3, 8.6), k.point(5, 0.3, 8.6), k.point(-2, 0.3, 7), k.point(2.4, 0.3, 6.6), k.point(7.4, 0.3, 7.4), k.point(-7, 0.3, 7)];
        use('bed', 'tavern', 'Take a room at the Slack Water', k.point(0, 1.4, 5.3));
        deedPost(k, s, 9, 0, 6);
        break;
      }
      case 'markethall': {
        const k = town;
        const g = ground(s.x, s.z);
        k.at(s.x, g, s.z, s.rot);
        k.box('stone', 30, 1.4, 19, 0, -1.05, 0).walk(30, 19, 0, 0.35, 0, 'stone');
        for (const px of [-13, -7.8, -2.6, 2.6, 7.8, 13]) for (const pz of [-8, 8]) {
          k.cyl('tar', 0.28, 0.34, 5, px, 0.35, pz, 8).wall(0.7, 5, 0.7, px, 0.35, pz);
          k.box('tar', 0.2, 0.2, 2.6, px, 4.2, pz + (pz < 0 ? 0.9 : -0.9), 0, pz < 0 ? 0.8 : -0.8);
        }
        k.box('tar', 28, 0.3, 0.3, 0, 5.2, -8).box('tar', 28, 0.3, 0.3, 0, 5.2, 8);
        for (const px of [-13, -2.6, 7.8]) k.box('tar', 0.26, 0.26, 16, px, 5.2, 0);
        k.gable('slate', 32, 21, 4.6, 0, 5.4, 0, 0, 'drift');
        const kinds: ('salt' | 'fish' | 'kelp' | 'glass' | 'sack')[] = ['salt', 'fish', 'kelp', 'glass', 'sack', 'salt'];
        kinds.forEach((kind, i) => stall(k, -10.4 + (i % 3) * 10.4, 0.35, i < 3 ? -4.6 : 4.6, 0, kind, rng));
        // The dealer's counter, where the boards are chalked.
        k.box('tar', 4.4, 1.1, 1.1, 0, 0.35, 0).wall(4.4, 1.2, 1.1, 0, 0.35, 0).box('brass', 0.5, 0.5, 0.3, 1.4, 1.45, 0);
        k.box('drift', 3.6, 1.8, 0.1, 0, 2.2, -0.6).box('dark', 3.3, 1.5, 0.12, 0, 2.35, -0.6);
        for (const px of [-13, 13]) for (const pz of [-8, 8]) {
          k.box('lamp', 0.22, 0.34, 0.22, px * 0.96, 3.6, pz * 0.92);
          out.lamps.push(k.point(px * 0.96, 3.7, pz * 0.92));
        }
        use('market', 'exchange', 'Sluicegate Exchange', k.point(0, 1.6, 1.0));
        // Notice board by the south steps.
        k.box('tar', 0.14, 2.4, 0.14, 9.2, 0, 11).box('tar', 0.14, 2.4, 0.14, 11.4, 0, 11).box('drift', 2.6, 1.5, 0.1, 10.3, 0.9, 11);
        for (let i = 0; i < 5; i++) k.box('paper', 0.42, 0.52, 0.12, 9.5 + (i % 3) * 0.8, 1.05 + Math.floor(i / 3) * 0.66, 11.02, 0, 0, rng.range(-0.06, 0.06));
        use('notices', 'board', 'Notice board', k.point(10.3, 1.6, 11.3));
        out.spots[s.id] = [k.point(-10.4, 0.35, -3.2), k.point(0, 0.35, -3.4), k.point(10.4, 0.35, 6), k.point(-10.4, 0.35, 6), k.point(0, 0.35, 5.8), k.point(5, 0.35, 1.5), k.point(-5, 0.35, 2), k.point(-1.5, 0.35, -1.4)];
        out.doors[s.id] = k.point(0, 0.35, 1.6);
        break;
      }
      case 'cellar':
      case 'shed': {
        const k = s.kind === 'cellar' ? town : s.id === 'yardshed' ? yard : rows;
        const abs = elevOf(s.id) ?? ground(s.x, s.z);
        const g = ground(s.x, s.z);
        const f = Math.max(0, abs - g);
        k.at(s.x, g, s.z, s.rot);
        if (f > 0.5) {
          for (const px of [-4, 0, 4]) for (const pz of [-3, 3]) k.cyl('tar', 0.2, 0.24, f + 1, px, -1, pz, 6);
          k.box('deck', 10.5, 0.24, 9, 0, f - 0.24, 1).walk(10.5, 9, 0, f, 1);
          k.box('deck', 2, 0.14, 7.2, 0, f / 2 - 0.2, 8.6, 0, Math.atan2(f, 6.6)).walk(2, 6.6, 0, f, 8.8, 'wood', 0, 0.1);
        }
        k.box(s.kind === 'cellar' ? 'stone' : 'drift', 8, 3.2, 6, 0, f, 0).wall(8, 3.2, 6, 0, f, 0);
        k.gable(s.kind === 'cellar' ? 'slate' : 'shingle', 8.8, 7, 2, 0, f + 3.2, 0, 0, 'drift');
        k.box('tar', 2.6, 2.6, 0.12, 0, f, 3.03).box('iron', 0.3, 0.3, 0.1, 0.9, f + 1.2, 3.1);
        crate(k, 3, f, 4, 0.9, 0.3);
        barrel(k, -3, f, 4);
        deedPost(k, s, 2.4, f, 4.4);
        out.doors[s.id] = k.point(0, f, 3.8);
        out.spots[s.id] = [k.point(-2, f, 4.6), k.point(3.6, f, 4.8)];
        break;
      }
      case 'quaymarket': {
        const k = rows;
        const g = ground(s.x, s.z);
        const f = SPINE.y - g;
        k.at(s.x, g, s.z, 0);
        // Spur from the spine, then the quay platform itself.
        const spur = s.z - 7 - (SPINE.z + SPINE.width / 2);
        k.box('deck', 4, 0.24, spur + 0.4, 0, f - 0.24, -7 - spur / 2).walk(4, spur + 0.6, 0, f, -7 - spur / 2);
        k.box('deck', 34, 0.24, 14, 0, f - 0.24, 0).walk(34, 14, 0, f, 0);
        for (let px = -16; px <= 16; px += 8) for (const pz of [-6, 0, 6]) k.cyl('tar', 0.22, 0.28, f + 2.4, px, -2.4, pz, 7);
        for (const px of [-12, -6, 6, 12]) k.cyl('tar', 0.16, 0.16, 3, px, f, -5, 6);
        k.box('cloth', 10, 0.05, 4.6, -9, f + 3, -3.6, 0, 0.1).box('cloth', 10, 0.05, 4.6, 9, f + 3, -3.6, 0, 0.1);
        k.cyl('tar', 0.14, 0.14, 2.7, -12, f, -1.6, 6).cyl('tar', 0.14, 0.14, 2.7, -6, f, -1.6, 6).cyl('tar', 0.14, 0.14, 2.7, 6, f, -1.6, 6).cyl('tar', 0.14, 0.14, 2.7, 12, f, -1.6, 6);
        stall(k, -9, f, -3.6, 0, 'fish', rng);
        stall(k, 9, f, -3.6, 0, 'kelp', rng);
        k.box('tar', 3.6, 1.1, 1, 0, f, -3.6).wall(3.6, 1.2, 1, 0, f, -3.6).box('dark', 2.6, 1.3, 0.1, 0, f + 1.5, -4.3).box('drift', 2.9, 1.6, 0.08, 0, f + 1.35, -4.36);
        use('market', 'quay', 'Low Rows Quay', k.point(0, f + 1.3, -2.6));
        for (let i = 0; i < 6; i++) crate(k, -14 + i * 1.1, f, 4.6 + (i % 2) * 0.9, 0.8, i);
        // Ramp down to the mud: the working way onto the flats.
        const foot = ground(s.x + 14, s.z + 19) - g;
        k.box('deck', 3, 0.16, Math.hypot(12, f - foot), 14, (f + foot) / 2 - 0.16, 13, 0, Math.atan2(f - foot, 12)).walk(3, 12.6, 14, f, 13.1, 'wood', 0, foot - 0.05);
        for (const px of [-16.5, 16.5]) {
          lampPost(k, px, f, 6.4, 2.8);
          lampPost(k, px, f, -6.4, 2.8);
        }
        k.wall(34, 1, 0.2, -3.6, f, 7).wall(0.2, 1, 14, -17, f, 0).wall(0.2, 1, 14, 17, f, 0);
        k.box('drift', 26, 0.08, 0.08, -4, f + 0.95, 6.95);
        out.spots[s.id] = [k.point(-9, f, -2.2), k.point(9, f, -2.2), k.point(-3, f, 2), k.point(4, f, 3), k.point(-12, f, 3), k.point(12, f, -1), k.point(0, f, -1.8)];
        out.doors[s.id] = k.point(0, f, -2);
        break;
      }
      case 'yardmarket': {
        const k = yard;
        const g = ground(s.x, s.z);
        k.at(s.x, g, s.z, 0);
        k.box('stone', 16, 0.6, 10, 0, -0.4, 0).walk(16, 10, 0, 0.2, 0, 'stone');
        for (const px of [-7, 0, 7]) for (const pz of [-4, 4]) k.cyl('tar', 0.22, 0.26, 3.6, px, 0.2, pz, 7);
        k.gable('shingle', 17.4, 11.4, 2.4, 0, 3.8, 0, 0, 'drift');
        for (let i = 0; i < 9; i++) k.cone('salt', rng.range(0.8, 1.5), rng.range(0.7, 1.3), -6 + (i % 5) * 2.8, 0.2, 2.6 + Math.floor(i / 5) * 1.6, 9);
        sacks(k, 5.4, 0.2, -2.6, 6, rng);
        k.box('tar', 3.6, 1.1, 1, 0, 0.2, -2.6).wall(3.6, 1.2, 1, 0, 0.2, -2.6).box('dark', 2.6, 1.3, 0.1, 0, 1.7, -3.3);
        k.cyl('brass', 0.5, 0.5, 0.06, 2.6, 1.3, -2.6, 12).box('iron', 0.06, 1.2, 0.06, 2.6, 1.3, -2.6);
        use('market', 'yard', "Rakers' Yard", k.point(0, 1.4, -1.6));
        lampPost(k, -8.6, 0, 5.6);
        lampPost(k, 8.6, 0, -5.6);
        out.spots[s.id] = [k.point(-4, 0.2, 0), k.point(4, 0.2, 1), k.point(0, 0.2, -1), k.point(6, 0.2, -1.2), k.point(-6.4, 0.2, -2.6)];
        out.doors[s.id] = k.point(0, 0.2, -1);
        break;
      }
      case 'saltworks': {
        const k = yard;
        const g = ground(s.x, s.z);
        const f = (elevOf(s.id) ?? 3.1) - g;
        k.at(s.x, g, s.z, s.rot);
        for (const px of [-5, 0, 5]) for (const pz of [-3.6, 3.6]) k.cyl('tar', 0.24, 0.3, f + 1.5, px, -1.5, pz, 7);
        k.box('deck', 13, 0.24, 10, 0, f - 0.24, 0).walk(13, 10, 0, f, 0);
        k.box('drift', 9, 3, 6, -1, f, -1.4).wall(9, 3, 6, -1, f, -1.4).gable('shingle', 10, 7, 2, -1, f + 3, -1.4, 0, 'drift');
        k.box('brick', 1.4, 7.5, 1.4, 4.6, f, -2.6).wall(1.4, 3, 1.4, 4.6, f, -2.6);
        out.smoke.push(k.point(4.6, f + 7.8, -2.6));
        k.box('kiln', 1.2, 0.7, 0.1, -1, f + 0.2, 1.62);
        for (let i = 0; i < 4; i++) k.cone('salt', 0.7, 0.8, -4.6 + i * 1.5, f, 3.4, 8);
        // Long ramp down to the pans.
        k.box('deck', 2.4, 0.16, Math.hypot(13, f), 0, f / 2 - 0.16, 11.4, 0, Math.atan2(f, 13)).walk(2.4, 13.4, 0, f, 11.6, 'wood', 0, -0.05);
        out.spots[s.id] = [k.point(-3, 0, 22), k.point(4, 0, 27), k.point(-8, 0, 30), k.point(9, 0, 20), k.point(0, 0, 34), k.point(2, f, 3)];
        out.doors[s.id] = k.point(-1, f, 2.4);
        deedPost(k, s, 5.6, f, 4.2);
        break;
      }
      case 'jetty': {
        const k = s.id === 'deepdock' ? town : rows;
        const abs = elevOf(s.id) ?? 3.3;
        const g0 = ground(s.x, s.z);
        k.at(s.x, 0, s.z, s.rot);
        const len = s.id === 'deepdock' ? 30 : 36;
        k.box('deck', 3.4, 0.24, len, 0, abs - 0.24, len / 2 - 2).walk(3.4, len, 0, abs, len / 2 - 2);
        for (let pz = 0; pz <= len - 3; pz += 6) for (const px of [-1.6, 1.6]) k.cyl('tar', 0.2, 0.26, abs + 9, px, -9, pz, 7);
        for (let pz = 4; pz < len - 2; pz += 10) k.cyl('tar', 0.16, 0.16, 0.9, 1.5, abs, pz, 6);
        k.box('deck', 7, 0.24, 5, 0, abs - 0.24, len - 2).walk(7, 5, 0, abs, len - 2);
        crate(k, 2, abs, len - 2, 0.9, 0.4);
        sacks(k, -2, abs, len - 1, 3, rng);
        lampPost(k, -1.4, abs, len - 4, 2.8);
        if (Math.abs(g0 - abs) > 0.6) {
          // Landward ramp to meet the ground.
          const run = 8;
          k.box('deck', 3.4, 0.16, Math.hypot(run, abs - g0), 0, (abs + g0) / 2 - 0.16, -2 - run / 2, 0, -Math.atan2(abs - g0, run)).walk(3.4, run, 0, g0 - 0.05, -2 - run / 2, 'wood', 0, abs);
        }
        out.spots[s.id] = [k.point(0, abs, len - 3), k.point(-1, abs, len / 2), k.point(1, abs, 6), k.point(2.4, abs, len - 1)];
        out.doors[s.id] = k.point(0, abs, 2);
        deedPost(k, s, 1.3, abs, 1);
        break;
      }
      case 'bank': {
        const k = town;
        const g = ground(s.x, s.z);
        k.at(s.x, g, s.z, s.rot);
        k.box('stoneDark', 24, 2.6, 18, 0, -1.4, -1).walk(24, 7, 0, 1.2, 4.5, 'stone');
        k.box('stone', 12, 0.16, 4.4, 0, 0.5, 10, 0, Math.atan2(1.2, 4)).walk(12, 4, 0, 1.2, 10, 'stone', 0, 0);
        k.box('stoneDark', 20, 8, 11, 0, 1.2, -4.5).wall(20, 9, 11, 0, 0, -4.5);
        for (const px of [-9, -5.4, -1.8, 1.8, 5.4, 9]) k.cyl('stone', 0.5, 0.58, 6.6, px, 1.2, 6.6, 12).wall(1, 6.6, 1, px, 1.2, 6.6);
        k.box('stone', 21, 0.9, 8.4, 0, 7.8, 4.2).gable('stoneDark', 8.6, 22, 2.6, 0, 8.7, 4.2, Math.PI / 2, 'stone');
        k.cyl('stoneDark', 5.2, 5.2, 1.4, 0, 9.2, -4.5, 16).sphere('copper', 5, 0, 10.6, -4.5, true, 0.9).cyl('copper', 0.5, 0.7, 1.4, 0, 14.9, -4.5, 8).box('lamp', 0.5, 0.7, 0.5, 0, 16.2, -4.5);
        out.lamps.push(k.point(0, 16.5, -4.5));
        k.box('brass', 2.4, 4.2, 0.2, 0, 1.2, 1.05);
        for (const px of [-6.5, 6.5]) {
          windowAt(k, px, 4.2, 1.06, 0, 1.3, 2.4);
          for (let b = -2; b <= 2; b++) k.box('iron', 0.05, 2.4, 0.05, px + b * 0.26, 4.2, 1.2);
        }
        // The teller's window, out under the portico.
        k.box('tar', 5, 1.15, 1.2, -5.4, 1.2, 3.2).wall(5, 1.3, 1.2, -5.4, 1.2, 3.2).box('brass', 4.6, 0.06, 1.0, -5.4, 2.35, 3.2);
        k.box('iron', 0.05, 1.2, 0.05, -7.6, 2.4, 3.2).box('iron', 0.05, 1.2, 0.05, -3.2, 2.4, 3.2).box('iron', 4.5, 0.05, 0.05, -5.4, 3.55, 3.2);
        use('bank', 'bank', 'The Sluice Bank', k.point(-5.4, 2.6, 4.2));
        out.spots[s.id] = [k.point(-5.4, 1.2, 2.2), k.point(4, 1.2, 4), k.point(0, 1.2, 5.4)];
        out.doors[s.id] = k.point(0, 1.2, 1.8);
        for (const px of [-11, 11]) lampPost(k, px, 0, 11.4, 3.6);
        break;
      }
      case 'hall': {
        const k = town;
        house(k, s, { w: 14, d: 10, h: 6, wall: 'stone', roof: 'slate', rise: 3.4, floors: 2 });
        k.box('stone', 5, 15, 5, 8.6, 0, 2.5).wall(5, 15, 5, 8.6, 0, 2.5);
        k.box('stoneDark', 5.6, 0.5, 5.6, 8.6, 15, 2.5).cone('slate', 4, 4.4, 8.6, 15.5, 2.5, 4);
        k.cyl('plaster', 1.9, 1.9, 0.14, 8.6, 10.2, 5.06, 20, Math.PI / 2);
        out.clock.copy(k.point(8.6, 10.2 + 1.9, 5.2));
        for (const px of [-7, 12]) lampPost(k, px, 0, 7);
        out.spots[s.id] = [k.point(-3, 0, 6.6), k.point(8.6, 0, 6.4)];
        break;
      }
      case 'glassworks': {
        const k = town;
        house(k, s, { w: 16, d: 9, h: 4.6, wall: 'brick', roof: 'slate', rise: 2.8, floors: 1 });
        for (const px of [-5, 5]) {
          k.cyl('brick', 1.2, 3, 7.4, px, 0, -8.6, 12).wall(5.4, 7, 5.4, px, 0, -8.6);
          k.box('kiln', 1.3, 1.1, 0.2, px, 0.5, -5.72);
          out.smoke.push(k.point(px, 7.8, -8.6));
        }
        for (let i = 0; i < 7; i++) k.box('lamp', 0.9, 1.2, 0.05, -6.4 + i * 0.5, 0, 5.6 + (i % 2) * 0.2, 0, -0.16 - i * 0.01);
        k.box('tar', 5, 0.14, 0.14, -4.9, 0.6, 5.3);
        k.cone('sack', 1.6, 1.0, 6.4, 0, 6, 9);
        out.spots[s.id] = [k.point(-3, 0, 6.6), k.point(5, 0, -4.6), k.point(-5, 0, -4.6), k.point(3.4, 0, 6.4)];
        deedPost(k, s, 7.4, 0, 6);
        break;
      }
      case 'manor': {
        const k = head;
        house(k, s, { w: 18, d: 11, h: 7, wall: 'plaster', roof: 'slate', rise: 3.8, floors: 2 });
        k.box('plaster', 7, 5.6, 8, -11.5, 0.6, -4).wall(7.4, 7, 8.4, -11.5, 0, -4).gable('slate', 8, 9, 2.6, -11.5, 6.2, -4, 0, 'plaster');
        k.box('plaster', 7, 5.6, 8, 11.5, 0.6, -4).wall(7.4, 7, 8.4, 11.5, 0, -4).gable('slate', 8, 9, 2.6, 11.5, 6.2, -4, 0, 'plaster');
        for (const [wx, wz, ww, wd] of [[0, 24, 44, 0.6], [-22, 12, 0.6, 24], [22, 12, 0.6, 24]]) k.box('stone', ww, 1.8, wd, wx, 0, wz).wall(ww, 1.8, wd, wx, 0, wz);
        // …with a gate you can walk through.
        k.box('brass', 0.3, 2.6, 0.3, -2, 0, 24).box('brass', 0.3, 2.6, 0.3, 2, 0, 24);
        for (const px of [-8, 8]) lampPost(k, px, 0, 8, 3.6);
        out.spots[s.id] = [k.point(-3, 0, 8), k.point(6, 0, 14)];
        break;
      }
      case 'lighthouse': {
        const k = head;
        const g = ground(s.x, s.z);
        k.at(s.x, g, s.z, s.rot);
        k.cyl('stone', 3.1, 4.6, 22, 0, -1, 0, 18).wall(8.4, 22, 8.4, 0, -1, 0);
        k.cyl('red', 3.55, 3.75, 2.2, 0, 9, 0, 18).cyl('red', 4.25, 4.45, 2.2, 0, 1.2, 0, 18);
        k.cyl('iron', 4.2, 4.2, 0.3, 0, 21, 0, 18).cyl('window', 2.3, 2.3, 2.8, 0, 21.3, 0, 12).cone('copper', 3, 2.4, 0, 24.1, 0, 12);
        for (let i = 0; i < 12; i++) k.box('iron', 0.06, 1.1, 0.06, Math.cos((i / 12) * Math.PI * 2) * 4.1, 21.3, Math.sin((i / 12) * Math.PI * 2) * 4.1);
        out.lightTop.copy(k.point(0, 22.7, 0));
        k.box('brass', 1.1, 2.1, 0.2, 0, 0, 4.5);
        // Keeper's cottage, hard against the tower.
        k.box('stone', 7, 3, 6, -8, 0, 1).wall(7, 3, 6, -8, 0, 1).gable('slate', 7.8, 7, 2.2, -8, 3, 1, 0, 'stone').box('teal', 1, 2, 0.12, -8, 0, 4.04);
        windowAt(k, -6, 1.5, 4.05);
        out.doors[s.id] = k.point(-8, 0, 5);
        out.spots[s.id] = [k.point(2.6, 0, 6.4), k.point(-4, 0, 7)];
        lampPost(k, 5, 0, 6);
        break;
      }
      case 'hulk': {
        const k = sea;
        const deck = elevOf('hulk') ?? 2.5;
        k.at(s.x, 0, s.z, s.rot);
        // A beached trader, broken-backed, decked over and lived in.
        const L = 36;
        const sections = 14;
        const pos: number[] = [];
        const uv: number[] = [];
        const half = (t: number): number => 5.4 * Math.pow(Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, t))), 0.55);
        for (let i = 0; i < sections; i++) {
          const t0 = i / sections;
          const t1 = (i + 1) / sections;
          for (const side of [-1, 1]) {
            const a = [side * half(t0), deck + 1, -L / 2 + t0 * L];
            const b = [side * half(t1), deck + 1, -L / 2 + t1 * L];
            const c = [side * half(t1) * 0.35, -3.2, -L / 2 + t1 * L];
            const d = [side * half(t0) * 0.35, -3.2, -L / 2 + t0 * L];
            const quad = side > 0 ? [a, d, c, a, c, b] : [a, b, c, a, c, d];
            for (const p of quad) pos.push(p[0], p[1], p[2]);
            uv.push(t0 * 6, 2, t0 * 6, 0, t1 * 6, 0, t0 * 6, 2, t1 * 6, 0, t1 * 6, 2);
          }
        }
        const hull = new THREE.BufferGeometry();
        hull.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        hull.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        hull.computeVertexNormals();
        k.geo('hull', hull, 0, 0, 0);
        k.box('deck', 9.4, 0.24, 30, 0, deck - 0.24, 0).walk(9.4, 30, 0, deck, 0);
        for (const side of [-1, 1]) k.wall(0.3, 1.2, 30, side * 4.9, deck, 0).box('tar', 0.14, 0.14, 30, side * 4.8, deck + 0.9, 0);
        k.wall(9.4, 1.2, 0.3, 0, deck, -15);
        k.box('tar', 6.4, 2.6, 6, 0, deck, -9).wall(6.4, 2.6, 6, 0, deck, -9).box('shingle', 7, 0.16, 6.8, 0, deck + 2.6, -9, 0, 0, 0.06);
        windowAt(k, 1.8, deck + 1.2, -5.96);
        k.box('teal', 1, 2, 0.12, -1.4, deck, -5.96);
        k.cyl('tar', 0.3, 0.4, 13, 0, deck, 3, 8, 0.1, 0.14).cyl('tar', 0.12, 0.14, 8, 0.8, deck + 8, 3.6, 6, 0, 1.2);
        k.box('cloth', 7, 0.05, 5.4, 0.4, deck + 3.4, 6.4, 0, 0.14, 0.05);
        for (const [px, pz] of [[-3.6, 4], [3.8, 4], [-3.6, 9], [3.8, 9]]) k.cyl('tar', 0.1, 0.1, 3.3, px, deck, pz, 6);
        k.box('tar', 3.4, 1.05, 1, 0, deck, 6.6).wall(3.4, 1.2, 1, 0, deck, 6.6);
        for (let i = 0; i < 5; i++) k.box('lamp', 0.3, 0.42, 0.04, -1.2 + i * 0.6, deck + 1.08, 6.5, 0.3 * i);
        use('market', 'hulk', 'The Hulk', k.point(0, deck + 1.3, 7.8));
        for (let i = 0; i < 5; i++) crate(k, -3.4 + (i % 2) * 0.9, deck, 10 + i * 0.9, 0.8, i);
        barrel(k, 3.6, deck, 11.4);
        // Gangplank down to the shoal, at the stern.
        const shoal = ground(s.x, s.z) + 0.05;
        k.at(s.x, 0, s.z, s.rot + Math.PI);
        k.box('deck', 2.2, 0.16, Math.hypot(13, deck - shoal), -5.6, (deck + shoal) / 2 - 0.16, -21.4, 0, -Math.atan2(deck - shoal, 13)).walk(2.2, 13, -5.6, shoal, -21.4, 'wood', 0, deck);
        k.box('deck', 4, 0.24, 3, -5.2, deck - 0.24, -14.4).walk(4, 3.4, -5.2, deck, -14.6);
        k.at(s.x, 0, s.z, s.rot);
        for (const [px, pz] of [[-4.4, -13], [4.4, 12], [0, -5.6]]) {
          k.box('lamp', 0.24, 0.36, 0.24, px, deck + 2.3, pz).box('iron', 0.04, 0.5, 0.04, px, deck + 2.66, pz);
          out.lamps.push(k.point(px, deck + 2.5, pz));
        }
        out.spots[s.id] = [k.point(0, deck, 5.2), k.point(2.8, deck, 0), k.point(-2.6, deck, 10), k.point(3, deck, -4)];
        out.doors[s.id] = k.point(-1.4, deck, -5);
        break;
      }
    }
  }

  // Houses nobody in this story owns: the rest of the Low Rows and the rest of the town.
  const shacks: [number, number, number][] = [[-220, -36, 0], [-160, -36, 0], [-100, -36, 0], [-40, -36, 0], [-220, 16, Math.PI], [-100, 16, Math.PI]];
  shacks.forEach(([x, z, rot], i) => stiltHouse(rows, { id: `shack${i}`, kind: 'stilt', x, z, rot, label: '', node: '' }, 3.6 + (i % 3) * 0.3, true));
  const fillers: [number, number, number][] = [[135, -156, 0], [212, -156, 0], [160, -60, 0], [250, -80, 0], [70, -92, Math.PI / 2], [322, -205, 0], [26, -150, Math.PI / 2], [330, -118, -Math.PI / 2]];
  fillers.forEach(([x, z, rot], i) => {
    const frng = new Rng(900 + i);
    house(town, { id: `fill${i}`, kind: 'townhouse', x, z, rot, label: '', node: '' }, {
      w: frng.range(7.5, 10.5), d: frng.range(6.5, 8.5), h: frng.chance(0.5) ? 3.3 : 6, wall: frng.pick<MatKey>(['plaster', 'plasterWarm', 'stone', 'brick']), roof: frng.chance(0.7) ? 'slate' : 'shingle', rise: frng.range(2.4, 3.4), floors: 1,
    });
    barrel(town, 5.6, 0, 3.2);
    if (frng.chance(0.6)) crate(town, -5.4, 0, 3.4, 0.9, 0.3);
    delete out.doors[`fill${i}`];
  });
  // The town well, and stacked trade goods around the Exchange.
  const ex = SITES.find((s) => s.id === 'exchange')!;
  town.at(ex.x + 24, ground(ex.x + 24, ex.z + 2), ex.z + 2, 0);
  town.cyl('stone', 1.3, 1.4, 0.9, 0, 0, 0, 12).wall(2.6, 1, 2.6, 0, 0, 0).cyl('brine', 1.05, 1.05, 0.05, 0, 0.7, 0, 12);
  town.cyl('tar', 0.1, 0.1, 2.6, -1.2, 0, 0, 6).cyl('tar', 0.1, 0.1, 2.6, 1.2, 0, 0, 6).box('tar', 2.8, 0.14, 0.14, 0, 2.6, 0).gable('shingle', 3.4, 2.2, 0.7, 0, 2.7, 0);
  const prng = new Rng(4242);
  for (let i = 0; i < 16; i++) {
    const px = ex.x + prng.range(-22, 22);
    const pz = ex.z + (prng.chance(0.5) ? -13.5 : 13.5) + prng.range(-1.5, 1.5);
    town.at(px, ground(px, pz), pz, prng.range(0, 3));
    if (i % 3 === 0) barrel(town, 0, 0, 0);
    else if (i % 3 === 1) crate(town, 0, 0, 0, prng.range(0.7, 1.1));
    else sacks(town, 0, 0, 0, 4, prng);
  }

  buildSpine(rows, out, ground, lampPost);
  buildPans(yard, ground, out);
  buildWeir(sea, head, out, ground, use);
  buildDrowned(sea, out, use);
  buildMoor(moor, out, ground, use);
  buildRoads(mats, field, out.group);

  // Lamp posts along the made roads.
  const lampKit = district('lamps');
  for (const road of ROADS) {
    for (let i = 0; i < road.length - 1; i++) {
      const a = NODE[road[i]];
      const b = NODE[road[i + 1]];
      const len = Math.hypot(b.x - a.x, b.z - a.z);
      for (let d = 12; d < len - 6; d += 34) {
        const t = d / len;
        const nx = -(b.z - a.z) / len;
        const nz = (b.x - a.x) / len;
        const x = a.x + (b.x - a.x) * t + nx * 2.6;
        const z = a.z + (b.z - a.z) * t + nz * 2.6;
        const y = ground(x, z);
        if (y < 0.4 || col.ground(x, z, y + 1).onDeck) continue;
        lampKit.at(x, y, z, Math.atan2(-nx, -nz) + Math.PI / 2);
        lampPost(lampKit, 0, 0, 0);
      }
    }
  }

  // Tide poles: banded staves on the flats so you can read the sea against them.
  const poles: [number, number][] = [[-150, 110], [-60, 150], [-300, 110], [-380, 250], [40, 250], [140, 330], [-200, 230], [260, 150], [-520, 250], [0, 330], [330, 230], [-90, 300]];
  for (const [px, pz] of poles) {
    const g = ground(px, pz);
    sea.at(px, g, pz, 0);
    for (let m = Math.ceil(g); m < 5; m++) sea.cyl(m % 2 ? 'red' : 'salt', 0.11, 0.11, 1, 0, m - g, 0, 6);
    sea.cyl('drift', 0.11, 0.13, Math.ceil(g) - g + 0.01, 0, 0, 0, 6).cyl('brass', 0.16, 0.16, 0.08, 0, -g, 0, 8);
  }

  for (const [name, k] of kits) out.group.add(k.build(name));
  return out;
}

function buildSpine(k: Kit, out: Built, ground: (x: number, z: number) => number, lampPost: (k: Kit, x: number, y: number, z: number, h?: number) => void): void {
  const { x0, x1, z, y, width } = SPINE;
  const len = x1 - x0;
  k.at((x0 + x1) / 2, 0, z, 0);
  k.box('deck', len, 0.24, width, 0, y - 0.24, 0).walk(len, width, 0, y, 0);
  for (let x = -len / 2 + 3; x <= len / 2 - 2; x += 9) {
    const wx = (x0 + x1) / 2 + x;
    for (const pz of [-1.7, 1.7]) {
      const g = ground(wx, z + pz);
      k.cyl('tar', 0.18, 0.24, y - g + 1.2, x, g - 1.2, pz, 7);
    }
    k.box('tar', 0.16, 0.16, width - 0.2, x, y - 0.42, 0);
  }
  for (let x = -len / 2 + 14; x < len / 2; x += 30) lampPost(k, x, y, 1.75, 2.9);
  // Ramps at both ends: east up toward the tavern, west down to the Causeway.
  for (const [end, dir] of [[x1, 1], [x0, -1]] as [number, number][]) {
    const run = 14;
    const foot = ground(end + dir * run, z);
    k.at(end + (dir * run) / 2, 0, z, (dir * Math.PI) / 2);
    k.box('deck', width, 0.16, Math.hypot(run, y - foot), 0, (y + foot) / 2 - 0.16, 0, 0, Math.atan2(y - foot, run));
    k.walk(width, run + 0.4, 0, y, 0, 'wood', 0, foot - 0.04);
  }
  out.spots.spine = [];
}

function buildPans(k: Kit, ground: (x: number, z: number) => number, out: Built): void {
  // The pad is flat at −0.6; clay bunds divide it into evaporation pans.
  const cx = -465;
  const cz = 190;
  const w = 224;
  const d = 112;
  k.at(cx, -0.6, cz, 0);
  for (let i = 0; i <= 14; i++) k.box('stoneDark', 0.7, 0.5, d, -w / 2 + (i * w) / 14, -0.08, 0);
  for (let j = 0; j <= 7; j++) k.box('stoneDark', w, 0.5, 0.7, 0, -0.08, -d / 2 + (j * d) / 7);
  const rng = new Rng(77);
  for (let i = 0; i < 14; i++) {
    for (let j = 0; j < 7; j++) {
      const px = -w / 2 + ((i + 0.5) * w) / 14;
      const pz = -d / 2 + ((j + 0.5) * d) / 7;
      const kind = rng.next();
      if (kind < 0.45) k.box('brine', 15, 0.05, 15, px, 0.1, pz);
      else if (kind < 0.8) k.box('salt', 15, 0.06, 15, px, 0.06, pz);
      if (kind > 0.55 && rng.chance(0.5)) for (let n = 0; n < 3; n++) k.cone('salt', rng.range(0.6, 1.1), rng.range(0.5, 0.9), px + rng.range(-5, 5), 0.1, pz + rng.range(-5, 5), 8);
    }
  }
  void ground;
  void out;
}

function buildWeir(k: Kit, head: Kit, out: Built, ground: (x: number, z: number) => number, use: (kind: InteractPoint['kind'], ref: string, label: string, pos: THREE.Vector3) => void): void {
  const L = WEIR.x1 - WEIR.x0;
  const cx = (WEIR.x0 + WEIR.x1) / 2;
  const top = WEIR.top;
  const gal = WEIR.gallery;
  k.at(cx, 0, WEIR.z, 0);
  k.box('stoneDark', L, gal + 10, 9, 0, -10, 0).wall(L, gal + 9.6, 9, 0, -10, 0);
  for (const side of [-1, 1]) k.box('stoneDark', L, top - 2.1 - gal, 2.5, 0, gal, side * 3.25).wall(L - 0.2, top - 2.1 - gal, 2.5, 0, gal, side * 3.25);
  k.box('stoneDark', L, 2.1, 9, 0, top - 2.1, 0);
  k.walk(L + 0.6, 9, 0, top, 0, 'stone').walk(L + 8, 4, 0, gal, 0, 'stone', 0, gal, true);
  for (const side of [-1, 1]) k.box('stone', L, 1, 0.6, 0, top, side * 4.2).wall(L, 1.1, 0.6, 0, top, side * 4.2);
  // Sluice gates on the seaward face, with their winding gear above.
  for (let i = 0; i < 6; i++) {
    const gx = -L / 2 + 18 + i * ((L - 36) / 5);
    k.box('dark', 9, 6.5, 0.5, gx, -4.5, 4.4).box('iron', 8.4, 5.6, 0.3, gx, -3.6 + (i % 2) * 0.8, 4.75);
    for (let b = -3; b <= 3; b++) k.box('iron', 0.14, 6, 0.4, gx + b * 1.2, -4.2, 4.86);
    k.box('stone', 2.2, 1.8, 1.4, gx, top, 3.4).cyl('brass', 0.9, 0.9, 0.14, gx, top + 1.2, 2.6, 14, Math.PI / 2).cyl('iron', 0.1, 0.1, 6, gx, top - 5.6, 4.4, 6);
    // A painted tide scale beside every gate.
    for (let m = -4; m <= 5; m++) k.box(m === 0 ? 'red' : 'salt', m % 2 ? 0.5 : 0.9, 0.08, 0.06, gx + 5.4, m, 4.54);
  }
  // Gallery fittings: lamps, the gate console, the ledger desk.
  for (let x = -L / 2 + 10; x < L / 2; x += 18) {
    k.box('lamp', 0.3, 0.14, 0.3, x, top - 2.26, 0).box('iron', 0.06, 0.3, 0.06, x, top - 2.1 - 0.16, 0);
    out.galleryLights.push(k.point(x, top - 2.5, 0));
  }
  k.box('tar', 3.2, 1.0, 0.8, 0, gal, -1.5).box('brass', 3.0, 0.06, 0.7, 0, gal + 1.0, -1.5);
  for (const lx of [-1, 0, 1]) k.box('iron', 0.08, 0.9, 0.08, lx, gal + 1.0, -1.5, 0, 0.5).sphere('brass', 0.11, lx, gal + 1.75, -1.1);
  k.box('tar', 1, 1.1, 0.7, 4, gal, -1.5).box('paper', 0.8, 0.05, 0.56, 4, gal + 1.12, -1.5, 0, 0.3);
  use('console', 'weir', 'The gate console', k.point(0, gal + 1.3, -0.8));
  use('lore', 'gateledger', 'The gate ledger', k.point(4, gal + 1.3, -0.8));
  // The tide bell, mid-span on the top.
  for (const px of [-1.4, 1.4]) k.cyl('tar', 0.16, 0.2, 4.2, px, top, 0, 6);
  k.box('tar', 3.4, 0.24, 0.3, 0, top + 4.2, 0).cyl('brass', 0.34, 0.9, 1.2, 0, top + 2.8, 0, 14).sphere('brass', 0.36, 0, top + 4.0, 0);
  out.bell.copy(k.point(0, top + 3.2, 0));
  use('bell', 'bell', 'The tide bell', k.point(0, top + 1.6, 0.9));
  // Ramps: west abutment up to the top; east from the top up onto the headland.
  const westG = ground(WEIR.x0 - 6, WEIR.z - 8);
  k.at(WEIR.x0 + 13, 0, WEIR.z - 6.3, Math.PI / 2);
  k.box('stone', 3.4, 0.5, Math.hypot(30, top - westG), 0, (top + westG) / 2 - 0.5, 0, 0, -Math.atan2(top - westG, 30)).walk(3.4, 30, 0, westG, 0, 'stone', 0, top);
  k.box('stoneDark', 3.4, top + 8, 30, 0, -9, 0);
  k.at(cx, 0, WEIR.z, 0).walk(4, 4, -L / 2 + 27.6, top, -5.6, 'stone');
  const eastTop = ground(WEIR.x1 + 46, WEIR.z);
  head.at(WEIR.x1 + 22, 0, WEIR.z, Math.PI / 2);
  head.box('stone', 5, 0.6, Math.hypot(46, eastTop - top), 0, (top + eastTop) / 2 - 0.6, 0, 0, -Math.atan2(eastTop - top, 46)).walk(5, 46.6, 0, top, 0, 'stone', 0, eastTop + 0.05);
  for (let i = 0; i < 5; i++) head.box('stoneDark', 4.4, top + (eastTop - top) * ((i + 0.5) / 5) + 9, 1.2, 0, -10, -18 + i * 9);
  for (const side of [-1, 1]) head.box('stone', 0.5, 0.9, 47, side * 2.6, (top + eastTop) / 2 - 0.1, 0, 0, -Math.atan2(eastTop - top, 46)).wall(0.5, 30, 47, side * 2.9, 0, 0);
  out.spots.weir = [k.point(-30, top, 1), k.point(20, top, -1.4), k.point(0, gal, 0.8)];
}

function buildDrowned(k: Kit, out: Built, use: (kind: InteractPoint['kind'], ref: string, label: string, pos: THREE.Vector3) => void): void {
  const { x, z } = PLACES.drowned;
  const base = -3.9;
  const rng = new Rng(4041);
  k.at(x, base, z, 0.18);
  // A street grid the sea kept: wall stumps, door arches, a market cross.
  for (let i = 0; i < 26; i++) {
    const wx = rng.range(-70, 70);
    const wz = rng.range(-52, 52);
    if (Math.hypot(wx - 12, wz - 8) < 12) continue;
    const len = rng.range(3, 9);
    const h = rng.range(0.8, 3.6);
    const ry = rng.chance(0.5) ? 0 : Math.PI / 2;
    k.box('barnacle', len, h, 0.8, wx, -0.2, wz, ry).wall(len, h, 0.8, wx, -0.2, wz, ry);
    if (rng.chance(0.4)) k.box('barnacle', 0.9, h * 0.6, rng.range(2, 5), wx + (ry ? 0 : len / 2), -0.2, wz + (ry ? len / 2 : 0), ry);
    if (rng.chance(0.3)) k.sphere('kelp', 0.5, wx, h - 0.1, wz, true, 0.5);
  }
  for (const [ax, az, ry] of [[-30, 0, 0], [34, -22, Math.PI / 2], [-8, 34, 0]] as [number, number, number][]) {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    k.box('barnacle', 1, 4.2, 1, ax - 1.6 * c, -0.2, az + 1.6 * s).box('barnacle', 1, 4.2, 1, ax + 1.6 * c, -0.2, az - 1.6 * s).box('barnacle', 4.6, 0.9, 1.1, ax, 4, az, ry);
  }
  k.cyl('barnacle', 1.6, 2, 0.8, -6, -0.2, -6, 8).cyl('barnacle', 0.35, 0.5, 4.6, -6, 0.6, -6, 8).box('barnacle', 2.2, 0.4, 0.4, -6, 4.2, -6);
  for (let i = 0; i < 40; i++) k.box('barnacle', rng.range(1.2, 2.6), 0.16, rng.range(1.2, 2.6), rng.range(-40, 40), -0.06, rng.range(-3, 3) + (i % 2 ? 8 : -20), rng.range(0, 1));
  // The old Vask counting house: three and a half walls and a strongbox the tide could not lift.
  k.at(PLACES.countingHouse.x, base, PLACES.countingHouse.z, 0.18);
  k.box('barnacle', 9, 0.3, 7, 0, -0.1, 0);
  k.box('barnacle', 9, 3.4, 0.7, 0, 0, -3.5).wall(9, 3.4, 0.7, 0, 0, -3.5);
  k.box('barnacle', 0.7, 2.6, 7, -4.5, 0, 0).wall(0.7, 2.6, 7, -4.5, 0, 0);
  k.box('barnacle', 0.7, 1.4, 4, 4.5, 0, -1.5).wall(0.7, 1.4, 4, 4.5, 0, -1.5);
  k.box('barnacle', 3, 2.2, 0.7, -3, 0, 3.5).wall(3, 2.2, 0.7, -3, 0, 3.5).box('barnacle', 2.4, 1, 0.7, 3.3, 0, 3.5).wall(2.4, 1, 0.7, 3.3, 0, 3.5);
  k.box('iron', 1.3, 0.8, 0.9, -2.6, 0.2, -2.4).box('brass', 1.36, 0.08, 0.96, -2.6, 0.5, -2.4).box('brass', 0.2, 0.26, 0.06, -2.6, 0.56, -1.92);
  use('strongbox', 'strongbox', 'A strongbox, bolted to the floor', k.point(-2.6, 1.2, -1.6));
  k.box('barnacle', 2.6, 0.2, 0.5, 0, 3.4, 3.5).box('brass', 1.4, 0.4, 0.06, 0, 2.6, 3.9);
  out.spots.drowned = [k.point(0, 0.2, 6)];
}

function buildMoor(k: Kit, out: Built, ground: (x: number, z: number) => number, use: (kind: InteractPoint['kind'], ref: string, label: string, pos: THREE.Vector3) => void): void {
  const rng = new Rng(909);
  // The Reckoning Stones: one stone per metre of the highest tide anyone remembers.
  const { x, z } = PLACES.stones;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const sx = x + Math.cos(a) * 11;
    const sz = z + Math.sin(a) * 11;
    k.at(sx, ground(sx, sz), sz, a);
    const h = 1.6 + i * 0.42;
    k.box('stone', 1.3, h, 0.7, 0, -0.4, 0, 0, rng.range(-0.08, 0.08), rng.range(-0.06, 0.06)).wall(1.3, h, 0.7, 0, -0.4, 0);
  }
  k.at(x, ground(x, z), z, 0).cyl('stone', 1.6, 1.8, 0.5, 0, -0.1, 0, 10).box('brass', 0.9, 0.05, 0.9, 0, 0.42, 0, 0.6);
  use('lore', 'stones', 'The Reckoning Stones', k.point(0, 1.2, 0));
  // Windmills that pump the high cisterns.
  for (const [mx, mz] of [[-120, -300], [-210, -340], [10, -330]]) {
    const g = ground(mx, mz);
    k.at(mx, g, mz, 0);
    k.cyl('plaster', 2.2, 3.6, 11, 0, -0.5, 0, 12).wall(6.6, 11, 6.6, 0, -0.5, 0).cone('shingle', 2.8, 2.6, 0, 10.5, 0, 12).box('teal', 1, 2, 0.2, 0, 0, 3.5);
    out.mills.push(k.point(0, 10.2, 3.0));
  }
  // The cistern: a stone-ringed pool on the moor, with an old brass gauge.
  const c = PLACES.cistern;
  const cg = ground(c.x, c.z);
  k.at(c.x, cg, c.z, 0);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    k.box('stone', 2.2, 0.9, 1, Math.cos(a) * 5, -0.3, Math.sin(a) * 5, -a + Math.PI / 2).wall(2.2, 0.9, 1, Math.cos(a) * 5, -0.3, Math.sin(a) * 5, -a + Math.PI / 2);
  }
  k.cyl('brine', 4.6, 4.6, 0.1, 0, 0.1, 0, 20).cyl('brass', 0.08, 0.1, 3, 5.6, 0, 0, 6).box('brass', 0.5, 0.5, 0.06, 5.6, 2.4, 0.1);
  use('lore', 'cistern', 'The high cistern', k.point(5.6, 1.4, 0.6));
}

/** Roads as ribbons draped on the terrain, a hand above the ground. */
function buildRoads(mats: Materials, field: HeightField, parent: THREE.Group): void {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  for (const road of ROADS) {
    const pts: [number, number][] = [];
    for (let i = 0; i < road.length - 1; i++) {
      const a = NODE[road[i]];
      const b = NODE[road[i + 1]];
      const n = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 3));
      for (let s = 0; s < n; s++) pts.push([a.x + ((b.x - a.x) * s) / n, a.z + ((b.z - a.z) * s) / n]);
    }
    const last = NODE[road[road.length - 1]];
    pts.push([last.x, last.z]);
    let run = 0;
    const start = pos.length / 3;
    pts.forEach(([x, z], i) => {
      const [px, pz] = pts[Math.max(0, i - 1)];
      const [nx, nz] = pts[Math.min(pts.length - 1, i + 1)];
      const len = Math.hypot(nx - px, nz - pz) || 1;
      const ox = (-(nz - pz) / len) * 1.9;
      const oz = ((nx - px) / len) * 1.9;
      if (i > 0) run += Math.hypot(x - px, z - pz);
      for (const side of [-1, 1]) {
        const vx = x + ox * side;
        const vz = z + oz * side;
        pos.push(vx, field.at(vx, vz) + 0.07, vz);
        uv.push(side * 0.6 + 0.5, run / 3);
      }
      if (i > 0) {
        const o = start + (i - 1) * 2;
        idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      }
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mats.map.road);
  mesh.receiveShadow = true;
  mesh.name = 'roads';
  parent.add(mesh);
}
