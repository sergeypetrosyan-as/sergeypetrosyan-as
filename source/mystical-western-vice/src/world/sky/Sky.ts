import * as THREE from 'three';
import { timeUniform, windUniform } from '../Uniforms';

/** Uniforms shared by the sky dome and the ocean so reflections always match the sky. */
export interface SkyUniforms {
  [name: string]: THREE.IUniform;
  uTime: { value: number };
  uWind: { value: THREE.Vector3 };
  uSunDir: { value: THREE.Vector3 };
  uMoonDir: { value: THREE.Vector3 };
  uZenith: { value: THREE.Color };
  uHorizon: { value: THREE.Color };
  uGlow: { value: THREE.Color };
  uSunColor: { value: THREE.Color };
  uStars: { value: number };
  uCloud: { value: number };
  uCloudLit: { value: THREE.Color };
  uCloudDark: { value: THREE.Color };
  uBlood: { value: number };
  uFlash: { value: number };
}

export function createSkyUniforms(): SkyUniforms {
  return {
    uTime: timeUniform,
    uWind: windUniform,
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uMoonDir: { value: new THREE.Vector3(1, 0.6, 0.2).normalize() },
    uZenith: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uGlow: { value: new THREE.Color() },
    uSunColor: { value: new THREE.Color() },
    uStars: { value: 1 },
    uCloud: { value: 0.2 },
    uCloudLit: { value: new THREE.Color() },
    uCloudDark: { value: new THREE.Color() },
    uBlood: { value: 0 },
    uFlash: { value: 0 },
  };
}

