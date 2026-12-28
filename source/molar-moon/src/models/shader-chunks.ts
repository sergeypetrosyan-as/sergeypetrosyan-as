/** GLSL shared by the organic materials. */
export const NOISE_GLSL = /* glsl */ `
float mmHash(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float mmNoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(mmHash(i),mmHash(i+vec3(1,0,0)),f.x),mix(mmHash(i+vec3(0,1,0)),mmHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(mmHash(i+vec3(0,0,1)),mmHash(i+vec3(1,0,1)),f.x),mix(mmHash(i+vec3(0,1,1)),mmHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float mmFbm(vec3 p){ return mmNoise(p)*.57 + mmNoise(p*2.1)*.28 + mmNoise(p*4.3)*.15; }
vec3 mmBump(vec3 n, vec3 p, float h){
  vec3 dx = dFdx(p), dy = dFdy(p);
  float hx = dFdx(h), hy = dFdy(h);
  vec3 r1 = cross(dy, n), r2 = cross(n, dx);
  float det = dot(dx, r1);
  vec3 g = sign(det) * (hx * r1 + hy * r2);
  return normalize(abs(det) * n - g);
}
float mmDither(){ return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); }
`;
