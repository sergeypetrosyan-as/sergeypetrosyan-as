/** Smoke, fire, spray, splinters, shot, rain, lightning, gulls, floating cargo and the wake map. */
import * as THREE from 'three';
import { Rng, clamp } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import type { Game, SimEvent } from '../sim/types.ts';
import { seaHeight } from '../sim/waves.ts';
import { ISLANDS } from '../sim/world.ts';
import { puffTexture } from './textures.ts';

interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  age: number; life: number;
  size: number; grow: number;
  r: number; g: number; b: number; a: number;
  gravity: number; drag: number; wind: number; spin: number;
}

const vertex = /* glsl */ `
  attribute vec4 iPos;
  attribute vec4 iColor;
  attribute float iSpin;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    float c = cos(iSpin), s = sin(iSpin);
    vec2 corner = mat2(c, s, -s, c) * position.xy;
    vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
    mv.xy += corner * iPos.w;
    vUv = uv;
    vColor = iColor;
    // Fade out sprites about to pass through the lens.
    vColor.a *= smoothstep(1.0, 6.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uLight;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    vec4 t = texture2D(uMap, vUv);
    float a = t.a * vColor.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb * t.r * uLight * (0.75 + vUv.y * 0.5), a);
  }
`;

class Pool {
  readonly mesh: THREE.Mesh;
  private readonly list: Particle[] = [];
  private readonly pos: THREE.InstancedBufferAttribute;
  private readonly col: THREE.InstancedBufferAttribute;
  private readonly spin: THREE.InstancedBufferAttribute;
  private readonly geometry = new THREE.InstancedBufferGeometry();
  readonly light = new THREE.Color(1, 1, 1);
  private readonly max: number;

