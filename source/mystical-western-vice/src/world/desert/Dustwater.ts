import type * as THREE from 'three';
import { ANCHORS, GALLERY, SEATS } from '../WorldMap';
import { barrel, boardwalk, buildFacade, buildShell, chair, counter, crate, fence, lantern, roundTable, shelf } from './Interiors';
import { Site, SURFACE, TONE, type BuildContext } from './Kit';
import type { Machines } from './Machines';

const BOTTLES = [TONE.wine, TONE.saddle, TONE.bone, TONE.ember, TONE.tan] as const;
const GOODS = [TONE.canvas, TONE.rust, TONE.saddle, TONE.woodLight, TONE.bone] as const;

function saloon(site: Site): void {
  buildShell(site, 'saloon', { wall: TONE.wood, kind: SURFACE.wood, floor: TONE.woodLight, roof: TONE.woodDark, front: { text: 'THE CARVED MOON', sub: 'SALOON · ROOMS · WHISKEY', color: TONE.ember, rise: 2.8 } });
  counter(site, -304, -294, -19.4, -18.6);
  shelf(site, -303.6, -294.4, -21.4, true, BOTTLES);
  site.box(-299, 2.95, -21.5, 3, 0.9, 0.06, TONE.bone);
  for (const x of [-303, -301, -297, -295]) site.box(x, 1.08, -19, 0.1, 0.24, 0.1, BOTTLES[Math.abs(x) % BOTTLES.length]);
  roundTable(site, -303.5, -12.5);
  roundTable(site, -294.5, -12.5);
  for (const seat of SEATS.slice(0, 4)) chair(site, seat.x, seat.z, seat.yaw);
  // Upright piano against the east wall; the pianist sits at ANCHORS.saloonPianist facing it.
  site.box(-292.05, 0, -16.5, 0.9, 1.35, 1.8, TONE.woodDark, SURFACE.wood, { collide: true });
  site.box(-292.6, 0.8, -16.5, 0.3, 0.06, 1.6, TONE.bone);
  site.box(ANCHORS.saloonPianist.x, 0, ANCHORS.saloonPianist.z, 0.4, 0.45, 0.4, TONE.wood, SURFACE.wood);
  // Wagon-wheel chandelier.
  site.cyl(-299, 3.3, -14, 1.1, 1.1, 0.08, TONE.woodDark, SURFACE.wood, { seg: 12 });
  site.box(-299, 3.38, -14, 0.05, 0.8, 0.05, TONE.iron);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    site.glowSphere(-299 + Math.cos(a) * 1.0, 3.48, -14 + Math.sin(a) * 1.0, 0.09, 0xffc58a, 2.4);
  }
  boardwalk(site, -307, -291, -8, -5.5, 'S', -299);
  for (const seat of SEATS.slice(4, 6)) {
    site.box(seat.x, 0.1, seat.z, 1.5, 0.42, 0.45, TONE.wood, SURFACE.wood);
    site.box(seat.x, 0.52, seat.z - 0.24, 1.5, 0.5, 0.06, TONE.wood, SURFACE.wood);
  }
  lantern(site, -301.2, 2.7, -7.6);
  fence(site, -306.4, -5.15, -303.8, -5.15, 1.0);
  barrel(site, -290.3, -12);
  barrel(site, -290.3, -13.3);
  crate(site, -290.4, -15.2, 0.9, 0.3);
}

function mercantile(site: Site): void {
  buildShell(site, 'mercantile', { wall: TONE.woodLight, kind: SURFACE.wood, floor: TONE.wood, roof: TONE.woodDark, front: { text: 'DUSTWATER MERCANTILE', sub: 'DRY GOODS · TONICS · DYNAMITE', color: TONE.tan } });
  counter(site, -336, -326, -17.6, -16.8);
  shelf(site, -337.6, -324.4, -19.4, true, GOODS);
  shelf(site, -18.6, -10.4, -338.4, false, GOODS);
  site.collider(-338.3, -14.5, 0.5, 8.4, 2.8);
  shelf(site, -18.6, -10.4, -323.6, false, GOODS);
  site.collider(-323.7, -14.5, 0.5, 8.4, 2.8);
  for (const [x, z] of [[-336.6, -9.4], [-335.6, -9.2], [-336.2, -10.3]]) site.sphere(x, 0.3, z, 0.42, TONE.canvas, SURFACE.canvas, 0.75);
  barrel(site, -325.4, -9.3);
  site.box(-327.2, 1.08, -17.2, 0.5, 0.3, 0.4, TONE.iron, SURFACE.metal);
  boardwalk(site, -339, -323, -8, -5.5, 'S', -331);
  lantern(site, -333.2, 2.7, -7.6);
  crate(site, -336.8, -6.7, 0.8, 0.2, 0.1);
}

