/** The orange bicycle and the person on it. Wheels, cranks and legs follow the distance ridden. */
import { BoxGeometry, CylinderGeometry, Group, IcosahedronGeometry, Mesh, MeshLambertMaterial, TorusGeometry, Vector3 } from 'three';
import { C } from './kit';

const mat = (c: string, glow = 0) => new MeshLambertMaterial({ color: c, flatShading: true, emissive: c, emissiveIntensity: glow });
const UP = new Vector3(0, 1, 0), v = new Vector3(), w = new Vector3();
/** Stretch a unit cylinder between two points. */
const span = (m: Mesh, ax: number, ay: number, az: number, bx: number, by: number, bz: number) => {
  v.set(bx - ax, by - ay, bz - az); const l = v.length();
  m.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2); m.scale.y = l; m.quaternion.setFromUnitVectors(UP, v.divideScalar(l));
};
const WHEEL = 0.8, THIGH = 1.02, SHIN = 1.04, CRANK = 0.34, BB = [-0.1, 0.78], HIP = [-0.5, 2.42];

export function makeRider() {
  const g = new Group(), lean = new Group(); g.add(lean);
  const orange = mat(C.orange, .12), white = mat(C.white), dark = mat(C.ink), skin = mat('#a96d45'), shirt = mat(C.teal), trousers = mat('#20504c'), sun = mat(C.sun), rose = mat(C.rose);
  const add = (m: Mesh, to: Group = lean) => { m.castShadow = true; to.add(m); return m; };
  const bar = (m: MeshLambertMaterial, r: number, a: number[], b: number[], to = lean) => { const c = add(new Mesh(new CylinderGeometry(r, r, 1, 7), m), to); span(c, a[0], a[1], a[2] ?? 0, b[0], b[1], b[2] ?? 0); return c; };

  const wheels = [-1.15, 1.2].map((x) => {
    const wh = new Group(); wh.position.set(x, WHEEL, 0); lean.add(wh);
    add(new Mesh(new TorusGeometry(WHEEL - .06, .075, 7, 26), dark), wh);
    add(new Mesh(new TorusGeometry(WHEEL - .16, .03, 5, 26), white), wh);
    for (let i = 0; i < 5; i++) { const s = add(new Mesh(new BoxGeometry(.035, (WHEEL - .1) * 2, .035), white), wh); s.rotation.z = (i * Math.PI) / 5; }
    return wh;
  });
  const seat = [-.52, 2.12], head = [.86, 2.02], rear = [-1.15, WHEEL], front = [1.2, WHEEL];
  ([[BB, seat], [BB, head], [[-.45, 1.9], [.82, 1.92]], [[-.46, 1.92], rear], [BB, rear]] as [number[], number[]][]).forEach(([a, b]) => bar(orange, .075, a, b));
  bar(orange, .065, [.78, 2.42], front); bar(dark, .04, [.78, 2.42], [.98, 2.62]); bar(dark, .04, [.98, 2.62, -.42], [.98, 2.62, .42]);
  const saddle = add(new Mesh(new BoxGeometry(.6, .12, .28), dark)); saddle.position.set(-.55, 2.2, 0);
  const lampM = mat('#ffd36b', .4), lamp = add(new Mesh(new CylinderGeometry(.13, .17, .2, 10), lampM)); lamp.position.set(1.16, 2.25, 0); lamp.rotation.z = -Math.PI / 2;
  // The box of deliveries, in the four colours of the mark
  const box = new Group(); box.position.set(-1.32, 2.14, 0); lean.add(box);
  add(new Mesh(new BoxGeometry(1, .9, .95), white), box);
  [C.teal, C.rose, C.sun, C.orange].forEach((c, i) => { for (const z of [.49, -.49]) { const p = add(new Mesh(new BoxGeometry(.36, .32, .03), mat(c)), box); p.position.set(i % 2 ? .2 : -.2, i < 2 ? .18 : -.18, z); } });
  bar(dark, .035, [-1.15, WHEEL], [-1.5, 1.7]); bar(dark, .035, [-.5, 1.7], [-1.8, 1.7]);

  // The rider
  const torso = bar(shirt, .3, [HIP[0] + .02, HIP[1]], [.02, 3.42]); torso.scale.x = 1.05;
  add(new Mesh(new IcosahedronGeometry(.31, 1), shirt)).position.set(.02, 3.42, 0);
  bar(skin, .1, [.05, 3.5], [.16, 3.85]);
  add(new Mesh(new IcosahedronGeometry(.29, 1), skin)).position.set(.22, 4.02, 0);
  const helmet = add(new Mesh(new IcosahedronGeometry(.36, 1), sun)); helmet.position.set(.17, 4.14, 0); helmet.scale.set(1.12, .78, .95);
  for (const z of [.36, -.36]) { bar(shirt, .1, [.08, 3.36, z * .8], [.4, 2.86, z]); bar(skin, .075, [.4, 2.86, z], [.95, 2.66, z * .95]); }
  const scarf = [0, 1, 2, 3].map((i) => { const s = add(new Mesh(new BoxGeometry(.42, .07, .24 - i * .03), rose)); return s; });

  const legs = [.2, -.2].map((z) => ({
    z, thigh: add(new Mesh(new CylinderGeometry(.15, .12, 1, 7), trousers)), shin: add(new Mesh(new CylinderGeometry(.11, .09, 1, 7), trousers)),
    foot: add(new Mesh(new BoxGeometry(.42, .13, .2), rose)), crank: add(new Mesh(new CylinderGeometry(.04, .04, 1, 5), dark)),
  }));
  g.scale.setScalar(1.12);

  return {
    group: g, lamp: lampM,
    /** dist: units ridden. speed: units a second. t: seconds. */
    pose(dist: number, speed: number, t: number, night: number) {
      const turn = -dist / (WHEEL * 1.12); wheels.forEach((x) => (x.rotation.z = turn));
      const crank = turn * .42;
      legs.forEach((l, i) => {
        const a = crank + i * Math.PI, px = BB[0] + Math.cos(a) * CRANK, py = BB[1] + Math.sin(a) * CRANK, fx = px - .05, fy = py + .12;
        span(l.crank, BB[0], BB[1], l.z * .8, px, py, l.z * .8);
        const dx = fx - HIP[0], dy = fy - HIP[1], d = Math.min(THIGH + SHIN - .01, Math.hypot(dx, dy)), k = (THIGH * THIGH - SHIN * SHIN + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, THIGH * THIGH - k * k));
        const kx = HIP[0] + (dx / d) * k - (dy / d) * hh, ky = HIP[1] + (dy / d) * k + (dx / d) * hh;
        span(l.thigh, HIP[0], HIP[1], l.z, kx, ky, l.z); span(l.shin, kx, ky, l.z, fx, fy, l.z);
        l.foot.position.set(px + .06, py + .06, l.z); l.foot.rotation.z = Math.sin(a) * .18;
      });
      const wind = Math.min(1, Math.abs(speed) / 18), dir = speed < -1 ? -1 : 1;
      let x = -.12, y = 3.58;
      scarf.forEach((s, i) => { const bend = -1.15 + wind * 1.1 + Math.sin(t * 7 - i * .9) * (.12 + wind * .2); w.set(-Math.cos(bend) * dir, Math.sin(bend), 0); s.position.set(x + w.x * .19, y + w.y * .19, Math.sin(t * 5 - i) * .05); s.rotation.z = Math.atan2(w.y, w.x); x += w.x * .36; y += w.y * .36; });
      lean.position.y = Math.abs(Math.sin(dist * .9)) * .035 * wind; lean.rotation.z = -wind * .03 * dir; lean.rotation.x = Math.sin(t * 1.1) * .025 * (1 - wind);
      lampM.emissiveIntensity = .3 + night * 1.6;
    },
  };
}
