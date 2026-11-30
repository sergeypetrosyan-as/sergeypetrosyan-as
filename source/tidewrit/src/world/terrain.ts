import * as THREE from 'three';
import { PADS } from './layout.ts';
import type { HeightField } from './heightfield.ts';

/** GLSL noise shared by the terrain and water shaders. */
export const NOISE_GLSL = /* glsl */ `
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 ngrad(vec2 i){ return fract(sin(vec2(dot(i, vec2(127.1, 311.7)), dot(i, vec2(269.5, 183.3)))) * 43758.5453) * 2.0 - 1.0; }
// Gradient noise in [0,1]: unlike value noise its slope has no lattice-aligned creases, so normals built from it look like water, not tiles.
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(ngrad(i), f), b = dot(ngrad(i + vec2(1,0)), f - vec2(1,0));
  float c = dot(ngrad(i + vec2(0,1)), f - vec2(0,1)), d = dot(ngrad(i + vec2(1,1)), f - vec2(1,1));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.72 + 0.5;
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += vnoise(p) * a; p = mat2(1.62, 1.22, -1.22, 1.62) * p + vec2(17.1, -9.7); a *= 0.5; }
  return s / 0.9375;
}`;

/** Uniforms every tide-aware surface shares; one object, updated once per frame. */
export const tideUniforms = {
  uSea: { value: 0 },
  /** The wet line: how high the sea recently stood. Mud above the water but below this still gleams. */
  uWet: { value: 0 },
  uTime: { value: 0 },
};

/**
 * The ground of the Shelf as one mesh. Colour is not textured but derived in the shader from
 * elevation, slope and the tide: sand, mud, salt crust, turf, heath, rock — and a wet sheen
 * that follows the sea out and dries behind it.
 */
export function buildTerrain(field: HeightField): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(field.size, field.size, field.res, field.res);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const built = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, field.at(x, z));
    // "Built" ground: trodden earth in the town, on the yard berm and the tavern knoll.
    let b = 0;
    for (const p of [PADS[0], PADS[2], PADS[8]]) {
      const dx = Math.max(Math.abs(x - p[0]) - p[2], 0);
      const dz = Math.max(Math.abs(z - p[1]) - p[3], 0);
      b = Math.max(b, 1 - Math.min(1, Math.hypot(dx, dz) / 14));
    }
    // Salt pans read as crusted white.
    const pan = PADS[3];
    const pdx = Math.max(Math.abs(x - pan[0]) - pan[2], 0);
    const pdz = Math.max(Math.abs(z - pan[1]) - pan[3], 0);
    built[i] = b - (1 - Math.min(1, Math.hypot(pdx, pdz) / 10));
  }
  geo.setAttribute('aBuilt', new THREE.BufferAttribute(built, 1));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, tideUniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aBuilt;\nvarying vec3 vWPos;\nvarying vec3 vWN;\nvarying float vBuilt;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWN = normalize(mat3(modelMatrix) * normal);\nvBuilt = aBuilt;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uSea; uniform float uWet; uniform float uTime;