function gunsmith(site: Site): void {
  buildShell(site, 'gunsmith', { wall: TONE.woodDark, kind: SURFACE.wood, floor: TONE.wood, roof: TONE.iron, roofKind: SURFACE.metal, front: { text: 'IRON & POWDER', sub: 'GUNSMITH', color: TONE.bone } });
  counter(site, -336, -326, 16.8, 17.6);
  // Rifle rack behind the keeper.
  site.box(-331, 1.5, 19.5, 6, 1.4, 0.08, TONE.wood, SURFACE.wood);
  for (let i = 0; i < 6; i++) {
    site.box(-333.5 + i, 1.65, 19.42, 0.08, 1.1, 0.06, TONE.iron, SURFACE.metal, { rotZ: 0.12 });
    site.box(-333.5 + i, 1.6, 19.4, 0.12, 0.4, 0.07, TONE.wood, SURFACE.wood, { rotZ: 0.12 });
  }
  // Paper targets on the side walls.
  for (const z of [11, 14]) {
    site.box(-338.57, 1.4, z, 0.03, 1.0, 0.8, TONE.bone);
    site.box(-338.55, 1.75, z, 0.03, 0.3, 0.3, TONE.ember);
    site.box(-323.43, 1.4, z, 0.03, 1.0, 0.8, TONE.bone);
    site.box(-323.45, 1.75, z, 0.03, 0.3, 0.3, TONE.ember);
  }
  crate(site, -337.4, 9.4, 0.9, 0.05);
  site.box(-327, 1.08, 17.2, 0.6, 0.12, 0.3, TONE.iron, SURFACE.metal);
  boardwalk(site, -339, -323, 5.5, 8, 'N', -331);
  lantern(site, -328.8, 2.7, 7.6);
  fence(site, -338.4, 5.15, -335.8, 5.15, 1.0);
  barrel(site, -340, 13.5);
  barrel(site, -340.2, 14.9);
}

function gallery(site: Site): void {
  const stand = ANCHORS.galleryStand;
  site.box(stand.x, 0, stand.z + 1.1, 3, 0.03, 0.2, TONE.bone);
  site.box(stand.x, 0, stand.z, 1.6, 0.025, 1.6, TONE.woodLight, SURFACE.wood);
  const x0 = GALLERY.xs[0] - 1, x1 = GALLERY.xs[GALLERY.xs.length - 1] + 1;
  site.box((x0 + x1) / 2, GALLERY.y - 0.1, GALLERY.z, x1 - x0, 0.1, 0.22, TONE.wood, SURFACE.wood);
  for (const x of [x0 + 0.2, (x0 + x1) / 2, x1 - 0.2]) site.box(x, 0, GALLERY.z, 0.16, GALLERY.y - 0.1, 0.16, TONE.woodDark, SURFACE.wood);
  site.collider((x0 + x1) / 2, GALLERY.z, x1 - x0, 0.24, GALLERY.y);
  site.box((x0 + x1) / 2, 0, GALLERY.z + 2, x1 - x0 + 2, 3.2, 0.3, TONE.woodDark, SURFACE.wood, { collide: true });
  site.box((x0 + x1) / 2, 1.6, GALLERY.z + 1.83, 1.2, 1.2, 0.03, TONE.bone);
  site.box((x0 + x1) / 2, 1.95, GALLERY.z + 1.81, 0.45, 0.45, 0.03, TONE.ember);
  site.sign('TEN BOTTLES', stand.x - 4.6, 2.2, stand.z, Math.PI / 2, 2.6, 0.8, TONE.tan, 'steady', 'A DOLLAR A MISS');
  site.box(stand.x - 4.7, 0, stand.z, 0.14, 1.8, 0.14, TONE.woodDark, SURFACE.wood);
}

function marshalOffice(site: Site): void {
  buildShell(site, 'marshal', { wall: TONE.adobe, kind: SURFACE.adobe, floor: TONE.wood, roof: TONE.woodDark, front: { text: 'MARSHAL', sub: 'RED BASIN TERRITORY', color: TONE.bone, rise: 2 } });
  site.box(-300.9, 0, -33, 1.0, 0.8, 2.4, TONE.woodDark, SURFACE.wood, { collide: true });
  site.box(-300.9, 0.8, -32.4, 0.3, 0.25, 0.4, TONE.iron);
  site.glowBox(-300.9, 0.82, -33.8, 0.16, 0.24, 0.16, 0xffb27a, 2);
  // Cell in the north-east corner.
  for (let x = -301; x <= -297.5; x += 0.3) site.box(x, 0, -35.5, 0.06, 4.2, 0.06, TONE.iron, SURFACE.metal);
  for (let z = -37.5; z < -35.5; z += 0.3) site.box(-301, 0, z, 0.06, 4.2, 0.06, TONE.iron, SURFACE.metal);
  site.collider(-299.2, -35.5, 3.7, 0.16, 4.2);
  site.collider(-301, -36.55, 0.16, 2.1, 4.2);
  site.box(-298.6, 0.35, -37, 1.9, 0.12, 0.7, TONE.canvas, SURFACE.canvas);
  for (const z of [-30.2, -29.2]) site.box(-297.43, 1.5, z, 0.03, 0.7, 0.5, TONE.bone);
  // Bounty board on the street wall, read from ANCHORS.bountyBoard.
  const b = ANCHORS.bountyBoard;
  site.box(-307.08, 1.0, b.z, 0.08, 1.4, 2.0, TONE.woodDark, SURFACE.wood);
  for (const [dz, dy] of [[-0.6, 1.7], [0, 1.6], [0.6, 1.75], [-0.3, 1.15], [0.4, 1.2]]) site.box(-307.14, dy, b.z + dz, 0.02, 0.42, 0.34, TONE.bone);
  site.box(-307.15, 2.5, b.z, 0.02, 0.2, 1.4, TONE.ember);
  lantern(site, -307.5, 2.7, -31.4);
}

