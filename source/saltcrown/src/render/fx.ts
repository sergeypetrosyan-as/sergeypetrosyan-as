/**
 * Smoke, fire, spray, embers, splinters, flotsam, shot, rain, lightning, gulls, floating cargo and
 * the wake map.
 *
 * Particles are instanced quads simulated on the CPU and shaded on the GPU: each is lit by the sun
 * and the sky as a small sphere would be, fades out where it meets a hull or the sea, and can be
 * drawn stretched along its own velocity so droplets, sparks and flames streak instead of floating.
 */
import * as THREE from 'three';
import { Rng, clamp } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import type { Game, SimEvent } from '../sim/types.ts';
import { seaHeight } from '../sim/waves.ts';
import { ISLANDS } from '../sim/world.ts';
import { barrel, crate } from './props.ts';
import type { Kit } from './props.ts';
import { Builder } from './ship-model.ts';
import { particleAtlas } from './textures.ts';

interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  age: number; life: number;
  size: number; grow: number;
  r: number; g: number; b: number; a: number;
  gravity: number; drag: number; wind: number; spin: number;
  /** Extra length per m/s of speed, drawn along the direction of travel. */
  stretch: number;
  /** Sprite: 0 billow, 1 wisp, 2 droplets, 3 flame. */
  tile: number;
  /** Height the sprite fades out at; for anything born on the water. */
  floor: number;
  /** Seconds before it appears. */
  delay: number;
}

type Spawn = Partial<Particle> & { x: number; y: number; z: number; life: number; size: number };

const BILLOW = 0;
const WISP = 1;
const DROPS = 2;
const FLAME = 3;

const vertex = /* glsl */ `
  attribute vec4 iPos;
  attribute vec4 iColor;
  attribute vec4 iMotion;
  attribute vec3 iExtra;
  varying vec2 vUv;
  varying vec2 vOff;
  varying vec4 vColor;
  varying float vAbove;
  varying float vSize;
  varying float vDepth;
  varying float vTile;
  void main() {
    vec2 off;
    if (iExtra.x > 0.0) {
      vec2 vv = (viewMatrix * vec4(iMotion.xyz, 0.0)).xy;
      float sp = length(vv);
      vec2 dir = sp > 0.001 ? vv / sp : vec2(0.0, 1.0);
      off = dir * position.y * (1.0 + iExtra.x * sp) + vec2(dir.y, -dir.x) * position.x;
    } else {
      float c = cos(iMotion.w), s = sin(iMotion.w);
      off = mat2(c, s, -s, c) * position.xy;
    }
    vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
    mv.xy += off * iPos.w;
    vUv = uv;
    vOff = off;
    vColor = iColor;
    // Fade out sprites about to pass through the lens.
    vColor.a *= smoothstep(1.0, 6.0, -mv.z);
    vAbove = iPos.y + off.y * iPos.w - iExtra.z;
    vSize = iPos.w;
    vDepth = -mv.z;
    vTile = iExtra.y;
    gl_Position = projectionMatrix * mv;
  }
`;
const fragment = /* glsl */ `
  uniform sampler2D uMap, uDepth;
  uniform vec3 uSun, uAmbient, uSunView;
  uniform vec2 uResolution;
  uniform float uLit, uNear, uFar, uSoft;
  varying vec2 vUv;
  varying vec2 vOff;
  varying vec4 vColor;
  varying float vAbove;
  varying float vSize;
  varying float vDepth;
  varying float vTile;
  void main() {
    vec2 cell = vec2(mod(vTile, 2.0), floor(vTile * 0.5));
    vec4 t = texture2D(uMap, (clamp(vUv, 0.02, 0.98) + cell) * 0.5);
    float a = t.a * vColor.a * smoothstep(-0.15, 0.5, vAbove);
    if (uSoft > 0.5) {
      float d = texture2D(uDepth, gl_FragCoord.xy / uResolution).x;
      float scene = uNear * uFar / (uFar - d * (uFar - uNear));
      a *= clamp((scene - vDepth) / max(vSize * 0.6, 0.15), 0.0, 1.0);
    }
    if (a < 0.004) discard;
    vec3 c = vColor.rgb;
    if (uLit > 0.5) {
      // Shade the sprite as a ball of vapour: wrapped sunlight, sky fill, and a bright rim when
      // the sun stands behind it.
      vec3 n = normalize(vec3(vOff, 0.8));
      float wrap = dot(n, uSunView) * 0.5 + 0.5;
      float back = pow(max(-uSunView.z, 0.0), 3.0) * (1.0 - t.a * 0.6);
      c *= t.r * (uAmbient + uSun * (0.25 + 0.75 * wrap * wrap + back * 0.7));
    } else c *= 0.5 + t.r;
    gl_FragColor = vec4(c, a);
  }
`;

class Pool {
  readonly mesh: THREE.Mesh;
  readonly uniforms;
  private readonly list: Particle[] = [];
  private readonly pos: THREE.InstancedBufferAttribute;
  private readonly col: THREE.InstancedBufferAttribute;
  private readonly motion: THREE.InstancedBufferAttribute;
  private readonly extra: THREE.InstancedBufferAttribute;
  private readonly geometry = new THREE.InstancedBufferGeometry();
  private readonly max: number;

  constructor(max: number, map: THREE.Texture, additive: boolean) {
    this.max = max;
    const quad = new THREE.PlaneGeometry(2, 2);
    this.geometry.index = quad.index;
    this.geometry.setAttribute('position', quad.getAttribute('position'));
    this.geometry.setAttribute('uv', quad.getAttribute('uv'));
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.col = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.motion = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.extra = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    for (const a of [this.pos, this.col, this.motion, this.extra]) a.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('iPos', this.pos);
    this.geometry.setAttribute('iColor', this.col);
    this.geometry.setAttribute('iMotion', this.motion);
    this.geometry.setAttribute('iExtra', this.extra);
    this.uniforms = {
      uMap: { value: map }, uDepth: { value: null as THREE.Texture | null }, uResolution: { value: new THREE.Vector2(1, 1) },
      uSun: { value: new THREE.Color() }, uAmbient: { value: new THREE.Color() }, uSunView: { value: new THREE.Vector3(0, 1, 0) },
      uLit: { value: additive ? 0 : 1 }, uNear: { value: 0.5 }, uFar: { value: 20000 }, uSoft: { value: 0 },
    };
    this.mesh = new THREE.Mesh(this.geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(2);
  }

  add(p: Spawn): void {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({
      vx: 0, vy: 0, vz: 0, age: 0, grow: 0, r: 1, g: 1, b: 1, a: 1, gravity: 0, drag: 0, wind: 0, spin: Math.random() * 6.3,
      stretch: 0, tile: BILLOW, floor: -1e4, delay: 0, ...p,
    });
  }

  update(dt: number, wx: number, wz: number): void {
    let n = 0;
    let shown = 0;
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i]!;
      if (p.delay > 0) {
        p.delay -= dt;
        this.list[n++] = p;
        continue;
      }
      p.age += dt;
      if (p.age >= p.life) continue;
      const k = Math.max(0, 1 - p.drag * dt);
      p.vx = p.vx * k + (wx - p.vx) * Math.min(1, p.wind * dt);
      p.vz = p.vz * k + (wz - p.vz) * Math.min(1, p.wind * dt);
      p.vy = p.vy * k - p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.size += p.grow * dt;
      p.grow *= Math.max(0, 1 - dt * 0.7);
      this.list[n++] = p;
      const t = p.age / p.life;
      this.pos.setXYZW(shown, p.x, p.y, p.z, p.size);
      this.col.setXYZW(shown, p.r, p.g, p.b, p.a * Math.min(1, t * 14) * (1 - t * t));
      this.motion.setXYZW(shown, p.vx, p.vy, p.vz, p.spin + p.age * 0.15);
      this.extra.setXYZ(shown, p.stretch, p.tile, p.floor);
      shown++;
    }
    this.list.length = n;
    this.geometry.instanceCount = shown;
    this.pos.needsUpdate = this.col.needsUpdate = this.motion.needsUpdate = this.extra.needsUpdate = true;
  }

  dispose(): void {
    this.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}

interface Foam { x: number; z: number; size: number; grow: number; age: number; life: number; strength: number }

