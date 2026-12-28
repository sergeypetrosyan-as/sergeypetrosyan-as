import {
  BackSide, BufferAttribute, BufferGeometry, CapsuleGeometry, Color, DynamicDrawUsage, Group, Matrix4, Mesh,
  MeshPhysicalMaterial, MeshStandardMaterial, SphereGeometry, TorusGeometry, Vector3, type IUniform,
} from 'three';
import { clamp, fbm3, lerp, noise3, smoothstep } from '../core/math';
import { box, cone, ellipsoid, smax, smin, sphere, type Sdf } from '../core/sdf';
import { meshField } from '../core/surface-nets';
import { jawMatrix } from './anatomy';
import type { Look } from './look';
import { NOISE_GLSL } from './shader-chunks';

/** Mouth-space origin in head space (head space: origin between the ears at eye level, face +Z). */
export const MOUTH = new Vector3(0, -6.4, 8.2);

/** The open mouth: an ellipse on the face, in head space. */
const LIP = { y: MOUTH.y - 1.95, a: 2.75, b: 2.2 };

export interface HeadUniforms { [name: string]: IUniform; uCut: IUniform<number>; uFlush: IUniform<number>; uXray: IUniform<number> }

const CUT_GLSL = /* glsl */ `
  float cutField(vec3 p){ vec3 q = abs(p - vec3(0., -9.4, 7.4)) / vec3(11., 5.6, 9.6); q *= q; return pow(dot(q, q), .25) - uCut * 1.02 + .02; }
`;

function skinMaterial(look: Look, u: HeadUniforms): MeshPhysicalMaterial {
  const m = new MeshPhysicalMaterial({ color: look.skin, roughness: 0.52, sheen: 0.35, sheenRoughness: 0.5, sheenColor: new Color(look.skin).lerp(new Color('#ffb08a'), 0.5), envMapIntensity: 0.55 });
  const own = { uLip: { value: new Color(look.lips) }, uAge: { value: look.age }, uFreckles: { value: look.freckles } };
  m.customProgramCacheKey = () => 'mm-skin';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, own);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aSkin; attribute vec3 aRest; varying vec4 vSkin; varying vec3 vRest;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSkin = aSkin; vRest = aRest;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec4 vSkin; varying vec3 vRest; uniform float uCut, uFlush, uAge, uFreckles, uXray; uniform vec3 uLip;
        float gRough; ${NOISE_GLSL} ${CUT_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float cf = cutField(vRest);
        if ((vSkin.y < .5 || vRest.z > 3.4) && uCut > .01 && cf < 0.) discard;
        if (uXray > 0. && mmDither() < uXray) discard;
        vec3 skin = diffuseColor.rgb;
        float n1 = mmFbm(vRest * .9), n2 = mmNoise(vRest * 9.);
        skin *= .93 + .14 * n1;
        skin = mix(skin, skin * vec3(1.05,.70,.62), clamp(vSkin.z * (.55 + uFlush), 0., 1.));
        float fr = smoothstep(.68, .8, mmNoise(vRest * 5.5)) * vSkin.z * uFreckles;
        skin = mix(skin, skin * vec3(.72,.5,.36), fr);
        skin *= 1. - vSkin.w * .38;
        skin = mix(skin, uLip * (.9 + .2*n2), smoothstep(.25, .75, vSkin.x));
        float deep = smoothstep(4.5, -1.5, vRest.z);
        vec3 inner = mix(vec3(.62,.25,.25), vec3(.10,.015,.02), deep) * (.85 + .3*n1);
        skin = mix(skin, inner, smoothstep(.4, .6, vSkin.y));
        if (uCut > .01 && vSkin.y < .5) skin = mix(vec3(.60,.17,.15), skin, smoothstep(.0, .035, cf));
        gRough = mix(.55 + .1*n2, .30, max(smoothstep(.25,.75,vSkin.x)*.7, vSkin.y));
        diffuseColor.rgb = skin;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        float wr = uAge * (.026 * mmNoise(vRest * vec3(1.2, 9., 1.2)) * smoothstep(1., 5., abs(vRest.y + 1.)) + .02 * mmNoise(vRest*vec3(7.)));
        normal = mmBump(normal, -vViewPosition, (n2 * .010 + mmNoise(vRest*22.)*.006 + wr) * (1. - vSkin.y));`)
      .replace('#include <opaque_fragment>', `
        float rim = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 2.5);
        outgoingLight += diffuseColor.rgb * vec3(.16,.045,.03) * (.25 + rim);
        #include <opaque_fragment>`);
  };
  return m;
}

