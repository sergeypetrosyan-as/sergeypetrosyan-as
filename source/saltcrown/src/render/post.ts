/**
 * HDR finishing. In order: ambient occlusion and cloud shade on solid surfaces, aerial perspective,
 * light shafts, depth of field, bloom, lens rain, underwater, a filmic tone curve and a light grade.
 *
 * The frame's alpha marks solid geometry (1) against sea (0), so shading meant for hulls and land
 * is never applied to water, which does its own.
 */
import * as THREE from 'three';
import { CLOUD_GLSL } from './sky.ts';

const vertex = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const down = /* glsl */ `
  uniform sampler2D uTex; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  void main(){
    vec3 c = (texture2D(uTex, vUv + uTexel * vec2(-1,-1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,-1)).rgb
            + texture2D(uTex, vUv + uTexel * vec2(-1,1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,1)).rgb) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    // A soft knee, so highlights roll into the glow instead of switching it on.
    float soft = clamp(l - uThreshold + 0.4, 0.0, 0.8);
    c *= max(l - uThreshold, soft * soft / 1.6) / max(l, 0.001);
    gl_FragColor = vec4(min(c, vec3(24.0)), 1.0);
  }
`;
const up = /* glsl */ `
  uniform sampler2D uTex; uniform vec2 uTexel; varying vec2 vUv;
  void main(){
    vec3 c = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
      c += texture2D(uTex, vUv + uTexel * vec2(x, y)).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.0;
    gl_FragColor = vec4(c, 1.0);
  }
`;

/** Screen-space ambient occlusion from depth alone: normals are rebuilt from neighbouring pixels. */
const occlusion = /* glsl */ `
  uniform sampler2D uDepth;
  uniform mat4 uProj, uInvProj;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec3 viewPos(vec2 uv) {
    vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, texture2D(uDepth, uv).x * 2.0 - 1.0, 1.0);
    return v.xyz / v.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  void main() {
    float d = texture2D(uDepth, vUv).x;
    if (d >= 0.9999999) { gl_FragColor = vec4(1.0); return; }
    vec3 p = viewPos(vUv);
    float dist = -p.z;
    if (dist > 420.0) { gl_FragColor = vec4(1.0); return; }
    vec3 x1 = viewPos(vUv + vec2(uTexel.x, 0.0)) - p, x0 = p - viewPos(vUv - vec2(uTexel.x, 0.0));
    vec3 y1 = viewPos(vUv + vec2(0.0, uTexel.y)) - p, y0 = p - viewPos(vUv - vec2(0.0, uTexel.y));
    vec3 n = normalize(cross(abs(x1.z) < abs(x0.z) ? x1 : x0, abs(y1.z) < abs(y0.z) ? y1 : y0));
    float radius = 0.9 + dist * 0.014;
    float turn = ign(gl_FragCoord.xy) * 6.2831853;
    float occ = 0.0;
    for (int i = 0; i < 10; i++) {
      float t = (float(i) + 0.5) / 10.0;
      float a = turn + float(i) * 2.399963;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * sqrt(t) * vec2(uProj[0][0], uProj[1][1]) * radius / dist * 0.5;
      vec3 v = viewPos(uv) - p;
      float l = length(v);
      occ += max(dot(n, v) / (l + 0.0001) - 0.1, 0.0) * smoothstep(radius * 1.7, radius * 0.4, l);
    }
    float ao = clamp(1.0 - occ * 0.21, 0.0, 1.0);
    gl_FragColor = vec4(mix(ao, 1.0, smoothstep(260.0, 420.0, dist)));
  }
`;

/** Light shafts: the bright sky smeared away from the sun, blocked by whatever stands in front. */
const shafts = /* glsl */ `
  uniform sampler2D uTex, uDepth;
  uniform vec2 uSunUv;
  uniform float uStrength;
  varying vec2 vUv;
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  void main() {
    vec2 delta = (uSunUv - vUv) / 30.0 * 0.92;
    vec2 uv = vUv + delta * ign(gl_FragCoord.xy);
    vec3 sum = vec3(0.0);
    float decay = 1.0;
    for (int i = 0; i < 30; i++) {
      if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
        float sky = step(0.9999999, texture2D(uDepth, uv).x);
        sum += max(min(texture2D(uTex, uv).rgb, vec3(9.0)) - 1.25, 0.0) * sky * decay;
      }
      decay *= 0.95;
      uv += delta;
    }
    gl_FragColor = vec4(sum / 30.0 * uStrength, 1.0);
  }
`;

