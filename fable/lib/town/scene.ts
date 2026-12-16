/** The town, the weather and the camera. createTown() draws into a canvas; the page only tells it where to ride. */
import {
  AmbientLight, BackSide, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, Fog, HemisphereLight, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, Vector2, Vector3, WebGLRenderer, Matrix4,
} from 'three';
import { buildTown } from './build';
import { C } from './kit';
import { makeLoose } from './loose';
import { EDGE, H, K, LEN, R, STOPS, at, inkAt } from './path';
import { U, paperMaterial, printedMaterial, shadowMaterial } from './paper';
import { printSheet } from './prints';
import { makeRider } from './rider';

/** Camera for a place: distance from the road, height, height it looks at, how far round the bicycle it stands. */
export type Shot = { dist: number; high: number; look: number; side: number };
export type Aim = {
  u: number;                 // where the bicycle should be
  rise?: number;             // 0 beside the road, 1 far above the town
  front?: number;            // how much of the town is built; by default as far as the bicycle has come
  shot?: Partial<Shot>;      // camera for this page instead of the story's own
  shift?: [number, number];  // moves the picture across and up, as a share of the screen, to leave room for words
};

const SHOTS: [number, Shot][] = [
  [0, { dist: 25, high: 3.4, look: 5.6, side: .1 }], [STOPS.web, { dist: 27, high: 4.2, look: 5.6, side: .16 }], [STOPS.software, { dist: 31, high: 5, look: 6.8, side: -.14 }],
  [.25, { dist: 36, high: 11, look: 5, side: 0 }], [STOPS.automation, { dist: 28, high: 4.4, look: 6.2, side: .14 }], [STOPS.cloud, { dist: 31, high: 2.6, look: 8.6, side: -.12 }],
  [.5, { dist: 38, high: 13, look: 4.5, side: 0 }], [STOPS.security, { dist: 29, high: 3.6, look: 6.6, side: .1 }], [STOPS.ai, { dist: 31, high: 4.4, look: 7.8, side: -.1 }],
  [.75, { dist: 40, high: 15, look: 4, side: 0 }], [STOPS.growth, { dist: 33, high: 4.6, look: 7.4, side: .12 }], [STOPS.consulting, { dist: 31, high: 5, look: 7, side: -.12 }], [1, { dist: 27, high: 4.5, look: 5.6, side: 0 }],
];

