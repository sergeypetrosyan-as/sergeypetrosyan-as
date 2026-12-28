import { CircleGeometry, Mesh, ShaderMaterial } from 'three';
import { NOISE_GLSL } from './shader-chunks';

/** Night harbour seen through the moon window: sea, lamps, a lighthouse and a molar-cratered moon. */
export function createHarbour(radius: number): Mesh<CircleGeometry, ShaderMaterial> {
  return new Mesh(new CircleGeometry(radius, 72), new ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vP = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */ `
      varying vec2 vP; uniform float uTime; ${NOISE_GLSL}
      float hill(float x, float s, float h){ return h * mmNoise(vec3(x * s + 3., 1., 0.)) + h * .4 * mmNoise(vec3(x * s * 3., 5., 0.)); }
      void main(){
        vec2 p = vP; float horizon = -.22;
        vec3 sky = mix(vec3(.10,.19,.30), vec3(.018,.035,.085), smoothstep(horizon, .9, p.y));
        sky += vec3(.30,.17,.09) * exp(-abs(p.y - horizon) * 9.) * .55;
        float st = mmHash(vec3(floor(p * 95.), 1.));
        sky += step(.988, st) * (.4 + .6 * sin(uTime * 1.5 + st * 900.)) * vec3(.8,.9,1.) * smoothstep(-.1, .3, p.y);
        vec2 m = (p - vec2(.30,.42)) / .27;
        // a full moon with two gentle lobes along its foot, like the roots of a molar
        float ang = m.x;
        float d = length(m) - 1. + .16 * exp(-ang * ang * 22.) * smoothstep(-.3, -1., m.y);
        float glow = exp(-max(d, 0.) * 1.7);
        sky += vec3(.55,.60,.62) * glow * .42;
        float cr = mmFbm(vec3(m * 2.3, 2.));
        vec3 moon = vec3(1.,.965,.87) * (.78 + .36 * cr) * (1. - .25 * smoothstep(.4, 1., length(m - vec2(-.25,.2))));
        sky = mix(sky, moon * 1.25, smoothstep(.02, -.02, d));
        float cl = mmFbm(vec3(p.x * 1.6 + uTime * .012, p.y * 6., 3.));
        sky = mix(sky, vec3(.13,.18,.26), smoothstep(.52, .8, cl) * .55 * smoothstep(-.2,.2,p.y));
        float land = horizon + .03 + hill(p.x, 2.2, .17) * smoothstep(.55, -.3, p.x);
        vec3 col = mix(sky, vec3(.018,.035,.055), step(p.y, land));
        // house lights
        vec2 g = floor(p * vec2(38., 46.)); vec2 f = fract(p * vec2(38., 46.)) - .5;
        float on = step(.80, mmHash(vec3(g, 4.))) * step(p.y, land - .012) * step(horizon, p.y);
        col += on * smoothstep(.34, .1, length(f)) * vec3(1.,.62,.25);
        // lighthouse
        float tx = p.x - .72; float tower = step(abs(tx), .018 - .02 * (p.y - horizon)) * step(horizon, p.y) * step(p.y, .06);
        col = mix(col, vec3(.55,.52,.48) * (.5 + .5 * step(.5, fract(p.y * 11.))), tower);
        float sw = pow(max(0., cos(uTime * .55)), 24.);
        col += vec3(1.,.86,.6) * exp(-length(vec2(tx, p.y - .075)) * mix(34., 9., sw)) * (.7 + sw);
        if (p.y < horizon) {
          float dep = horizon - p.y;
          float wv = mmNoise(vec3(p.x * 9. / (dep + .15), dep * 60. - uTime * .55, uTime * .25));
          vec3 sea = mix(vec3(.05,.10,.16), vec3(.012,.03,.055), smoothstep(0., .7, dep));
          float path = exp(-pow((p.x - .30) / (.09 + dep * .35), 2.));
          sea += vec3(.85,.86,.78) * path * smoothstep(.52, .74, wv) * .9;
          float lamps = smoothstep(.72, .95, mmHash(vec3(floor(p.x * 38.), 7., 1.))) * smoothstep(.4, .0, dep) * step(p.x, .5);
          sea += vec3(1.,.55,.2) * lamps * smoothstep(.45, .8, wv) * .55;
          col = sea;
          // a moored boat rocking on the swell
          vec2 b = p - vec2(-.42, horizon - .16 + sin(uTime * .8) * .006); b.x += b.y * sin(uTime * .7) * .06;
          float hull = step(abs(b.x), .13 + b.y * .7) * step(abs(b.y), .032);
          col = mix(col, vec3(.05,.02,.02), hull);
        }
        vec2 b = p - vec2(-.42, horizon - .16 + sin(uTime * .8) * .006); b.x += b.y * sin(uTime * .7) * .06;
        col = mix(col, vec3(.04,.03,.03), step(abs(b.x), .005) * step(.02, b.y) * step(b.y, .26));
        col += vec3(1.,.7,.3) * exp(-length(b - vec2(0., .27)) * 40.);
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
}