const composite = /* glsl */ `
  uniform sampler2D uTex, uDepth, uBloom, uAo, uRays;
  uniform mat4 uInvProj, uCamWorld;
  uniform vec3 uFogColor, uSunColor, uSunDir;
  uniform float uFogDensity, uTime, uRain, uUnder, uNight, uHurt, uExposure, uAspect;
  uniform float uAoOn, uRaysOn, uDof, uFocus, uCloud, uCloudTime, uShade, uSpy, uGrain;
  uniform vec2 uTexel;
  varying vec2 vUv;
  ${CLOUD_GLSL}
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  float luma(vec3 c) { c = c / (1.0 + c); return dot(c, vec3(0.299, 0.587, 0.114)); }

  /** Edge anti-aliasing on the tone-compressed image, so bright sails and sun glints behave. */
  vec3 smoothEdges(vec2 uv) {
    vec3 m = texture2D(uTex, uv).rgb;
    float lNW = luma(texture2D(uTex, uv + uTexel * vec2(-1.0, -1.0)).rgb);
    float lNE = luma(texture2D(uTex, uv + uTexel * vec2(1.0, -1.0)).rgb);
    float lSW = luma(texture2D(uTex, uv + uTexel * vec2(-1.0, 1.0)).rgb);
    float lSE = luma(texture2D(uTex, uv + uTexel * vec2(1.0, 1.0)).rgb);
    float lM = luma(m);
    float lo = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float hi = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    if (hi - lo < max(0.03, hi * 0.11)) return m;
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * uTexel;
    vec3 a = 0.5 * (texture2D(uTex, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(uTex, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
    vec3 b = a * 0.5 + 0.25 * (texture2D(uTex, uv - dir * 0.5).rgb + texture2D(uTex, uv + dir * 0.5).rgb);
    float lB = luma(b);
    return lB < lo || lB > hi ? a : b;
  }

  float viewDistance(vec2 uv) {
    vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, texture2D(uDepth, uv).x * 2.0 - 1.0, 1.0);
    return min(length(v.xyz / v.w), 6000.0);
  }

  void main() {
    vec2 uv = vUv;
    // Drops running down the glass in a downpour.
    if (uRain > 0.05) {
      for (int i = 0; i < 2; i++) {
        vec2 grid = vec2(uAspect, 1.0) * (7.0 + float(i) * 5.0);
        vec2 p = uv * grid + vec2(0.0, uTime * (0.22 + float(i) * 0.18));
        vec2 cell = floor(p);
        vec2 f = fract(p) - 0.5 - (vec2(hash(cell), hash(cell + 9.0)) - 0.5) * 0.6;
        float on = step(1.0 - uRain * 0.14, hash(cell + float(i) * 31.0));
        float d = length(f * vec2(1.0, 0.7));
        uv -= f * smoothstep(0.17, 0.05, d) * on * 0.06;
      }
    }
    if (uUnder > 0.5) uv += vec2(sin(uv.y * 26.0 + uTime * 2.1), cos(uv.x * 22.0 + uTime * 1.7)) * 0.004;

    float depth = texture2D(uDepth, uv).x;
    vec4 view = uInvProj * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    view /= view.w;
    vec3 world = (uCamWorld * view).xyz;
    vec3 eye = uCamWorld[3].xyz;
    vec3 ray = world - eye;
    float dist = length(ray);
    vec3 dir = ray / dist;

    vec3 c;
    float coc = 0.0;
    if (uDof > 0.001) {
      // Circle of confusion from distance to the focal plane; the foreground blurs more gently.
      float d = min(dist, 6000.0);
      coc = clamp((d - uFocus) / max(uFocus, 1.0), -0.6, 1.0);
      coc = abs(coc) * (coc < 0.0 ? 0.7 : 1.0) * uDof;
    }
    if (coc > 0.04) {
      vec3 sum = texture2D(uTex, uv).rgb;
      float n = 1.0;
      float turn = hash(vUv * 613.0) * 6.2831853;
      for (int i = 0; i < 14; i++) {
        float a = turn + float(i) * 2.399963;
        vec2 o = vec2(cos(a), sin(a) * uAspect) * sqrt((float(i) + 0.5) / 14.0) * coc * 0.011;
        // Sharp things in front must not bleed onto the blurred background.
        float sd = viewDistance(uv + o);
        float w = sd < uFocus * 1.15 && dist > uFocus * 1.3 ? 0.08 : 1.0;
        vec3 s = texture2D(uTex, uv + o).rgb;
        w *= 1.0 + dot(s, vec3(0.3)) * 0.6;
        sum += s * w;
        n += w;
      }
      c = sum / n;
    } else c = smoothEdges(uv);

    float solid = texture2D(uTex, uv).a * step(depth, 0.9999998);
    if (solid > 0.01 && uUnder < 0.5) {
      float shade = 1.0;
      if (uAoOn > 0.5) {
        float ao = (texture2D(uAo, uv + uTexel * vec2(1.0, 1.0)).r + texture2D(uAo, uv + uTexel * vec2(-1.0, 1.0)).r
                  + texture2D(uAo, uv + uTexel * vec2(1.0, -1.0)).r + texture2D(uAo, uv + uTexel * vec2(-1.0, -1.0)).r) * 0.25;
        shade *= mix(1.0, ao, 0.85);
      }
      if (uCloud > 0.02 && uShade > 0.01) shade *= mix(1.0, cloudShadow(ray, uSunDir, uCloud, uCloudTime), uShade);
      c *= mix(1.0, shade, solid);
    }

    if (uUnder > 0.5) {
      float murk = 1.0 - exp(-min(dist, 400.0) * 0.045);
      c = mix(c * vec3(0.45, 0.8, 0.85), vec3(0.006, 0.055, 0.072) * (1.0 - uNight * 0.8), murk);
    } else if (depth < 0.9999999) {
      // Haze thins with altitude, glows toward the sun and takes the blue out of nothing: distance
      // first drains contrast, then colour, the way sea air does.
      float height = exp(-max(mix(eye.y, world.y, 0.5), 0.0) * 0.006);
      float x = dist * uFogDensity;
      float fog = (1.0 - exp(-x * x - x * 0.35)) * mix(0.35, 1.0, height);
      float toSun = max(dot(dir, uSunDir), 0.0);
      vec3 hazed = uFogColor + uSunColor * (pow(toSun, 8.0) * 0.3 + pow(toSun, 64.0) * 0.5);
      c = mix(c, hazed, clamp(fog, 0.0, 1.0));
    }
    if (uRaysOn > 0.5) c += texture2D(uRays, uv).rgb;
    c += texture2D(uBloom, uv).rgb * 0.45;
    c = aces(c * uExposure);
    // Cool shadows, warm highlights, restrained colour.
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 0.96);
    c *= mix(vec3(0.95, 0.99, 1.05), vec3(1.04, 1.0, 0.95), smoothstep(0.05, 0.7, l));
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.14);
    vec2 q = vUv - 0.5;
    float vig = dot(q, q);
    c *= 1.0 - vig * 0.42;
    // The spyglass: a round field with a dark, soft rim.
    if (uSpy > 0.01) c *= mix(1.0, smoothstep(0.52, 0.4, length(q * vec2(uAspect, 1.0))), uSpy);
    c = mix(c, vec3(0.42, 0.02, 0.01), clamp(uHurt * vig * 2.2, 0.0, 0.55));
    c = pow(c, vec3(1.0 / 2.2));
    c += (hash(vUv * 917.0 + uTime) - 0.5) * uGrain;
    gl_FragColor = vec4(c, 1.0);
  }
`;