function stable(site: Site): void {
  buildShell(site, 'stable', { wall: TONE.wood, kind: SURFACE.wood, floor: TONE.stoneDark, roof: TONE.rust, roofKind: SURFACE.metal, front: { text: 'COYOTE CUSTOMS', sub: 'REPAIRS · PAINT · NO QUESTIONS', color: TONE.red, rise: 1.7 } });
  for (const x of [-306.8, -293.2]) site.box(x, 0, 8.2, 0.4, 4.2, 0.4, TONE.woodDark, SURFACE.wood, { collide: true });
  site.box(-306.2, 0, 16, 0.8, 0.9, 7, TONE.woodDark, SURFACE.wood, { collide: true });
  for (const z of [13.5, 15, 16.8, 18.4]) site.box(-306.2, 0.9, z, 0.4, 0.14, 0.5, z > 16 ? TONE.rust : TONE.iron, SURFACE.metal);
  for (let i = 0; i < 3; i++) site.cyl(-294.2, i * 0.26, 21, 0.4, 0.4, 0.25, TONE.dark, SURFACE.plain, { seg: 10 });
  site.collider(-294.2, 21, 0.7, 0.7, 0.8);
  const bay = ANCHORS.stableBay;
  for (const ox of [-0.9, 0.9]) site.box(bay.x + ox, 0.03, bay.z + 1, 0.5, 0.02, 4.4, TONE.ember);
  for (const dz of [-1.4, 3.4]) site.box(bay.x, 0.03, bay.z + dz, 3.2, 0.02, 0.12, TONE.bone);
  site.glowBox(-300, 3.9, 15, 0.3, 0.12, 3, 0xffd9b0, 1.6);
}

function landmarks(site: Site, machines: Machines): void {
  // Bell tower beside the town-bell anchor.
  site.box(-337, 0, -36, 2.4, 6.5, 2.4, TONE.adobeLight, SURFACE.adobe, { collide: true });
  for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) site.box(-337 + ox, 6.5, -36 + oz, 0.25, 2, 0.25, TONE.woodDark, SURFACE.wood);
  site.gable(-338.4, -335.6, -37.4, -34.6, 8.5, 1.2, TONE.wine, SURFACE.wood, true);
  site.cyl(-337, 7.0, -36, 0.25, 0.55, 0.8, TONE.rust, SURFACE.metal, { seg: 10 });
  site.block(-338.2, -335.8, -37.2, -34.8, 'structure');
  // Water tower: the shard underneath stays reachable between the legs.
  for (const [ox, oz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) site.box(-290 + ox, 0, 32 + oz, 0.3, 6, 0.3, TONE.woodDark, SURFACE.wood, { collide: true });
  for (const y of [2, 4.2]) {
    site.box(-290, y, 30, 4.2, 0.12, 0.12, TONE.wood, SURFACE.wood);
    site.box(-290, y, 34, 4.2, 0.12, 0.12, TONE.wood, SURFACE.wood);
    site.box(-292, y, 32, 0.12, 0.12, 4.2, TONE.wood, SURFACE.wood);
    site.box(-288, y, 32, 0.12, 0.12, 4.2, TONE.wood, SURFACE.wood);
  }
  site.box(-290, 6, 32, 4.8, 0.2, 4.8, TONE.woodDark, SURFACE.wood);
  site.cyl(-290, 6.2, 32, 2.5, 2.5, 3.2, TONE.wood, SURFACE.wood, { seg: 14 });
  site.cyl(-290, 9.4, 32, 0.1, 2.8, 1.3, TONE.woodDark, SURFACE.wood, { seg: 14 });
  site.block(-292.5, -287.5, 29.5, 34.5, 'structure');
  machines.windmill(site, -345, 34, Math.PI / 2);
  // Wagon parked east of the stable.
  site.box(-287, 0.75, 12, 3.2, 0.7, 1.5, TONE.wood, SURFACE.wood);
  site.box(-287, 0.65, 12, 3.4, 0.12, 1.2, TONE.woodDark, SURFACE.wood);
  for (const [ox, oz] of [[-1.1, -0.85], [1.1, -0.85], [-1.1, 0.85], [1.1, 0.85]]) site.cyl(-287 + ox, 0.6, 12 + oz, 0.6, 0.6, 0.1, TONE.woodDark, SURFACE.wood, { rotX: Math.PI / 2, seg: 12 });
  site.box(-284.6, 0.7, 12, 1.8, 0.08, 0.1, TONE.woodDark, SURFACE.wood);
  site.collider(-287, 12, 3.4, 1.9, 1.5);
  // Trough and stock by the mercantile.
  site.box(-341, 0, -11, 0.7, 0.55, 2, TONE.wood, SURFACE.wood, { collide: true });
  site.box(-341, 0.45, -11, 0.5, 0.06, 1.8, 0x3a3030);
  // Duel marks painted across Main Street.
  for (const a of [ANCHORS.duelPlayer, ANCHORS.duelRival]) site.box(a.x, 0.02, a.z + (a.z < 30 ? -0.9 : 0.9), 8, 0.02, 0.14, TONE.bone);
  // Street lantern post at the crossroads corner.
  site.box(-308.6, 0, 6.6, 0.16, 3.2, 0.16, TONE.iron);
  lantern(site, -308.6, 3.3, 6.6, 20);
  machines.hangingSign(site, -310.4, 3.0, -15, 0, TONE.wine);
  machines.hangingSign(site, -319.6, 3.0, 14, 0, TONE.woodDark);
}

