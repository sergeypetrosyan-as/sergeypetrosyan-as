import * as THREE from 'three';
import { Rng } from '../core/util.ts';
import type { Collision } from './collision.ts';
import type { HeightField } from './heightfield.ts';
import { PADS, PLACES } from './layout.ts';
import { tideUniforms } from './terrain.ts';
import { waterUniforms } from './water.ts';

const CHUNK = 150;

interface Layer {
  geo: THREE.BufferGeometry;
  mat: THREE.Material;
  /** Instances per square metre before rejection. */
  density: number;
  accept: (x: number, z: number, h: number, slope: number, rng: Rng) => boolean;
  scale: [number, number];
  tint: [THREE.Color, THREE.Color];
  shadows: boolean;
  /** Chunks farther than this from the viewer are hidden. */
  range: number;
  sink?: number;
}

/** A tuft: a few tapered blades fanned around a root. */
function tuftGeometry(blades: number, height: number, width: number, lean: number): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI + i * 0.7;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const w = width * (0.7 + 0.3 * ((i * 37) % 5) / 5);
    const h = height * (0.7 + 0.3 * ((i * 53) % 7) / 7);
    const ox = c * 0.06 * i;
    const oz = s * 0.06 * i;
    const tipX = ox + s * lean * h;
    const tipZ = oz + c * lean * h;
    // Each blade twice, once per winding: both faces then share the same upward normal, so neither
    // side goes black the way a flipped back-face normal would.
    pos.push(ox - c * w, 0, oz + s * w, ox + c * w, 0, oz - s * w, tipX, h, tipZ);
    pos.push(ox + c * w, 0, oz - s * w, ox - c * w, 0, oz + s * w, tipX, h, tipZ);
    for (let k = 0; k < 6; k++) nor.push(s * 0.2, 0.96, c * 0.2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return g;
}

/** Bends anything it is applied to in the wind, more toward the tip. Kelp also lies down when the sea leaves it. */
function swayMaterial(color: number, strength: number, kelp = false): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, tideUniforms, waterUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uWind; uniform float uSea;')
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `#include <begin_vertex>
        vec3 ip = instanceMatrix[3].xyz;
        float bend = transformed.y * transformed.y;
        float gust = sin(uTime * 1.6 + ip.x * 0.31 + ip.z * 0.23) + 0.5 * sin(uTime * 3.4 + ip.x * 0.9);
        ${kelp
          ? `float afloat = smoothstep(-0.1, 0.7, uSea - ip.y);
             transformed.xz += vec2(gust, cos(uTime * 1.1 + ip.z)) * bend * 0.22 * afloat;
             transformed.y *= mix(0.16, 1.0, afloat);
             transformed.xz *= mix(2.2, 1.0, afloat);`
          : `transformed.x += (gust * 0.5 + 0.6) * bend * ${strength.toFixed(2)} * (0.25 + uWind);
             transformed.z += gust * bend * ${(strength * 0.4).toFixed(2)} * (0.25 + uWind);`}`,
      );
  };
  m.customProgramCacheKey = () => `sway-${strength}-${kelp}`;
  return m;
}

function inPad(x: number, z: number, i: number, margin: number): boolean {
  const p = PADS[i];
  return Math.abs(x - p[0]) < p[2] + margin && Math.abs(z - p[1]) < p[3] + margin;
}

/**
 * Scatter instanced plants and stones over the Shelf in distance-culled chunks.
 * `amount` scales density with the quality setting (1 = high).
 */
export class Vegetation {
  readonly group = new THREE.Group();
  private chunks: { mesh: THREE.InstancedMesh; cx: number; cz: number; range: number }[] = [];