const SKY_GLSL = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform float uFlash;
/** Gradient + horizon glow toward whichever body sits low in the sky. No discs, stars or clouds. */
vec3 skyGradient(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.62, h), 0.55));
  vec2 flat2 = normalize(d.xz + vec2(1e-5));
  float sunLow = 1.0 - smoothstep(0.0, 0.5, abs(uSunDir.y));
  float sunSide = max(dot(flat2, normalize(uSunDir.xz + vec2(1e-5))), 0.0);
  float moonSide = max(dot(flat2, normalize(uMoonDir.xz + vec2(1e-5))), 0.0);
  float sunUp = smoothstep(-0.12, 0.05, uSunDir.y);
  float side = mix(moonSide * 0.55 * smoothstep(-0.05, 0.2, uMoonDir.y), sunSide * (0.35 + 0.65 * sunLow), sunUp);
  c += uGlow * pow(side, 4.0) * exp(-h * 7.0) * 0.55;
  c = mix(c, uHorizon * 0.22, smoothstep(0.0, -0.1, d.y));
  return c + vec3(0.55, 0.5, 0.55) * uFlash;
}
`;

const NOISE_GLSL = /* glsl */ `
float skHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float skNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(skHash(i), skHash(i + vec2(1.0, 0.0)), u.x), mix(skHash(i + vec2(0.0, 1.0)), skHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float skFbm(vec2 p) { return skNoise(p) * 0.55 + skNoise(p * 2.13 + 7.1) * 0.3 + skNoise(p * 4.37 + 3.7) * 0.15; }
`;

export function createSkyDome(uniforms: SkyUniforms): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uWind;
      uniform vec3 uSunColor;
      uniform float uStars;
      uniform float uCloud;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudDark;
      uniform float uBlood;
      varying vec3 vDir;
      ${SKY_GLSL}
      ${NOISE_GLSL}
      float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      // Far mesa skyline: flat-topped plateaus around the horizon (height in d.y units).
      float mesaTop(float az) {
        float t = 0.004 + 0.002 * sin(az * 5.0) + 0.0015 * sin(az * 13.0);
        for (int i = 0; i < 7; i++) {
          float fi = float(i);
          float cAz = fi * 0.898 + 0.25 * sin(fi * 3.1);
          float w = 0.07 + 0.09 * fract(sin(fi * 12.9898) * 43758.5453);
          float ht = 0.018 + 0.03 * fract(sin(fi * 78.233) * 12345.678);
          float da = abs(mod(az - cAz + 3.14159, 6.28318) - 3.14159);
          t = max(t, ht * (1.0 - smoothstep(w, w + 0.035, da)));
        }
        return t;
      }
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = skyGradient(d);
        // Stars: sparse, low contrast, bone.
        if (uStars > 0.01) {
          vec3 sp = floor(d * 320.0);
          float s = hash3(sp);
          float tw = 0.75 + 0.25 * sin(uTime * (0.6 + s * 1.5) + s * 50.0);
          c += vec3(0.62, 0.58, 0.54) * step(0.9982, s) * smoothstep(0.08, 0.4, d.y) * tw * 0.7 * uStars;
        }
        // Sun: hot core and a soft corona.
        float sdot = dot(d, uSunDir);
        float sunVis = smoothstep(-0.06, 0.02, uSunDir.y);
        c += uSunColor * (smoothstep(0.9993, 0.99975, sdot) * 14.0 + pow(max(sdot, 0.0), 220.0) * 1.6 + pow(max(sdot, 0.0), 14.0) * 0.16) * sunVis;
        // Carved moon: bone disc, engraved hatching, ember rings. Blood moons run red.
        float mdot = dot(d, uMoonDir);
        float moonVis = smoothstep(-0.02, 0.06, uMoonDir.y) * (0.25 + 0.75 * uStars);
        if (mdot > 0.98 && moonVis > 0.01) {
          float r = 0.11 * (1.0 + uBlood * 0.35);
          vec3 right = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0)));
          vec3 up2 = cross(right, uMoonDir);
          vec2 q = vec2(dot(d, right), dot(d, up2)) / r;
          float rho = length(q);
          float disc = 1.0 - smoothstep(0.985, 1.0, rho);
          float shade = smoothstep(-0.1, 0.7, -(q.x * 0.55 + q.y * 0.85));
          float lines = step(0.5, fract((q.x - q.y) * 6.5));
          vec3 moon = mix(vec3(0.72, 0.68, 0.62), vec3(0.9, 0.1, 0.07), uBlood);
          moon = mix(moon, vec3(0.17, 0.008, 0.012), shade * lines * 0.8);
          float lit = 1.0 - smoothstep(0.97, 1.03, length(q - vec2(0.42, 0.06))) * (1.0 - uBlood);
          moon = mix(vec3(0.03, 0.006, 0.007), moon, lit);
          float rings = (1.0 - smoothstep(0.0, 0.014, abs(rho - 0.9))) * 0.55 + (1.0 - smoothstep(0.0, 0.012, abs(rho - 0.8))) * 0.35;
          moon = mix(moon, vec3(0.41, 0.004, 0.012), rings);
          c = mix(c, moon, disc * moonVis);
        }
        float md = acos(clamp(mdot, -1.0, 1.0));
        c += mix(vec3(0.8, 0.7, 0.64), vec3(1.0, 0.08, 0.05), uBlood) * exp(-md * (7.0 - uBlood * 3.0)) * (0.1 + uBlood * 0.2) * moonVis;
        // Clouds: one drifting fbm layer projected on a dome, lit from the dominant light.
        if (uCloud > 0.02 && d.y > 0.0) {
          vec2 cuv = d.xz / (d.y + 0.12) * 0.7 + uWind.xz * uTime * (0.004 + uWind.y * 0.012);
          float n = skFbm(cuv);
          float cover = smoothstep(1.0 - uCloud * 0.85, 1.12 - uCloud * 0.6, n + 0.18);
          float lightSide = pow(max(dot(normalize(d.xz + vec2(1e-5)), normalize(uSunDir.xz + uMoonDir.xz * 0.3 + vec2(1e-5))), 0.0), 2.0);
          vec3 cc = mix(uCloudDark, uCloudLit, clamp(n * 0.9 + lightSide * 0.35 - 0.2, 0.0, 1.0));
          c = mix(c, cc + vec3(0.6, 0.55, 0.6) * uFlash, cover * smoothstep(0.0, 0.14, d.y) * 0.92);
        }
        // Mesa silhouette in front of everything, with a lit rim toward the glow.
        float az = atan(d.z, d.x);
        float mt = mesaTop(az);
        float inMesa = (1.0 - smoothstep(mt - 0.0012, mt, d.y)) * step(-0.06, d.y);
        float strata = step(0.72, fract(d.y * 340.0)) * 0.5;
        vec3 mesaCol = uHorizon * mix(0.1, 0.2, strata) + vec3(0.012, 0.002, 0.003);
        c = mix(c, mesaCol, inMesa);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

export function createOcean(uniforms: SkyUniforms): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(1400, 2400, 1, 1);
  geo.rotateX(-Math.PI / 2);
  geo.translate(120 + 700, -0.35, 0);
  const mat = new THREE.ShaderMaterial({
    fog: false,
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uWind;
      uniform vec3 uSunColor;
      varying vec3 vWorld;
      ${SKY_GLSL}
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float chop = 0.6 + uWind.y * 1.4;
        vec3 n = vec3(0.0, 1.0, 0.0);
        n.x += (sin(p.x * 0.35 + t * 1.3) * 0.05 + sin(p.x * 1.7 - p.y * 0.6 + t * 2.1) * 0.025) * chop;
        n.z += (cos(p.y * 0.42 - t * 1.1) * 0.05 + sin(p.y * 2.3 + p.x * 0.4 + t * 2.7) * 0.02) * chop;
        n = normalize(n);
        vec3 v = normalize(vWorld - cameraPosition);
        vec3 r = reflect(v, n);
        r.y = abs(r.y);
        float fres = pow(1.0 - max(dot(-v, n), 0.0), 3.0);
        vec3 refl = skyGradient(r);
        vec3 body = uSunDir.y > -0.02 ? uSunDir : uMoonDir;
        float spec = pow(max(dot(r, body), 0.0), 90.0) * 1.1;
        float glitter = pow(max(dot(r, body), 0.0), 18.0) * step(0.55, fract(sin(dot(floor(p * 2.0), vec2(12.9, 78.2))) * 43758.5 + t)) * 0.5;
        vec3 deep = uZenith * 0.35 + vec3(0.004, 0.001, 0.0015);
        vec3 c = mix(deep, refl, 0.25 + 0.65 * fres) + uSunColor * (spec + glitter);
        float dist = length(vWorld.xz - cameraPosition.xz);
        c = mix(c, skyGradient(normalize(vec3(v.x, 0.01, v.z))), smoothstep(250.0, 900.0, dist));
        // Shore foam line
        vec3 foam = uHorizon * 0.5 + vec3(0.1, 0.07, 0.065);
        c += foam * (1.0 - smoothstep(0.0, 2.5, vWorld.x - 120.0)) * (0.45 + 0.35 * sin(p.y * 0.5 + t * 2.0));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(geo, mat);
}
