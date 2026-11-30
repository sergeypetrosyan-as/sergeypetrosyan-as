import * as THREE from 'three';
import { timeUniform, windUniform } from '../Uniforms';

const BOX = 44;
const HEIGHT = 26;

/**
 * Camera-relative rain streaks, wind-blown dust and lightning. Everything is
 * wrapped around the camera in the vertex shader, so the buffers are static
 * and the cost is one draw each regardless of how far the player travels.
 */
export class Precipitation {
  readonly group = new THREE.Group();
  private readonly rain: THREE.LineSegments;
  private readonly dust: THREE.Points;
  private readonly bolt: THREE.LineSegments;
  private readonly rainUniforms = { uTime: timeUniform, uWind: windUniform, uAmount: { value: 0 }, uLight: { value: 1 } };
  private readonly dustUniforms = { uTime: timeUniform, uWind: windUniform, uAmount: { value: 0 }, uColor: { value: new THREE.Color(0.6, 0.42, 0.34) } };
  private boltLife = 0;
  private readonly boltPos: Float32Array;
  /** Sheltered spots (interiors) suppress rain around the camera. */
  shelter = 0;

  constructor(maxDrops: number) {
    this.rain = this.createRain(maxDrops);
    this.dust = this.createDust(700);
    const boltGeo = new THREE.BufferGeometry();
    this.boltPos = new Float32Array(40 * 2 * 3);
    boltGeo.setAttribute('position', new THREE.BufferAttribute(this.boltPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.bolt = new THREE.LineSegments(boltGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(3, 2.8, 3), transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false }));
    this.bolt.frustumCulled = false;
    this.bolt.visible = false;
    this.group.add(this.rain, this.dust, this.bolt);
  }

  private createRain(count: number): THREE.LineSegments {
    const pos = new Float32Array(count * 2 * 3);
    const end = new Float32Array(count * 2);
    const seed = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = Math.random() * BOX, y = Math.random() * HEIGHT, z = Math.random() * BOX, s = Math.random();
      for (let v = 0; v < 2; v++) {
        pos.set([x, y, z], (i * 2 + v) * 3);
        end[i * 2 + v] = v;
        seed[i * 2 + v] = s;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: this.rainUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uWind;
        uniform float uAmount;
        attribute float aEnd;
        attribute float aSeed;
        varying float vA;
        void main() {
          float fall = 19.0 + aSeed * 9.0;
          vec3 vel = vec3(uWind.x * uWind.y * 9.0, -fall, uWind.z * uWind.y * 9.0);
          vec3 p = position + vel * uTime;
          p.xz = mod(p.xz - cameraPosition.xz + ${(BOX / 2).toFixed(1)}, ${BOX.toFixed(1)}) - ${(BOX / 2).toFixed(1)} + cameraPosition.xz;
          p.y = mod(p.y, ${HEIGHT.toFixed(1)}) - 4.0 + cameraPosition.y;
          p -= normalize(vel) * aEnd * (0.55 + aSeed * 0.5);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          vA = step(aSeed, uAmount) * (0.25 + 0.3 * aEnd) * smoothstep(${(BOX / 2).toFixed(1)}, 8.0, -mv.z);
        }`,
      fragmentShader: /* glsl */ `
        uniform float uLight;
        varying float vA;
        void main() { gl_FragColor = vec4(vec3(0.62, 0.58, 0.6) * uLight, vA); }`,
    });
    const lines = new THREE.LineSegments(geo, mat);
    lines.frustumCulled = false;
    lines.renderOrder = 8;
    return lines;
  }

  private createDust(count: number): THREE.Points {
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = Math.random() * 70;
      pos[i * 3 + 1] = Math.random() * 9;
      pos[i * 3 + 2] = Math.random() * 70;
      seed[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: this.dustUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uWind;
        uniform float uAmount;
        attribute float aSeed;
        varying float vA;
        void main() {
          float sp = (3.0 + aSeed * 9.0) * (0.3 + uWind.y);
          vec3 p = position + vec3(uWind.x, 0.0, uWind.z) * sp * uTime;
          p.y += sin(uTime * (0.6 + aSeed) + aSeed * 40.0) * 0.6;
          p.xz = mod(p.xz - cameraPosition.xz + 35.0, 70.0) - 35.0 + cameraPosition.xz;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (40.0 + aSeed * 150.0) * uAmount / max(1.0, -mv.z);
          vA = uAmount * (0.1 + aSeed * 0.16) * smoothstep(34.0, 14.0, -mv.z) * smoothstep(0.3, 2.5, -mv.z);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vA;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(uColor, smoothstep(0.5, 0.05, d) * vA);
        }`,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.renderOrder = 7;
    return pts;
  }

  /** Draws a jagged bolt on the horizon in the given direction from the camera. */
  strike(camera: THREE.Vector3, azimuth: number): void {
    const dist = 260 + Math.random() * 120;
    let x = camera.x + Math.cos(azimuth) * dist, z = camera.z + Math.sin(azimuth) * dist, y = 190;
    const p = this.boltPos;
    let n = 0;
    while (y > 0 && n < 38) {
      const nx = x + (Math.random() - 0.5) * 16, nz = z + (Math.random() - 0.5) * 16, ny = y - (5 + Math.random() * 9);
      p.set([x, y, z, nx, Math.max(0, ny), nz], n * 6);
      x = nx; y = ny; z = nz;
      n++;
    }
    const geo = this.bolt.geometry;
    geo.setDrawRange(0, n * 2);
    geo.attributes.position.needsUpdate = true;
    this.boltLife = 0.22;
    this.bolt.visible = true;
  }

  update(dt: number, rain: number, dust: number, light: number): void {
    const open = 1 - this.shelter;
    this.rainUniforms.uAmount.value = rain * open;
    this.rainUniforms.uLight.value = 0.25 + light * 0.75;
    this.rain.visible = rain * open > 0.02;
    this.dustUniforms.uAmount.value = dust * open;
    this.dustUniforms.uColor.value.setRGB(0.6 * light + 0.05, 0.42 * light + 0.02, 0.34 * light + 0.02);
    this.dust.visible = dust * open > 0.03;
    if (this.boltLife > 0) {
      this.boltLife -= dt;
      (this.bolt.material as THREE.LineBasicMaterial).opacity = Math.max(0, this.boltLife / 0.22) * (Math.random() < 0.7 ? 1 : 0.3);
      if (this.boltLife <= 0) this.bolt.visible = false;
    }
  }

  dispose(): void {
    for (const o of [this.rain, this.dust, this.bolt]) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  }
}
