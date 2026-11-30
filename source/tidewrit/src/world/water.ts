import * as THREE from 'three';
import type { HeightField } from './heightfield.ts';
import { NOISE_GLSL, heightTexture, tideUniforms } from './terrain.ts';

/** Shared look of the sky as the sea should reflect it; written by the sky each frame. */
export const skyUniforms = {
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunColor: { value: new THREE.Color(1, 1, 1) },
  uHorizon: { value: new THREE.Color(0.6, 0.7, 0.8) },
  uZenith: { value: new THREE.Color(0.2, 0.4, 0.7) },
  uFogColor: { value: new THREE.Color(0.6, 0.7, 0.8) },
  uFogDensity: { value: 0.0012 },
  uNight: { value: 0 },
};

export const waterUniforms = {
  uWind: { value: 0.3 },
  /** Signed tidal stream, −1 ebbing … +1 flooding: drives the direction the foam lines travel. */
  uFlow: { value: 0 },
  uRain: { value: 0 },
};

/**
 * The Slow Sea: one plane that rises and falls with the tide. Depth, foam and the shoreline are
 * computed per pixel from the baked height field, so the water's edge is always exactly where
 * the simulation says the sea has reached.
 */
export function buildWater(field: HeightField): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(field.size * 2.2, field.size * 2.2, 200, 200);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...tideUniforms, ...skyUniforms, ...waterUniforms, uHeight: { value: heightTexture(field) }, uField: { value: field.size } },
    vertexShader: /* glsl */ `
      uniform float uTime; uniform float uWind; uniform float uSea; uniform float uField;
      uniform sampler2D uHeight;
      varying vec3 vWPos; varying float vDepthV;
      void main() {
        vec3 p = position;
        vec4 w = modelMatrix * vec4(p, 1.0);
        vec2 huv = w.xz / uField + 0.5;
        float ground = (huv.x > 0.0 && huv.x < 1.0 && huv.y > 0.0 && huv.y < 1.0) ? texture2D(uHeight, huv).r : -14.0;
        float depth = max(0.0, uSea - ground);
        // Swell only where there is water to carry it: the shallows stay glassy.
        float amp = min(0.08 + uWind * 0.55, depth * 0.22);
        float sw = sin(w.x * 0.045 + uTime * 0.7) * cos(w.z * 0.06 - uTime * 0.55) + 0.5 * sin((w.x + w.z) * 0.11 + uTime * 1.3);
        w.y += sw * amp;
        vDepthV = depth;
        vWPos = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uSea; uniform float uWind; uniform float uFlow; uniform float uRain; uniform float uField; uniform float uNight;
      uniform sampler2D uHeight;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uFogColor; uniform float uFogDensity;
      varying vec3 vWPos; varying float vDepthV;
      ${NOISE_GLSL}
      float waves(vec2 p) {
        float t = uTime;
        float h = fbm(p * 0.06 + vec2(t * 0.05, t * 0.035)) * 1.2;
        h += fbm(p * 0.19 - vec2(t * 0.09, -t * 0.06)) * 0.5;
        h += vnoise(p * 0.9 + vec2(t * 0.4, t * 0.25)) * 0.12 * (0.4 + uWind);
        return h;
      }
      void main() {
        vec2 p = vWPos.xz;
        vec2 huv = p / uField + 0.5;
        float ground = (huv.x > 0.0 && huv.x < 1.0 && huv.y > 0.0 && huv.y < 1.0) ? texture2D(uHeight, huv).r : -14.0;
        float depth = uSea - ground;
        float dist = length(cameraPosition - vWPos);
        // Surface normal from the wave field; flatter far away to hide the tiling.
        float e = 0.6;
        float strength = (0.45 + uWind * 1.3) * clamp(depth * 0.8, 0.12, 1.0) / (1.0 + dist * 0.0035);
        float h0 = waves(p);
        float hx = (waves(p + vec2(e, 0.0)) - h0) * 2.0;
        float hz = (waves(p + vec2(0.0, e)) - h0) * 2.0;
        // Rain pocks the surface.
        float pock = step(0.985, hash21(floor(p * 3.0) + floor(uTime * 9.0))) * uRain;
        vec3 n = normalize(vec3(-hx * strength, 1.0, -hz * strength) + vec3(pock, 0.0, pock));
        vec3 v = normalize(cameraPosition - vWPos);
        float fres = 0.035 + 0.965 * pow(1.0 - max(dot(n, v), 0.0), 4.2);
        vec3 r = reflect(-v, n);
        r.y = abs(r.y);
        vec3 sky = mix(uHorizon, uZenith, pow(clamp(r.y, 0.0, 1.0), 0.45)) * 0.86;
        float sd = max(dot(r, uSunDir), 0.0);
        vec3 sun = uSunColor * (pow(sd, 380.0) * 14.0 + pow(sd, 24.0) * 0.22);
        // Body colour: silt in the shallows, teal over the flats, ink in the channel.
        vec3 silt = vec3(0.21, 0.20, 0.145);
        vec3 shallow = vec3(0.055, 0.17, 0.165);
        vec3 deep = vec3(0.012, 0.075, 0.10);
        vec3 body = mix(silt, shallow, smoothstep(0.0, 1.1, depth));
        body = mix(body, deep, smoothstep(0.6, 5.0, depth));
        float light = clamp(uSunDir.y * 1.6 + 0.25, 0.08, 1.0) * (1.0 - uNight * 0.7);
        body *= light * (0.75 + 0.5 * uSunColor);
        vec3 col = mix(body, sky, fres) + sun * fres * 1.4;
        // Foam: a lapping edge where the water meets the ground, and streaks pulled out by the stream.
        float lap = sin(uTime * 1.1 + fbm(p * 0.25) * 9.0) * 0.07;
        float edge = 1.0 - smoothstep(0.0, 0.2 + lap + uWind * 0.25, depth);
        float lace = smoothstep(0.56, 0.8, fbm(p * 0.5 + vec2(uTime * 0.1 * (uFlow + 0.2), uTime * 0.4 * uFlow)));
        float streak = lace * (1.0 - smoothstep(0.1, 0.9, depth)) * (0.1 + abs(uFlow) * 0.5);
        float caps = smoothstep(0.66, 0.9, vnoise(p * 0.35 + vec2(uTime * 0.3, 0.0)) * 0.6 + h0 * 0.35) * smoothstep(0.45, 1.0, uWind) * smoothstep(1.0, 3.0, depth);
        float foam = clamp(edge * (0.5 + 0.5 * lace) + streak * 0.45 + caps * 0.5, 0.0, 1.0);
        col = mix(col, vec3(0.92, 0.94, 0.9) * (0.25 + light * 0.85), foam);
        float alpha = clamp(smoothstep(-0.02, 0.5, depth) * 0.95 + fres * 0.4 + foam, 0.0, 1.0);
        alpha *= step(-0.25, depth);
        float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, fog);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'sea';
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return mesh;
}
