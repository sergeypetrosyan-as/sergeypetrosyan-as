import * as THREE from 'three';
import { rnd } from '../core/util.ts';

export interface BurstOptions {
  count?: number;
  color?: number;
  /** Second colour to vary toward. */
  color2?: number;
  speed?: number;
  size?: number;
  life?: number;
  /** Preferred direction (normalised) and how tightly to follow it (0 = sphere, 1 = beam). */
  dir?: THREE.Vector3;
  focus?: number;
  gravity?: number;
  drag?: number;
  /** Spawn radius around pos. */
  radius?: number;
  additive?: boolean;
}

const VERT = /* glsl */ `
  attribute float aSize; attribute vec4 aColor; varying vec4 vColor;
  void main(){ vColor = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / max(0.1, -mv.z)); gl_Position = projectionMatrix * mv; }`;
const FRAG = /* glsl */ `
  varying vec4 vColor;
  void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c);
    float a = smoothstep(0.5, 0.0, d); a *= a;
    gl_FragColor = vec4(vColor.rgb, vColor.a * a); }`;

class Pool {
  readonly points: THREE.Points;
  private pos: Float32Array; private col: Float32Array; private size: Float32Array;
  private vel: Float32Array; private life: Float32Array; private max: Float32Array;
  private grav: Float32Array; private drag: Float32Array; private base: Float32Array;
  private cursor = 0;
  constructor(private cap: number, additive: boolean) {
    this.pos = new Float32Array(cap * 3); this.col = new Float32Array(cap * 4); this.size = new Float32Array(cap);
    this.vel = new Float32Array(cap * 3); this.life = new Float32Array(cap); this.max = new Float32Array(cap);
    this.grav = new Float32Array(cap); this.drag = new Float32Array(cap); this.base = new Float32Array(cap * 2);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = 10;
  }
  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, r: number, g: number, b: number, size: number, life: number, grav: number, drag: number, alpha: number): void {
    const i = this.cursor; this.cursor = (i + 1) % this.cap;
    this.pos.set([x, y, z], i * 3); this.vel.set([vx, vy, vz], i * 3);
    this.col.set([r, g, b, alpha], i * 4);
    this.size[i] = size; this.life[i] = life; this.max[i] = life; this.grav[i] = grav; this.drag[i] = drag;
    this.base[i * 2] = size; this.base[i * 2 + 1] = alpha;
  }
  update(dt: number): void {
    const { pos, vel, life, max, cap } = this;
    for (let i = 0; i < cap; i++) {
      if (life[i]! <= 0) continue;
      life[i]! -= dt;
      const k = i * 3;
      if (life[i]! <= 0) { this.size[i] = 0; this.col[i * 4 + 3] = 0; continue; }
      const d = Math.exp(-this.drag[i]! * dt);
      vel[k] = vel[k]! * d; vel[k + 1] = vel[k + 1]! * d - this.grav[i]! * dt; vel[k + 2] = vel[k + 2]! * d;
      pos[k] = pos[k]! + vel[k]! * dt; pos[k + 1] = pos[k + 1]! + vel[k + 1]! * dt; pos[k + 2] = pos[k + 2]! + vel[k + 2]! * dt;
      if (pos[k + 1]! < 0.02 && this.grav[i]! > 0) { pos[k + 1] = 0.02; vel[k + 1] = -vel[k + 1]! * 0.3; vel[k] = vel[k]! * 0.6; vel[k + 2] = vel[k + 2]! * 0.6; }
      const t = life[i]! / max[i]!;
      this.col[i * 4 + 3] = this.base[i * 2 + 1]! * Math.min(1, t * 2.2);
      this.size[i] = this.base[i * 2]! * (0.55 + 0.45 * t);
    }
    const g = this.points.geometry;
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.aColor as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.aSize as THREE.BufferAttribute).needsUpdate = true;
  }
}

interface Ring { mesh: THREE.Mesh; life: number; max: number; radius: number }
interface Flash { light: THREE.PointLight; life: number; max: number; power: number }
interface Beam { line: THREE.Line; life: number; max: number }

const tmpC = new THREE.Color(), tmpC2 = new THREE.Color(), tmpV = new THREE.Vector3();

/** Pooled combat effects: particle bursts, shockwave rings, light flashes and lightning beams. */
export class Vfx {
  readonly group = new THREE.Group();
  private add = new Pool(5000, true);
  private alpha = new Pool(2500, false);
  private rings: Ring[] = [];
  private flashes: Flash[] = [];
  private beams: Beam[] = [];
  private ringGeo = new THREE.RingGeometry(0.82, 1, 48);