/** Foam is stamped into a top-down map that the ocean reads, so it rides the waves. */
class Wake {
  readonly target = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: false });
  readonly centre = new THREE.Vector2();
  readonly size = 700;
  private readonly list: Foam[] = [];
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-350, 350, 350, -350, 0, 10);
  private readonly mesh: THREE.InstancedMesh;
  private readonly dummy = new THREE.Object3D();
  private readonly alpha: THREE.InstancedBufferAttribute;
  private readonly max = 1600;

  constructor(map: THREE.Texture) {
    const g = new THREE.PlaneGeometry(2, 2);
    this.alpha = new THREE.InstancedBufferAttribute(new Float32Array(this.max), 1);
    g.setAttribute('iAlpha', this.alpha);
    this.mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
      uniforms: { uMap: { value: map } },
      vertexShader: 'attribute float iAlpha; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = iAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D uMap; varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(vec3(texture2D(uMap, clamp(vUv, 0.02, 0.98) * 0.5).a * vA), 1.0); }',
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    }), this.max);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
    // Looking straight down, with +x right and +z up, so map v runs with world z.
    this.camera.position.set(0, -5, 0);
    this.camera.up.set(0, 0, 1);
    this.camera.lookAt(0, 0, 0);
  }

  add(x: number, z: number, size: number, strength: number, life: number, grow: number): void {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ x, z, size, grow, age: 0, life, strength });
  }

  render(renderer: THREE.WebGLRenderer, cx: number, cz: number, dt: number): void {
    this.centre.set(cx, cz);
    let n = 0;
    for (const f of this.list) {
      f.age += dt;
      if (f.age >= f.life) continue;
      f.size += f.grow * dt;
      this.list[n] = f;
      this.dummy.position.set(f.x - cx, 0, f.z - cz);
      this.dummy.rotation.set(Math.PI / 2, 0, (f.x + f.z) % 6.3);
      this.dummy.scale.setScalar(f.size);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(n, this.dummy.matrix);
      this.alpha.setX(n, f.strength * Math.pow(1 - f.age / f.life, 1.5) * Math.min(1, f.age * 5));
      n++;
    }
    this.list.length = n;
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.alpha.needsUpdate = true;
    const previous = renderer.getRenderTarget();
    renderer.setRenderTarget(this.target);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(previous);
  }

  dispose(): void {
    this.target.dispose();
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}

interface Splinter {
  p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler;
  spin: number; age: number;
  /** Width, thickness and length: anything from a needle to a length of plank. */
  sx: number; sy: number; sz: number;
  /** Seconds left afloat once it has landed in the sea; 0 while still in the air. */
  afloat: number;
}

/** What the sky is doing to everything in the air. */
export interface FxLight {
  lightDir: THREE.Vector3;
  lightColor: THREE.Color;
  lightPower: number;
  zenith: THREE.Color;
  horizon: THREE.Color;
}

const SHARDS = 320;
const GULLS = 40;
const FLOTSAM = 16;
const ONE: Kit<'a'> = { wood: 'a', dark: 'a', iron: 'a', rope: 'a', glass: 'a', brass: 'a', cloth: 'a', skin: 'a', black: 'a' };

/** One of the deck props as a single geometry, shaded per vertex, for instancing. */
function propGeometry(make: (b: Builder<'a'>) => void): THREE.BufferGeometry {
  const b = new Builder<'a'>();
  make(b);
  const group = b.build({ a: new THREE.Material() }, false);
  const mesh = group.children[0] as THREE.Mesh;
  (mesh.material as THREE.Material).dispose();
  return mesh.geometry;
}

/** A gull in two parts, so the wings can beat without the body breathing with them. */
function gullGeometry(): { body: THREE.BufferGeometry; wings: THREE.BufferGeometry } {
  const body = new THREE.SphereGeometry(0.16, 8, 6);
  body.scale(0.8, 0.75, 2.6);
  const head = new THREE.SphereGeometry(0.1, 7, 5);
  head.translate(0, 0.05, 0.44);
  const beak = new THREE.ConeGeometry(0.035, 0.17, 5);
  beak.rotateX(Math.PI / 2);
  beak.translate(0, 0.03, 0.6);
  const tail = new THREE.ConeGeometry(0.13, 0.36, 4);
  tail.scale(1, 0.25, 1);
  tail.rotateX(-Math.PI / 2);
  tail.translate(0, 0.01, -0.52);
  const parts = [body, head, beak, tail].map((g) => {
    const flat = g.toNonIndexed();
    g.dispose();
    flat.deleteAttribute('uv');
    return flat;
  });
  const colour = (g: THREE.BufferGeometry, c: (x: number, z: number) => number): void => {
    const p = g.getAttribute('position');
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) col.fill(c(p.getX(i), p.getZ(i)), i * 3, i * 3 + 3);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  };
  parts.forEach((g, i) => colour(g, () => (i === 2 ? 0.75 : i === 3 ? 0.55 : 1)));
  // Each wing in two panels: the arm rising from the shoulder, the hand swept back and down to a dark tip.
  const pos: number[] = [];
  const quad = (a: number[], b: number[], c: number[], d: number[]): void => {
    pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  };
  for (const s of [-1, 1]) {
    quad([s * 0.08, 0.04, 0.26], [s * 0.72, 0.2, 0.2], [s * 0.72, 0.2, -0.1], [s * 0.08, 0.04, -0.2]);
    quad([s * 0.72, 0.2, 0.2], [s * 1.5, 0.08, -0.06], [s * 1.42, 0.08, -0.26], [s * 0.72, 0.2, -0.1]);
  }
  const wings = new THREE.BufferGeometry();
  wings.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  wings.computeVertexNormals();
  colour(wings, (x) => (Math.abs(x) > 1.15 ? 0.12 : Math.abs(x) > 0.3 ? 0.72 : 0.9));
  const merged = new THREE.BufferGeometry();
  const all = parts.flatMap((g) => Array.from(g.getAttribute('position').array as Float32Array));
  const cols = parts.flatMap((g) => Array.from(g.getAttribute('color').array as Float32Array));
  merged.setAttribute('position', new THREE.Float32BufferAttribute(all, 3));
  merged.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  merged.computeVertexNormals();
  for (const g of parts) g.dispose();
  return { body: merged, wings };
}

interface Drift { x: number; z: number; ry: number; kind: number; s: number }
const SIDES = [-1, 1] as const;
const CHURN = [-0.25, 0.05, 0.3] as const;

export class Effects {
  readonly group = new THREE.Group();
  /** Lit, opaque things that belong in the solid pass. */
  readonly solids = new THREE.Group();
  readonly wake: Wake;
  flash = 0;
  shake = 0;
  private readonly atlas = particleAtlas();
  private readonly smoke: Pool;
  private readonly glow: Pool;
  private readonly spray: Pool;
  private readonly balls: THREE.InstancedMesh;
  private readonly splinters: THREE.InstancedMesh;
  private readonly shards: Splinter[] = [];
  private readonly crates: THREE.InstancedMesh;
  private readonly rain: THREE.LineSegments;
  private readonly rainUniforms = { uTime: { value: 0 }, uCentre: { value: new THREE.Vector3() }, uSlant: { value: new THREE.Vector2() }, uColour: { value: new THREE.Color() } };
  private readonly bolt: THREE.LineSegments;
  private boltLife = 0;
  private readonly lamps: THREE.PointLight[] = [];
  private lamp = 0;
  private readonly gulls: THREE.InstancedMesh;
  private readonly gullWings: THREE.InstancedMesh;
  private readonly casks: THREE.InstancedMesh;
  private readonly planks: THREE.InstancedMesh;
  private readonly weed: THREE.InstancedMesh;
  private readonly flotsam: Drift[] = [];
  private smokers: readonly { p: THREE.Vector3; fire: boolean }[] = [];
  private readonly trail: THREE.LineSegments;
  private readonly markers: THREE.Group;
  private readonly dummy = new THREE.Object3D();
  private readonly rng = new Rng(5150);
  private readonly sunView = new THREE.Vector3();
  private wakeClock = 0;
  private readonly density: number;