function hairMaterial(color: string, u: HeadUniforms, cloth = false): MeshPhysicalMaterial {
  const m = new MeshPhysicalMaterial({ color, roughness: cloth ? 0.92 : 0.5, sheen: 0.7, sheenRoughness: 0.4, sheenColor: new Color(color).lerp(new Color('#ffffff'), 0.35), envMapIntensity: 0.5 });
  m.customProgramCacheKey = () => `mm-hair-${cloth}`;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRest;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vRest; uniform float uCut, uXray; ${NOISE_GLSL} ${CUT_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (uCut > .01 && (cutField(vRest) < 0. || (uCut > .5 && vRest.y < 1.2 && vRest.z > -7.))) discard;
        if (uXray > 0. && mmDither() < uXray) discard;
        float ang = atan(vRest.x, vRest.z + 1.);
        ${cloth ? 'float strand = .5 + .5 * sin(ang * 90.) * .8;' : 'float strand = mmNoise(vec3(ang * 22., vRest.y * .5, length(vRest.xz) * 1.4)) * .7 + mmNoise(vec3(ang * 60., vRest.y * .8, vRest.z)) * .3;'}
        diffuseColor.rgb *= .62 + .62 * strand;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = mmBump(normal, -vViewPosition, strand * ${cloth ? '.09' : '.13'});`);
  };
  return m;
}

const toGeometry = (field: Sdf, min: [number, number, number], max: [number, number, number], cell: number): BufferGeometry => {
  const mesh = meshField(field, { min, max }, cell);
  const g = new BufferGeometry();
  g.setIndex(new BufferAttribute(mesh.index, 1));
  g.setAttribute('position', new BufferAttribute(mesh.positions, 3));
  g.setAttribute('normal', new BufferAttribute(mesh.normals, 3));
  return g;
};

/** What the face is doing. Every value is 0..1 unless noted. */
export interface Expression {
  open: number;
  smile: number;
  /** Eyes: 1 = wide open, 0 = shut. */
  lids: number;
  brow: number;
  pain: number;
}

export class Head {
  readonly group = new Group();
  /** Lower-jaw space: children ride on the jaw. */
  readonly jaw = new Group();
  /** Mouth space for everything fixed to the skull. */
  readonly mouth = new Group();
  readonly uniforms: HeadUniforms = { uCut: { value: 0 }, uFlush: { value: 0 }, uXray: { value: 0 } };
  readonly expression: Expression = { open: 0, smile: 0, lids: 1, brow: 0, pain: 0 };

  private readonly skin: Mesh<BufferGeometry, MeshPhysicalMaterial>;
  private readonly rest: Float32Array;
  private readonly restN: Float32Array;
  private readonly jawW: Float32Array;
  private readonly lipW: Float32Array;
  private readonly lipLift: Float32Array;
  private readonly cornerW: Float32Array;
  private readonly lids: { upper: Group; lower: Group }[] = [];
  private readonly eyes: Group[] = [];
  private readonly brows: Mesh[] = [];
  private readonly beard: Mesh | null = null;
  /** Dark tissue seen through the cutaway instead of an empty skull. */
  private readonly flesh: Mesh;
  private applied = '';

  constructor(readonly look: Look) {
    this.mouth.position.copy(MOUTH);
    this.group.add(this.mouth);
    this.jaw.matrixAutoUpdate = false;
    this.mouth.add(this.jaw);

    const toOpen = jawMatrix(1);
    const toClosed = toOpen.clone().invert();
    const e = toClosed.elements;
    // Head space → jaw space with the jaw closed, still offset like head space.
    const jx = (x: number, y: number, z: number, r: number) =>
      e[r] * x + e[4 + r] * (y - MOUTH.y) + e[8 + r] * (z - MOUTH.z) + e[12 + r] + (r === 1 ? MOUTH.y : r === 2 ? MOUTH.z : 0);

    const L = look;
    const skull: Sdf = (px, y, z) => {
      const x = px / L.width, ax = Math.abs(x);
      let d = ellipsoid(x, y - 3.2, z + 1.6, 7.5, 8.3, 9.2);
      d = smin(d, ellipsoid(x, y + 1.2, z - 2.2, 6.3, 8, 6.3), 1.6);
      d = smin(d, cone(ax, y, z, 0, 1.9, 7.2, 3.6, 2.1, 5.9, 0.95 * L.brow, 0.8 * L.brow), 1.3);
      d = smin(d, ellipsoid(ax - 4.3, y + 2.7, z - 4.9, 2.2 * L.cheeks, 1.9 * L.cheeks, 2.3), 1.5);
      d = smin(d, ellipsoid(x, y + 5.0, z - 5.3, 3.9, 2.9, 3.5), 1.4);
      d = smax(d, -ellipsoid(ax - 3.15, y - 0.1, z - 8.9, 1.95, 1.3, 2.3), 0.9);
      d = smin(d, cone(x, y, z, 0, 1.0, 7.5, 0, -3.1, 9.2 + 0.9 * (L.nose - 1) * 3, 0.55, 1.0 * L.noseWidth), 0.75);
      d = smin(d, sphere(ax - 0.95 * L.noseWidth, y + 3.55, z - 8.7, 0.68 * L.noseWidth), 0.4);
      d = smax(d, -ellipsoid(ax - 0.62 * L.noseWidth, y + 4.35, z - 9.2, 0.3, 0.42, 0.45), 0.2);
      const ear = smax(ellipsoid(ax - 7.5, y + 1.2, z + 1.0 + (y + 1.2) * 0.2, 0.75 * L.ears, 2.6 * L.ears, 1.7 * L.ears), -ellipsoid(ax - 8.3, y + 0.9, z + 0.4, 0.55, 1.6 * L.ears, 0.95 * L.ears), 0.25);
      return smin(d, ear, 0.35);
    };
    const jawField: Sdf = (px, py, pz) => {
      const x = px / (L.width * L.jaw), y = jx(0, py, pz, 1), z = jx(0, py, pz, 2), ax = Math.abs(x);
      let d = ellipsoid(x, y + 7.3, z - 3.4, 4.9, 3.3, 5.2);
      d = smin(d, cone(ax, y, z, 5.1, -6, 0.3, 2.1, -9.9, 6.3, 1.7, 1.55), 1.4);
      d = smin(d, ellipsoid(x, y + 8.5, z - 6.7, 3.4, 2.2, 2.9), 1.2);
      return smin(d, sphere(x, y + 9.9 + (L.chin - 1) * 2, z - 7.2, 1.75 * L.chin), 1.4);
    };
    const flesh: Sdf = (x, y, z) => {
      let d = smin(skull(x, y, z), jawField(x, y, z), 1.5);
      const ax = Math.abs(x) / L.width;
      d = smin(d, ellipsoid(ax - 4.0, y + 7.3, z - 3.3, 1.7 * L.cheeks, 5.2, 3.9), 1.8);
      return smin(d, cone(x / (0.8 + L.width * 0.2), y, z, 0, -7, -3, 0, -21, -5.2, 5.1, 5.6), 1.8);
    };
    // The lips follow the face: march onto the skin once for every direction around the mouth.
    const RING = 96;
    const ring = new Float32Array(RING + 1);
    for (let i = 0; i <= RING; i++) {
      const a = (i / RING) * Math.PI * 2;
      const x = Math.cos(a) * LIP.a, y = LIP.y + Math.sin(a) * LIP.b;
      let z = 13;
      for (let k = 0; k < 80 && flesh(x, y, z) > 0.02; k++) z -= Math.max(0.03, flesh(x, y, z) * 0.6);
      ring[i] = z;
    }
    const lipZ = (x: number, y: number): number => {
      const q = ((Math.atan2((y - LIP.y) / LIP.b, x / LIP.a) / (Math.PI * 2) + 1) % 1) * RING;
      const i = Math.floor(q);
      return lerp(ring[i], ring[Math.min(RING, i + 1)], q - i) - 0.12;
    };
    const lipD = (x: number, y: number, z: number): number => {
      const u = x / LIP.a, v = (y - LIP.y) / LIP.b;
      const r = Math.hypot(u, v);
      const low = smoothstep(0.2, -0.4, v);
      const bow = v > 0 ? 0.12 * Math.exp(-((x / 0.35) ** 2)) : 0;
      return Math.hypot((r - 1) * 2.45 + bow, (z - lipZ(x, y)) * 0.85) - lerp(0.46, 0.6, low) * (1 - 0.35 * smoothstep(0.75, 1, Math.abs(u)));
    };
    const cavity = (x: number, y: number, z: number, s: number): number => {
      const e1 = ellipsoid(x, y - LIP.y + 0.1, z - 4.0, 4.25, 4.9, 6.4);
      const r = Math.hypot(x / LIP.a, (y - LIP.y) / LIP.b);
      // Leaves half a centimetre of cheek everywhere except through the lips.
      return smin(smax(e1, s + 0.55, 0.3), Math.max((r - 1) * 2.3, 4 - z), 0.35);
    };
    const field: Sdf = (x, y, z) => {
      const s = flesh(x, y, z);
      if (s > 2.5) return s;
      const c = smax(s, -cavity(x, y, z, s), 0.16);
      return z > 3 ? smin(c, lipD(x, y, z), 0.38) : c;
    };

    const geometry = toGeometry(field, [-9.9, -19, -11.8], [9.9, 12.4, 13], 0.38);
    const pos = geometry.attributes.position.array as Float32Array;
    const n = pos.length / 3;
    this.rest = pos.slice();
    this.restN = (geometry.attributes.normal.array as Float32Array).slice();
    this.jawW = new Float32Array(n);
    this.lipW = new Float32Array(n);
    this.lipLift = new Float32Array(n);
    this.cornerW = new Float32Array(n);
    const skinA = new Float32Array(n * 4);
    const v = new Vector3();
    // Jaw influence fades from the corners of the mouth down to the chin, and out towards the ears.
    const jawPull = (x: number, y: number, z: number): number => {
      const band = lerp(1.2, 4.2, smoothstep(2.4, 5, Math.abs(x)));
      return smoothstep(LIP.y + band, LIP.y - band, y - 0.12 * (4 - Math.min(z, 4))) * smoothstep(-3.2, 2.2, z + (y + 9) * -0.12);
    };
    for (let i = 0; i < n; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      const w = jawPull(x, y, z);
      this.jawW[i] = w * (1 - smoothstep(-12.6, -16, y));
      const ld = lipD(x, y, z);
      const near = Math.exp(-((Math.max(0, ld) / 1.15) ** 2)) * smoothstep(5.6, 7.4, z + (y < LIP.y ? 1.6 : 0));
      this.lipW[i] = near;
      // Closing the lips: where should the open arc travel so both lips meet on one line?
      const angle = Math.atan2((y - LIP.y) / LIP.b, x / LIP.a), up = Math.sin(angle);
      const rx = Math.cos(angle) * LIP.a, ry = LIP.y + up * LIP.b, rz = lipZ(rx, ry);
      v.set(rx, ry, rz).sub(MOUTH).applyMatrix4(toClosed).add(MOUTH);
      const landed = lerp(ry, v.y, jawPull(rx, ry, rz));
      const line = MOUTH.y - 0.4 + 0.02 * x * x;
      // Flatten the ring as well, so the corners do not stay round.
      const slack = (y - ry) * -0.75 * (1 - Math.abs(up));
      this.lipLift[i] = line + (up > 0 ? 0.42 : -0.52) * Math.sqrt(Math.abs(up)) - landed + slack;
      this.cornerW[i] = Math.exp(-(((Math.abs(x) - 3.0) / 1.9) ** 2) - ((y - LIP.y) / 2.6) ** 2) * smoothstep(3, 6.5, z);
      const sol = flesh(x, y, z), cav = cavity(x, y, z, sol);
      skinA[i * 4] = 1 - smoothstep(-0.05, 0.16, ld);
      skinA[i * 4 + 1] = -cav > sol - 0.02 && sol < -0.12 && ld > 0.1 && !(z > 4.5 && this.restN[i * 3 + 2] > 0.2) ? 1 : 0;
      const cheek = Math.exp(-(((Math.abs(x) - 4.4) / 2.2) ** 2) - ((y + 3.6) / 2.2) ** 2) * smoothstep(2, 5, z);
      const nose = Math.exp(-((x / 1.6) ** 2) - ((y + 3.2) / 1.5) ** 2) * smoothstep(7, 9, z);
      const ear = smoothstep(6.6, 7.4, Math.abs(x) / L.width) * smoothstep(-4, -3, y);
      skinA[i * 4 + 2] = clamp(cheek + nose * 0.8 + ear * 0.6);
      const socket = Math.exp(-(((Math.abs(x) - 3.1) / 1.7) ** 2) - ((y - 0.1) / 1.2) ** 2) * smoothstep(4, 6, z);
      skinA[i * 4 + 3] = clamp(socket * 0.8);
    }
    geometry.setAttribute('aSkin', new BufferAttribute(skinA, 4));
    geometry.setAttribute('aRest', new BufferAttribute(this.rest, 3));
    (geometry.attributes.position as BufferAttribute).setUsage(DynamicDrawUsage);
    (geometry.attributes.normal as BufferAttribute).setUsage(DynamicDrawUsage);
    this.skin = new Mesh(geometry, skinMaterial(look, this.uniforms));
    this.skin.castShadow = this.skin.receiveShadow = true;
    this.skin.frustumCulled = false;
    this.group.add(this.skin);

    this.flesh = new Mesh(new SphereGeometry(1, 32, 24), new MeshStandardMaterial({ color: '#4a1214', roughness: 0.8, side: BackSide }));
    this.flesh.scale.set(6.8 * L.width, 8.6, 8.6);
    this.flesh.position.set(0, -4.6, -1);
    this.group.add(this.flesh);
    this.buildEyes();
    this.buildHair(skull);
    this.beard = this.buildBeard();
    if (look.glasses) this.buildGlasses(look.glasses);
    this.apply(true);
  }

  private buildEyes(): void {
    const { look } = this;
    const lidMat = new MeshPhysicalMaterial({ color: new Color(look.skin).multiplyScalar(0.86), roughness: 0.55, envMapIntensity: 0.5 });
    const lash = new MeshStandardMaterial({ color: '#1a100c', roughness: 0.8 });
    const eyeMat = new MeshPhysicalMaterial({ roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 });
    const iris = { value: new Color(look.eyes) };
    eyeMat.customProgramCacheKey = () => 'mm-eye';
    eyeMat.onBeforeCompile = (s) => {
      s.uniforms.uIris = iris;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = normalize(position);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vRest; uniform vec3 uIris; ${NOISE_GLSL}`)
        .replace('#include <color_fragment>', `
          float r = length(vRest.xy) + (vRest.z < 0. ? 2. : 0.);
          float a = atan(vRest.y, vRest.x);
          vec3 c = mix(vec3(.93,.90,.86), vec3(.80,.52,.46), smoothstep(.55, 1.3, r) * .6);
          vec3 ir = uIris * (.55 + .8 * mmNoise(vec3(a * 7., r * 9., 1.))) * (1.25 - smoothstep(.2, .47, r));
          c = mix(ir, c, smoothstep(.45, .49, r));
          c = mix(vec3(.012), c, smoothstep(.19, .215, r));
          diffuseColor.rgb = c;`);
    };
    const ball = new SphereGeometry(1.24, 32, 24);
    const lidGeo = new SphereGeometry(1.35, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const edgeGeo = new TorusGeometry(1.35, 0.055, 6, 28, Math.PI);
    edgeGeo.rotateX(Math.PI / 2);
    for (const side of [-1, 1]) {
      const socket = new Group();
      socket.position.set(side * 3.12 * look.width, 0.1, 6.65);
      const eye = new Group();
      const mesh = new Mesh(ball, eyeMat);
      eye.add(mesh);
      const upper = new Group(), lower = new Group();
      const um = new Mesh(lidGeo, lidMat);
      const lm = new Mesh(lidGeo, lidMat);
      lm.rotation.z = Math.PI;
      upper.add(um, new Mesh(edgeGeo, lash));
      lower.add(lm);
      um.castShadow = false;
      socket.add(eye, upper, lower);
      this.group.add(socket);
      this.eyes.push(eye);
      this.lids.push({ upper, lower });

      const thick = lerp(0.24, 0.42, look.brow - 0.75);
      const arc: Sdf = (x, y, z) => smin(cone(x, y, z, -1.5, -0.12, 0.05, 0.1, 0.22, 0.12, thick, thick * 0.95), cone(x, y, z, 0.1, 0.22, 0.12, 1.55, -0.12, -0.3, thick * 0.95, 0.07), 0.2)
        + (noise3(x * 7 + y * 6 + look.seed, y * 2, z * 3) - 0.5) * 0.12;
      const g = toGeometry(arc, [-2.2, -0.8, -0.9], [2.2, 0.9, 0.8], 0.11);
      const brow = new Mesh(g, new MeshStandardMaterial({ color: new Color(look.hair).multiplyScalar(0.75), roughness: 0.95 }));
      brow.scale.set(side, 1, 0.75);
      this.group.add(brow);
      this.brows.push(brow);
    }
  }

  private buildGlasses(color: string): void {
    const mat = new MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 1 });
    const glass = new MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.12, roughness: 0.03, metalness: 0 });
    const g = new Group();
    const w = this.look.width;
    for (const side of [-1, 1]) {
      const ring = new Mesh(new TorusGeometry(2.05, 0.17, 10, 40), mat);
      ring.scale.set(1.08, 0.92, 1);
      ring.position.set(side * 3.15 * w, -0.1, 9);
      const lens = new Mesh(new SphereGeometry(6, 24, 12, 0, Math.PI * 2, 0, 0.35), glass);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(side * 3.15 * w, -0.1, 3.35);
      lens.scale.set(1.05, 1, 0.92);
      const arm = new Mesh(new CapsuleGeometry(0.13, 9, 4, 8), mat);
      arm.rotation.x = Math.PI / 2;
      arm.rotation.z = side * 0.1;
      arm.position.set(side * 6.15 * w, 0.2, 4.4);
      g.add(ring, lens, arm);
    }
    const bridge = new Mesh(new CapsuleGeometry(0.14, 1.5, 4, 8), mat);
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.5, 9.25);
    g.add(bridge);
    g.traverse((o) => { o.castShadow = o instanceof Mesh && o.material === mat; });
    this.group.add(g);
  }

  private buildHair(skull: Sdf): void {
    const { look } = this;
    const { hairStyle: style, seed } = look;
    const cap = (x: number, y: number, z: number, grow: number) => ellipsoid(x / look.width, y - 3.4, z + 1.7, 7.5 + grow, 8.3 + grow, 9.2 + grow);
    // Keeps hair behind a line running from the forehead down past the ears to the nape.
    const line = (x: number, y: number, z: number, front: number) => (front - (6.6 - z) * 1.06 - y + 0.9 * Math.cos(x * 0.45) - 0.4) * 0.68;
    const rough = (x: number, y: number, z: number, f: number) => fbm3(x * f + seed, y * f, z * f) - 0.5;
    let field: Sdf | null = null;
    let cloth = false;
    switch (style) {
      case 'bald':
        if (look.age > 0.4) field = (x, y, z) => smax(smax(cap(x, y, z, 0.45), line(x, y, z, 5.4), 0.4), y - 2.6 + rough(x, y, z, 0.5), 0.5);
        break;
      case 'crop': field = (x, y, z) => smax(cap(x, y, z, 0.42), line(x, y, z, 5.7), 0.25); break;
      case 'short': field = (x, y, z) => smax(cap(x, y, z, 1.0) + rough(x, y, z, 0.45) * 1.1, line(x, y, z, 5.6), 0.5); break;
      case 'quiff': field = (x, y, z) => smin(smax(cap(x, y, z, 0.7), line(x, y, z, 5.8), 0.4), ellipsoid(x + 0.6, y - 10.4, z - 3.6, 4.6, 2.6, 4.2) + rough(x, y, z, 0.5), 1.4); break;
      case 'bob': field = (x, y, z) => {
        const c = smax(cap(x, y, z, 1.3), line(x, y, z, 5.9), 0.5);
        const side = smax(ellipsoid(Math.abs(x) - 6.6 * look.width, y + 2.6, z + 1.5, 2.1, 7.4, 5.4), 9.2 * -1 - y, 0.6);
        return smin(c, side, 1.2) + rough(x, y * 0.4, z, 0.7) * 0.5;
      }; break;
      case 'long': field = (x, y, z) => {
        const c = smax(cap(x, y, z, 1.2), line(x, y, z, 5.7), 0.5);
        const wave = 0.7 * Math.sin(y * 0.55 + seed);
        const side = ellipsoid(Math.abs(x) - 7.0 * look.width - wave * 0.4, y + 6.5, z + 2.6 + wave, 2.3, 12, 4.6);
        return smin(c, side, 1.4) + rough(x, y * 0.35, z, 0.8) * 0.6;
      }; break;
      case 'bun': field = (x, y, z) => smin(smax(cap(x, y, z, 0.8), line(x, y, z, 6.1), 0.35), sphere(x, y - 12.0, z + 3.6, 3.4) + rough(x, y, z, 0.7), 0.5); break;
      case 'curls': field = (x, y, z) => smax(cap(x, y, z, 2.2) + (noise3(x * 0.62 + seed, y * 0.62, z * 0.62) - 0.4) * 2.6, line(x, y, z, 5.2), 0.8); break;
      case 'mohawk': field = (x, y, z) => smin(smax(cap(x, y, z, 0.25), line(x, y, z, 5.6), 0.3), smax(smax(cap(x, y, z, 3.6), Math.abs(x) - 1.1, 0.5), line(x, y, z, 7), 0.6) + rough(x * 0.4, y, z, 0.9) * 0.8, 0.3); break;
      case 'beanie': cloth = true; field = (x, y, z) => {
        const dome = smax(cap(x, y, z, 1.0), 4.2 - y - (z < 0 ? z * 0.25 : 0), 0.4);
        const cuff = smax(cap(x, y, z, 1.7), Math.abs(y - 4.6 + z * 0.1) - 1.5, 0.5);
        return Math.min(smin(dome, cuff, 0.3), sphere(x, y - 13.2, z + 1.7, 1.8) + rough(x, y, z, 1.4) * 0.8);
      }; break;
      case 'captain': cloth = true; field = (x, y, z) => {
        const band = smax(ellipsoid(x / look.width, 0, z + 1.4, 8.2, 9, 9.9), Math.abs(y - 6.4) - 1.5, 0.3);
        const crown = ellipsoid(x, y - 9.4 - z * 0.12, z + 1.2, 10.4, 2.3, 11.3);
        const peak = smax(ellipsoid(x, y - 5.2 + (z - 8) * 0.42, z - 8, 6.6, 0.55, 5.2), 6 - z, 0.3);
        return Math.min(smin(band, crown, 0.8), peak);
      }; break;
    }
    if (!field) return;
    const f = field;
    const inner: Sdf = (x, y, z) => smax(f(x, y, z), -(skull(x, y, z) + 0.35), 0.2);
    const mesh = new Mesh(toGeometry(inner, [-12, -19, -14], [12, 17, 14.5], 0.46), hairMaterial(cloth ? look.hat ?? '#22384a' : look.hair, this.uniforms, cloth));
    mesh.castShadow = mesh.receiveShadow = true;
    this.group.add(mesh);
    if (cloth) {
      const under: Sdf = (x, y, z) => smax(smax(cap(x, y, z, 0.5), line(x, y, z, 5.6), 0.3), y - 5, 0.4);
      const tuft = new Mesh(toGeometry(under, [-9.5, -9, -12.5], [9.5, 6, 8], 0.55), hairMaterial(look.hair, this.uniforms));
      this.group.add(tuft);
    }
  }

  private buildBeard(): Mesh | null {
    const { look } = this;
    if (look.beard === 'none') return null;
    const mat = hairMaterial(look.hair, this.uniforms);
    const noise = (x: number, y: number, z: number) => (fbm3(x * 0.9 + look.seed, y * 0.5, z * 0.9) - 0.5) * 0.9;
    if (look.beard !== 'goatee') {
      const f: Sdf = (x, y, z) => smax(cone(Math.abs(x), y, z, 0.2, -4.75, 9.35, 2.9, -5.9, 7.9, 0.62, 0.42) + noise(x, y, z) * 0.35, -0.05 - Math.abs(x), 0.05);
      const m = new Mesh(toGeometry(f, [-4, -7.2, 6.4], [4, -3.6, 10.8], 0.2), mat);
      m.castShadow = true;
      this.group.add(m);
      if (look.beard === 'moustache') return null;
    }
    // The beard is modelled on a closed jaw and then rides on it.
    const wide = look.beard === 'full';
    const f: Sdf = (px, y, z) => {
      const x = px / (look.width * look.jaw), ax = Math.abs(x);
      let d = sphere(x, y + 10.3, z - 7.0, 2.35);
      if (wide) {
        d = smin(d, ellipsoid(x, y + 8.6, z - 4.2, 5.1, 3.6, 5.3), 1.4);
        d = smin(d, cone(ax, y, z, 5.6, -4.6, 0.8, 2.6, -10, 6.4, 1.6, 1.9), 1.2);
        d = smin(d, ellipsoid(x, y + 12.4, z - 6.2, 3.0, 2.6, 2.6), 1.6);
      }
      d += noise(px, y, z);
      d = smax(d, -ellipsoid(x, y + 6.7, z - 9.0, 3.1, 1.75, 4), 0.5);
      return smax(d, -box(x, y + 6, z - 3, 4.0, 3.9, 5, 1), 0.4);
    };
    const g = toGeometry(f, [-8, -16, -2], [8, -2.6, 11], 0.42);
    g.translate(-MOUTH.x, -MOUTH.y, -MOUTH.z);
    const beardMat = hairMaterial(look.hair, this.uniforms);
    const m = new Mesh(g, beardMat);
    // Same cutaway, but this geometry lives in jaw space: approximate by hiding it when cut.
    m.castShadow = true;
    this.jaw.add(m);
    return m;
  }

  /** Points both eyes at a head-space position. */
  lookAt(p: Vector3, k = 1): void {
    this.eyes.forEach((eye, i) => {
      const s = eye.parent as Group;
      const dx = p.x - s.position.x, dy = p.y - s.position.y, dz = Math.max(4, p.z - s.position.z);
      const yaw = clamp(Math.atan2(dx, dz), -0.42, 0.42), pitch = clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -0.3, 0.34);
      eye.rotation.x = lerp(eye.rotation.x, pitch, k);
      eye.rotation.y = lerp(eye.rotation.y, yaw + (i ? -0.03 : 0.03), k);
    });
  }

  /** Re-poses the face when the expression changed since the last call. */
  apply(force = false): void {
    const x = this.expression;
    const key = `${x.open.toFixed(3)}|${x.smile.toFixed(2)}|${x.pain.toFixed(2)}`;
    this.lids.forEach(({ upper, lower }) => {
      const wide = clamp(x.lids);
      upper.rotation.x = lerp(0.12, -0.52, wide) + x.pain * 0.05;
      lower.rotation.x = lerp(0.1, 0.52, wide) - x.smile * 0.16 * wide;
    });
    this.brows.forEach((b, i) => {
      const side = i ? 1 : -1;
      b.position.set(side * 3.25 * this.look.width, 2.45 + x.brow * 0.6 - x.pain * 0.3, 7.75);
      b.rotation.set(0.1, side * 0.36, side * (0.02 + x.pain * 0.34 - x.brow * 0.1));
    });
    this.flesh.visible = this.uniforms.uCut.value > 0.02;
    // The shadow map knows nothing about the cutaway, so an opened face casts none.
    this.skin.castShadow = this.uniforms.uCut.value < 0.2;
    if (this.beard) this.beard.visible = this.uniforms.uCut.value < 0.35;
    if (!force && key === this.applied) return;
    this.applied = key;

    const open = jawMatrix(x.open);
    this.jaw.matrix.copy(open);
    this.jaw.matrixWorldNeedsUpdate = true;
    const delta = new Matrix4().multiplyMatrices(open, jawMatrix(1).invert());
    const e = delta.elements;
    const shut = 1 - clamp(x.open);
    const pos = this.skin.geometry.attributes.position.array as Float32Array;
    const nor = this.skin.geometry.attributes.normal.array as Float32Array;
    const { rest, restN } = this, inner = this.skin.geometry.attributes.aSkin.array as Float32Array;
    for (let i = 0; i < this.jawW.length; i++) {
      const a = i * 3, w = this.jawW[i];
      const px = rest[a], py = rest[a + 1] - MOUTH.y, pz = rest[a + 2] - MOUTH.z;
      let ox = px, oy = py, oz = pz;
      let nx = restN[a], ny = restN[a + 1], nz = restN[a + 2];
      if (w > 0) {
        oy = lerp(py, e[5] * py + e[9] * pz + e[13], w);
        oz = lerp(pz, e[6] * py + e[10] * pz + e[14], w);
        const my = lerp(ny, e[5] * ny + e[9] * nz, w), mz = lerp(nz, e[6] * ny + e[10] * nz, w);
        const l = Math.hypot(nx, my, mz) || 1;
        nx /= l; ny = my / l; nz = mz / l;
      }
      const lip = this.lipW[i] * shut;
      if (lip > 0.001) { oy += this.lipLift[i] * lip; oz += 0.25 * lip * (1 - Math.abs(px) / 4); }
      const c = this.cornerW[i];
      if (c > 0.002) {
        const s = x.smile * c;
        ox += Math.sign(px) * s * 0.75; oy += s * 1.0 - x.pain * c * 0.25; oz -= s * 0.45;
        ox += Math.sign(px) * x.pain * c * 0.4;
      }
      // The lining folds when the jaw closes: keep it well behind the chin and cheeks.
      if (inner[i * 4 + 1] > 0.5) { const k = shut * (1 - this.lipW[i]); oz -= 0.9 * k; ox *= 1 - 0.12 * k; }
      pos[a] = ox; pos[a + 1] = oy + MOUTH.y; pos[a + 2] = oz + MOUTH.z;
      nor[a] = nx; nor[a + 1] = ny; nor[a + 2] = nz;
    }
    this.skin.geometry.attributes.position.needsUpdate = true;
    this.skin.geometry.attributes.normal.needsUpdate = true;
  }

  dispose(): void {
    this.group.traverse((o) => {
      if (o instanceof Mesh) { o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); }
    });
  }
}
