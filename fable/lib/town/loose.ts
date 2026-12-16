/** The parts that move by themselves: gears, balloons, the gate, the ringing phone, the big wheel, kites, the crane, boats and birds. */
import { Group, Mesh, MeshBasicMaterial, type Material } from 'three';
import { puff } from './build';
import { Kit, type Ink } from './kit';
import { LEN, STOPS, at } from './path';

export type Now = { t: number; front: number; u: number; dist: number; bell: number; yaw: number };
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const soft = (x: number) => { const k = c01(x); return k * k * (3 - 2 * k); };
const spring = (x: number) => { const k = c01(x); return k <= 0 ? 0 : 1 - Math.pow(2, -7 * k) * Math.cos(k * 11) * (1 - k); };

export function makeLoose(mat: Material, depth: Material) {
  const all = new Group(), moves: ((n: Now) => void)[] = [];
  const mesh = (k: Kit) => { const m = new Mesh(k.build(), mat); m.customDepthMaterial = depth; m.castShadow = m.receiveShadow = true; return m; };
  /** Stands a group at a place on the road and lets it spring up when the bicycle is near. */
  const stand = (g: Group, u: number, out: number, x: number, y: number, turn = 0) => {
    const w = at(u + x / LEN, out); g.position.set(w.x, y, w.z); g.rotation.y = w.a + turn; all.add(g);
    moves.push(({ front }) => { const s = spring((front - (u + (x - 20) / LEN)) / .034); g.visible = s > .001; g.scale.setScalar(Math.max(.001, s)); });
    return g;
  };
  const grp = (...c: Mesh[]) => { const g = new Group(); g.add(...c); return g; };

  // Automation: four gears in mesh, boxes on the belt, a press that stamps them
  {
    const u = STOPS.automation;
    const gear = (r: number, c: Ink, hub: Ink) => {
      const n = Math.round(r * 5), k = new Kit().loose(u).roll(c, 0, 0, -.3, r, .6, { rx: Math.PI / 2, seg: 24 }).roll(hub, 0, 0, 0, r * .62, .5, { rx: Math.PI / 2, seg: 18 }).roll('white', 0, 0, .3, r * .2, .5, { rx: Math.PI / 2, seg: 10 });
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; k.box(c, Math.sin(a) * (r - .1), Math.cos(a) * (r - .1), 0, .42, .62, .58, { rz: -a }); }
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; k.ball('white', Math.sin(a) * r * .42, Math.cos(a) * r * .42, .46, r * .07); }
      return mesh(k);
    };
    ([[-5, 6.2, 3.1, 'rose', 'plum', 1], [-.1, 7.6, 1.9, 'teal', 'sky', -3.1 / 1.9], [3.9, 5.4, 2.5, 'orange', 'deep', 3.1 / 2.5], [7.2, 7.7, 1.4, 'sea', 'white', -3.1 / 1.4]] as const).forEach(([x, y, r, c, h, ratio]) => {
      const m = gear(r, c, h), g = stand(grp(m), u, -11.1, x, y); void g;
      moves.push(({ t, dist }) => { m.rotation.z = -(t * .5 + dist * .12) * ratio; });
    });
    for (let i = 0; i < 6; i++) {
      const b = mesh(new Kit().loose(u).box((['rose', 'sun', 'teal'] as const)[i % 3], 0, 0, 0, 1.1, .9, 1).box('white', 0, .9, 0, 1.14, .08, .3)), g = stand(grp(b), u, -9.6, 1, 1.1);
      void g; moves.push(({ t }) => { const x = ((t * 1.5 + i * 3.1) % 18.6) - 9.3; b.position.set(x, 0, 0); b.scale.setScalar(c01((9.3 - Math.abs(x)) * 1.6)); });
    }
    const press = mesh(new Kit().loose(u).box('ink', 0, 0, 0, .5, 3, .5).box('deep', 0, -.5, 0, 1.7, .6, 1.5));
    stand(grp(press), u, -9.6, 1, 3.4); moves.push(({ t }) => { const k = (t * 1.5 / 3.1) % 1; press.position.y = k < .18 ? -soft(k / .18) * .85 : -.85 + soft((k - .18) / .5) * .85; });
  }
  // Software: smoke from the hosiery works
  for (let i = 0; i < 10; i++) {
    const p = mesh(new Kit().loose(STOPS.software).ball('white', 0, 0, 0, 1)), [cx, h] = i % 2 ? [-5.4, 13] : [-2.6, 15];
    stand(grp(p), STOPS.software, -15.9, cx, h); moves.push(({ t }) => { const k = (t * .16 + i / 5) % 1; p.position.set(k * 5 + Math.sin(i * 7 + t) * .2, k * 7, 0); p.scale.setScalar(.35 + Math.sin(k * Math.PI) * 1.1); });
  }
  // Cloud: balloons carry the servers up out of the wet
  ([[3.4, -11.6, 'rose', 'white', 0, 1.15], [9.4, -15, 'sun', 'orange', 1.6, .95], [-6.8, -16.5, 'sea', 'white', 3.1, .85]] as const).forEach(([x, out, a, b, ph, size]) => {
    const u = STOPS.cloud, k = new Kit().loose(u);
    for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; for (let j = 0; j < 5; j++) { const p0 = .25 + j * .52, rr = Math.sin(p0 + .26) * 2.6, y = 5.6 - Math.cos(p0 + .26) * 2.75; k.box(i % 2 ? a : b, Math.sin(t) * rr, 10.4 - y - .75, Math.cos(t) * rr, rr * .54, 1.52, .14, { ry: t }); } }
    k.ball('ink', 0, 7.6, 0, .5, .5); for (const [dx, dz] of [[.8, .8], [-.8, .8], [.8, -.8], [-.8, -.8]]) k.roll('ink', dx, 1.4, dz, .04, 2.1, { seg: 4 });
    k.box('brick', 0, 0, 0, 2, 1, 2).box('sand', 0, .9, 0, 2.2, .2, 2.2);
    for (let i = 0; i < 3; i++) k.box('tank', 0, 1.1 + i * .62, 0, 1.4, .55, 1.3).pane('sun', -.3, 1.3 + i * .62, .67, .6, .12, 2).pane('sky', .4, 1.3 + i * .62, .67, .3, .12, 2);
    const m = mesh(k), g = stand(grp(m), u, out, x, .6);
    moves.push(({ t, u: now }) => { const up = soft((now - u + .035 - ph * .004) / .075); m.position.set(Math.sin(t * .5 + ph) * .5, up * (7.5 + ph * 2.4) + Math.sin(t * .9 + ph) * .35, 0); m.rotation.z = Math.sin(t * .6 + ph) * .04; m.scale.setScalar(size); g.rotation.y += 0; });
  });
  // Security: the two leaves of the gate shut behind the bicycle, then the lock drops on
  {
    const u = STOPS.security;
    for (const side of [-1, 1]) {
      const k = new Kit().loose(u).box('#8d3a22', -side * 1.5, 0, 0, 3, 6.8, .4); for (let i = 0; i < 4; i++) k.box('ink', -side * 1.5, .8 + i * 1.6, .22, 2.9, .24, .1).ball('sun', -side * .8, .92 + i * 1.6, .32, .16).ball('sun', -side * 2.2, .92 + i * 1.6, .32, .16);
      const m = mesh(k), g = new Group(); g.add(m); m.position.x = side * 3; stand(g, u, -11.5, .2, 0);
      moves.push(({ u: now }) => { m.rotation.y = side * (1 - soft((now - u + .004) / .022)) * 1.9; });
    }
    const lock = mesh(new Kit().loose(u).box('sun', 0, 0, 0, 2.2, 1.9, .7).box('orange', 0, 0, .1, 2.3, .3, .72).roll('ink', 0, 1.2, .3, .28, .2, { rx: Math.PI / 2 }).box('ink', 0, .55, .42, .2, .6, .1).box('white', -.65, 1.8, 0, .3, 1.1, .3).box('white', .65, 1.8, 0, .3, 1.1, .3).box('white', 0, 2.75, 0, 1.6, .3, .3));
    stand(grp(lock), u, -10.9, .2, 2.2); moves.push(({ u: now }) => { const k = c01((now - u - .016) / .014); lock.visible = k > 0; lock.position.y = (1 - spring(k)) * 9; lock.rotation.z = (1 - k) * .6; });
  }
  // AI: the phone on the booth rings until the bicycle gets there
  {
    const u = STOPS.ai, k = new Kit().loose(u).box('deep', 0, 0, 0, 5.2, .9, 1.1).ball('deep', -2.5, -.05, 0, 1.05, .85).ball('deep', 2.5, -.05, 0, 1.05, .85).roll('ink', -2.5, -1, 0, .72, .3, { seg: 12 }).roll('ink', 2.5, -1, 0, .72, .3, { seg: 12 });
    const m = mesh(k); stand(grp(m), u, -11, 5.4, 6.9);
    moves.push(({ t, u: now }) => { const ring = now < u + .012 && t % 2.4 < 1.3 ? 1 : 0, up = soft((now - u - .01) / .02); m.rotation.z = Math.sin(t * 46) * .055 * ring + up * .5; m.position.y = ring * Math.abs(Math.sin(t * 30)) * .22 + up * 1.3; });
  }
  // Marketing: the big wheel, its cabins and four kites
  {
    const u = STOPS.growth, R = 6.6, k = new Kit().loose(u);
    for (const z of [-.7, .7]) { for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; k.box(i % 2 ? 'rose' : 'white', Math.sin(a) * R, Math.cos(a) * R - .12, z, 1.76, .24, .2, { rz: -a }).ball('sun', Math.sin(a) * (R + .24), Math.cos(a) * (R + .24), z, .16, 1, { glow: 2.8 }); } for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI; k.box('white', -Math.sin(a) * R, -Math.cos(a) * R, z, .14, R * 2, .12, { rz: -a }); } }
    k.roll('sun', 0, 0, -1, .8, 2, { rx: Math.PI / 2, seg: 12, glow: 1 });
    const wheel = mesh(k), g = stand(grp(wheel, mesh(new Kit().loose(u).box('teal', -2.6, -8.2, 1.3, .4, 8.8, .4, { rz: -.31 }).box('teal', 2.6, -8.2, 1.3, .4, 8.8, .4, { rz: .31 }).box('teal', 0, -8.2, 0, 7.4, .5, 4))), u, -15, 1.6, 8.2);
    const cabs = Array.from({ length: 8 }, (_, i) => { const c = mesh(new Kit().loose(u).box((['orange', 'sun', 'teal', 'sea'] as const)[i % 4], 0, -1.5, 0, 1.3, .8, 1.1).box('white', 0, -.25, 0, 1.5, .12, 1.3).box('white', -.6, -1, 0, .08, .9, .08).box('white', .6, -1, 0, .08, .9, .08)); g.add(c); return c; });
    moves.push(({ t, dist }) => { const a = t * .22 + dist * .03; wheel.rotation.z = -a; cabs.forEach((c, i) => { const b = a + (i / 8) * Math.PI * 2; c.position.set(Math.sin(b) * R, Math.cos(b) * R, 0); c.rotation.z = Math.sin(t * 2 + i) * .06; }); });
    ([[-10, -9, 12, 'orange', 'sun'], [-4, -20, 17, 'sea', 'white'], [11, -19, 15, 'rose', 'sun'], [17, -9, 13, 'sun', 'rose']] as const).forEach(([x, out, y, a, b], i) => {
      const n = new Kit().loose(u).cut(a, [[0, -1.2], [1, 0], [0, 1.2]], 0, 0, 0, .06).cut(b, [[0, -1.2], [0, 1.2], [-1, 0]], 0, 0, 0, .06); for (let j = 0; j < 4; j++) n.box(j % 2 ? a : b, Math.sin(j * 1.2) * .14, -1.7 - j * .5, 0, .34, .2, .05, { rz: j % 2 ? .5 : -.5 });
      const m = mesh(n); stand(grp(m), u, out, x, y); moves.push(({ t }) => { m.position.set(Math.sin(t * .7 + i * 2) * 1.6, Math.cos(t * .9 + i) * .9, 0); m.rotation.z = Math.sin(t * .7 + i * 2 + .6) * .35; });
    });
  }
  // Consulting: the crane sets the roof on the house
  {
    const u = STOPS.consulting, k = new Kit().loose(u).box('orange', 0, 0, 0, .7, 15, .7).box('orange', 4.4, 14.6, 0, 15, .5, .5).box('ink', -2.6, 13.9, 0, 1.6, 1, 1.1).box('white', .8, 13, .5, 1.2, 1.4, 1).cut('orange', [[0, 0], [.16, 0], [6.2, -2.1], [6.04, -2.1]], 0, 17, 0, .14).box('orange', 0, 14.8, 0, .4, 2.3, .4);
    stand(grp(mesh(k)), u, -17.5, -10.5, 0);
    const load = mesh(new Kit().loose(u).cut('rose', [[-5.2, 0], [5.2, 0], [0, 2.7]], 0, 0, -2.8, 5.6).box('ink', 0, 2.5, 0, .07, 14, .07)); stand(grp(load), u, -14, -4, 5.1);
    moves.push(({ t, u: now }) => { const d = soft((now - u + .03) / .045); load.position.set(Math.sin(t * .8) * (1 - d) * .4, (1 - d) * 6.4, 0); load.rotation.z = Math.sin(t * .8) * (1 - d) * .03; });
  }
  // Paper boats round the shore and in the middle
  for (let i = 0; i < 9; i++) {
    const c: Ink = (['white', 'sun', 'rose', 'orange'] as const)[i % 4], k = new Kit().loose(-1).cut(c, [[-2.2, 1], [-1.3, 0], [1.3, 0], [2.2, 1]], 0, 0, -.5, 1).cut('white', [[-1, .9], [1, .9], [0, 2.4]], 0, 0, -.06, .12), m = mesh(k), inner = i < 4;
    all.add(m); moves.push(({ t }) => { const a = i * 1.7 + t * .012 * (i % 2 ? 1 : -1), w = inner ? { x: Math.sin(a) * (14 + i * 5), z: Math.cos(a) * (14 + i * 5) } : at(a / 6.283, 33 + (i % 3) * 8); m.position.set(w.x, -2.75 + Math.sin(t * 1.2 + i) * .18, w.z); m.rotation.set(0, a + (i % 2 ? Math.PI : 0), Math.sin(t * 1.4 + i) * .08); m.scale.setScalar(1.5); });
  }
  // Paper birds. The bell sends them up.
  const body = mesh(new Kit().loose(-1).cut('white', [[-1.1, .12], [-.2, -.16], [.7, -.04], [1.25, .2], [.6, .18], [-.2, .12]], 0, 0, -.05, .1).cut('orange', [[1.2, .2], [1.5, .13], [1.2, .12]], 0, 0, -.04, .08));
  const wings = [-1, 1].map((s) => mesh(new Kit().loose(-1).cut('white', [[-.45, 0], [.5, 0], [.1, 1], [-.75, 1.75]], 0, 0, 0, .06, { rx: (s * Math.PI) / 2 })));
  for (let i = 0; i < 9; i++) {
    const b = new Group(), w = wings.map((m) => { const c = m.clone(); b.add(c); return c; }); b.add(body.clone()); all.add(b);
    moves.push(({ t, u, bell }) => {
      const p = at(u + (-9 + i * 3.4 + Math.sin(t * .25 + i) * 5) / LEN, -10 - (i % 4) * 4), lift = bell * (5 + i * 1.2);
      b.position.set(p.x, 14.5 + (i % 3) * 2.4 + Math.sin(t * .8 + i * 2) * .9 + lift, p.z); b.rotation.y = p.a + (i % 4 === 3 ? Math.PI : 0) + Math.sin(t * .3 + i) * .3; b.scale.setScalar(.62);
      const f = Math.sin(t * (6 + (i % 3)) + bell * t * 8 + i * 1.3) * .7 + .15; w[0].rotation.x = f; w[1].rotation.x = -f;
    });
  }
  // Clouds: flat cut-outs that always face the road, tinted by the sky
  const tint = new MeshBasicMaterial({ vertexColors: true, fog: false });
  for (let i = 0; i < 12; i++) {
    const r = 2.6 + (i % 4) * .9, m = new Mesh(new Kit().loose(-1).cut('#dcefeb', puff(r * .72), r * 1.1, -.5, 0, .05).cut('white', puff(r), 0, 0, .3, .05).build(), tint), w = at(i / 12, -34 - (i % 3) * 9);
    all.add(m); moves.push(({ t, yaw }) => { m.position.set(w.x, 20 + (i % 5) * 3.4 + Math.sin(t * .3 + i) * .8, w.z); m.rotation.y = yaw; });
  }
  return { group: all, tint, move: (n: Now) => { for (const f of moves) f(n); } };
}