/* The day. sun: [across, up] in the sky as the camera sees it, in radians. */
type Sky = { top: string; low: string; sea: string; sun: string; power: number; fill: string; fillPower: number; night: number; at: [number, number]; tall: number };
const DAY: [number, Sky][] = [
  [0, { top: '#59b9c4', low: '#ffcfa6', sea: '#7cc7c4', sun: '#ffe0b8', power: 2.5, fill: '#cfeaf0', fillPower: 1.9, night: 0, at: [.2, .12], tall: 20 }],
  [STOPS.web, { top: '#3fb0bd', low: '#ffdcb5', sea: '#5dbcb8', sun: '#ffe9c9', power: 2.7, fill: '#d5eef0', fillPower: 1.9, night: 0, at: [.26, .2], tall: 24 }],
  [STOPS.software, { top: '#2aa5b5', low: '#dff3e6', sea: '#3fb0ab', sun: '#fff6e6', power: 2.9, fill: '#dcf2f2', fillPower: 1.9, night: 0, at: [.3, .36], tall: 32 }],
  [STOPS.automation, { top: '#1597ab', low: '#c9eee3', sea: '#23a39d', sun: '#fffaf0', power: 3, fill: '#def4f4', fillPower: 1.9, night: 0, at: [.2, .7], tall: 38 }],
  [STOPS.cloud, { top: '#2f93b0', low: '#fff0c4', sea: '#2f9fa0', sun: '#fff0d0', power: 2.8, fill: '#d8eef2', fillPower: 1.8, night: 0, at: [.3, .3], tall: 28 }],
  [.5, { top: '#5f7fa6', low: '#ffc46b', sea: '#4b8f9c', sun: '#ffd591', power: 2.7, fill: '#e2d9e6', fillPower: 1.6, night: 0, at: [.3, .2], tall: 20 }],
  [STOPS.security, { top: '#6d3767', low: '#ff8540', sea: '#8d4a66', sun: '#ffab66', power: 2.5, fill: '#e0a9c0', fillPower: 1.4, night: .35, at: [.24, .1], tall: 14 }],
  [STOPS.ai, { top: '#0a2b3c', low: '#2f6675', sea: '#0f3a49', sun: '#a9d4ee', power: 1.35, fill: '#8fbfd4', fillPower: 1.4, night: 1, at: [.28, .4], tall: 30 }],
  [.75, { top: '#071f30', low: '#1e4f63', sea: '#0b2f3f', sun: '#a9d4ee', power: 1.3, fill: '#86b3cc', fillPower: 1.35, night: 1, at: [.2, .5], tall: 32 }],
  [STOPS.growth, { top: '#15203f', low: '#7a3a63', sea: '#1c2f4e', sun: '#d5cdf2', power: 1.3, fill: '#b79ccb', fillPower: 1.45, night: 1, at: [-.1, .55], tall: 30 }],
  [STOPS.consulting, { top: '#2a4f78', low: '#f59c82', sea: '#4c7590', sun: '#ffd0b8', power: 1.7, fill: '#b9b4d6', fillPower: 1.5, night: .55, at: [.2, -.2], tall: 22 }],
  [1, { top: '#59b9c4', low: '#ffcfa6', sea: '#e6f1ec', sun: '#fff0dc', power: 2.6, fill: '#e2f2f2', fillPower: 2, night: 0, at: [.2, .12], tall: 34 }],
];

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const soft = (x: number) => { const k = c01(x); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
function between<T>(list: [number, T][], u: number): [T, T, number] {
  let i = 0; while (i < list.length - 2 && u >= list[i + 1][0]) i++;
  return [list[i][1], list[i + 1][1], soft((u - list[i][0]) / (list[i + 1][0] - list[i][0]))];
}

/* The land is the mark itself: its five shapes, clipped to the rounded diamond, on a white card base. */
function land() {
  const S = (d: (s: Shape) => void) => { const s = new Shape(); d(s); return s; };
  const parts: [string, Shape][] = [
    ['#0e7370', S((s) => { s.moveTo(20, 20); s.lineTo(260, 20); s.lineTo(260, 145); s.lineTo(134, 260); s.lineTo(200, 400); s.lineTo(200, 500); s.lineTo(20, 500); })],
    ['#d9480f', S((s) => { s.moveTo(134, 260); s.lineTo(257, 381); s.lineTo(270, 420); s.lineTo(187, 456); s.quadraticCurveTo(98, 378, 98, 316); s.quadraticCurveTo(101, 288, 134, 260); })],
    ['#ffb81c', S((s) => { s.moveTo(380, 100); s.lineTo(500, 100); s.lineTo(500, 340); s.lineTo(257, 400); s.lineTo(257, 381); s.lineTo(377, 262); })],
    ['#e2507f', S((s) => { s.moveTo(86, 162); s.quadraticCurveTo(186, 82, 257, 143); s.lineTo(378, 262); s.quadraticCurveTo(434, 176, 384, 120); s.lineTo(300, 20); s.lineTo(120, 20); })],
    ['#ff6a13', S((s) => { s.moveTo(185, 449); s.quadraticCurveTo(222, 424, 257, 381); s.quadraticCurveTo(300, 362, 372, 344); s.quadraticCurveTo(466, 320, 490, 250); s.lineTo(490, 500); s.lineTo(170, 500); })],
  ];
  return parts.map(([c, s], i) => {
    const g = new ShapeGeometry(s, 24), p = g.getAttribute('position') as BufferAttribute;
    for (let j = 0; j < p.count; j++) p.setXYZ(j, (p.getX(j) - 256) * K, -.2 + i * .035, (p.getY(j) - 261) * K);
    g.computeVertexNormals();
    const m = new MeshLambertMaterial({ color: c, side: DoubleSide, flatShading: true });
    m.onBeforeCompile = (x) => {
      x.uniforms.uInk = U.ink;
      x.vertexShader = x.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvXZ = position.xz;');
      x.fragmentShader = x.fragmentShader.replace('#include <common>', `#include <common>
        varying vec2 vXZ; uniform float uInk;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`)
        .replace('#include <color_fragment>', `
        vec2 q = abs(vec2(vXZ.x + vXZ.y, vXZ.x - vXZ.y) * .70710678) - ${(H + EDGE - (R + EDGE)).toFixed(3)};
        if (length(max(q, 0.)) + min(max(q.x, q.y), 0.) > ${(R + EDGE).toFixed(3)}) discard;
        float th = atan(vXZ.x, vXZ.y); if (th < 0.) th += 6.2831853; float quarter = floor(th / 1.5707963), f = th - quarter * 1.5707963;
        float u = (quarter + sin(f) / (sin(f) + cos(f))) / 4.; // where on the road this ground belongs
        if (u > .972) u -= 1.;
        float ink = smoothstep(0., .012, uInk - u + .004 * sin(vXZ.x * .7 + sin(vXZ.y * .5) * 2.));
        diffuseColor.rgb = mix(vec3(.9, .915, .91), diffuseColor.rgb, ink) * (1. + (hash(floor(vXZ * 6.)) - .5) * .05 / (1. + length(vViewPosition) * .06));`);
    };
    const mesh = new Mesh(g, m); mesh.receiveShadow = true; return mesh;
  });
}
/** The cut edge of the card, all round the outer shore and round the hole. */
function shore() {
  const pts: number[] = [], wall = (line: { x: number; z: number }[], y: number, d: number) => line.forEach((a, i) => { const b = line[(i + 1) % line.length]; pts.push(a.x, y, a.z, b.x, y, b.z, b.x, y - d, b.z, a.x, y, a.z, b.x, y - d, b.z, a.x, y - d, a.z); });
  const outer = Array.from({ length: 240 }, (_, i) => at(i / 240, EDGE)), hole = [[134, 260], [257, 381], [377, 262], [257, 144]].map(([x, y]) => ({ x: (x - 256) * K, z: (y - 261) * K }));
  wall(outer, -.1, 3.4); wall(hole, -.1, 3.4);
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pts), 3)); g.computeVertexNormals();
  return new Mesh(g, new MeshLambertMaterial({ color: '#fffdf8', side: DoubleSide, flatShading: true }));
}