  constructor(density: number, soft: boolean) {
    this.density = density;
    this.smoke = new Pool(Math.round(1800 * density), this.atlas, false);
    this.glow = new Pool(Math.round(1100 * density), this.atlas, true);
    this.spray = new Pool(Math.round(2600 * density), this.atlas, false);
    for (const p of [this.smoke, this.glow, this.spray]) p.uniforms.uSoft.value = soft ? 1 : 0;
    this.wake = new Wake(this.atlas);
    this.group.add(this.smoke.mesh, this.spray.mesh, this.glow.mesh);

    this.balls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshStandardMaterial({ color: 0x17171a, roughness: 0.45, metalness: 0.8 }), 400);
    this.splinters = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.9 }), SHARDS);
    // Salvage is real cargo: cases and casks, alternating. The faint glow marks them out at night.
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x9a7a4e, roughness: 0.85, vertexColors: true });
    this.crates = new THREE.InstancedMesh(propGeometry((b) => crate(b, ONE, 1.2, 1, 1.2)), new THREE.MeshStandardMaterial({ color: 0x9a7444, roughness: 0.85, emissive: 0x3a2806, vertexColors: true }), 40);
    this.casks = new THREE.InstancedMesh(propGeometry((b) => barrel(b, ONE, 0.42, 1.1, 1)), woodMat, 6);
    this.planks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x74583a, roughness: 0.95 }), 6);
    const mat = new THREE.SphereGeometry(1, 9, 5);
    mat.scale(1, 0.05, 0.7);
    this.weed = new THREE.InstancedMesh(mat, new THREE.MeshStandardMaterial({ color: 0x4a4a1c, roughness: 0.5 }), 4);
    for (const m of [this.balls, this.splinters, this.crates, this.casks, this.planks, this.weed]) {
      m.frustumCulled = false;
      m.count = 0;
      m.castShadow = m !== this.balls;
      this.solids.add(m);
    }

    const drops = Math.round(3600 * density);
    const p = new Float32Array(drops * 6);
    const tail = new Float32Array(drops * 2);
    for (let i = 0; i < drops; i++) {
      const x = this.rng.range(0, 90);
      const y = this.rng.range(0, 50);
      const z = this.rng.range(0, 90);
      p.set([x, y, z, x, y, z], i * 6);
      tail[i * 2 + 1] = 1;
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(p, 3));
    rg.setAttribute('aTail', new THREE.BufferAttribute(tail, 1));
    this.rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({
      uniforms: this.rainUniforms,
      vertexShader: `attribute float aTail; uniform float uTime; uniform vec3 uCentre; uniform vec2 uSlant; varying float vA;
        void main(){
          vec3 p = position + vec3(uSlant.x * uTime, -34.0 * uTime, uSlant.y * uTime);
          vec3 box = vec3(90.0, 50.0, 90.0);
          p = mod(p - uCentre + box * 0.5, box) + uCentre - box * 0.5;
          p -= aTail * vec3(uSlant.x, -34.0, uSlant.y) * 0.035;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          // Near drops are bright streaks, far ones only a veil.
          vA = (1.0 - aTail * 0.8) * mix(1.0, 0.35, smoothstep(6.0, 45.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: 'uniform vec3 uColour; varying float vA; void main(){ gl_FragColor = vec4(uColour, 0.3 * vA); }',
      transparent: true, depthWrite: false,
    }));
    this.rain.frustumCulled = false;
    this.rain.layers.set(2);
    this.group.add(this.rain);

    this.bolt = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: new THREE.Color(14, 16, 24) }));
    this.bolt.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(600), 3));
    this.bolt.frustumCulled = false;
    this.bolt.layers.set(2);
    this.bolt.visible = false;
    this.group.add(this.bolt);

    for (let i = 0; i < 4; i++) {
      const light = new THREE.PointLight(0xffb060, 0, 140, 1.6);
      light.layers.enableAll();
      this.lamps.push(light);
      this.group.add(light);
    }

    const gull = gullGeometry();
    const feathers = new THREE.MeshStandardMaterial({ color: 0xe4e0d6, side: THREE.DoubleSide, roughness: 0.8, vertexColors: true });
    this.gulls = new THREE.InstancedMesh(gull.body, feathers, GULLS);
    this.gullWings = new THREE.InstancedMesh(gull.wings, feathers, GULLS);
    for (const m of [this.gulls, this.gullWings]) {
      m.frustumCulled = false;
      this.solids.add(m);
    }

    this.trail = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.75, depthWrite: false }));
    this.trail.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(1200), 3));
    this.trail.frustumCulled = false;
    this.trail.layers.set(2);
    this.group.add(this.trail);

    this.markers = new THREE.Group();
    const beam = new THREE.CylinderGeometry(1.6, 1.6, 60, 12, 1, true);
    beam.translate(0, 30, 0);
    const beamMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.1, 0.4), transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(beam, beamMat);
      m.layers.set(2);
      m.visible = false;
      this.markers.add(m);
    }
    this.group.add(this.markers);
    this.solids.traverse((o) => o.layers.set(1));
  }

  /** Hearths and camp fires ashore; each sends up its own smoke while the eye is near enough to see it. */
  setSmokers(list: readonly { p: THREE.Vector3; fire: boolean }[]): void {
    this.smokers = list;
  }

  /** The solid pass's depth, so sprites can fade where they meet a hull or a cliff. */
  setScene(depth: THREE.Texture | null, width: number, height: number, near: number, far: number): void {
    for (const p of [this.smoke, this.glow, this.spray]) {
      p.uniforms.uDepth.value = depth;
      p.uniforms.uResolution.value.set(width, height);
      p.uniforms.uNear.value = near;
      p.uniforms.uFar.value = far;
    }
  }

  private light(x: number, y: number, z: number, power: number, colour = 0xffb060): void {
    const l = this.lamps[this.lamp++ % this.lamps.length]!;
    l.position.set(x, y, z);
    l.color.setHex(colour);
    l.intensity = power;
  }

  private shard(x: number, y: number, z: number, speed: number, plank: boolean): void {
    if (this.shards.length >= SHARDS) this.shards.shift();
    const r = this.rng;
    this.shards.push({
      p: new THREE.Vector3(x, y, z),
      v: new THREE.Vector3(r.range(-1, 1) * speed, r.range(0.3, 1.4) * speed, r.range(-1, 1) * speed),
      r: new THREE.Euler(r.range(0, 6), r.range(0, 6), r.range(0, 6)),
      spin: r.range(-11, 11), age: 0,
      sx: plank ? r.range(0.14, 0.26) : r.range(0.04, 0.12),
      sy: plank ? r.range(0.05, 0.09) : r.range(0.03, 0.07),
      sz: plank ? r.range(0.6, 1.5) : r.range(0.2, 0.7),
      afloat: 0,
    });
  }

  /** A shot or a wreck meeting the sea: a column that climbs, a crown that spreads, mist that hangs. */
  splash(x: number, z: number, y: number, size: number): void {
    const r = this.rng;
    const root = Math.sqrt(size);
    const column = Math.ceil(20 * size * this.density);
    for (let i = 0; i < column; i++) {
      const up = r.range(9, 24) * root;
      this.spray.add({
        x: x + r.range(-0.5, 0.5) * size, y: y + 0.1, z: z + r.range(-0.5, 0.5) * size,
        vx: r.range(-1.4, 1.4), vy: up, vz: r.range(-1.4, 1.4), gravity: 17, drag: 0.5, wind: 0.15,
        life: r.range(0.9, 1.9), size: r.range(0.35, 0.9) * size, grow: 1.1 * size, a: 0.95,
        tile: DROPS, stretch: 0.11, floor: y, delay: r.range(0, 0.12),
      });
    }
    const crown = Math.ceil(16 * size * this.density);
    for (let i = 0; i < crown; i++) {
      const a = r.range(0, 6.283);
      const out = r.range(3, 8) * root;
      this.spray.add({
        x: x + Math.cos(a) * 0.6, y: y + 0.1, z: z + Math.sin(a) * 0.6,
        vx: Math.cos(a) * out, vy: r.range(4, 10) * root, vz: Math.sin(a) * out, gravity: 15, drag: 0.7,
        life: r.range(0.6, 1.3), size: r.range(0.12, 0.3) * size, a: 0.9, tile: DROPS, stretch: 0.16, floor: y,
      });
    }
    for (let i = 0; i < Math.ceil(5 * size * this.density); i++) {
      this.spray.add({
        x: x + r.range(-1, 1), y: y + r.range(1, 3) * root, z: z + r.range(-1, 1), vy: r.range(1, 4) * root,
        gravity: 1.5, drag: 1.2, wind: 0.5, life: r.range(2, 4), size: 1.2 * size, grow: 2.6 * size, a: 0.32,
        tile: WISP, floor: y, delay: 0.25,
      });
    }
    // What went up comes down: a ring of secondary splashes as the column collapses, then drifting spindrift.
    for (let i = 0; i < Math.ceil(9 * size * this.density); i++) {
      const a = r.range(0, 6.283);
      const out = r.range(0.8, 2.6) * root;
      this.spray.add({
        x: x + Math.cos(a) * out, y: y + 0.05, z: z + Math.sin(a) * out, vx: Math.cos(a) * 1.5, vy: r.range(1.5, 4) * root, vz: Math.sin(a) * 1.5,
        gravity: 13, drag: 0.6, life: r.range(0.35, 0.7), size: r.range(0.1, 0.24) * size, grow: 0.6, a: 0.8, tile: DROPS, stretch: 0.12, floor: y, delay: r.range(0.7, 1.3) * Math.min(root, 1.6),
      });
    }
    this.spray.add({ x, y: y + 0.25, z, life: 1.6, size: 1.1 * size, grow: 3.4 * size, a: 0.38, tile: BILLOW, floor: y - 0.2, wind: 0.2 });
    this.wake.add(x, z, 2 * size, 1.3, 2.2, 7 * root);
    this.wake.add(x, z, 3.2 * size, 0.5, 6.5, 1.4);
    this.wake.add(x, z, 1.2 * size, 0.9, 3.4, 11 * root);
  }

  event(e: SimEvent, g: Game, camera: THREE.Camera): void {
    const near = clamp(1 - camera.position.distanceTo(this.dummy.position.set(e.x, e.y, e.z)) / 220, 0, 1);
    const r = this.rng;
    const d = this.density;
    switch (e.kind) {
      case 'fire': {
        const dx = Math.sin(e.size);
        const dz = Math.cos(e.size);
        // The flash: a white-hot core, then tongues of flame thrown down the line of fire.
        this.glow.add({ x: e.x + dx * 0.8, y: e.y, z: e.z + dz * 0.8, life: 0.09, size: 1.9, grow: 10, r: 14, g: 9, b: 4 });
        for (let i = 0; i < Math.ceil(5 * d); i++) {
          const v = r.range(22, 46);
          this.glow.add({
            x: e.x + dx * 0.6, y: e.y, z: e.z + dz * 0.6, vx: dx * v + r.range(-4, 4), vy: r.range(-2, 3), vz: dz * v + r.range(-4, 4),
            drag: 9, life: r.range(0.09, 0.2), size: r.range(0.5, 0.9), grow: 5, r: 11, g: 4.6, b: 1.1, tile: FLAME, stretch: 0.055,
          });
        }
        // Burning wadding and grains of powder, streaking out and falling.
        for (let i = 0; i < Math.ceil(9 * d); i++) {
          const v = r.range(12, 40);
          this.glow.add({
            x: e.x + dx, y: e.y, z: e.z + dz, vx: dx * v + r.range(-7, 7), vy: r.range(-3, 7), vz: dz * v + r.range(-7, 7),
            drag: 2.6, gravity: 9, life: r.range(0.25, 0.8), size: r.range(0.05, 0.11), r: 9, g: 3.6, b: 0.7, stretch: 0.05,
          });
        }
        // A jet of smoke that billows, slows and is carried off by the wind.
        for (let i = 0; i < Math.ceil(13 * d); i++) {
          const v = r.range(3, 26);
          const tone = r.range(0.62, 0.9);
          this.smoke.add({
            x: e.x + dx * 1.4, y: e.y, z: e.z + dz * 1.4, vx: dx * v + r.range(-1.8, 1.8), vy: r.range(-0.4, 2), vz: dz * v + r.range(-1.8, 1.8),
            drag: 1.9, wind: 0.16, life: r.range(4, 9), size: r.range(0.6, 1.1), grow: r.range(2.6, 4.4), r: tone, g: tone, b: tone * 0.97, a: 0.6,
            tile: i % 3 === 0 ? WISP : BILLOW,
          });
        }
        // Hot gas rolling inside the first of the smoke, lit from within for a moment after the flash.
        for (let i = 0; i < Math.ceil(3 * d); i++) {
          const v = r.range(8, 20);
          this.glow.add({
            x: e.x + dx * 1.2, y: e.y, z: e.z + dz * 1.2, vx: dx * v + r.range(-2, 2), vy: r.range(-0.5, 1.5), vz: dz * v + r.range(-2, 2),
            drag: 4, life: r.range(0.18, 0.34), size: r.range(0.7, 1.1), grow: 6, r: 2.6, g: 1.0, b: 0.28, tile: BILLOW, delay: 0.03,
          });
        }
        // The vent spits straight up as the charge goes, and the smouldering wad tumbles away end over end.
        this.glow.add({ x: e.x - dx * 1.6, y: e.y + 0.3, z: e.z - dz * 1.6, vy: r.range(5, 9), drag: 6, life: 0.14, size: 0.3, grow: 2, r: 9, g: 5, b: 1.6, tile: FLAME, stretch: 0.1 });
        this.smoke.add({ x: e.x - dx * 1.6, y: e.y + 0.5, z: e.z - dz * 1.6, vy: r.range(1.5, 3), drag: 1.5, wind: 0.2, life: r.range(1.6, 2.8), size: 0.25, grow: 1.4, r: 0.8, g: 0.8, b: 0.78, a: 0.4, tile: WISP });
        this.glow.add({
          x: e.x + dx * 1.5, y: e.y, z: e.z + dz * 1.5, vx: dx * r.range(14, 24) + r.range(-3, 3), vy: r.range(1, 5), vz: dz * r.range(14, 24) + r.range(-3, 3),
          drag: 1.1, gravity: 9, life: r.range(0.9, 1.5), size: 0.13, r: 6, g: 2.2, b: 0.4, stretch: 0.02,
        });
        // Long after the report a thread of smoke still curls from the muzzle.
        for (let i = 0; i < Math.ceil(3 * d); i++) {
          this.smoke.add({
            x: e.x + dx * 1.1, y: e.y + 0.1, z: e.z + dz * 1.1, vx: dx * 0.6, vy: r.range(0.5, 1.4), vz: dz * 0.6, drag: 0.8, wind: 0.25,
            life: r.range(2.2, 3.6), size: 0.22, grow: 0.9, r: 0.78, g: 0.78, b: 0.76, a: 0.34, tile: WISP, delay: 0.5 + i * 0.55,
          });
        }
        this.light(e.x + dx * 2, e.y + 1, e.z + dz * 2, 1300);
        this.wake.add(e.x + dx * 9, e.z + dz * 9, 3.5, 0.5, 1.6, 5);
        this.shake = Math.max(this.shake, near * 0.5);
        break;
      }
      case 'splash':
        this.splash(e.x, e.z, seaHeight(g.waves, e.x, e.z, g.time), e.size);
        break;
      case 'hitHull':
      case 'hitMast':
      case 'hitGun':
      case 'hitRudder':
      case 'mastFall':
      case 'collide':
      case 'aground':
      case 'hitLand': {
        const land = e.kind === 'hitLand';
        const big = e.kind === 'mastFall' || e.kind === 'collide' || e.kind === 'aground';
        const k = clamp(e.size, 0.2, 1.5);
        const n = Math.ceil((big ? 46 : 20) * k * d);
        for (let i = 0; i < n; i++) this.shard(e.x + r.range(-0.5, 0.5), e.y + 0.5, e.z + r.range(-0.5, 0.5), r.range(4, 11), !land && i % 4 === 0);
        // Dust and powdered timber burst out of the wound, then drift.
        for (let i = 0; i < Math.ceil(9 * d); i++) {
          this.smoke.add({
            x: e.x, y: e.y + 0.3, z: e.z, vx: r.range(-6, 6), vy: r.range(0, 5), vz: r.range(-6, 6), drag: 3, wind: 0.2,
            life: r.range(1.2, 3), size: 0.5, grow: r.range(2.4, 4), r: land ? 0.56 : 0.5, g: land ? 0.5 : 0.4, b: land ? 0.4 : 0.28, a: 0.55,
            tile: i % 2 ? WISP : BILLOW,
          });
        }
        // Grit and fine splinters hang a moment, then rain down over the water or the deck.
        for (let i = 0; i < Math.ceil(10 * k * d); i++) {
          this.smoke.add({
            x: e.x, y: e.y + 0.4, z: e.z, vx: r.range(-7, 7), vy: r.range(2, 9), vz: r.range(-7, 7), gravity: 11, drag: 1.1, wind: 0.15,
            life: r.range(0.6, 1.3), size: r.range(0.04, 0.1), r: land ? 0.5 : 0.62, g: land ? 0.44 : 0.48, b: land ? 0.36 : 0.3, a: 0.95, tile: DROPS, stretch: 0.06,
          });
        }
        if (e.kind === 'hitGun' || e.kind === 'hitHull') {
          for (let i = 0; i < Math.ceil(6 * d); i++) {
            this.glow.add({ x: e.x, y: e.y + 0.4, z: e.z, vx: r.range(-9, 9), vy: r.range(1, 9), vz: r.range(-9, 9), gravity: 12, drag: 1.5, life: r.range(0.2, 0.6), size: 0.06, r: 9, g: 4, b: 0.9, stretch: 0.06 });
          }
        }
        if (e.kind === 'collide' || e.kind === 'aground') this.splash(e.x, e.z, seaHeight(g.waves, e.x, e.z, g.time), clamp(e.size * 0.3, 0.6, 2));
        if (e.kind === 'mastFall') {
          // Torn canvas and cordage come down with the spar.
          for (let i = 0; i < Math.ceil(14 * d); i++) {
            this.smoke.add({ x: e.x + r.range(-2, 2), y: e.y + r.range(0, 9), z: e.z + r.range(-2, 2), vx: r.range(-3, 3), vy: r.range(-1, 3), vz: r.range(-3, 3), gravity: 4, drag: 1.4, wind: 0.5, life: r.range(1.5, 3), size: r.range(0.3, 0.7), r: 0.8, g: 0.75, b: 0.62, tile: WISP });
          }
        }
        this.shake = Math.max(this.shake, near * (e.ship === g.player.id ? 1 : 0.35));
        break;
      }
      case 'fortDown':
      case 'explode': {
        const s = Math.min(5, e.size);
        // Flash, fireball, rolling black smoke, a rain of embers and timber, and the sea flattened around it.
        this.glow.add({ x: e.x, y: e.y + 1, z: e.z, life: 0.16, size: 3 * s, grow: 30 * s, r: 16, g: 11, b: 6 });
        for (let i = 0; i < Math.ceil(12 * s * d); i++) {
          const a = r.range(0, 6.283);
          const out = r.range(1, 7) * s;
          this.glow.add({
            x: e.x + r.range(-s, s), y: e.y + r.range(0, s), z: e.z + r.range(-s, s), vx: Math.cos(a) * out, vy: r.range(2, 9) * s * 0.6, vz: Math.sin(a) * out,
            drag: 2.2, gravity: -2, life: r.range(0.35, 1.1), size: r.range(0.6, 1.1) * s, grow: 3.5 * s, r: 9, g: 3.2, b: 0.6,
            tile: i % 3 === 0 ? FLAME : BILLOW, delay: r.range(0, 0.12),
          });
          this.smoke.add({
            x: e.x + r.range(-s, s), y: e.y + 1, z: e.z + r.range(-s, s), vx: Math.cos(a) * out * 0.7, vy: r.range(2, 8), vz: Math.sin(a) * out * 0.7,
            drag: 1, gravity: -1.2, wind: 0.14, life: r.range(4, 10), size: s * 0.9, grow: 2.6 * s, r: 0.1, g: 0.09, b: 0.085, a: 0.85,
            tile: i % 2 ? WISP : BILLOW, delay: r.range(0.05, 0.4),
          });
        }
        for (let i = 0; i < Math.ceil(26 * s * d); i++) {
          const a = r.range(0, 6.283);
          const out = r.range(4, 22);
          this.glow.add({ x: e.x, y: e.y + 1, z: e.z, vx: Math.cos(a) * out, vy: r.range(6, 26), vz: Math.sin(a) * out, gravity: 11, drag: 0.5, wind: 0.2, life: r.range(1.2, 3.4), size: r.range(0.06, 0.14), r: 9, g: 3.4, b: 0.6, stretch: 0.05 });
        }
        for (let i = 0; i < Math.ceil(16 * s * d); i++) this.shard(e.x + r.range(-s, s), e.y + 1, e.z + r.range(-s, s), r.range(8, 20), i % 3 === 0);
        // The magazine goes in stages: smaller bursts follow the first, each throwing its own fire.
        for (let i = 0; i < 3; i++) {
          const px = e.x + r.range(-2, 2) * s;
          const pz = e.z + r.range(-2, 2) * s;
          const when = 0.18 + i * r.range(0.16, 0.3);
          this.glow.add({ x: px, y: e.y + r.range(1, 3), z: pz, life: 0.14, size: 1.6 * s, grow: 16 * s, r: 13, g: 8, b: 3.4, delay: when });
          for (let j = 0; j < Math.ceil(4 * d); j++) {
            this.glow.add({
              x: px, y: e.y + 1.5, z: pz, vx: r.range(-5, 5) * s, vy: r.range(3, 9), vz: r.range(-5, 5) * s, drag: 2.4, gravity: -1.5,
              life: r.range(0.3, 0.8), size: r.range(0.5, 0.9) * s, grow: 3 * s, r: 8, g: 2.8, b: 0.5, tile: j % 2 ? FLAME : BILLOW, delay: when + r.range(0, 0.08),
            });
          }
        }
        // A ring of spray and vapour driven flat across the sea by the blast.
        for (let i = 0; i < Math.ceil(22 * d); i++) {
          const a = (i / Math.ceil(22 * d)) * 6.283 + r.range(-0.1, 0.1);
          const out = r.range(16, 26) * Math.sqrt(s);
          this.spray.add({
            x: e.x + Math.cos(a) * s, y: 0.5, z: e.z + Math.sin(a) * s, vx: Math.cos(a) * out, vy: r.range(0.5, 2), vz: Math.sin(a) * out,
            drag: 2.6, gravity: 2, life: r.range(0.7, 1.2), size: 0.8 * s, grow: 4 * s, a: 0.42, tile: WISP, floor: -0.3,
          });
        }
        // Burning brands arc out trailing fire, and smoulder where they fall.
        for (let i = 0; i < Math.ceil(7 * s * d); i++) {
          const a = r.range(0, 6.283);
          const out = r.range(6, 16);
          for (let j = 0; j < 5; j++) {
            this.glow.add({
              x: e.x, y: e.y + 1.5, z: e.z, vx: Math.cos(a) * out, vy: 14 + i % 3 * 3, vz: Math.sin(a) * out, gravity: 12, drag: 0.35,
              life: 2.2 - j * 0.12, size: 0.3 - j * 0.04, r: 8 - j, g: 2.8 - j * 0.3, b: 0.5, tile: j ? BILLOW : FLAME, stretch: 0.06, delay: j * 0.035,
            });
          }
        }
        this.light(e.x, e.y + 3, e.z, 3600 * s);
        this.wake.add(e.x, e.z, 3 * s, 1.2, 2.4, 26);
        this.wake.add(e.x, e.z, 4.5 * s, 0.75, 9, 2);
        this.flash = Math.max(this.flash, near * 0.25);
        this.shake = Math.max(this.shake, near * 1.2);
        break;
      }
      case 'ignite':
        for (let i = 0; i < Math.ceil(8 * d); i++) {
          this.glow.add({ x: e.x + r.range(-1, 1), y: e.y + 2.5, z: e.z + r.range(-1, 1), vy: r.range(3, 8), life: r.range(0.3, 0.7), size: r.range(0.6, 1.2), r: 9, g: 3.5, b: 0.7, tile: FLAME, stretch: 0.1 });
        }
        break;
      case 'sink': {
        // The hull goes: air bursts up along her length, and the sea boils white where she was.
        const y = seaHeight(g.waves, e.x, e.z, g.time);
        for (let i = 0; i < 5; i++) {
          const a = r.range(0, 6.283);
          const out = r.range(0, e.size * 0.35);
          this.splash(e.x + Math.cos(a) * out, e.z + Math.sin(a) * out, y, r.range(0.8, 1.6));
          this.wake.add(e.x + Math.cos(a) * out, e.z + Math.sin(a) * out, e.size * 0.25, 1, 20, 1.5);
        }
        for (let i = 0; i < Math.ceil(30 * d); i++) this.shard(e.x + r.range(-0.3, 0.3) * e.size, y + 1.5, e.z + r.range(-0.3, 0.3) * e.size, r.range(3, 9), i % 2 === 0);
        this.shake = Math.max(this.shake, near * 0.6);
        break;
      }
      case 'hitSail':
        // Shreds of canvas and a puff of dust where the shot went through.
        for (let i = 0; i < Math.ceil(6 * d); i++) {
          this.smoke.add({ x: e.x, y: e.y, z: e.z, vx: r.range(-5, 5), vy: r.range(-1, 4), vz: r.range(-5, 5), gravity: 5, drag: 1.6, wind: 0.6, life: r.range(1, 2.2), size: r.range(0.14, 0.4), r: 0.8, g: 0.75, b: 0.62, tile: WISP });
        }
        break;
      case 'thunder': {
        const pos = this.bolt.geometry.getAttribute('position') as THREE.BufferAttribute;
        let x = e.x;
        let z = e.z;
        let y = 620;
        for (let i = 0; i < pos.count; i += 2) {
          // The first run is the main stroke; later runs fork off partway down it.
          if (i === 90 || i === 140) {
            const k = i === 90 ? 20 : 44;
            x = pos.getX(k);
            y = pos.getY(k);
            z = pos.getZ(k);
          }
          pos.setXYZ(i, x, y, z);
          if (y > 0) {
            x += r.range(-13, 13);
            z += r.range(-13, 13);
            y -= r.range(i >= 90 ? 4 : 8, 18);
          }
          pos.setXYZ(i + 1, x, Math.max(0, y), z);
        }
        pos.needsUpdate = true;
        this.boltLife = 0.22;
        this.flash = 1;
        // Where it grounds, the sea is thrown up and glows for an instant.
        this.glow.add({ x: e.x, y: 6, z: e.z, life: 0.25, size: 26, grow: 60, r: 9, g: 10, b: 14 });
        this.splash(e.x, e.z, seaHeight(g.waves, e.x, e.z, g.time), 2.5);
        break;
      }
      default:
        break;
    }
  }

  update(renderer: THREE.WebGLRenderer, g: Game, dt: number, camera: THREE.Camera, daylight: number, sky: FxLight): void {
    const wx = Math.sin(g.weather.windHeading) * g.weather.windSpeed;
    const wz = Math.cos(g.weather.windHeading) * g.weather.windSpeed;
    const r = this.rng;
    const d = this.density;
    this.flash = Math.max(0, this.flash - dt * 3.2);
    this.shake = Math.max(0, this.shake - dt * 1.8);
    this.boltLife -= dt;
    this.bolt.visible = this.boltLife > 0 && Math.sin(this.boltLife * 90) > -0.4;
    for (const l of this.lamps) l.intensity *= Math.pow(0.001, dt * 2.5);

    this.wakeClock += dt;
    const stamp = this.wakeClock > 0.09;
    if (stamp) this.wakeClock = 0;
    let fireLamp = false;
    for (const s of g.ships) {
      const spec = SHIPS[s.cls];
      const sin = Math.sin(s.heading);
      const cos = Math.cos(s.heading);
      const speed = Math.hypot(s.vx, s.vz);
      const atX = (lx: number, lz: number): number => s.x + lz * sin + lx * cos;
      const atZ = (lx: number, lz: number): number => s.z + lz * cos - lx * sin;
      if (stamp) {
        if (speed > 0.8) {
          // Turbulent water astern, and the two arms of the bow wave peeling off down each side.
          this.wake.add(atX(0, -spec.length * 0.46), atZ(0, -spec.length * 0.46), spec.beam * 0.55, clamp(speed / 7, 0.15, 1) * 0.7, 16, spec.beam * 0.16);
          for (const side of SIDES) {
            this.wake.add(atX(side * spec.beam * 0.42, spec.length * 0.26), atZ(side * spec.beam * 0.42, spec.length * 0.26), 1.8, clamp(speed / 12, 0.1, 0.8), 6, 1.9);
            this.wake.add(atX(side * spec.beam * 0.2, spec.length * 0.45), atZ(side * spec.beam * 0.2, spec.length * 0.45), 1.3, clamp(speed / 9, 0.1, 1), 3.5, 2.6);
          }
        }
        // Water churning along the hull, even at rest.
        for (const lz of CHURN) {
          const lx = (r.next() < 0.5 ? -1 : 1) * spec.beam * 0.46;
          this.wake.add(atX(lx, spec.length * lz), atZ(lx, spec.length * lz), 2.2, 0.08 + speed * 0.012 + g.weather.sea * 0.04, 2.4, 0.8);
        }
      }
      // Bow spray, thrown wide and heavy when she plunges into a sea.
      const plunge = Math.max(0, -s.pitchRate * 9) + Math.max(0, speed - 5) * 0.12;
      if (r.next() < plunge * dt * 16 * d && s.sinking === 0) {
        const side = r.next() < 0.5 ? -1 : 1;
        const x = atX(side * spec.beam * 0.22, spec.length * 0.44);
        const z = atZ(side * spec.beam * 0.22, spec.length * 0.44);
        const floor = s.y - 0.3;
        for (let i = 0; i < 6; i++) {
          this.spray.add({
            x, y: s.y + 0.5, z, vx: s.vx * 0.7 + cos * side * r.range(1, 6), vy: r.range(2, 7) + plunge * 1.5, vz: s.vz * 0.7 - sin * side * r.range(1, 6),
            gravity: 12, wind: 0.25, drag: 0.4, life: r.range(0.6, 1.4), size: r.range(0.25, 0.7), grow: 1.4, a: 0.75, tile: DROPS, stretch: 0.1, floor,
          });
        }
        if (plunge > 0.9) {
          this.spray.add({ x, y: s.y + 1.4, z, vx: s.vx * 0.5 + wx * 0.2, vy: r.range(1, 3), vz: s.vz * 0.5 + wz * 0.2, gravity: 1.5, drag: 0.8, wind: 0.5, life: r.range(1.6, 2.8), size: 1.3, grow: 3, a: 0.3, tile: WISP, floor });
        }
      }
      for (const f of s.fires) {
        const x = atX(0, f.at * spec.length);
        const z = atZ(0, f.at * spec.length);
        const y = s.y + spec.free + 0.4 + f.at * spec.length * Math.sin(s.pitch);
        const heat = f.heat;
        const reach = 1.2 + heat * 1.6;
        // Flames lean with the wind and grow with the heat; smoke blackens as the fire takes hold.
        if (r.next() < dt * 34 * heat * d) {
          this.glow.add({
            x: x + r.range(-1, 1) * reach, y: y + r.range(0, 0.6), z: z + r.range(-1, 1) * reach, vx: s.vx + wx * 0.12, vy: r.range(3, 7) * (0.6 + heat), vz: s.vz + wz * 0.12,
            wind: 0.4, life: r.range(0.35, 0.85), size: r.range(0.5, 1.3) * (0.5 + heat), grow: -0.5, r: 5.2, g: 1.9, b: 0.34, tile: FLAME, stretch: 0.12,
          });
        }
        // A white-yellow heart inside the red tongues, and the shimmer of hot air standing over them.
        if (r.next() < dt * 20 * heat * d) {
          this.glow.add({
            x: x + r.range(-0.6, 0.6) * reach, y: y + r.range(0, 0.3), z: z + r.range(-0.6, 0.6) * reach, vx: s.vx + wx * 0.08, vy: r.range(2, 4.5) * (0.6 + heat), vz: s.vz + wz * 0.08,
            wind: 0.3, life: r.range(0.2, 0.45), size: r.range(0.3, 0.7) * (0.5 + heat), grow: -0.4, r: 7.5, g: 4.6, b: 1.3, tile: FLAME, stretch: 0.1,
          });
        }
        if (r.next() < dt * 5 * heat * d) {
          this.glow.add({
            x: x + r.range(-1, 1) * reach, y: y + 1.2 + heat * 1.5, z: z + r.range(-1, 1) * reach, vx: s.vx + wx * 0.2, vy: r.range(1.5, 3), vz: s.vz + wz * 0.2,
            wind: 0.4, life: r.range(0.7, 1.3), size: 1.6 + heat * 1.4, grow: 1.5, r: 0.55, g: 0.2, b: 0.05, a: 0.5, tile: BILLOW,
          });
        }
        if (r.next() < dt * 10 * heat * d) {
          this.glow.add({ x: x + r.range(-1, 1) * reach, y: y + 1, z: z + r.range(-1, 1) * reach, vx: s.vx + r.range(-2, 2), vy: r.range(4, 10), vz: s.vz + r.range(-2, 2), wind: 0.5, gravity: 2.5, drag: 0.3, life: r.range(1.2, 3), size: r.range(0.05, 0.1), r: 9, g: 3.2, b: 0.5, stretch: 0.05 });
        }
        if (r.next() < dt * 11 * heat * d) {
          const tone = 0.2 - heat * 0.12;
          this.smoke.add({ x: x + r.range(-1, 1), y: y + 2, z: z + r.range(-1, 1), vx: s.vx * 0.5, vy: r.range(3, 7), vz: s.vz * 0.5, wind: 0.22, drag: 0.3, gravity: -0.6, life: r.range(6, 11), size: 1.3, grow: 2.8, r: tone, g: tone * 0.95, b: tone * 0.9, a: 0.8, tile: r.next() < 0.4 ? WISP : BILLOW });
        }
        if (!fireLamp) {
          fireLamp = true;
          this.light(x, y + 2, z, 420 * heat * r.range(0.6, 1.25), 0xff8a3c);
        }
      }
      // A holed ship bleeds: water she has shipped runs from her scuppers and shot-holes down the side.
      const hurt = 1 - s.hp / s.maxHp;
      if (hurt > 0.2 && s.sinking === 0 && r.next() < dt * 26 * hurt * d && Math.hypot(s.x - camera.position.x, s.z - camera.position.z) < 220) {
        const side = r.next() < 0.5 ? -1 : 1;
        const lz = r.range(-0.4, 0.38) * spec.length;
        const x = atX(side * spec.beam * 0.47, lz);
        const z = atZ(side * spec.beam * 0.47, lz);
        this.spray.add({
          x, y: s.y + spec.free * r.range(0.35, 0.95), z, vx: s.vx * 0.9 + cos * side * 0.5, vy: -0.5, vz: s.vz * 0.9 - sin * side * 0.5,
          gravity: 10, life: r.range(0.35, 0.6), size: r.range(0.05, 0.12), a: 0.75, tile: DROPS, stretch: 0.22, floor: s.y - 0.4,
        });
      }
      if (s.sinking > 0 && s.sinking < 30) {
        // Air driven out of the flooding hull, and timber breaking loose as she goes.
        if (r.next() < dt * 14 * d) {
          const lx = r.range(-0.4, 0.4) * spec.beam;
          const lz = r.range(-0.45, 0.45) * spec.length;
          const x = atX(lx, lz);
          const z = atZ(lx, lz);
          const y = seaHeight(g.waves, x, z, g.time);
          this.spray.add({ x, y: y + 0.2, z, vx: r.range(-1.5, 1.5), vy: r.range(2, 7), vz: r.range(-1.5, 1.5), gravity: 9, life: r.range(0.8, 1.6), size: r.range(0.5, 1.2), grow: 2.4, a: 0.7, tile: DROPS, stretch: 0.08, floor: y });
          if (stamp) this.wake.add(x, z, 4, 1, 11, 2.2);
        }
        if (r.next() < dt * 1.6 * d) this.shard(atX(r.range(-2, 2), r.range(-0.4, 0.4) * spec.length), s.y + spec.free, atZ(r.range(-2, 2), r.range(-0.4, 0.4) * spec.length), r.range(1, 4), true);
      }
    }

    // Breakers throw spray against nearby rocks.
    for (const isle of ISLANDS) {
      if (Math.hypot(isle.x - camera.position.x, isle.z - camera.position.z) > isle.r + 450 || r.next() > dt * 5 * g.weather.sea) continue;
      const a = r.range(0, 6.3);
      this.splash(isle.x + Math.cos(a) * isle.r * 1.02, isle.z + Math.sin(a) * isle.r * 1.02, 0, clamp(g.weather.sea * 0.45, 0.2, 1));
    }

    // In a gale the wind tears the tops off the seas and drives the spume flat across the water.
    const gale = clamp((g.weather.windSpeed - 13) / 8, 0, 1);
    if (gale > 0 && r.next() < dt * 22 * gale * d) {
      const a = r.range(0, 6.283);
      const out = r.range(8, 90);
      const x = camera.position.x + Math.cos(a) * out;
      const z = camera.position.z + Math.sin(a) * out;
      const y = seaHeight(g.waves, x, z, g.time);
      if (y > g.weather.sea * 0.25) {
        this.spray.add({ x, y: y + 0.3, z, vx: wx * 0.7, vy: r.range(0.5, 2.5), vz: wz * 0.7, wind: 0.8, gravity: 1.2, drag: 0.1, life: r.range(1.2, 2.6), size: r.range(1, 2.2), grow: 3, a: 0.28 * gale, tile: WISP, floor: y - 0.4 });
      }
    }

    let n = 0;
    for (const b of g.balls) {
      if (n >= 400) break;
      this.dummy.position.set(b.x, b.y, b.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(b.ammo === 'grape' ? 0.45 : b.ammo === 'chain' ? 1.5 : 1);
      this.dummy.updateMatrix();
      this.balls.setMatrixAt(n++, this.dummy.matrix);
      if (b.ammo === 'shell' && r.next() < dt * 40) this.glow.add({ x: b.x, y: b.y, z: b.z, vx: b.vx * 0.2, vy: b.vy * 0.2, vz: b.vz * 0.2, life: 0.25, size: 0.4, r: 8, g: 3, b: 0.6, stretch: 0.03 });
      // Round shot drags a thread of smoke through the air for the first moments of flight.
      else if (b.ammo !== 'grape' && b.life > 11.45 && r.next() < dt * 26 * d) this.smoke.add({ x: b.x, y: b.y, z: b.z, life: 0.9, size: 0.2, grow: 0.9, r: 0.7, g: 0.7, b: 0.7, a: 0.3, wind: 0.2 });
    }
    this.balls.count = n;
    this.balls.instanceMatrix.needsUpdate = true;

    for (let i = this.shards.length - 1; i >= 0; i--) {
      const s = this.shards[i]!;
      s.age += dt;
      if (s.afloat > 0) {
        // Wreckage rides the swell and drifts downwind until the sea takes it.
        s.afloat -= dt;
        s.p.x += wx * 0.012 * dt;
        s.p.z += wz * 0.012 * dt;
        s.p.y = seaHeight(g.waves, s.p.x, s.p.z, g.time) + 0.02 - Math.max(0, 1.5 - s.afloat) * 0.5;
        s.r.x = Math.sin(g.time * 1.1 + s.spin) * 0.12;
        s.r.z = Math.cos(g.time * 0.9 + s.spin * 2) * 0.12;
        if (s.afloat <= 0) this.shards.splice(i, 1);
        continue;
      }
      s.v.y -= 9.8 * dt;
      s.p.addScaledVector(s.v, dt);
      if (s.age > 0.25 && s.v.y < 0 && s.p.y < seaHeight(g.waves, s.p.x, s.p.z, g.time)) {
        if (s.sz > 0.9) {
          this.wake.add(s.p.x, s.p.z, 1, 0.8, 3, 1);
          this.spray.add({ x: s.p.x, y: s.p.y + 0.2, z: s.p.z, vy: 3, gravity: 9, life: 0.6, size: 0.4, grow: 1.5, a: 0.7, tile: DROPS, floor: s.p.y });
          s.afloat = r.range(14, 30);
          s.r.set(0, s.r.y, 0);
        } else this.shards.splice(i, 1);
      } else {
        s.r.x += s.spin * dt;
        s.r.z += s.spin * 0.6 * dt;
      }
    }
    for (let i = 0; i < this.shards.length; i++) {
      const s = this.shards[i]!;
      this.dummy.position.copy(s.p);
      this.dummy.rotation.copy(s.r);
      this.dummy.scale.set(s.sx, s.sy, s.sz);
      this.dummy.updateMatrix();
      this.splinters.setMatrixAt(i, this.dummy.matrix);
    }
    this.splinters.count = this.shards.length;
    this.splinters.instanceMatrix.needsUpdate = true;

    let c = 0;
    for (const l of g.loot) {
      for (let i = 0; i < 4 && c < 40; i++) {
        const x = l.x + Math.cos(i * 2.4) * (2 + i);
        const z = l.z + Math.sin(i * 2.4) * (2 + i);
        this.dummy.position.set(x, seaHeight(g.waves, x, z, g.time) + 0.15, z);
        this.dummy.rotation.set(Math.sin(g.time * 1.3 + i) * 0.25, i, Math.cos(g.time + i * 2) * 0.2);
        this.dummy.scale.setScalar(1);
        this.dummy.updateMatrix();
        this.crates.setMatrixAt(c++, this.dummy.matrix);
      }
    }
    this.crates.count = c;
    this.crates.instanceMatrix.needsUpdate = true;

    // Gulls circle whichever coast is closest; a few follow the ship for scraps, and some ride high and far.
    let isle = ISLANDS[0]!;
    for (const i of ISLANDS) if (Math.hypot(i.x - camera.position.x, i.z - camera.position.z) < Math.hypot(isle.x - camera.position.x, isle.z - camera.position.z)) isle = i;
    const flying = daylight > 0.3 && g.weather.rain < 0.4 ? GULLS : 0;
    this.gulls.count = this.gullWings.count = flying;
    const mast = SHIPS[g.player.cls].masts[0]!.height;
    for (let i = 0; i < flying; i++) {
      const turn = i % 3 ? 1 : -1;
      const d = this.dummy;
      let a: number;
      if (i < 24) {
        a = g.time * (0.11 + (i % 5) * 0.014) * turn + i * 1.9;
        const rad = isle.r * (0.5 + (i % 7) * 0.13);
        d.position.set(isle.x + Math.cos(a) * rad, 24 + (i % 9) * 5 + Math.sin(g.time * 0.6 + i) * 3, isle.z + Math.sin(a) * rad);
      } else if (i < 33) {
        a = g.time * (0.3 + (i % 4) * 0.05) * turn + i * 2.3;
        const rad = 14 + (i % 5) * 7 + Math.sin(g.time * 0.23 + i) * 5;
        d.position.set(g.player.x + Math.cos(a) * rad, g.player.y + mast * (0.55 + (i % 4) * 0.17) + Math.sin(g.time * 0.5 + i * 1.7) * 2.5, g.player.z + Math.sin(a) * rad);
      } else {
        a = g.time * 0.05 * turn + i * 0.9;
        const rad = 260 + (i % 4) * 120;
        d.position.set(camera.position.x + Math.cos(a) * rad, 90 + (i % 3) * 35, camera.position.z + Math.sin(a) * rad);
      }
      // Banked into the turn; mostly gliding, with a few beats every so often.
      d.rotation.set(Math.sin(g.time * 0.5 + i) * 0.08, -a + (turn > 0 ? 0 : Math.PI), turn * (i < 33 ? -0.32 : -0.12), 'YXZ');
      d.scale.setScalar(1);
      d.updateMatrix();
      this.gulls.setMatrixAt(i, d.matrix);
      const beat = Math.max(0, Math.sin(g.time * 0.37 + i * 2.1));
      d.scale.set(1, 1 + Math.sin(g.time * (7 + (i % 4)) + i) * 2.2 * beat + Math.sin(g.time * 1.3 + i) * 0.25, 1);
      d.updateMatrix();
      this.gullWings.setMatrixAt(i, d.matrix);
    }
    this.gulls.instanceMatrix.needsUpdate = this.gullWings.instanceMatrix.needsUpdate = true;

    // Flotsam: stray casks, planks and rafts of weed, always somewhere around the ship and never in the same place.
    while (this.flotsam.length < FLOTSAM) this.flotsam.push({ x: camera.position.x + r.range(-260, 260), z: camera.position.z + r.range(-260, 260), ry: r.range(0, 6.3), kind: this.flotsam.length % 3, s: r.range(0.7, 1.3) });
    let nc = 0;
    let np = 0;
    let nw = 0;
    for (let i = 0; i < this.flotsam.length; i++) {
      const f = this.flotsam[i]!;
      if (Math.hypot(f.x - camera.position.x, f.z - camera.position.z) > 300) {
        // Lost astern; another turns up somewhere ahead.
        const a = r.range(0, 6.283);
        f.x = camera.position.x + Math.cos(a) * r.range(200, 280);
        f.z = camera.position.z + Math.sin(a) * r.range(200, 280);
      }
      f.x += wx * 0.01 * dt;
      f.z += wz * 0.01 * dt;
      const y = seaHeight(g.waves, f.x, f.z, g.time);
      const slopeX = seaHeight(g.waves, f.x + 1, f.z, g.time) - y;
      const slopeZ = seaHeight(g.waves, f.x, f.z + 1, g.time) - y;
      this.dummy.position.set(f.x, y, f.z);
      this.dummy.rotation.set(slopeZ, f.ry, -slopeX, 'YXZ');
      if (f.kind === 0) {
        this.dummy.position.y = y - 0.12;
        this.dummy.rotation.set(Math.PI / 2 + slopeZ, f.ry, Math.sin(g.time * 0.7 + i) * 0.3, 'YXZ');
        this.dummy.scale.setScalar(f.s);
        this.dummy.updateMatrix();
        this.casks.setMatrixAt(nc++, this.dummy.matrix);
      } else if (f.kind === 1) {
        this.dummy.scale.set(0.24 * f.s, 0.07, 2.6 * f.s);
        this.dummy.updateMatrix();
        this.planks.setMatrixAt(np++, this.dummy.matrix);
      } else {
        this.dummy.position.y = y + 0.02;
        this.dummy.scale.setScalar(1.6 * f.s);
        this.dummy.updateMatrix();
        this.weed.setMatrixAt(nw++, this.dummy.matrix);
      }
    }
    this.casks.count = nc;
    this.planks.count = np;
    this.weed.count = nw;
    this.casks.instanceMatrix.needsUpdate = this.planks.instanceMatrix.needsUpdate = this.weed.instanceMatrix.needsUpdate = true;

    // Smoke from the chimneys and fires ashore, leaning with the wind.
    for (const sm of this.smokers) {
      const far = Math.hypot(sm.p.x - camera.position.x, sm.p.z - camera.position.z);
      if (far > 1300 || r.next() > dt * (sm.fire ? 4.5 : 2.6) * d) continue;
      const tone = sm.fire ? r.range(0.26, 0.4) : r.range(0.5, 0.66);
      this.smoke.add({
        x: sm.p.x + r.range(-0.2, 0.2), y: sm.p.y, z: sm.p.z + r.range(-0.2, 0.2), vx: r.range(-0.3, 0.3), vy: r.range(1.6, 2.8), vz: r.range(-0.3, 0.3),
        wind: 0.07, drag: 0.12, gravity: -0.25, life: r.range(9, 16), size: sm.fire ? 0.6 : 0.4, grow: sm.fire ? 1.5 : 1.1, r: tone, g: tone, b: tone * 1.03,
        a: sm.fire ? 0.5 : 0.36, tile: r.next() < 0.5 ? WISP : BILLOW,
      });
      if (sm.fire && far < 500) {
        this.glow.add({ x: sm.p.x + r.range(-0.3, 0.3), y: sm.p.y, z: sm.p.z + r.range(-0.3, 0.3), vy: r.range(1.5, 3), life: r.range(0.35, 0.7), size: r.range(0.35, 0.7), grow: -0.3, r: 5.2, g: 1.9, b: 0.34, tile: FLAME, stretch: 0.14 });
        if (r.next() < 0.3) this.glow.add({ x: sm.p.x, y: sm.p.y + 0.5, z: sm.p.z, vx: r.range(-0.8, 0.8), vy: r.range(2, 4), vz: r.range(-0.8, 0.8), wind: 0.3, life: r.range(1, 2.4), size: 0.05, r: 9, g: 3.2, b: 0.5, stretch: 0.05 });
      }
    }

    this.markers.children.forEach((m, i) => {
      const map = g.profile.maps[i];
      m.visible = !!map;
      if (map) m.position.set(map.x, 0, map.z);
    });

    this.rainUniforms.uTime.value = g.time % 600;
    this.rainUniforms.uCentre.value.copy(camera.position);
    this.rainUniforms.uSlant.value.set(wx * 0.55, wz * 0.55);
    this.rainUniforms.uColour.value.copy(sky.horizon).multiplyScalar(1.5).addScalar(this.flash * 2);
    this.rain.visible = g.weather.rain > 0.03;
    this.rain.geometry.setDrawRange(0, Math.floor((this.rain.geometry.getAttribute('position').count / 2) * clamp(g.weather.rain, 0, 1)) * 2);

    // Everything in the air is lit by the same sun and sky as the ships beneath it.
    this.sunView.copy(sky.lightDir).transformDirection(camera.matrixWorldInverse);
    for (let i = 0; i < 2; i++) {
      const p = i ? this.spray : this.smoke;
      p.uniforms.uSun.value.copy(sky.lightColor).multiplyScalar(sky.lightPower / Math.PI);
      p.uniforms.uAmbient.value.copy(sky.zenith).lerp(sky.horizon, 0.5).multiplyScalar(0.8).addScalar(this.flash * 0.6);
      p.uniforms.uSunView.value.copy(this.sunView);
    }
    this.smoke.update(dt, wx, wz);
    this.glow.update(dt, wx, wz);
    this.spray.update(dt, wx, wz);
    this.wake.render(renderer, camera.position.x, camera.position.z, dt);
  }

  /** The predicted path of the next shot, drawn while the guns bear. */
  setTrajectory(points: readonly number[]): void {
    const pos = this.trail.geometry.getAttribute('position') as THREE.BufferAttribute;
    const n = Math.min(pos.count, points.length / 3);
    for (let i = 0; i < n; i++) pos.setXYZ(i, points[i * 3]!, points[i * 3 + 1]!, points[i * 3 + 2]!);
    pos.needsUpdate = true;
    this.trail.geometry.setDrawRange(0, n);
    this.trail.visible = n > 1;
  }

  dispose(): void {
    this.smoke.dispose();
    this.glow.dispose();
    this.spray.dispose();
    this.wake.dispose();
    this.atlas.dispose();
    for (const root of [this.group, this.solids]) {
      root.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.dispose();
        }
      });
    }
  }
}