  constructor(max: number, map: THREE.Texture, additive: boolean) {
    this.max = max;
    const quad = new THREE.PlaneGeometry(2, 2);
    this.geometry.index = quad.index;
    this.geometry.setAttribute('position', quad.getAttribute('position'));
    this.geometry.setAttribute('uv', quad.getAttribute('uv'));
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.col = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.spin = new THREE.InstancedBufferAttribute(new Float32Array(max), 1);
    for (const a of [this.pos, this.col, this.spin]) a.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('iPos', this.pos);
    this.geometry.setAttribute('iColor', this.col);
    this.geometry.setAttribute('iSpin', this.spin);
    this.mesh = new THREE.Mesh(this.geometry, new THREE.ShaderMaterial({
      uniforms: { uMap: { value: map }, uLight: { value: this.light } },
      vertexShader: vertex, fragmentShader: fragment, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(2);
  }

  add(p: Partial<Particle> & { x: number; y: number; z: number; life: number; size: number }): void {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push({ vx: 0, vy: 0, vz: 0, age: 0, grow: 0, r: 1, g: 1, b: 1, a: 1, gravity: 0, drag: 0, wind: 0, spin: Math.random() * 6.3, ...p });
  }

  update(dt: number, wx: number, wz: number): void {
    let n = 0;
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i]!;
      p.age += dt;
      if (p.age >= p.life) continue;
      const k = Math.max(0, 1 - p.drag * dt);
      p.vx = p.vx * k + wx * p.wind * dt;
      p.vz = p.vz * k + wz * p.wind * dt;
      p.vy = p.vy * k - p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.size += p.grow * dt;
      p.grow *= Math.max(0, 1 - dt * 0.7);
      this.list[n] = p;
      const t = p.age / p.life;
      this.pos.setXYZW(n, p.x, p.y, p.z, p.size);
      this.col.setXYZW(n, p.r, p.g, p.b, p.a * Math.min(1, t * 14) * (1 - t * t));
      this.spin.setX(n, p.spin + p.age * 0.15);
      n++;
    }
    this.list.length = n;
    this.geometry.instanceCount = n;
    this.pos.needsUpdate = this.col.needsUpdate = this.spin.needsUpdate = true;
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
  private readonly max = 1400;

  constructor(map: THREE.Texture) {
    const g = new THREE.PlaneGeometry(2, 2);
    this.alpha = new THREE.InstancedBufferAttribute(new Float32Array(this.max), 1);
    g.setAttribute('iAlpha', this.alpha);
    this.mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
      uniforms: { uMap: { value: map } },
      vertexShader: 'attribute float iAlpha; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = iAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D uMap; varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(vec3(texture2D(uMap, vUv).a * vA), 1.0); }',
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

interface Splinter { p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; spin: number; age: number; s: number }

export class Effects {
  readonly group = new THREE.Group();
  /** Lit, opaque things that belong in the solid pass. */
  readonly solids = new THREE.Group();
  readonly wake: Wake;
  flash = 0;
  shake = 0;
  private readonly puff = puffTexture();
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
  private readonly trail: THREE.LineSegments;
  private readonly markers: THREE.Group;
  private readonly dummy = new THREE.Object3D();
  private readonly rng = new Rng(5150);
  private wakeClock = 0;
  private readonly density: number;

  constructor(density: number) {
    this.density = density;
    this.smoke = new Pool(Math.round(1400 * density), this.puff, false);
    this.glow = new Pool(Math.round(600 * density), this.puff, true);
    this.spray = new Pool(Math.round(1800 * density), this.puff, false);
    this.wake = new Wake(this.puff);
    this.group.add(this.smoke.mesh, this.spray.mesh, this.glow.mesh);

    this.balls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 8, 6), new THREE.MeshStandardMaterial({ color: 0x17171a, roughness: 0.4, metalness: 0.8 }), 400);
    this.splinters = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.09, 1), new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.9 }), 260);
    this.crates = new THREE.InstancedMesh(new THREE.BoxGeometry(1.3, 1.1, 1.3), new THREE.MeshStandardMaterial({ color: 0x8d6b3f, roughness: 0.85, emissive: 0x3a2806 }), 40);
    for (const m of [this.balls, this.splinters, this.crates]) {
      m.frustumCulled = false;
      m.count = 0;
      m.castShadow = m !== this.balls;
      this.solids.add(m);
    }

    const drops = Math.round(3200 * density);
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
          vA = 1.0 - aTail * 0.8;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: 'uniform vec3 uColour; varying float vA; void main(){ gl_FragColor = vec4(uColour, 0.28 * vA); }',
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
      const light = new THREE.PointLight(0xffb060, 0, 120, 1.6);
      light.layers.enableAll();
      this.lamps.push(light);
      this.group.add(light);
    }

    const wing = new THREE.BufferGeometry();
    wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.3, -1.3, 0.35, -0.2, 0, 0, -0.15, 0, 0, 0.3, 0, 0, -0.15, 1.3, 0.35, -0.2], 3));
    wing.computeVertexNormals();
    this.gulls = new THREE.InstancedMesh(wing, new THREE.MeshStandardMaterial({ color: 0xd8d4c8, side: THREE.DoubleSide, roughness: 0.8 }), 24);
    this.gulls.frustumCulled = false;
    this.solids.add(this.gulls);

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

  private light(x: number, y: number, z: number, power: number): void {
    const l = this.lamps[this.lamp++ % this.lamps.length]!;
    l.position.set(x, y, z);
    l.intensity = power;
  }

  splash(x: number, z: number, y: number, size: number): void {
    const n = Math.ceil(26 * size * this.density);
    for (let i = 0; i < n; i++) {
      const up = this.rng.range(7, 22) * Math.sqrt(size);
      this.spray.add({ x: x + this.rng.range(-1, 1), y, z: z + this.rng.range(-1, 1), vx: this.rng.range(-2.6, 2.6), vy: up, vz: this.rng.range(-2.6, 2.6), gravity: 14, drag: 0.4, life: this.rng.range(0.9, 2.1), size: this.rng.range(0.3, 1.1) * size, grow: 1.6 * size, a: 0.85 });
    }
    this.wake.add(x, z, 4 * size, 1.1, 9, 1.4);
  }

  event(e: SimEvent, g: Game, camera: THREE.Camera): void {
    const near = clamp(1 - camera.position.distanceTo(this.dummy.position.set(e.x, e.y, e.z)) / 220, 0, 1);
    switch (e.kind) {
      case 'fire': {
        const dx = Math.sin(e.size);
        const dz = Math.cos(e.size);
        for (let i = 0; i < Math.ceil(4 * this.density); i++) {
          this.glow.add({ x: e.x + dx * (1 + i), y: e.y, z: e.z + dz * (1 + i), vx: dx * 9, vz: dz * 9, life: 0.11 + i * 0.012, size: 1.5 - i * 0.2, grow: 9, r: 9, g: 4.6, b: 1.4 });
        }
        for (let i = 0; i < Math.ceil(9 * this.density); i++) {
          const v = this.rng.range(3, 20);
          const tone = this.rng.range(0.55, 0.8);
          this.smoke.add({ x: e.x + dx * 1.4, y: e.y, z: e.z + dz * 1.4, vx: dx * v + this.rng.range(-1.5, 1.5), vy: this.rng.range(-0.3, 1.6), vz: dz * v + this.rng.range(-1.5, 1.5), drag: 1.5, wind: 0.22, life: this.rng.range(3.5, 7), size: 0.8, grow: 3.4, r: tone, g: tone, b: tone, a: 0.55 });
        }
        this.light(e.x + dx * 2, e.y + 1, e.z + dz * 2, 900);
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
        const n = Math.ceil((e.kind === 'mastFall' ? 40 : 18) * clamp(e.size, 0.2, 1.5) * this.density);
        for (let i = 0; i < n; i++) {
          if (this.shards.length >= 260) this.shards.shift();
          this.shards.push({ p: new THREE.Vector3(e.x, e.y + 0.5, e.z), v: new THREE.Vector3(this.rng.range(-9, 9), this.rng.range(2, 13), this.rng.range(-9, 9)), r: new THREE.Euler(this.rng.range(0, 6), this.rng.range(0, 6), 0), spin: this.rng.range(-9, 9), age: 0, s: this.rng.range(0.3, 1.5) });
        }
        for (let i = 0; i < Math.ceil(5 * this.density); i++) {
          this.smoke.add({ x: e.x, y: e.y, z: e.z, vx: this.rng.range(-3, 3), vy: this.rng.range(0, 3), vz: this.rng.range(-3, 3), drag: 1.4, wind: 0.2, life: this.rng.range(1.2, 2.6), size: 0.6, grow: 3, r: land ? 0.5 : 0.34, g: land ? 0.44 : 0.26, b: land ? 0.34 : 0.18, a: 0.6 });
        }
        this.shake = Math.max(this.shake, near * (e.ship === g.player.id ? 1 : 0.35));
        break;
      }
      case 'fortDown':
      case 'explode': {
        const s = Math.min(5, e.size);
        for (let i = 0; i < Math.ceil(10 * s * this.density); i++) {
          this.glow.add({ x: e.x + this.rng.range(-s, s), y: e.y + this.rng.range(0, s), z: e.z + this.rng.range(-s, s), vx: this.rng.range(-4, 4) * s, vy: this.rng.range(0, 5) * s, vz: this.rng.range(-4, 4) * s, drag: 2.4, life: this.rng.range(0.25, 0.9), size: 0.7 * s, grow: 4, r: 7, g: 2.6, b: 0.6 });
          this.smoke.add({ x: e.x, y: e.y + 1, z: e.z, vx: this.rng.range(-3, 3) * s, vy: this.rng.range(1, 6), vz: this.rng.range(-3, 3) * s, drag: 1, wind: 0.2, life: this.rng.range(3, 8), size: s * 0.8, grow: 3 * s, r: 0.16, g: 0.14, b: 0.13, a: 0.8 });
        }
        this.light(e.x, e.y + 2, e.z, 2200 * s);
        this.shake = Math.max(this.shake, near * 1.2);
        break;
      }
      case 'hitSail':
        for (let i = 0; i < 4; i++) this.smoke.add({ x: e.x, y: e.y, z: e.z, vx: this.rng.range(-4, 4), vy: this.rng.range(-1, 3), vz: this.rng.range(-4, 4), gravity: 3, drag: 1.2, life: 1.4, size: 0.35, r: 0.75, g: 0.7, b: 0.6 });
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
            x += this.rng.range(-13, 13);
            z += this.rng.range(-13, 13);
            y -= this.rng.range(i >= 90 ? 4 : 8, 18);
          }
          pos.setXYZ(i + 1, x, Math.max(0, y), z);
        }
        pos.needsUpdate = true;
        this.boltLife = 0.22;
        this.flash = 1;
        break;
      }
      default:
        break;
    }
  }

  update(renderer: THREE.WebGLRenderer, g: Game, dt: number, camera: THREE.Camera, daylight: number): void {
    const wx = Math.sin(g.weather.windHeading) * g.weather.windSpeed;
    const wz = Math.cos(g.weather.windHeading) * g.weather.windSpeed;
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
      const at = (lx: number, lz: number): [number, number] => [s.x + lz * sin + lx * cos, s.z + lz * cos - lx * sin];
      if (stamp) {
        const [sx, sz] = at(0, -spec.length * 0.46);
        if (speed > 0.8) {
          this.wake.add(sx, sz, spec.beam * 0.55, clamp(speed / 7, 0.15, 1), 15, spec.beam * 0.16);
          for (const side of [-1, 1]) {
            const [bx, bz] = at(side * spec.beam * 0.42, spec.length * 0.26);
            this.wake.add(bx, bz, 1.8, clamp(speed / 12, 0.1, 0.8), 6, 1.9);
          }
        }
        // Water churning along the hull, even at rest.
        for (const lz of [-0.25, 0.05, 0.3]) {
          const [x, z] = at((this.rng.next() < 0.5 ? -1 : 1) * spec.beam * 0.46, spec.length * lz);
          this.wake.add(x, z, 2.2, 0.22 + speed * 0.015 + g.weather.sea * 0.06, 2.4, 0.8);
        }
      }
      // Bow spray, heavier when she plunges into a sea.
      const plunge = Math.max(0, -s.pitchRate * 9) + Math.max(0, speed - 5) * 0.12;
      if (this.rng.next() < plunge * dt * 14 * this.density && s.sinking === 0) {
        const side = this.rng.next() < 0.5 ? -1 : 1;
        const [x, z] = at(side * spec.beam * 0.22, spec.length * 0.44);
        for (let i = 0; i < 5; i++) {
          this.spray.add({ x, y: s.y + 0.8, z, vx: s.vx * 0.7 + cos * side * this.rng.range(1, 5), vy: this.rng.range(2, 7) + plunge, vz: s.vz * 0.7 - sin * side * this.rng.range(1, 5), gravity: 10, wind: 0.3, life: this.rng.range(0.7, 1.5), size: this.rng.range(0.4, 1), grow: 2.2, a: 0.6 });
        }
      }
      for (const f of s.fires) {
        const [x, z] = at(0, f.at * spec.length);
        const y = s.y + spec.free + 0.5 + f.at * spec.length * Math.sin(s.pitch);
        if (this.rng.next() < dt * 28 * f.heat) this.glow.add({ x: x + this.rng.range(-1.5, 1.5), y, z: z + this.rng.range(-1.5, 1.5), vx: s.vx, vy: this.rng.range(2, 6), vz: s.vz, wind: 0.3, life: this.rng.range(0.3, 0.9), size: this.rng.range(0.5, 1.6) * (0.4 + f.heat), grow: -0.6, r: 6, g: 2.1, b: 0.4 });
        if (this.rng.next() < dt * 9 * f.heat) this.smoke.add({ x, y: y + 2, z, vx: s.vx * 0.5, vy: this.rng.range(3, 6), vz: s.vz * 0.5, wind: 0.25, drag: 0.3, life: this.rng.range(5, 9), size: 1.4, grow: 2.6, r: 0.11, g: 0.1, b: 0.1, a: 0.75 });
        if (!fireLamp) {
          fireLamp = true;
          this.light(x, y + 2, z, 350 * f.heat * this.rng.range(0.7, 1.2));
        }
      }
      if (s.sinking > 0 && s.sinking < 26 && this.rng.next() < dt * 12) {
        const [x, z] = at(this.rng.range(-3, 3), this.rng.range(-0.4, 0.4) * spec.length);
        this.spray.add({ x, y: seaHeight(g.waves, x, z, g.time), z, vy: this.rng.range(1, 4), gravity: 6, life: 1.4, size: 1.4, grow: 3, a: 0.6 });
        if (stamp) this.wake.add(x, z, 5, 0.9, 10, 2);
      }
    }

    // Breakers throw spray against nearby rocks.
    for (const isle of ISLANDS) {
      if (Math.hypot(isle.x - camera.position.x, isle.z - camera.position.z) > isle.r + 450 || this.rng.next() > dt * 5 * g.weather.sea) continue;
      const a = this.rng.range(0, 6.3);
      const x = isle.x + Math.cos(a) * isle.r * 1.02;
      const z = isle.z + Math.sin(a) * isle.r * 1.02;
      this.splash(x, z, 0, clamp(g.weather.sea * 0.45, 0.2, 1));
    }

    let n = 0;
    for (const b of g.balls) {
      if (n >= 400) break;
      this.dummy.position.set(b.x, b.y, b.z);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(b.ammo === 'grape' ? 0.45 : b.ammo === 'chain' ? 1.5 : 1);
      this.dummy.updateMatrix();
      this.balls.setMatrixAt(n++, this.dummy.matrix);
      if (b.ammo === 'shell' && this.rng.next() < dt * 40) this.glow.add({ x: b.x, y: b.y, z: b.z, life: 0.25, size: 0.6, r: 6, g: 2.4, b: 0.5 });
    }
    this.balls.count = n;
    this.balls.instanceMatrix.needsUpdate = true;

    for (let i = this.shards.length - 1; i >= 0; i--) {
      const s = this.shards[i]!;
      s.age += dt;
      s.v.y -= 9.8 * dt;
      s.p.addScaledVector(s.v, dt);
      if (s.p.y < 0 && s.age > 0.3) {
        if (s.s > 1) this.wake.add(s.p.x, s.p.z, 1, 0.8, 3, 1);
        this.shards.splice(i, 1);
      } else s.r.x += s.spin * dt;
    }
    this.shards.forEach((s, i) => {
      this.dummy.position.copy(s.p);
      this.dummy.rotation.copy(s.r);
      this.dummy.scale.setScalar(s.s);
      this.dummy.updateMatrix();
      this.splinters.setMatrixAt(i, this.dummy.matrix);
    });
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

    // Gulls circle whichever coast is closest.
    let isle = ISLANDS[0]!;
    for (const i of ISLANDS) if (Math.hypot(i.x - camera.position.x, i.z - camera.position.z) < Math.hypot(isle.x - camera.position.x, isle.z - camera.position.z)) isle = i;
    this.gulls.count = daylight > 0.3 && g.weather.rain < 0.4 ? 24 : 0;
    for (let i = 0; i < this.gulls.count; i++) {
      const a = g.time * (0.11 + (i % 5) * 0.014) * (i % 3 ? 1 : -1) + i * 1.9;
      const r = isle.r * (0.5 + (i % 7) * 0.13);
      this.dummy.position.set(isle.x + Math.cos(a) * r, 24 + (i % 9) * 5 + Math.sin(g.time * 0.6 + i) * 3, isle.z + Math.sin(a) * r);
      this.dummy.rotation.set(0, -a + (i % 3 ? 0 : Math.PI), 0);
      this.dummy.scale.set(1, 1 + Math.sin(g.time * (5 + (i % 4)) + i) * 1.6, 1);
      this.dummy.updateMatrix();
      this.gulls.setMatrixAt(i, this.dummy.matrix);
    }
    this.gulls.instanceMatrix.needsUpdate = true;

    this.markers.children.forEach((m, i) => {
      const map = g.profile.maps[i];
      m.visible = !!map;
      if (map) m.position.set(map.x, 0, map.z);
    });

    this.rainUniforms.uTime.value = g.time % 600;
    this.rainUniforms.uCentre.value.copy(camera.position);
    this.rainUniforms.uSlant.value.set(wx * 0.55, wz * 0.55);
    this.rainUniforms.uColour.value.setRGB(0.45, 0.52, 0.62).multiplyScalar(0.3 + daylight * 0.7 + this.flash * 2);
    this.rain.visible = g.weather.rain > 0.03;
    this.rain.geometry.setDrawRange(0, Math.floor((this.rain.geometry.getAttribute('position').count / 2) * clamp(g.weather.rain, 0, 1)) * 2);

    this.smoke.light.setScalar(0.12 + daylight * 0.75 + this.flash);
    this.spray.light.setScalar(0.16 + daylight * 0.85 + this.flash);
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
    this.puff.dispose();
    for (const root of [this.group, this.solids]) {
      root.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) o.geometry.dispose();
      });
    }
  }
}