  constructor(field: HeightField, col: Collision, amount: number) {
    const C = (hex: number): THREE.Color => new THREE.Color(hex);
    const blob = new THREE.IcosahedronGeometry(1, 1);
    const rock = new THREE.DodecahedronGeometry(1, 0);
    rock.scale(1, 0.62, 0.86);
    const trunk = new THREE.CylinderGeometry(0.1, 0.24, 3.2, 6);
    trunk.translate(0, 1.6, 0);
    trunk.rotateZ(-0.32);
    const canopy = new THREE.IcosahedronGeometry(1.5, 1);
    canopy.scale(1.5, 0.62, 1.1);
    canopy.translate(1.5, 3.0, 0);
    const layers: Layer[] = [
      {
        geo: tuftGeometry(9, 0.42, 0.06, 0.5), mat: swayMaterial(0xffffff, 0.5), density: 0.2 * amount, scale: [0.7, 1.5], tint: [C(0x6f7f3a), C(0xa5a35a)], shadows: false, range: 210,
        accept: (x, z, h, slope, rng) => h > 3.15 && slope < 0.5 && !inPad(x, z, 0, -6) && !inPad(x, z, 2, -4) && rng.next() < 0.5 + 0.5 * Math.min(1, (h - 3) / 3),
      },
      {
        geo: tuftGeometry(7, 1.9, 0.035, 0.22), mat: swayMaterial(0xffffff, 0.34), density: 0.05 * amount, scale: [0.8, 1.5], tint: [C(0xa39a5a), C(0xc9b878)], shadows: false, range: 260,
        accept: (x, z, h, slope) => slope < 0.3 && ((h > 0.2 && h < 2.7 && x < -520 && z < 60) || (h > 2.2 && h < 3.1 && !inPad(x, z, 1, 4))),
      },
      {
        geo: tuftGeometry(6, 1.7, 0.09, 0.3), mat: swayMaterial(0xffffff, 0, true), density: 0.07 * amount, scale: [0.8, 1.6], tint: [C(0x5f8040), C(0x8f9a4a)], shadows: false, range: 240,
        accept: (x, z, h) => (h < -1.1 && h > -2.9 && Math.hypot(x - PLACES.kelpField.x, (z - PLACES.kelpField.z) * 1.6) < 150) || (h < -3.4 && h > -4.4 && inPad(x, z, 4, 10)),
      },
      {
        geo: blob, mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }), density: 0.006 * amount, scale: [0.5, 1.3], tint: [C(0x8a6a80), C(0x9a8456)], shadows: true, range: 320, sink: 0.45,
        accept: (_x, _z, h, slope) => h > 11 && slope < 0.55,
      },
      {
        geo: rock, mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true }), density: 0.0016, scale: [0.4, 2.2], tint: [C(0x8c8982), C(0xb4aea2)], shadows: true, range: 420, sink: 0.3,
        accept: (x, z, h, slope, rng) => !inPad(x, z, 0, 0) && !inPad(x, z, 1, 0) && !inPad(x, z, 3, 4) && (slope > 0.3 || (h < 1 && h > -5 && rng.chance(0.25)) || (h > 16 && rng.chance(0.3))),
      },
    ];
    for (const layer of layers) this.scatter(layer, field, col);
    this.trees(field, trunk, canopy);
  }

  private scatter(layer: Layer, field: HeightField, col: Collision): void {
    const half = 810;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const color = new THREE.Color();
    for (let cx = -half; cx < half; cx += CHUNK) {
      for (let cz = -half; cz < half; cz += CHUNK) {
        const rng = new Rng(Math.floor((cx + 2000) * 7919 + (cz + 2000) * 104729 + layer.density * 1e6));
        const n = Math.floor(layer.density * CHUNK * CHUNK);
        const mats: THREE.Matrix4[] = [];
        const cols: number[] = [];
        for (let i = 0; i < n; i++) {
          const x = cx + rng.next() * CHUNK;
          const z = cz + rng.next() * CHUNK;
          const h = field.at(x, z);
          if (!layer.accept(x, z, h, field.slope(x, z), rng)) continue;
          if (col.ground(x, z, h + 12).onDeck) continue;
          const s = rng.range(layer.scale[0], layer.scale[1]);
          q.setFromAxisAngle(up, rng.next() * 6.283);
          mats.push(m.compose(new THREE.Vector3(x, h - (layer.sink ?? 0) * s, z), q, new THREE.Vector3(s, s * rng.range(0.8, 1.2), s)).clone());
          color.copy(layer.tint[0]).lerp(layer.tint[1], rng.next());
          cols.push(color.r, color.g, color.b);
        }
        if (!mats.length) continue;
        const mesh = new THREE.InstancedMesh(layer.geo, layer.mat, mats.length);
        mats.forEach((mm, i) => mesh.setMatrixAt(i, mm));
        mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cols), 3);
        mesh.castShadow = layer.shadows;
        mesh.receiveShadow = true;
        mesh.computeBoundingSphere();
        this.group.add(mesh);
        this.chunks.push({ mesh, cx: cx + CHUNK / 2, cz: cz + CHUNK / 2, range: layer.range });
      }
    }
  }

  /** A handful of thorn trees, all leaning the way the wind has pushed them for a century. */
  private trees(field: HeightField, trunk: THREE.BufferGeometry, canopy: THREE.BufferGeometry): void {
    const rng = new Rng(3131);
    const spots: THREE.Matrix4[] = [];
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let guard = 0;
    while (spots.length < 70 && guard++ < 4000) {
      const x = rng.range(-760, 660);
      const z = rng.range(-760, 10);
      const h = field.at(x, z);
      if (h < 5 || field.slope(x, z) > 0.4 || inPad(x, z, 0, 4) || inPad(x, z, 6, -20) || inPad(x, z, 5, 10)) continue;
      const s = rng.range(0.8, 1.7);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng.range(-0.4, 0.4));
      spots.push(m.compose(new THREE.Vector3(x, h - 0.2, z), q, new THREE.Vector3(s, s, s)).clone());
    }
    const parts: [THREE.BufferGeometry, THREE.Material][] = [
      [trunk, new THREE.MeshStandardMaterial({ color: 0x5a4a3c, roughness: 1 })],
      [canopy, new THREE.MeshStandardMaterial({ color: 0x566b3c, roughness: 1, flatShading: true })],
    ];
    for (const [geo, mat] of parts) {
      const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
      spots.forEach((mm, i) => mesh.setMatrixAt(i, mm));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      this.group.add(mesh);
    }
  }

  /** Hide chunks beyond their range: cheap level-of-detail for ground cover. */
  update(viewer: THREE.Vector3): void {
    for (const c of this.chunks) c.mesh.visible = Math.hypot(c.cx - viewer.x, c.cz - viewer.z) < c.range + CHUNK * 0.7;
  }
}
