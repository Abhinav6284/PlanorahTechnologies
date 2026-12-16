/** A small paper-model kit: boxes, rolls, cones and cut-outs, collected into one geometry so the whole town is a single draw. */
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Euler, ExtrudeGeometry, IcosahedronGeometry, Matrix4, Quaternion, Shape, Vector3 } from 'three';
import { LEN, at } from './path';

export const C = {
  teal: '#0e7370', sea: '#14908a', deep: '#d9480f', sun: '#ffb81c', rose: '#e2507f', orange: '#ff6a13', white: '#fffdf8', ink: '#173a38',
  sky: '#9adbd6', mint: '#bfe6d8', plum: '#7a2f63', brick: '#bf4a30', leaf: '#2d8f5c', leaf2: '#5fb35f', sand: '#f6deb0', grey: '#9db3af', blush: '#ffd3dc', tank: '#24312f',
};
export type Ink = keyof typeof C;
const inks = new Map<string, Color>();
const ink = (c: string) => { const h = C[c as Ink] ?? c; let k = inks.get(h); if (!k) inks.set(h, (k = new Color(h))); return k; };

const flat = (g: BufferGeometry) => (g.index ? g.toNonIndexed() : g).getAttribute('position').array as Float32Array;
const BOX = flat(new BoxGeometry(1, 1, 1).translate(0, 0.5, 0));
const rolls = new Map<string, Float32Array>();
const roll = (seg: number, top: number) => {
  const k = `${seg}:${top}`; let g = rolls.get(k);
  if (!g) rolls.set(k, (g = flat((top ? new CylinderGeometry(top, 1, 1, seg) : new ConeGeometry(1, 1, seg)).translate(0, 0.5, 0))));
  return g;
};
const BALL = flat(new IcosahedronGeometry(1, 1));

type Turn = { rx?: number; ry?: number; rz?: number; glow?: number };
export type Place = { stand?: 0 | 1 | 2; x?: number; y?: number; turn?: number; early?: number; sway?: number; hop?: number; phase?: number; size?: number };

/** How far ahead of the bicycle things stand up, and how close it is when they take colour (in u). */
const AHEAD = 21 / LEN, NEAR = 5 / LEN;

export class Kit {
  private pos: number[] = []; private col: number[] = []; private glow: number[] = []; private piv: number[] = []; private t: number[] = []; private fx: number[] = []; private uv: number[] = [];
  private m = new Matrix4(); private now = { piv: [0, 0, 0, 2], t: [-9, -9], fx: [0, 0, 0] };
  private v = new Vector3(); private q = new Quaternion(); private e = new Euler(); private l = new Matrix4(); private p = new Vector3(); private s = new Vector3();

  /** Start a piece at u on the road, `out` units outwards. x is along the road, in units. Everything added next belongs to it. */
  put(u: number, out: number, o: Place = {}) {
    const here = u + (o.x ?? 0) / LEN, w = at(here, out), k = o.size ?? 1;
    this.m.makeRotationY(w.a + (o.turn ?? 0)).setPosition(w.x, o.y ?? 0, w.z).scale(this.s.set(k, k, k));
    const uu = ((here % 1) + 1) % 1, first = uu > 0.972 ? uu - 1 : uu; // the last stretch before the start is there from the start
    this.now = {
      piv: [w.x, o.y ?? 0, w.z, o.stand ?? 0],
      t: [first - AHEAD - (o.early ?? 0), first - NEAR],
      fx: [o.hop ? -o.hop : o.sway ?? 0, o.phase ?? here * 900, w.a + (o.turn ?? 0)],
    };
    return this;
  }
  /** A piece that moves by itself (a wheel, a balloon): built round its own origin, coloured when the bicycle reaches u. */
  loose(u: number) { this.m.identity(); this.now = { piv: [0, 0, 0, 2], t: [-9, u - NEAR], fx: [0, 0, 0] }; return this; }

  private push(src: ArrayLike<number>, c: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, r: Turn, uv?: number[]) {
    this.l.compose(this.p.set(x, y, z), this.q.setFromEuler(this.e.set(r.rx ?? 0, r.ry ?? 0, r.rz ?? 0)), this.s.set(sx, sy, sz)).premultiply(this.m);
    const k = ink(c), { piv, t, fx } = this.now;
    for (let i = 0; i < src.length; i += 3) {
      this.v.set(src[i], src[i + 1], src[i + 2]).applyMatrix4(this.l);
      this.pos.push(this.v.x, this.v.y, this.v.z); this.col.push(k.r, k.g, k.b); this.glow.push(r.glow ?? 0);
      this.piv.push(piv[0], piv[1], piv[2], piv[3]); this.t.push(t[0], t[1]); this.fx.push(fx[0], fx[1], fx[2]);
    }
    if (uv) this.uv.push(...uv);
    return this;
  }
  /** Box standing on y. */
  box(c: string, x: number, y: number, z: number, w: number, h: number, d: number, r: Turn = {}) { return this.push(BOX, c, x, y, z, w, h, d, r); }
  /** Cylinder standing on y; top is the ratio of the upper radius (0 makes a cone). */
  roll(c: string, x: number, y: number, z: number, radius: number, h: number, o: Turn & { seg?: number; top?: number } = {}) { return this.push(roll(o.seg ?? 10, o.top ?? 1), c, x, y, z, radius, h, radius, o); }
  ball(c: string, x: number, y: number, z: number, r: number, sy = 1, o: Turn = {}) { return this.push(BALL, c, x, y, z, r, r * sy, r, o); }
  /** A flat shape cut from card, standing on its drawing's y = 0. */
  cut(c: string, pts: [number, number][], x: number, y: number, z: number, depth = 0.25, r: Turn = {}) {
    const s = new Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b)));
    return this.push(flat(new ExtrudeGeometry(s, { depth, bevelEnabled: false })), c, x, y, z, 1, 1, 1, r);
  }
  /** A pane that faces the road; panes glow after dark. */
  pane(c: string, x: number, y: number, z: number, w: number, h: number, glow = 0, r: Turn = {}) { return this.push([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 0, 0, .5, 1, 0, -.5, 1, 0], c, x, y, z, w, h, 1, { ...r, glow }); }
  /** A printed pane: part of the print sheet, [u0, v0, u1, v1]. */
  print(uv: number[], x: number, y: number, z: number, w: number, h: number, c = '#ffffff', r: Turn = {}) {
    const [a, b, e, f] = uv;
    return this.push([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 0, 0, .5, 1, 0, -.5, 1, 0], c, x, y, z, w, h, 1, r, [a, b, e, b, e, f, a, b, e, f, a, f]);
  }

  build() {
    const g = new BufferGeometry(), set = (n: string, a: number[], k: number) => g.setAttribute(n, new BufferAttribute(new Float32Array(a), k));
    set('position', this.pos, 3); set('color', this.col, 3); set('aGlow', this.glow, 1); set('aPiv', this.piv, 4); set('aT', this.t, 2); set('aFx', this.fx, 3);
    if (this.uv.length) set('uv', this.uv, 2);
    g.computeBoundingSphere();
    return g;
  }
}

/** Repeatable randomness: the town is the same on every visit. */
export function dice(seed: number) { return () => { seed = (seed * 16807) % 2147483647; return (seed & 0xfffffff) / 0x10000000; }; }
