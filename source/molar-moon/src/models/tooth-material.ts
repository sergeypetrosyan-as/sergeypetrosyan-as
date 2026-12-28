import { Color, MeshPhysicalMaterial, type IUniform } from 'three';
import { NOISE_GLSL } from './shader-chunks';

export interface ToothUniforms {
  [name: string]: IUniform;
  uGlow: IUniform<Color>;
  /** Strength of the selection rim. */
  uGlowK: IUniform<number>;
  /** 0 = snow white, 1 = heavily yellowed. */
  uShade: IUniform<number>;
  uCrownH: IUniform<number>;
  uFront: IUniform<number>;
  uXray: IUniform<number>;
  /** 0 = visible, 1 = dissolved. */
  uDissolve: IUniform<number>;
  /** Ceramic crown look. */
  uCeramic: IUniform<number>;
}

/** One instance per tooth: all of them share a compiled program but own their uniforms. */
export function createToothMaterial(crownHeight: number, front: boolean): MeshPhysicalMaterial & { u: ToothUniforms } {
  const u: ToothUniforms = {
    uGlow: { value: new Color('#7fd3ff') },
    uGlowK: { value: 0 },
    uShade: { value: 0.3 },
    uCrownH: { value: crownHeight },
    uFront: { value: front ? 1 : 0 },
    uXray: { value: 0 },
    uDissolve: { value: 0 },
    uCeramic: { value: 0 },
  };
  const m = new MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.3, clearcoat: 0.55, clearcoatRoughness: 0.16, envMapIntensity: 0.85 });
  m.customProgramCacheKey = () => 'mm-tooth';
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 aFilm; attribute vec4 aWork; attribute vec4 aMisc;
        varying vec4 vFilm; varying vec4 vWork; varying vec4 vMisc; varying vec3 vLocal;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vFilm = aFilm; vWork = aWork; vMisc = aMisc; vLocal = position;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec4 vFilm; varying vec4 vWork; varying vec4 vMisc; varying vec3 vLocal;
        uniform vec3 uGlow; uniform float uGlowK, uShade, uCrownH, uFront, uXray, uDissolve, uCeramic;
        float gRough; float gHeight;
        ${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (uDissolve > 0. && mmDither() < uDissolve) discard;
        float crownT = clamp(vLocal.y / uCrownH, 0., 1.);
        float n1 = mmFbm(vLocal * 7.);
        float n2 = mmNoise(vLocal * 34.);
        float fine = mmNoise(vLocal * vec3(60., 14., 60.));
        vec3 pearl = mix(vec3(.93,.915,.87), vec3(.80,.70,.50), uShade);
        vec3 neck = mix(vec3(.90,.83,.70), vec3(.72,.57,.35), uShade);
        vec3 col = mix(neck, pearl, smoothstep(-.02, .55, crownT));
        col = mix(col, col * vec3(.80,.87,.95), uFront * smoothstep(.72, 1., crownT) * .55);
        col *= .965 + .05 * fine;
        col = mix(col, vec3(.74,.60,.38) * (.85 + .3*n1), smoothstep(.0, -.12, vLocal.y));
        gRough = mix(.27, .7, smoothstep(.0, -.12, vLocal.y));
        gHeight = 0.;
        col = mix(col, vec3(.97,.96,.93), uCeramic);
        // fissures
        col *= 1. - vMisc.x * mix(.30, .12, uCeramic);
        // stain
        float stain = clamp(vFilm.z * (.55 + .9 * n1), 0., 1.);
        col = mix(col, col * vec3(.72,.50,.24), stain);
        // exposed dentine
        float cut = smoothstep(.02, .12, vWork.x);
        col = mix(col, vec3(.84,.63,.33) * (.86 + .22 * n1), cut);
        gRough = mix(gRough, .62, cut);
        // decay
        float dec = clamp(vFilm.w * (.75 + .6 * n1), 0., 1.);
        vec3 decCol = mix(vec3(.40,.21,.08), vec3(.055,.028,.018), smoothstep(.35, .95, dec + n2*.18));
        col = mix(col, decCol, smoothstep(.06, .42, dec));
        gRough = mix(gRough, .92, smoothstep(.06, .42, dec));
        gHeight += (n2 - .5) * .035 * smoothstep(.06,.5,dec);
        // composite
        float fil = clamp(vWork.y, 0., 1.);
        vec3 comp = mix(pearl * 1.02, vec3(.72,.86,.98), vMisc.z * .75);
        col = mix(col, comp * (.97 + .03*n1), smoothstep(.15, .6, fil));
        gRough = mix(gRough, mix(.42, .14, vMisc.z), smoothstep(.15,.6,fil));
        // plaque: a soft matte film
        float pl = smoothstep(.10, .40, vFilm.x * (.55 + .85 * mmFbm(vLocal * 11.)));
        col = mix(col, vec3(.74,.58,.20) * (.78 + .36 * n1), pl * .9);
        gRough = mix(gRough, .88, pl);
        gHeight += pl * (n1 - .5) * .02;
        // tartar: chalky crust
        float ta = smoothstep(.12, .42, vFilm.y);
        vec3 taCol = mix(vec3(.63,.47,.22), vec3(.34,.21,.10), mmFbm(vLocal*16.) );
        col = mix(col, taCol, ta);
        gRough = mix(gRough, .95, ta);
        gHeight += ta * (n2 * .05 + mmNoise(vLocal * 70.) * .02);
        // drilling debris
        float de = smoothstep(.2, .7, vMisc.y * (.4 + n2));
        col = mix(col, vec3(.87,.82,.72), de * .85);
        gRough = mix(gRough, .95, de);
        // polish paste / whitening gel
        float gel = smoothstep(.12, .5, vWork.w);
        col = mix(col, vec3(.36,.74,.93) * (.92+.1*n1), gel * .82);
        gRough = mix(gRough, .08, gel);
        gRough = mix(gRough, .12, vWork.z * (1. - max(max(ta, pl), max(gel, cut*(1.-fil)))));
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (gHeight != 0.) normal = mmBump(normal, -vViewPosition, gHeight);`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
        clearcoatNormal = normal;`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        material.clearcoat *= 1. - smoothstep(.45, .8, gRough);`)
      .replace('#include <opaque_fragment>', `
        float rim = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 2.);
        outgoingLight += diffuseColor.rgb * vec3(.055,.035,.02) * (1. - rim);
        outgoingLight = mix(outgoingLight, uGlow * 1.15, uGlowK * (rim * .85 + .10));
        if (uXray > 0.) {
          float dens = .20 + .62 * rim + .22 * smoothstep(-.1, .25, vLocal.y);
          dens *= 1. - .80 * smoothstep(.05,.5,vFilm.w) ;
          dens += .55 * smoothstep(.3,.7,vWork.y) + .5 * uCeramic;
          vec3 xr = mix(vec3(.02,.05,.09), vec3(.80,.94,1.), clamp(dens, 0., 1.));
          outgoingLight = mix(outgoingLight, xr + uGlow * uGlowK * rim, uXray);
        }
        #include <opaque_fragment>`);
  };
  return Object.assign(m, { u });
}