varying vec3 vWPos; varying vec3 vWN; varying float vBuilt;
float tWetness; float tPuddle;
${NOISE_GLSL}`,
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `#include <color_fragment>
{
  vec2 p = vWPos.xz;
  float h = vWPos.y;
  float n1 = fbm(p * 0.05);
  float n2 = fbm(p * 0.35 + 31.0);
  float n3 = vnoise(p * 2.6);
  float slope = 1.0 - clamp(vWN.y, 0.0, 1.0);
  vec3 mud = mix(vec3(0.16, 0.135, 0.105), vec3(0.235, 0.205, 0.16), n2);
  vec3 sand = mix(vec3(0.40, 0.34, 0.24), vec3(0.50, 0.44, 0.32), n2);
  vec3 turf = mix(vec3(0.115, 0.165, 0.055), vec3(0.21, 0.24, 0.09), n1) * (0.82 + 0.3 * n3);
  vec3 heath = mix(vec3(0.20, 0.14, 0.13), vec3(0.27, 0.22, 0.11), n2) * (0.85 + 0.25 * n3);
  vec3 rock = mix(vec3(0.20, 0.20, 0.20), vec3(0.30, 0.285, 0.26), n2);
  vec3 earth = mix(vec3(0.24, 0.20, 0.155), vec3(0.32, 0.275, 0.21), n2);
  // Ripples in the mud run along the shore.
  float ripple = sin(p.y * 2.4 + n1 * 14.0 + sin(p.x * 0.3) * 2.0) * 0.5 + 0.5;
  vec3 col = mix(mud * (0.9 + 0.14 * ripple), sand, smoothstep(-0.9, 2.3, h + (n1 - 0.5) * 2.2));
  col = mix(col, turf, smoothstep(2.9, 4.2, h + (n2 - 0.5) * 1.6));
  col = mix(col, heath, smoothstep(13.0, 27.0, h + (n1 - 0.5) * 12.0));
  col = mix(col, rock, smoothstep(0.26, 0.48, slope + (n2 - 0.5) * 0.14) * step(1.0, h));
  col = mix(col, earth, clamp(vBuilt, 0.0, 1.0) * (0.75 + 0.25 * n2));
  vec3 crust = mix(vec3(0.52, 0.50, 0.45), vec3(0.68, 0.67, 0.63), n3);
  col = mix(col, crust, clamp(-vBuilt, 0.0, 1.0) * (0.55 + 0.45 * n2));
  // Surface grain: pebbles, blotches, and setts where people have paved.
  float distT = length(cameraPosition - vWPos);
  float nearT = 1.0 / (1.0 + distT * 0.025);
  col *= 0.86 + (0.24 * vnoise(p * 5.5) + 0.16 * (fbm(p * 0.8 + 40.0) - 0.5)) * (0.4 + 0.6 * nearT);
  col *= 1.0 - 0.35 * smoothstep(0.78, 0.9, vnoise(p * 9.0 + 3.0)) * nearT;
  float paved = smoothstep(0.62, 0.95, clamp(vBuilt, 0.0, 1.0) + (n2 - 0.5) * 0.5);
  if (paved > 0.001) {
    vec2 cp = p * 2.4;
    cp.x += floor(cp.y) * 0.5;
    vec2 cf = fract(cp) - 0.5;
    float joint = smoothstep(0.36, 0.5, max(abs(cf.x), abs(cf.y)));
    vec3 sett = mix(vec3(0.19, 0.18, 0.16), vec3(0.27, 0.255, 0.225), hash21(floor(cp)));
    sett = mix(sett, vec3(0.11, 0.105, 0.095), joint);
    sett = mix(vec3(0.215, 0.205, 0.18), sett, nearT * 0.9 + 0.1);
    col = mix(col, sett, paved);
  }
  // Wrack line: the dark band of weed the last tide left.
  float wrack = exp(-pow((h - uWet + 0.05 + (n3 - 0.5) * 0.2) * 7.0, 2.0)) * step(-3.5, h);
  col = mix(col, vec3(0.10, 0.11, 0.06), wrack * 0.55);
  // Wetness: anything the sea has touched recently is darker and shines.
  tWetness = 1.0 - smoothstep(uWet - 0.05, uWet + 0.22, h + (n3 - 0.5) * 0.12);
  tPuddle = tWetness * smoothstep(0.52, 0.66, fbm(p * 0.11 + 9.0)) * (1.0 - smoothstep(0.02, 0.07, slope));
  col *= mix(1.0, 0.56, tWetness);
  // Seen through water: colour falls away with depth, with moving caustics in the shallows.
  float depth = uSea - h;
  if (depth > 0.0) {
    float c = vnoise(p * 0.9 + uTime * 0.35) * vnoise(p * 1.3 - uTime * 0.28);
    col += vec3(0.20, 0.26, 0.20) * smoothstep(0.24, 0.5, c) * exp(-depth * 0.9) * 0.6;
    col = mix(col, vec3(0.05, 0.13, 0.13), 1.0 - exp(-depth * 0.5));
  }
  diffuseColor.rgb = col;
}`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
roughnessFactor = mix(0.96, 0.32, tWetness);
roughnessFactor = mix(roughnessFactor, 0.04, tPuddle);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `#include <normal_fragment_maps>
{
  // Fine grain: bend the normal by the slope of a small noise field, flattened in puddles.
  vec2 q = vWPos.xz * 3.1;
  float e = 0.9;
  float gx = fbm(q + vec2(e, 0.0)) - fbm(q - vec2(e, 0.0));
  float gz = fbm(q + vec2(0.0, e)) - fbm(q - vec2(0.0, e));
  float fadeN = 1.0 / (1.0 + length(cameraPosition - vWPos) * 0.03);
  vec3 bumpW = vec3(gx, 0.0, gz) * 0.55 * fadeN * (1.0 - tPuddle);
  normal = normalize(normal - (viewMatrix * vec4(bumpW, 0.0)).xyz);
}`,
      );
  };
  mat.customProgramCacheKey = () => 'tidewrit-terrain';
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.name = 'terrain';
  return mesh;
}

/** The height field as a float texture, for the water shader's depth, foam and shoreline. */
export function heightTexture(field: HeightField): THREE.DataTexture {
  const tex = new THREE.DataTexture(field.data, field.n, field.n, THREE.RedFormat, THREE.FloatType);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}
