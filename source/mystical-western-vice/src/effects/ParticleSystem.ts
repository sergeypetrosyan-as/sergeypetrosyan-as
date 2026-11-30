import * as THREE from 'three';

const GLOW_CAPACITY = 900;
const SOFT_CAPACITY = 420;

/**
 * Fixed-capacity particle pool rendered as a single `THREE.Points`. Emission
 * writes into a ring buffer, so bursts never allocate and the oldest particles
 * are recycled first when the (quality-dependent) limit is reached.
 */
class ParticlePool {
  readonly points: THREE.Points;
  private readonly pos: Float32Array;
  private readonly vel: Float32Array;
  private readonly col: Float32Array;
  private readonly alpha: Float32Array;
  private readonly size: Float32Array;
  private readonly baseSize: Float32Array;
  private readonly baseAlpha: Float32Array;
  private readonly life: Float32Array;
  private readonly maxLife: Float32Array;
  private readonly gravity: Float32Array;
  private readonly drag: Float32Array;
  private readonly grow: Float32Array;
  private head = 0;
  private limit: number;
  private readonly geo = new THREE.BufferGeometry();
  readonly uniforms = { uScale: { value: 400 }, uLight: { value: 1 } };

  constructor(private readonly capacity: number, soft: boolean) {
    const f = (n: number) => new Float32Array(capacity * n);
    this.pos = f(3); this.vel = f(3); this.col = f(3);
    this.alpha = f(1); this.size = f(1); this.baseSize = f(1); this.baseAlpha = f(1);
    this.life = f(1); this.maxLife = f(1); this.gravity = f(1); this.drag = f(1); this.grow = f(1);
    this.limit = capacity;
    const dyn = (arr: Float32Array, n: number) => new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('position', dyn(this.pos, 3));
    this.geo.setAttribute('color', dyn(this.col, 3));
    this.geo.setAttribute('aAlpha', dyn(this.alpha, 1));
    this.geo.setAttribute('aSize', dyn(this.size, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: soft ? THREE.NormalBlending : THREE.AdditiveBlending,
      vertexColors: true,
      uniforms: this.uniforms,
      vertexShader: /* glsl */ `
        uniform float uScale;
        attribute float aAlpha;
        attribute float aSize;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = color;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uScale / max(0.1, -mv.z);
        }`,
      fragmentShader: soft
        ? /* glsl */ `
        uniform float uLight;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float body = smoothstep(0.5, 0.12, d);
          gl_FragColor = vec4(vColor * uLight, body * vAlpha);
        }`
        : /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float core = smoothstep(0.5, 0.0, d);
          gl_FragColor = vec4(vColor * (1.0 + core * 1.5), core * vAlpha);
        }`,
    });
    this.points = new THREE.Points(this.geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = soft ? 4 : 5;
  }

  setLimit(n: number): void {
    this.limit = Math.max(32, Math.min(this.capacity, n));
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, color: THREE.Color, size: number, life: number, gravity: number, drag: number, grow: number, alpha: number): void {
    const i = this.head;
    this.head = (this.head + 1) % this.limit;
    const i3 = i * 3;
    this.pos[i3] = x; this.pos[i3 + 1] = y; this.pos[i3 + 2] = z;
    this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
    this.col[i3] = color.r; this.col[i3 + 1] = color.g; this.col[i3 + 2] = color.b;
    this.baseSize[i] = size;
    this.size[i] = size;
    this.baseAlpha[i] = alpha;
    this.alpha[i] = alpha;
    this.life[i] = life;
    this.maxLife[i] = life;
    this.gravity[i] = gravity;
    this.drag[i] = drag;
    this.grow[i] = grow;
  }

  update(dt: number, windX: number, windZ: number): void {
    for (let i = 0; i < this.limit; i++) {
      if (this.life[i] <= 0) {
        if (this.alpha[i] !== 0) { this.alpha[i] = 0; this.size[i] = 0; }
        continue;
      }
      this.life[i] -= dt;
      const i3 = i * 3;
      const d = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[i3] = this.vel[i3] * d + windX * dt;
      this.vel[i3 + 1] = this.vel[i3 + 1] * d - this.gravity[i] * dt;
      this.vel[i3 + 2] = this.vel[i3 + 2] * d + windZ * dt;
      this.pos[i3] += this.vel[i3] * dt;
      this.pos[i3 + 1] += this.vel[i3 + 1] * dt;
      this.pos[i3 + 2] += this.vel[i3 + 2] * dt;
      if (this.pos[i3 + 1] < 0.02) {
        this.pos[i3 + 1] = 0.02;
        this.vel[i3 + 1] *= -0.35;
      }
      const t = Math.max(0, this.life[i] / this.maxLife[i]);
      this.alpha[i] = t * t * this.baseAlpha[i];
      this.size[i] = this.baseSize[i] * (1 + this.grow[i] * (1 - t));
    }
    const g = this.geo.attributes;
    g.position.needsUpdate = true;
    g.aAlpha.needsUpdate = true;
    g.aSize.needsUpdate = true;
    g.color.needsUpdate = true;
  }

  clear(): void {
    this.life.fill(0);
  }

  dispose(): void {
    this.geo.dispose();
    (this.points.material as THREE.Material).dispose();
  }
}

/**
 * Two pooled layers: `glow` (additive: sparks, fire, energy) and `soft`
 * (alpha-blended and lit: smoke, dust, steam, splashes).
 */
export class ParticleSystem {
  readonly group = new THREE.Group();
  private readonly glow = new ParticlePool(GLOW_CAPACITY, false);
  private readonly soft = new ParticlePool(SOFT_CAPACITY, true);

  constructor() {
    this.group.add(this.soft.points, this.glow.points);
  }

  setLimit(n: number): void {
    this.glow.setLimit(n);
    this.soft.setLimit(Math.round(n * 0.5));
  }

  setViewportHeight(h: number): void {
    this.glow.uniforms.uScale.value = h * 0.5;
    this.soft.uniforms.uScale.value = h * 0.5;
  }

  /** Scene light level for the lit layer, so smoke is dark at night and pale at noon. */
  setLight(level: number): void {
    this.soft.uniforms.uLight.value = level;
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, color: THREE.Color, size: number, life: number, gravity = 0, drag = 0, grow = 0): void {
    this.glow.emit(x, y, z, vx, vy, vz, color, size, life, gravity, drag, grow, 1);
  }

  /** Lit, alpha-blended puff (smoke, dust, steam). */
  puff(x: number, y: number, z: number, vx: number, vy: number, vz: number, color: THREE.Color, size: number, life: number, alpha = 0.5, grow = 2, gravity = -0.3, drag = 1): void {
    this.soft.emit(x, y, z, vx, vy, vz, color, size, life, gravity, drag, grow, alpha);
  }

  /** Spherical burst with randomised speeds — sparks, debris, defeat shards. */
  burst(x: number, y: number, z: number, count: number, speed: number, color: THREE.Color, size: number, life: number, gravity = 9, upBias = 0.3): void {
    for (let n = 0; n < count; n++) {
      const u = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const s = speed * (0.35 + Math.random() * 0.65);
      this.glow.emit(x, y, z, r * Math.cos(a) * s, (u + upBias) * s, r * Math.sin(a) * s, color, size * (0.6 + Math.random() * 0.6), life * (0.6 + Math.random() * 0.6), gravity, 1.5, 0, 1);
    }
  }

  /** Directional cone of sparks around a surface normal. */
  sparks(x: number, y: number, z: number, nx: number, ny: number, nz: number, count: number, color: THREE.Color): void {
    for (let n = 0; n < count; n++) {
      const s = 4 + Math.random() * 7;
      this.glow.emit(
        x, y, z,
        (nx + (Math.random() - 0.5) * 1.4) * s,
        (ny + Math.random() * 0.8) * s,
        (nz + (Math.random() - 0.5) * 1.4) * s,
        color, 0.06 + Math.random() * 0.05, 0.25 + Math.random() * 0.25, 14, 2, 0, 1,
      );
    }
  }

  /** Low rolling cloud of lit dust (footfalls, tyres, impacts on sand). */
  dust(x: number, y: number, z: number, count: number, spread: number, color: THREE.Color, size = 0.5, alpha = 0.35): void {
    for (let n = 0; n < count; n++) {
      this.soft.emit(
        x + (Math.random() - 0.5) * spread, y + Math.random() * 0.2, z + (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread * 1.5, 0.4 + Math.random() * 0.8, (Math.random() - 0.5) * spread * 1.5,
        color, size * (0.7 + Math.random() * 0.6), 0.9 + Math.random() * 0.9, -0.1, 1.6, 2.4, alpha,
      );
    }
  }

  update(dt: number, windX = 0, windZ = 0): void {
    this.glow.update(dt, 0, 0);
    this.soft.update(dt, windX, windZ);
  }

  clear(): void {
    this.glow.clear();
    this.soft.clear();
  }

  dispose(): void {
    this.glow.dispose();
    this.soft.dispose();
  }
}
