import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/** Surface description packed into vertex attributes, so a whole zone of props is one draw call. */
export interface Mat { c: number; r: number; m?: number; e?: number; t: number }
export const M = {
  oak: { c: 0x4a2c1c, r: 0.62, t: 1 }, oakDark: { c: 0x2a1812, r: 0.55, t: 1 }, deal: { c: 0x7a5636, r: 0.75, t: 1 },
  brass: { c: 0xb98a3e, r: 0.34, m: 0.9, t: 2 }, brassBright: { c: 0xd6a552, r: 0.24, m: 0.95, t: 2 }, felt: { c: 0x5a1218, r: 0.98, t: 3 }, feltDark: { c: 0x2c0b0f, r: 1, t: 3 },
  iron: { c: 0x2b2a2c, r: 0.6, m: 0.7, t: 4 }, paper: { c: 0xc9b48c, r: 0.92, t: 6 }, enamel: { c: 0xd9d2c0, r: 0.25, t: 6 }, ink: { c: 0x0d0b0d, r: 0.5, t: 0 },
  salt: { c: 0x9a8078, r: 0.7, t: 5 }, saltWhite: { c: 0x5e504c, r: 0.62, t: 5 }, coal: { c: 0x141316, r: 0.42, t: 5 }, bone: { c: 0xc7b096, r: 0.58, t: 5 },
  amber: { c: 0xff8a3a, r: 0.6, e: 3.2, t: 5 }, rose: { c: 0xff6240, r: 0.6, e: 2.4, t: 5 }, pale: { c: 0xb8cfe6, r: 0.6, e: 1.6, t: 0 }, flame: { c: 0xffc070, r: 1, e: 9, t: 0 },
  leather: { c: 0x2a1a14, r: 0.62, t: 6 }, wool: { c: 0x23272e, r: 0.98, t: 3 }, cloth: { c: 0x6b5c4c, r: 0.96, t: 3 }, wax: { c: 0xcfc0a0, r: 0.4, t: 0 },
} satisfies Record<string, Mat>;

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _n = new THREE.Matrix3(), _c = new THREE.Color();

export class Kit {
  private pos: number[] = []; private nor: number[] = []; private col: number[] = []; private pm: number[] = []; private idx: number[] = []; private ao: number[] = [];
  /** Local frame applied to everything added until changed. */
  frame = new THREE.Matrix4();
  at(x: number, y: number, z: number, ry = 0, fn?: () => void) {
    const old = this.frame.clone(); this.frame.multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));
    if (fn) { fn(); this.frame = old; } return this;
  }
  add(g: THREE.BufferGeometry, mat: Mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz)).premultiply(this.frame);
    _n.getNormalMatrix(_m); _c.setHex(mat.c);
    const P = g.attributes.position!, N = g.attributes.normal!, C = g.attributes.color, B = g.attributes.bake, Q = g.attributes.pm, base = this.pos.length / 3, v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(_m); this.pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize(); this.nor.push(v.x, v.y, v.z);
      if (C) this.col.push(C.getX(i), C.getY(i), C.getZ(i)); else this.col.push(_c.r, _c.g, _c.b);
      if (Q) this.pm.push(Q.getX(i) * 255, Q.getY(i) * 255, Q.getZ(i) * 255, Q.getW(i) * 255); else this.pm.push(mat.r * 255, (mat.m ?? 0) * 255, Math.min(255, ((mat.e ?? 0) / 10) * 255), (mat.t / 10) * 255);
      this.ao.push(B ? B.getW(i) : 1);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) this.idx.push(base + i);
    return this;
  }
  box(x: number, y: number, z: number, sx: number, sy: number, sz: number, mat: Mat, ry = 0, rx = 0, rz = 0) {
    const mn = Math.min(sx, sy, sz), g = mn > 0.05 ? new RoundedBoxGeometry(sx, sy, sz, 1, Math.min(0.018, mn * 0.2)) : new THREE.BoxGeometry(sx, sy, sz);
    this.add(g, mat, x, y, z, rx, ry, rz); g.dispose(); return this;
  }
  cyl(x: number, y: number, z: number, r0: number, r1: number, h: number, mat: Mat, seg = 12, rx = 0, rz = 0, ry = 0) {
    const g = new THREE.CylinderGeometry(r1, r0, h, seg, 1); this.add(g, mat, x, y, z, rx, ry, rz); g.dispose(); return this;
  }
  ball(x: number, y: number, z: number, r: number, mat: Mat, sy = 1, seg = 12) { const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg >> 1)); this.add(g, mat, x, y, z, 0, 0, 0, 1, sy, 1); g.dispose(); return this; }
  lathe(pts: [number, number][], mat: Mat, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, seg = 20) {
    const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg); this.add(g, mat, x, y, z, rx, ry, rz); g.dispose(); return this;
  }
  ring(x: number, y: number, z: number, r: number, t: number, mat: Mat, rx = 0, ry = 0) { const g = new THREE.TorusGeometry(r, t, 6, 22); this.add(g, mat, x, y, z, rx, ry); g.dispose(); return this; }
  tube(pts: [number, number, number][], r: number, mat: Mat, seg = 16, rad = 6) {
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, rad); this.add(g, mat); g.dispose(); return this;
  }
  get empty() { return !this.idx.length; }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry(), n = this.pos.length / 3, bake = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) bake[i * 4 + 3] = this.ao[i]! * 255;
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3)); g.setAttribute('pm', new THREE.Uint8BufferAttribute(this.pm, 4, true));
    g.setAttribute('bake', new THREE.Uint8BufferAttribute(bake, 4, true)); g.setIndex(this.idx); g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