function townBlocks(site: Site): void {
  buildFacade(site, -307, -295, -58, -47, { wall: TONE.adobeLight, kind: SURFACE.adobe, height: 5, front: 'W', sign: { text: 'BASIN BANK', sub: 'EST. 1886', color: TONE.tan } });
  buildFacade(site, -335, -323, -31, -23, { wall: TONE.plaster, kind: SURFACE.wood, height: 4.2, front: 'E', sign: { text: 'BARBER', sub: 'SHAVE · BATH · TEETH', color: TONE.ember } });
  buildFacade(site, -335, -323, -50, -40, { wall: TONE.woodDark, kind: SURFACE.wood, height: 4.4, front: 'E', sign: { text: 'UNDERTAKER', sub: 'COFFINS TO MEASURE', color: TONE.bone } });
  buildFacade(site, -337, -323, 42, 54, { wall: TONE.woodLight, kind: SURFACE.wood, height: 6.5, front: 'E', sign: { text: 'BOARDING HOUSE', sub: 'BEDS · NO QUESTIONS', color: TONE.tan } });
  buildFacade(site, -307, -295, 26, 36, { wall: TONE.wood, kind: SURFACE.wood, height: 4.6, front: 'W', sign: { text: 'FEED & LIVERY', color: TONE.bone } });
  buildFacade(site, -307, -297, 40, 50, { wall: TONE.adobe, kind: SURFACE.adobe, height: 4.2, front: 'W', sign: { text: 'ASSAY OFFICE', sub: 'MOON SILVER WEIGHED', color: TONE.tan } });
  buildFacade(site, -352, -343, -18, -8, { wall: TONE.plaster, kind: SURFACE.adobe, height: 4, front: 'S', sign: { text: 'DENTIST', sub: 'PAINLESS, MOSTLY', color: TONE.ember } });
  // Coffins leaning outside the undertaker.
  for (const z of [-48.6, -47.4]) site.box(-322.6, 0.1, z, 0.25, 1.9, 0.7, TONE.wood, SURFACE.wood, { rotZ: 0.14 });
  boardwalk(site, -310, -307, -58, -5.5, 'W', -33);
  boardwalk(site, -310, -307, 5.5, 50, 'W');
  boardwalk(site, -323, -320, -50, -5.5, 'E');
  boardwalk(site, -323, -320, 5.5, 54, 'E');
}

/** Dustwater: the false-front frontier town at the Route 19 / Main Street crossing. */
export function buildDustwater(ctx: BuildContext, parent: THREE.Object3D, machines: Machines): void {
  ctx.clear.addRect(-356, -62, -284, 58);
  const north = new Site(ctx, 'dustwater-north');
  saloon(north);
  mercantile(north);
  marshalOffice(north);
  north.finish(parent);
  const south = new Site(ctx, 'dustwater-south');
  gunsmith(south);
  gallery(south);
  stable(south);
  south.finish(parent);
  const town = new Site(ctx, 'dustwater-streets');
  townBlocks(town);
  landmarks(town, machines);
  town.finish(parent);
}