  constructor() {
    this.group.add(this.add.points, this.alpha.points);
    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 9, 2);
      this.group.add(light);
      this.flashes.push({ light, life: 0, max: 1, power: 0 });
    }
  }

  burst(pos: THREE.Vector3, o: BurstOptions = {}): void {
    const n = o.count ?? 12, speed = o.speed ?? 3, size = o.size ?? 0.12, life = o.life ?? 0.6;
    const pool = o.additive === false ? this.alpha : this.add;
    tmpC.setHex(o.color ?? 0xffc680); tmpC2.setHex(o.color2 ?? o.color ?? 0xffc680);
    const rad = o.radius ?? 0.05, focus = o.focus ?? 0;
    for (let i = 0; i < n; i++) {
      tmpV.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize();
      if (o.dir) tmpV.lerp(o.dir, focus).normalize();
      const s = speed * rnd(0.35, 1), k = Math.random();
      pool.spawn(pos.x + rnd(-rad, rad), pos.y + rnd(-rad, rad), pos.z + rnd(-rad, rad), tmpV.x * s, tmpV.y * s, tmpV.z * s,
        tmpC.r + (tmpC2.r - tmpC.r) * k, tmpC.g + (tmpC2.g - tmpC.g) * k, tmpC.b + (tmpC2.b - tmpC.b) * k,
        size * rnd(0.6, 1.3), life * rnd(0.6, 1.2), o.gravity ?? 0, o.drag ?? 1.5, o.additive === false ? 0.55 : 1);
    }
  }

  /** Standard hit spark + dust, scaled by power (0..1). */
  hit(pos: THREE.Vector3, power: number, color = 0xffd9a0, dir?: THREE.Vector3): void {
    this.burst(pos, { count: 10 + power * 26, color: 0xffffff, color2: color, speed: 5 + power * 7, size: 0.1 + power * 0.08, life: 0.3 + power * 0.25, dir, focus: 0.55, gravity: 9, drag: 2.4 });
    this.burst(pos, { count: 3 + power * 4, color, speed: 0.6, size: 0.7 + power * 0.9, life: 0.16 });
    this.burst(pos, { count: 4 + power * 8, color: 0x8a7868, speed: 1.6, size: 0.5, life: 0.8, additive: false, drag: 2.2, gravity: -0.4 });
    this.light(pos, color, 6 + power * 22, 0.16);
    if (power > 0.55) this.ring(pos, color, 1.2 + power * 1.6, 0.3, true);
  }

  dust(pos: THREE.Vector3, amount = 1): void {
    this.burst(pos, { count: 8 * amount, color: 0x9a8a78, color2: 0x5c5048, speed: 1.6 * amount, size: 0.6, life: 0.9, additive: false, drag: 2.5, gravity: -0.3, radius: 0.2, dir: new THREE.Vector3(0, 1, 0), focus: 0.3 });
  }

  /** Expanding ring; flat on the ground unless `facingCamera`. */
  ring(pos: THREE.Vector3, color: number, radius: number, life = 0.4, billboard = false): void {
    let r = this.rings.find((x) => x.life <= 0);
    if (!r) {
      if (this.rings.length >= 12) return;
      const mesh = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      mesh.renderOrder = 9;
      this.group.add(mesh);
      r = { mesh, life: 0, max: 1, radius: 1 };
      this.rings.push(r);
    }
    r.life = r.max = life; r.radius = radius;
    r.mesh.position.copy(pos);
    r.mesh.userData.billboard = billboard;
    if (!billboard) { r.mesh.rotation.set(-Math.PI / 2, 0, 0); r.mesh.position.y = Math.max(0.04, pos.y); }
    (r.mesh.material as THREE.MeshBasicMaterial).color.setHex(color).multiplyScalar(2);
    r.mesh.visible = true;
  }

  light(pos: THREE.Vector3, color: number, power: number, life = 0.2): void {
    const f = this.flashes.reduce((a, b) => (a.life < b.life ? a : b));
    f.light.position.copy(pos); f.light.color.setHex(color); f.life = f.max = life; f.power = power;
  }

  /** Jagged lightning between two points. */
  beam(a: THREE.Vector3, b: THREE.Vector3, color = 0x9fd8ff, life = 0.18, jitter = 0.35): void {
    let bm = this.beams.find((x) => x.life <= 0);
    if (!bm) {
      if (this.beams.length >= 10) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(14 * 3), 3));
      const line = new THREE.Line(g, new THREE.LineBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      line.frustumCulled = false;
      this.group.add(line);
      bm = { line, life: 0, max: 1 };
      this.beams.push(bm);
    }
    const p = (bm.line.geometry.attributes.position as THREE.BufferAttribute);
    for (let i = 0; i < 14; i++) {
      const t = i / 13, j = i === 0 || i === 13 ? 0 : jitter;
      p.setXYZ(i, a.x + (b.x - a.x) * t + rnd(-j, j), a.y + (b.y - a.y) * t + rnd(-j, j), a.z + (b.z - a.z) * t + rnd(-j, j));
      if (i % 3 === 0) this.burst(tmpV.set(p.getX(i), p.getY(i), p.getZ(i)), { count: 2, color, speed: 1.5, size: 0.16, life: 0.25 });
    }
    p.needsUpdate = true;
    (bm.line.material as THREE.LineBasicMaterial).color.setHex(color).multiplyScalar(3);
    bm.life = bm.max = life; bm.line.visible = true;
  }

  update(dt: number, camera: THREE.Camera): void {
    this.add.update(dt); this.alpha.update(dt);
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const t = 1 - Math.max(0, r.life) / r.max;
      r.mesh.scale.setScalar(0.15 + r.radius * (1 - Math.pow(1 - t, 3)));
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.9;
      if (r.mesh.userData.billboard) r.mesh.quaternion.copy(camera.quaternion);
      if (r.life <= 0) r.mesh.visible = false;
    }
    for (const f of this.flashes) {
      f.life = Math.max(0, f.life - dt);
      f.light.intensity = f.power * (f.life / f.max);
    }
    for (const b of this.beams) {
      if (b.life <= 0) continue;
      b.life -= dt;
      (b.line.material as THREE.LineBasicMaterial).opacity = Math.max(0, b.life / b.max);
      if (b.life <= 0) b.line.visible = false;
    }
  }
}
