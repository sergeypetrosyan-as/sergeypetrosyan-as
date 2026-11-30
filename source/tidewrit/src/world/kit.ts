import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Surface } from '../game/api.ts';
import type { Collision } from './collision.ts';
import type { MatKey, Materials } from './materials.ts';

/**
 * A carpenter's kit: places boxes, posts, roofs and cones in a local frame, bakes them into
 * world space, and finally merges everything that shares a material into a single mesh.
 * It also registers the matching floors and walls with the collision world.
 */
export class Kit {
  private parts = new Map<MatKey, THREE.BufferGeometry[]>();
  private frame = new THREE.Matrix4();
  private fx = 0;
  private fy = 0;
  private fz = 0;
  private frot = 0;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private mats: Materials;
  private col: Collision;

  constructor(mats: Materials, col: Collision) {
    this.mats = mats;
    this.col = col;
  }

  /** Set the local frame: origin and heading. All following calls are relative to it. */
  at(x: number, y: number, z: number, rot = 0): this {
    this.fx = x;
    this.fy = y;
    this.fz = z;
    this.frot = rot;
    this.frame.makeRotationY(rot).setPosition(x, y, z);
    return this;
  }

  private push(mat: MatKey, geo: THREE.BufferGeometry, x: number, y: number, z: number, ry: number, rx = 0, rz = 0): void {
    this.e.set(rx, ry, rz, 'YXZ');
    this.m.compose(new THREE.Vector3(x, y, z), this.q.setFromEuler(this.e), new THREE.Vector3(1, 1, 1));
    this.m.premultiply(this.frame);
    geo.applyMatrix4(this.m);
    let list = this.parts.get(mat);
    if (!list) this.parts.set(mat, (list = []));
    list.push(geo.index ? geo.toNonIndexed() : geo);
  }

