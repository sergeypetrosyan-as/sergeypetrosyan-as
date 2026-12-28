import { Color, MeshPhysicalMaterial, type IUniform } from 'three';
import { NOISE_GLSL } from './shader-chunks';

export interface TissueUniforms {
  [name: string]: IUniform;
  uGlow: IUniform<Color>;
  uDissolve: IUniform<number>;
  uXray: IUniform<number>;
  uTime: IUniform<number>;
}

export type TissueKind = 'gum' | 'tongue';

/** Wet living tissue. `aState` = inflammation, numbness, blood, wound; `aEdge` = closeness to a gum margin. */
export function createTissueMaterial(kind: TissueKind): MeshPhysicalMaterial & { u: TissueUniforms } {
  const u: TissueUniforms = {
    uGlow: { value: new Color('#7fd3ff') },
    uDissolve: { value: 0 },
    uXray: { value: 0 },
    uTime: { value: 0 },
  };
  const m = new MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.22, envMapIntensity: 0.7 });
  m.defines = { ...m.defines, [kind === 'gum' ? 'IS_GUM' : 'IS_TONGUE']: 1 };
  m.customProgramCacheKey = () => `mm-tissue-${kind}`;
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec4 aState; attribute vec2 aEdge;
        varying vec4 vState; varying vec2 vEdge; varying vec3 vLocal;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vState = aState; vEdge = aEdge; vLocal = position;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec4 vState; varying vec2 vEdge; varying vec3 vLocal;
        uniform vec3 uGlow; uniform float uDissolve, uXray, uTime;
        float gRough; float gHeight;
        ${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float hide = max(uDissolve, uXray * .9);
        if (hide > 0. && mmDither() < hide) discard;
        float n1 = mmFbm(vLocal * 2.6);
        float n2 = mmNoise(vLocal * 17.);
        #ifdef IS_GUM
          vec3 col = mix(vec3(.80,.40,.38), vec3(.70,.27,.28), n1);
          col = mix(col, vec3(.86,.52,.48), vEdge.x * .45);
          col = mix(col, vec3(.62,.20,.22), smoothstep(.35, 1., vEdge.y) * .6);
          float vein = smoothstep(.47,.5, mmNoise(vLocal*vec3(3.,1.5,3.)+4.)) * smoothstep(.53,.5, mmNoise(vLocal*vec3(3.,1.5,3.)+4.));
          col = mix(col, vec3(.55,.15,.2), vein * .28);
          gHeight = n2 * .010 + mmNoise(vLocal * 30.) * .006;
          gRough = .40 + .1 * n2;
          col = mix(col, vec3(.64,.07,.10) * (.8 + .4*n1), clamp(vState.x,0.,1.) * .82);
          col = mix(col, vec3(.90,.66,.62), clamp(vState.y,0.,1.) * .38);
          col = mix(col, vec3(.24,.02,.03), clamp(vState.w,0.,1.));
          float bl = smoothstep(.25,.6, vState.z * (.5 + n1));
          col = mix(col, vec3(.38,.012,.02), bl);
          gRough = mix(gRough, .12, bl);
        #else
          vec3 col = mix(vec3(.78,.36,.38), vec3(.66,.25,.28), n1);
          float bumps = mmNoise(vLocal * 19.);
          float top = smoothstep(.1, .8, normalize(vNormal).y * .0 + vEdge.x);
          col = mix(col, vec3(.86,.60,.57), top * (.30 + .30 * bumps));
          col = mix(col, vec3(.45,.10,.14), smoothstep(.4, 1., vEdge.y));
          gHeight = bumps * .028 * top;
          gRough = .48;
        #endif
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = mmBump(normal, -vViewPosition, gHeight);`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
        clearcoatNormal = normalize(mix(normalize(vNormal), normal, .4));`)
      .replace('#include <opaque_fragment>', `
        float rim = pow(1. - clamp(dot(normalize(normal), normalize(vViewPosition)), 0., 1.), 3.);
        outgoingLight += vec3(.10,.018,.014) * (.35 + rim);
        outgoingLight = mix(outgoingLight, vec3(.05,.10,.16) + rim * .3, uXray);
        #include <opaque_fragment>`);
  };
  return Object.assign(m, { u });
}