export interface PostOptions {
  bloom: boolean;
  ao: boolean;
  rays: boolean;
}

export class Post {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly downMat: THREE.ShaderMaterial;
  private readonly upMat: THREE.ShaderMaterial;
  private readonly aoMat: THREE.ShaderMaterial;
  private readonly rayMat: THREE.ShaderMaterial;
  readonly material: THREE.ShaderMaterial;
  private mips: THREE.WebGLRenderTarget[] = [];
  private aoTarget: THREE.WebGLRenderTarget | null = null;
  private rayTarget: THREE.WebGLRenderTarget | null = null;
  private readonly sun = new THREE.Vector3();
  private readonly look = new THREE.Vector3();

  constructor() {
    const make = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>, blend = false): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: blend ? THREE.AdditiveBlending : THREE.NoBlending, transparent: blend });
    this.downMat = make(down, { uTex: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 1 } });
    this.upMat = make(up, { uTex: { value: null }, uTexel: { value: new THREE.Vector2() } }, true);
    this.aoMat = make(occlusion, { uDepth: { value: null }, uProj: { value: new THREE.Matrix4() }, uInvProj: { value: new THREE.Matrix4() }, uTexel: { value: new THREE.Vector2() } });
    this.rayMat = make(shafts, { uTex: { value: null }, uDepth: { value: null }, uSunUv: { value: new THREE.Vector2() }, uStrength: { value: 0 } });
    this.material = make(composite, {
      uTex: { value: null }, uDepth: { value: null }, uBloom: { value: null }, uAo: { value: null }, uRays: { value: null },
      uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uFogColor: { value: new THREE.Color() },
      uSunColor: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3() }, uFogDensity: { value: 0 }, uTime: { value: 0 },
      uRain: { value: 0 }, uUnder: { value: 0 }, uNight: { value: 0 }, uHurt: { value: 0 }, uExposure: { value: 1 }, uAspect: { value: 1.6 },
      uTexel: { value: new THREE.Vector2() }, uAoOn: { value: 0 }, uRaysOn: { value: 0 }, uDof: { value: 0 }, uFocus: { value: 60 },
      uCloud: { value: 0 }, uCloudTime: { value: 0 }, uShade: { value: 0 }, uSpy: { value: 0 }, uGrain: { value: 1 / 200 },
    });
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
  }

  setSize(w: number, h: number): void {
    for (const m of [...this.mips, this.aoTarget, this.rayTarget]) m?.dispose();
    this.mips = [];
    for (let i = 1; i <= 5; i++) {
      this.mips.push(new THREE.WebGLRenderTarget(Math.max(2, w >> i), Math.max(2, h >> i), { type: THREE.HalfFloatType, depthBuffer: false }));
    }
    this.aoTarget = new THREE.WebGLRenderTarget(Math.max(2, w >> 1), Math.max(2, h >> 1), { format: THREE.RedFormat, depthBuffer: false });
    this.rayTarget = new THREE.WebGLRenderTarget(Math.max(2, w >> 2), Math.max(2, h >> 2), { type: THREE.HalfFloatType, depthBuffer: false });
    this.aoMat.uniforms.uTexel!.value.set(2 / w, 2 / h);
    this.material.uniforms.uTexel!.value.set(1 / w, 1 / h);
    this.material.uniforms.uAspect!.value = w / h;
  }

  private pass(renderer: THREE.WebGLRenderer, material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null): void {
    this.quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(this.scene, this.camera);
  }

  /** `shaft` is how strongly the sun streams through gaps: 0 when it is hidden, behind or below. */
  render(renderer: THREE.WebGLRenderer, input: THREE.WebGLRenderTarget, camera: THREE.PerspectiveCamera, sunDir: THREE.Vector3, shaft: number, o: PostOptions): void {
    const u = this.material.uniforms;
    renderer.autoClear = false;
    let source: THREE.WebGLRenderTarget = input;
    const levels = o.bloom ? this.mips.length : 1;
    for (let i = 0; i < levels; i++) {
      this.downMat.uniforms.uTex!.value = source.texture;
      this.downMat.uniforms.uTexel!.value.set(0.5 / source.width, 0.5 / source.height);
      this.downMat.uniforms.uThreshold!.value = i === 0 ? (o.bloom ? 1.5 : 1000) : 0;
      this.pass(renderer, this.downMat, this.mips[i]!);
      source = this.mips[i]!;
    }
    for (let i = levels - 2; i >= 0; i--) {
      this.upMat.uniforms.uTex!.value = this.mips[i + 1]!.texture;
      this.upMat.uniforms.uTexel!.value.set(1 / this.mips[i + 1]!.width, 1 / this.mips[i + 1]!.height);
      this.pass(renderer, this.upMat, this.mips[i]!);
    }

    u.uAoOn!.value = 0;
    if (o.ao && this.aoTarget) {
      const a = this.aoMat.uniforms;
      a.uDepth!.value = input.depthTexture;
      a.uProj!.value.copy(camera.projectionMatrix);
      a.uInvProj!.value.copy(camera.projectionMatrixInverse);
      this.pass(renderer, this.aoMat, this.aoTarget);
      u.uAo!.value = this.aoTarget.texture;
      u.uAoOn!.value = 1;
    }

    u.uRaysOn!.value = 0;
    if (o.rays && this.rayTarget && shaft > 0.01) {
      // Where the sun sits on screen; it may be well outside the frame and still throw shafts in.
      this.sun.copy(sunDir).multiplyScalar(5000).add(camera.position).project(camera);
      const facing = camera.getWorldDirection(this.look).dot(sunDir);
      if (facing > 0.05 && Math.abs(this.sun.x) < 2.2 && Math.abs(this.sun.y) < 2.2) {
        const r = this.rayMat.uniforms;
        r.uTex!.value = input.texture;
        r.uDepth!.value = input.depthTexture;
        r.uSunUv!.value.set(this.sun.x * 0.5 + 0.5, this.sun.y * 0.5 + 0.5);
        r.uStrength!.value = shaft * Math.min(1, facing * 2.5) * 0.85;
        this.pass(renderer, this.rayMat, this.rayTarget);
        u.uRays!.value = this.rayTarget.texture;
        u.uRaysOn!.value = 1;
      }
    }

    u.uTex!.value = input.texture;
    u.uDepth!.value = input.depthTexture;
    u.uBloom!.value = this.mips[0]!.texture;
    this.pass(renderer, this.material, null);
    renderer.autoClear = true;
  }

  dispose(): void {
    for (const m of [...this.mips, this.aoTarget, this.rayTarget]) m?.dispose();
    for (const m of [this.downMat, this.upMat, this.aoMat, this.rayMat, this.material]) m.dispose();
    this.quad.geometry.dispose();
  }
}