function skyDome() {
  const m = new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new Color() }, low: { value: new Color() }, orb: { value: new Color() }, night: U.night, time: U.time, sun: { value: new Vector2() }, yaw: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */ `
      varying vec3 d; uniform vec3 top, low, orb; uniform float night, time, yaw; uniform vec2 sun;
      float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec3 n = normalize(d); vec2 s = vec2(atan(n.x, -n.z), asin(n.y));
        vec3 c = mix(low, top, smoothstep(-.02, .46, s.y));
        float r = length((s - sun) * vec2(cos(s.y), 1.)), moon = length((s - sun - vec2(.018, .014)) * vec2(cos(s.y), 1.));
        // Sun and moon are stacked paper discs
        float day = 1. - smoothstep(.3, .7, night);
        c = mix(c, mix(c, orb, .28), step(r, .150) * day); c = mix(c, mix(c, orb, .5), step(r, .105) * day); c = mix(c, orb, step(r, .066) * day);
        c = mix(c, vec3(1., .95, .8), step(r, .05) * step(.047, moon) * smoothstep(.6, .9, night));
        vec2 g = floor(s * 46.); float star = step(.988, h(g)) * step(length(fract(s * 46.) - .5), .09 + .05 * sin(time * 2. + h(g + 3.) * 40.));
        c += star * smoothstep(.5, 1., night) * smoothstep(.08, .25, s.y) * vec3(.9, .95, 1.);
        // Two rows of paper hills, fixed to the land rather than the camera
        float w = s.x - yaw;
        float a = .030 + .016 * sin(w * 6.) + .011 * sin(w * 13. + 2.), b = .012 + .012 * sin(w * 9. + 1.) + .007 * sin(w * 21.);
        c = mix(c, mix(low, top, .34), step(s.y, a)); c = mix(c, mix(low, top, .58), step(s.y, b));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(new SphereGeometry(1400, 48, 32), m); mesh.renderOrder = -2; mesh.frustumCulled = false;
  return { mesh, u: m.uniforms };
}

export async function createTown(canvas: HTMLCanvasElement, family: string) {
  await Promise.all([document.fonts.load(`800 100px ${family}`, 'WEBSITES'), document.fonts.load(`800 100px ${family}`, 'ਚਾਹ ਲੁਧਿਆਣਾ')]).catch(() => {});
  const gl = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, 1, 3000), fog = new Fog('#ffffff', 60, 330); scene.fog = fog;

  const prints = printSheet(family), town = buildTown(prints), paper = paperMaterial(), depth = shadowMaterial();
  const big = new Mesh(town.paper, paper); big.customDepthMaterial = depth;
  const words = new Mesh(town.prints, printedMaterial(prints.map)); words.customDepthMaterial = shadowMaterial(prints.map);
  for (const m of [big, words]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }
  const loose = makeLoose(paper, depth); scene.add(loose.group);
  scene.add(...land(), shore());
  const sea = new Mesh(new PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: '#59b9b5' })); sea.position.y = -3.2; scene.add(sea);
  const sky = skyDome(); scene.add(sky.mesh);
  const rider = makeRider(); scene.add(rider.group);
  // The bicycle's headlamp on the road after dark
  const beamG = new BufferGeometry(); beamG.setAttribute('position', new BufferAttribute(new Float32Array([1.4, .14, 0, 8.5, .14, -1.9, 8.5, .14, 1.9]), 3));
  const beam = new Mesh(beamG, new MeshBasicMaterial({ color: '#ffd37a', transparent: true, opacity: 0, side: DoubleSide, depthWrite: false })); rider.group.add(beam);

  const sun = new DirectionalLight('#fff', 2.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  const fill = new HemisphereLight('#fff', '#8fb5ae', 1.5); scene.add(sun, sun.target, fill, new AmbientLight('#fff', .45));

  const from = new Color(), to = new Color(), blend = (out: Color, a: string, b: string, k: number) => out.copy(from.set(a)).lerp(to.set(b), k);
  const aim: Required<Omit<Aim, 'front' | 'shot'>> & Pick<Aim, 'front' | 'shot'> = { u: 0, rise: 0, shift: [0, 0] };
  const now = { u: 0, v: 0, rise: 0, sx: 0, sy: 0, far: 0, front: 0, bell: 0, px: 0, py: 0, dist: 25, high: 3.4, look: 5.6, side: .1, set: false };
  const mouse = { x: 0, y: 0 };
  const eye = new Vector3(), look = new Vector3(), high = new Vector3(), q1 = new Quaternion(), q2 = new Quaternion(), m4 = new Matrix4(), UPY = new Vector3(0, 1, 0), NORTH = new Vector3(0, 0, -1), ZERO = new Vector3();
  let w = 1, h = 1, t = 0;

  function frame(dt: number) {
    t += dt; U.time.value = t;
    const ease = (k: number) => 1 - Math.exp(-dt * k);
    // The bicycle is pulled to its target by a critically damped spring, so it starts, coasts and stops like one
    const W = 4.2, a = W * W * (aim.u - now.u) - 2 * W * now.v; now.v += a * dt; now.u += now.v * dt;
    const speed = now.v * LEN;
    now.rise += (aim.rise - now.rise) * ease(5); now.far += (Math.min(46, Math.max(0, Math.abs(speed) - 26) * .5) - now.far) * ease(3);
    now.front += ((aim.front ?? now.u) - now.front) * (aim.front === undefined ? 1 : ease(2.4));
    now.sx += (aim.shift[0] - now.sx) * ease(4); now.sy += (aim.shift[1] - now.sy) * ease(4);
    now.px += (mouse.x - now.px) * ease(3); now.py += (mouse.y - now.py) * ease(3); now.bell *= Math.exp(-dt * .9);
    U.front.value = now.front; U.ink.value = aim.front === undefined ? inkAt(now.front) : now.front;

    const u = now.u, at0 = at(u, .5), day = c01(u), [s0, s1, k] = between(SHOTS, ((u % 1) + 1) % 1 === 0 && u > 0 ? 1 : c01(u));
    const want = { dist: mix(s0.dist, s1.dist, k), high: mix(s0.high, s1.high, k), look: mix(s0.look, s1.look, k), side: mix(s0.side, s1.side, k), ...aim.shot };
    const ks = aim.shot || now.set ? ease(2.6) : 1; now.set = !!aim.shot;
    for (const key of ['dist', 'high', 'look', 'side'] as const) now[key] += (want[key] - now[key]) * ks;

    // Sky and light
    const [d0, d1, kd] = between(DAY, day), uS = sky.u;
    blend(uS.top.value, d0.top, d1.top, kd); blend(uS.low.value, d0.low, d1.low, kd); blend(uS.orb.value, d0.sun, d1.sun, kd); uS.sun.value.set(mix(d0.at[0], d1.at[0], kd) + now.sx * .5, mix(d0.at[1], d1.at[1], kd));
    blend((sea.material as MeshBasicMaterial).color, d0.sea, d1.sea, kd); fog.color.copy(uS.low.value).lerp(uS.top.value, .12);
    blend(sun.color, d0.sun, d1.sun, kd); sun.intensity = mix(d0.power, d1.power, kd); blend(fill.color, d0.fill, d1.fill, kd); fill.intensity = mix(d0.fillPower, d1.fillPower, kd);
    U.night.value = mix(d0.night, d1.night, kd) * (1 - now.rise);

    // Camera beside the road
    const r = soft(now.rise), narrow = w / h < 1, pull = narrow ? Math.min(1.75, 1.05 / Math.max(.45, w / h)) : Math.max(1, 1.5 / (w / h)), dist = (now.dist + now.far) * pull, yaw = at0.a + now.side + now.px * .05, cs = Math.sin(yaw), cc = Math.cos(yaw);
    eye.set(at0.x + cs * dist, now.high * (narrow ? 1.5 : 1) + now.far * .55 - now.py * 1.1, at0.z + cc * dist); look.set(at0.x, now.look - now.far * .05, at0.z);
    q1.setFromRotationMatrix(m4.lookAt(eye, look, UPY));
    // Camera above the town: the same picture as the mark
    const tall = (230 * (narrow ? 1.06 * h / w : 1.12)) / (2 * Math.tan((cam.fov * Math.PI) / 360)); high.set(0, tall, 0);
    q2.setFromRotationMatrix(m4.lookAt(high, ZERO, NORTH));
    if (r > 0) { eye.lerp(high, r * r * (1.6 - .6 * r)); q1.slerp(q2, soft(r * 1.15)); }
    cam.position.copy(eye); cam.quaternion.copy(q1);
    cam.setViewOffset(w, h, -now.sx * w, -now.sy * h, w, h);
    fog.near = mix(64 + now.far * 3, 2000, soft(r * 1.6)); fog.far = mix(340 + now.far * 4, 5000, soft(r * 1.6));
    sky.mesh.position.copy(eye); sky.mesh.rotation.y = yaw; uS.yaw.value = -yaw;

    const ry = at0.a, reach = mix(36, 112, soft(r * 2)), lift = mix(d0.tall, d1.tall, kd);
    sun.target.position.set(at0.x * (1 - r), 0, at0.z * (1 - r));
    sun.position.set(-16, lift, 20).applyAxisAngle(UPY, ry * (1 - r)).multiplyScalar(mix(1.6, 5, r)).add(sun.target.position);
    const sc = sun.shadow.camera; if (Math.abs(sc.right - reach) > .5) { sc.left = sc.bottom = -reach; sc.right = sc.top = reach; sc.near = 1; sc.far = 420; sc.updateProjectionMatrix(); }

    rider.group.position.set(at0.x, .1, at0.z); rider.group.rotation.y = at0.a;
    rider.pose(u * LEN, speed, t, U.night.value); (beam.material as MeshBasicMaterial).opacity = U.night.value * .34;
    loose.move({ t, front: now.front, u: aim.front === undefined ? u : Math.max(u, now.front), dist: u * LEN, bell: now.bell, yaw });
    loose.tint.color.copy(fog.color).lerp(from.set('#ffffff'), .72 - U.night.value * .55);
    gl.render(scene, cam);
  }

  return {
    frame, aim,
    state: now,
    jump() { now.u = aim.u; now.v = 0; now.rise = aim.rise; now.front = aim.front ?? aim.u; now.sx = aim.shift[0]; now.sy = aim.shift[1]; now.set = false; },
    point(x: number, y: number) { mouse.x = x; mouse.y = y; },
    ring() { now.bell = 1; },
    size(W: number, H2: number, dpr: number) { w = W; h = H2; gl.setPixelRatio(dpr); gl.setSize(W, H2, false); cam.aspect = W / H2; cam.updateProjectionMatrix(); },
    info: () => gl.info.render,
    dispose() { gl.dispose(); scene.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); }); },
  };
}
export type Town = Awaited<ReturnType<typeof createTown>>;
export { C };
