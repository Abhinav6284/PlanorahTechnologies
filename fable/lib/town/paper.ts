/** Paper: one material that folds up out of the ground and takes colour as the bicycle passes. */
import { DoubleSide, MeshDepthMaterial, MeshLambertMaterial, RGBADepthPacking, type Material, type Texture } from 'three';

export const U = {
  front: { value: 0 },   // how far the town has stood up, in u
  ink: { value: 0 },     // how far it has taken colour
  time: { value: 0 },
  night: { value: 0 },
  fold: { value: 0 },    // 1 lays the whole town flat again
};

const HEAD = /* glsl */ `
attribute vec4 aPiv; attribute vec2 aT; attribute vec3 aFx; attribute float aGlow;
uniform float uFront, uInk, uTime, uFold;
varying float vInk, vGlow, vTall; varying vec3 vAt;
float spring(float k) { return k <= 0. ? 0. : k >= 1. ? 1. : 1. - pow(2., -7. * k) * cos(k * 11.) * (1. - k); }
// aPiv: hinge point, and how the piece stands up (0 grows, 1 swings up from lying flat, 2 is always there).
// aT: when it stands up, when it takes colour. aFx: sway (negative: hop), phase, heading.
vec3 paper(vec3 p) {
  float e = spring(clamp((uFront - aT.x) / .032, 0., 1.)) * (1. - uFold);
  float ink = clamp((uInk - aT.y) / .022, 0., 1.);
  if (e <= .001 && aPiv.w < 1.5 && aPiv.y > .3) return vec3(aPiv.x, -1.5, aPiv.z); // nothing waits folded in mid-air
  vec3 d = p - aPiv.xyz, X = vec3(cos(aFx.z), 0., -sin(aFx.z)), Z = vec3(sin(aFx.z), 0., cos(aFx.z));
  if (aFx.x > 0.) d += X * sin(uTime * 1.5 + aFx.y) * aFx.x * max(d.y, 0.);
  else d.y += abs(sin(uTime * 3.2 + aFx.y)) * -aFx.x * ink;
  if (aPiv.w < .5) d.y = e <= .001 ? -1.5 : d.y * e;
  else if (aPiv.w < 1.5) { float a = (1. - e) * 1.5708, z = dot(d, Z), y = d.y; d += Z * (z * cos(a) - y * sin(a) - z); d.y = y * cos(a) + z * sin(a) + .05; }
  return aPiv.xyz + d;
}`;

const FRAG = /* glsl */ `
uniform float uNight; varying float vInk, vGlow, vTall; varying vec3 vAt;
float fibre(vec3 p) { return fract(sin(dot(floor(p * 11.), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`;

function fold(m: Material, printed = false) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uFront: U.front, uInk: U.ink, uTime: U.time, uNight: U.night, uFold: U.fold });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + HEAD).replace('#include <begin_vertex>', /* glsl */ `
      vec3 transformed = paper(position);
      vInk = clamp((uInk - aT.y) / .022, 0., 1.); vGlow = aGlow; vTall = clamp((position.y - aPiv.y) / 16., 0., 1.); vAt = position;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + FRAG)
      .replace('#include <color_fragment>', /* glsl */ `
      float ink = smoothstep(0., .16, vInk * 1.16 - vTall); // colour climbs from the ground
      vec3 blank = vec3(.93, .94, .935)${printed ? ' * (.86 + .14 * dot(diffuseColor.rgb, vec3(.4, .4, .2)))' : ''};
      diffuseColor.rgb = mix(blank, diffuseColor.rgb * vColor.rgb, ink) * (.985 + .03 * fibre(vAt));`)
      .replace('#include <emissivemap_fragment>', /* glsl */ `
      #include <emissivemap_fragment>
      totalEmissiveRadiance += vec3(1., .6, .19) * min(vGlow, 1.3) * uNight * ink;`);
  };
  return m;
}

export const paperMaterial = () => fold(new MeshLambertMaterial({ vertexColors: true, flatShading: true }));
export const printedMaterial = (map: Texture) => fold(new MeshLambertMaterial({ vertexColors: true, flatShading: true, map, alphaTest: 0.5, side: DoubleSide }), true);

export function shadowMaterial(map?: Texture) {
  const m = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, ...(map && { map, alphaTest: 0.5, side: DoubleSide }) });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uFront: U.front, uInk: U.ink, uTime: U.time, uFold: U.fold });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + HEAD).replace('#include <begin_vertex>', 'vec3 transformed = paper(position);');
  };
  return m;
}
