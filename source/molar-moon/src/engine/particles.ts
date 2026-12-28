import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, NormalBlending, Points, ShaderMaterial, Vector3, type Blending } from 'three';

export type ParticleKind = 'water' | 'chip' | 'dust' | 'spark' | 'blood' | 'crumb';

interface Recipe { color: string; size: [number, number]; life: [number, number]; speed: number; spread: number; gravity: number; glow: boolean }
const RECIPES: Record<ParticleKind, Recipe> = {
  water: { color: '#d8f1ff', size: [0.1, 0.24], life: [0.25, 0.6], speed: 9, spread: 0.45, gravity: 26, glow: false },
  chip: { color: '#b98d4b', size: [0.09, 0.2], life: [0.45, 0.9], speed: 7, spread: 0.8, gravity: 34, glow: false },
  crumb: { color: '#5a3318', size: [0.07, 0.17], life: [0.35, 0.8], speed: 7, spread: 0.9, gravity: 34, glow: false },
  dust: { color: '#efe6d2', size: [0.14, 0.34], life: [0.4, 0.9], speed: 2.4, spread: 0.9, gravity: 3, glow: false },
  blood: { color: '#7d0a12', size: [0.08, 0.2], life: [0.4, 0.9], speed: 3.5, spread: 0.6, gravity: 24, glow: false },
  spark: { color: '#fff2c4', size: [0.2, 0.5], life: [0.5, 1.1], speed: 3.2, spread: 1, gravity: -2, glow: true },
};

class Pool {
  readonly points: Points<BufferGeometry, ShaderMaterial>;
  private next = 0;
  private readonly pos: Float32Array; private readonly col: Float32Array; private readonly dat: Float32Array;
  private readonly vel: Float32Array; private readonly life: Float32Array; private readonly max: Float32Array; private readonly grav: Float32Array; private readonly base: Float32Array;

  constructor(private readonly size: number, blending: Blending) {
    const f = (n: number) => new Float32Array(size * n);
    this.pos = f(3); this.col = f(3); this.dat = f(2); this.vel = f(3); this.life = f(1); this.max = f(1); this.grav = f(1); this.base = f(1);
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(this.pos, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('aColor', new BufferAttribute(this.col, 3).setUsage(DynamicDrawUsage));
    g.setAttribute('aData', new BufferAttribute(this.dat, 2).setUsage(DynamicDrawUsage));
    this.points = new Points(g, new ShaderMaterial({
      uniforms: { uScale: { value: 600 } }, transparent: true, depthWrite: false, blending,
      vertexShader: `attribute vec3 aColor; attribute vec2 aData; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = aColor; vA = aData.y; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = aData.x * uScale / max(.1, -p.z); }`,
      fragmentShader: `varying vec3 vC; varying float vA;
        void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); float a = smoothstep(.5, .28, d) * vA; if (a < .01) discard;
          float hi = smoothstep(.22, .0, length(q + vec2(.13))) * .5; gl_FragColor = vec4(vC + hi, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.points.frustumCulled = false;
  }

  emit(r: Recipe, p: Vector3, dir: Vector3, count: number, color: Color): void {
    for (let k = 0; k < count; k++) {
      const i = this.next; this.next = (this.next + 1) % this.size;
      const j = i * 3, s = r.speed * (0.4 + Math.random() * 0.8);
      const q = [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5];
      this.pos.set([p.x + q[0] * 0.15, p.y + q[1] * 0.15, p.z + q[2] * 0.15], j);
      this.vel.set([(dir.x + q[2] * 2 * r.spread) * s, (dir.y + q[0] * 2 * r.spread) * s, (dir.z + q[1] * 2 * r.spread) * s], j);
      this.col.set([color.r, color.g, color.b], j);
      this.max[i] = this.life[i] = r.life[0] + Math.random() * (r.life[1] - r.life[0]);
      this.base[i] = r.size[0] + Math.random() * (r.size[1] - r.size[0]);
      this.grav[i] = r.gravity;
    }
  }

  update(dt: number, scale: number): void {
    this.points.material.uniforms.uScale.value = scale;
    let live = 0;
    for (let i = 0; i < this.size; i++) {
      if (this.life[i] <= 0) { this.dat[i * 2 + 1] = 0; continue; }
      live++;
      this.life[i] -= dt;
      const j = i * 3;
      this.vel[j + 1] -= this.grav[i] * dt;
      this.pos[j] += this.vel[j] * dt; this.pos[j + 1] += this.vel[j + 1] * dt; this.pos[j + 2] += this.vel[j + 2] * dt;
      const t = Math.max(0, this.life[i] / this.max[i]);
      this.dat[i * 2] = this.base[i] * (0.6 + 0.4 * t); this.dat[i * 2 + 1] = Math.min(1, t * 2.2);
    }
    this.points.visible = live > 0;
    if (live) for (const n of ['position', 'aColor', 'aData']) this.points.geometry.attributes[n].needsUpdate = true;
  }
}

/** Two fixed pools (matter and light), so effects never allocate during play. */
export class Particles {
  private readonly matter = new Pool(420, NormalBlending);
  private readonly light = new Pool(220, AdditiveBlending);
  private readonly tint = new Color();
  get objects(): Points[] { return [this.matter.points, this.light.points]; }

  emit(kind: ParticleKind, p: Vector3, dir: Vector3, count: number): void {
    const r = RECIPES[kind];
    (r.glow ? this.light : this.matter).emit(r, p, dir, count, this.tint.set(r.color));
  }
  update(dt: number, viewHeight: number, fov: number): void {
    const s = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
    this.matter.update(dt, s); this.light.update(dt, s);
  }
}