  /** Box with its base centre at (x, y, z). UVs are scaled so textures tile at world size. */
  box(mat: MatKey, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0): this {
    const geo = new THREE.BoxGeometry(w, h, d);
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    const s = this.mats.scale[mat];
    const dims: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) {
      for (let v = 0; v < 4; v++) {
        const i = f * 4 + v;
        uv.setXY(i, (uv.getX(i) * dims[f][0]) / s, (uv.getY(i) * dims[f][1]) / s);
      }
    }
    geo.translate(0, h / 2, 0);
    this.push(mat, geo, x, y, z, ry, rx, rz);
    return this;
  }

  cyl(mat: MatKey, rTop: number, rBot: number, h: number, x: number, y: number, z: number, seg = 8, rx = 0, rz = 0): this {
    const geo = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1);
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    const s = this.mats.scale[mat];
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * Math.PI * 2 * Math.max(rTop, rBot)) / s, (uv.getY(i) * h) / s);
    geo.translate(0, h / 2, 0);
    this.push(mat, geo, x, y, z, 0, rx, rz);
    return this;
  }

  cone(mat: MatKey, r: number, h: number, x: number, y: number, z: number, seg = 10): this {
    return this.cyl(mat, 0.001, r, h, x, y, z, seg);
  }

  sphere(mat: MatKey, r: number, x: number, y: number, z: number, half = false, sy = 1): this {
    const geo = new THREE.SphereGeometry(r, 14, half ? 7 : 10, 0, Math.PI * 2, 0, half ? Math.PI / 2 : Math.PI);
    geo.scale(1, sy, 1);
    this.push(mat, geo, x, y, z, 0);
    return this;
  }

  /** Gable roof: ridge runs along local x. `w` across the ridge direction, `d` the span, `h` the rise. */
  gable(mat: MatKey, w: number, d: number, h: number, x: number, y: number, z: number, ry = 0, gableMat?: MatKey): this {
    const s = this.mats.scale[mat];
    const hw = w / 2;
    const hd = d / 2;
    const slope = Math.hypot(hd, h);
    const pos: number[] = [];
    const uv: number[] = [];
    const quad = (a: number[], b: number[], c: number[], e: number[], uw: number, vh: number): void => {
      pos.push(...a, ...b, ...c, ...a, ...c, ...e);
      uv.push(0, 0, uw, 0, uw, vh, 0, 0, uw, vh, 0, vh);
    };
    quad([-hw, 0, hd], [hw, 0, hd], [hw, h, 0], [-hw, h, 0], w / s, slope / s);
    quad([hw, 0, -hd], [-hw, 0, -hd], [-hw, h, 0], [hw, h, 0], w / s, slope / s);
    const roof = new THREE.BufferGeometry();
    roof.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    roof.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    roof.computeVertexNormals();
    this.push(mat, roof, x, y, z, ry);
    // Gable ends, inset slightly under the overhang.
    const gm = gableMat ?? mat;
    const gs = this.mats.scale[gm];
    const ends = new THREE.BufferGeometry();
    const ix = hw - 0.35;
    ends.setAttribute('position', new THREE.Float32BufferAttribute([ix, 0, hd, ix, 0, -hd, ix, h, 0, -ix, 0, -hd, -ix, 0, hd, -ix, h, 0], 3));
    ends.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, d / gs, 0, hd / gs, h / gs, 0, 0, d / gs, 0, hd / gs, h / gs], 2));
    ends.computeVertexNormals();
    this.push(gm, ends, x, y, z, ry);
    return this;
  }

  /** Arbitrary geometry (already in its own local space) under the current frame. */
  geo(mat: MatKey, geometry: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0): this {
    if (!geometry.attributes.uv) {
      const n = geometry.attributes.position.count;
      geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
    }
    this.push(mat, geometry, x, y, z, ry, rx, rz);
    return this;
  }

  private world(x: number, z: number): [number, number] {
    const c = Math.cos(this.frot);
    const s = Math.sin(this.frot);
    return [this.fx + x * c + z * s, this.fz - x * s + z * c];
  }

  /** A floor: `w` × `d` rectangle centred at local (x, z), at local height y (y1 at the +z edge for a ramp). */
  walk(w: number, d: number, x: number, y: number, z: number, surface: Surface = 'wood', ry = 0, y1 = y, indoor = false): this {
    const [cx, cz] = this.world(x, z);
    const rot = this.frot + ry;
    this.col.addWalkable({ cx, cz, hx: w / 2, hz: d / 2, cos: Math.cos(rot), sin: Math.sin(rot), y0: this.fy + y, y1: this.fy + y1, surface, indoor });
    return this;
  }

  /** A wall: blocks walking bodies between local heights y and y + h. */
  wall(w: number, h: number, d: number, x: number, y: number, z: number, ry = 0): this {
    const [cx, cz] = this.world(x, z);
    const rot = this.frot + ry;
    this.col.addBlocker({ cx, cz, hx: w / 2, hz: d / 2, cos: Math.cos(rot), sin: Math.sin(rot), y0: this.fy + y, y1: this.fy + y + h });
    return this;
  }

  /** Local point → world position (for lamps, markers, spawn spots). */
  point(x: number, y: number, z: number): THREE.Vector3 {
    const [wx, wz] = this.world(x, z);
    return new THREE.Vector3(wx, this.fy + y, wz);
  }

  /** Merge everything placed so far into one mesh per material. */
  build(name: string): THREE.Group {
    const group = new THREE.Group();
    group.name = name;
    for (const [key, list] of this.parts) {
      const clean = list.map((g) => {
        for (const attr of Object.keys(g.attributes)) if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') g.deleteAttribute(attr);
        return g;
      });
      const merged = mergeGeometries(clean, false);
      if (!merged) continue;
      for (const g of list) g.dispose();
      const mesh = new THREE.Mesh(merged, this.mats.map[key]);
      mesh.castShadow = key !== 'window' && key !== 'lamp' && key !== 'road' && key !== 'brine';
      mesh.receiveShadow = true;
      mesh.name = `${name}:${key}`;
      group.add(mesh);
    }
    this.parts.clear();
    return group;
  }
}
