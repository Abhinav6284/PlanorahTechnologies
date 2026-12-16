/** What stands in the town. All of it is made of card: no models, no downloads. */
import { C, Kit, dice, type Ink, type Place } from './kit';
import { LEN, STOPS, at, type Stop } from './path';
import { WORDS, type Prints } from './prints';

const WALLS: Ink[] = ['rose', 'sun', 'sea', 'orange', 'white', 'sky', 'blush', 'mint', 'brick', 'sand', 'teal', 'plum'];
const pickFrom = <T,>(r: () => number, a: readonly T[]) => a[Math.floor(r() * a.length)];

/** A town house: flat roof, water tank, windows that light up, perhaps a shop below. */
function house(k: Kit, p: Prints, s: Kit, r: () => number, u: number, out: number, w: number, h: number, o: Place = {}, sign?: string) {
  const wall = pickFrom(r, WALLS), trim: Ink = wall === 'white' ? pickFrom(r, ['teal', 'rose', 'orange'] as const) : 'white', d = 4 + r() * 2;
  k.put(u, out, o).box(wall, 0, 0, 0, w, h, d).box(trim, 0, h, 0, w + .3, .35, d + .3);
  const z = d / 2 + .03, shop = !!sign, cols = Math.max(1, Math.floor(w / 1.9)), from = shop ? 3.4 : 1.1, rows = Math.max(1, Math.floor((h - from) / 2.3));
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const x = (j - (cols - 1) / 2) * (w / cols), y = from + i * 2.3, lit = r() < .62 ? .5 + r() * .6 : 0;
    k.pane(trim, x, y - .12, z, 1.12, 1.54).pane('ink', x, y, z + .03, .86, 1.3, lit);
    if (r() < .3) k.box(trim, x, y - .22, z + .2, 1.4, .14, .5);
  }
  if (shop) {
    k.pane('ink', 0, .1, z, w * .82, 2.2, .9).box(trim, -w * .41, 0, z, .22, 2.4, .2).box(trim, w * .41, 0, z, .22, 2.4, .2);
    const n = Math.max(4, Math.round(w / .8)), a: Ink = pickFrom(r, ['rose', 'orange', 'teal', 'sun'] as const);
    for (let i = 0; i < n; i++) k.box(i % 2 ? 'white' : a, (i - (n - 1) / 2) * (w / n), 2.5, z + .62, w / n, .09, 1.5, { rx: .42 });
    s.put(u, out, o); for (let i = 0; i < 3; i++) s.print(p.uv['sign:' + sign], 0, 3.02, z + .1 + i * .06, Math.min(w * .9, 4.6), Math.min(w * .9, 4.6) * .293);
  }
  if (r() < .75) { const tx = (r() - .5) * w * .5; k.box(trim, tx, h + .35, -.6, 1.1, .5, 1.1).roll(r() < .6 ? 'tank' : 'sun', tx, h + .85, -.6, .62, 1.15).roll('tank', tx, h + 2, -.6, .2, .12); }
  if (r() < .4) k.box(wall, w * .28, h + .3, -d * .2, w * .34, 1.9, d * .45).box(trim, w * .28, h + 2.2, -d * .2, w * .38, .2, d * .5);
  if (r() < .25) k.roll('grey', -w * .3, h + .3, .6, .05, 1.5, { seg: 5 }).roll('white', -w * .3, h + 1.5, .7, .55, .16, { rx: 1, top: .2 });
}

function tree(k: Kit, r: () => number, u: number, out: number, o: Place = {}) {
  const h = 1.6 + r() * 1.8, g: Ink = r() < .5 ? 'leaf' : r() < .6 ? 'leaf2' : pickFrom(r, ['sun', 'rose', 'sea'] as const);
  k.put(u, out, { sway: .012, ...o }).roll('brick', 0, 0, 0, .16, h, { seg: 6 });
  if (r() < .35) k.roll(g, 0, h * .55, 0, 1.15, 2.6, { seg: 7, top: 0 }).roll(g, 0, h * .55 + 1.2, 0, .85, 2.1, { seg: 7, top: 0 });
  else k.ball(g, 0, h + .7, 0, 1.15 + r() * .5, .95).ball(g, .8, h + .2, .3, .75).ball(g, -.8, h + .3, -.2, .8);
}
function lamp(k: Kit, u: number, out: number) { k.put(u, out).roll('ink', 0, 0, 0, .09, 5.1, { seg: 6 }).box('ink', 0, 5.05, .55, .12, .12, 1.2).roll('ink', 0, 4.86, 1.05, .34, .22, { seg: 8, top: .4 }).ball('sun', 0, 4.8, 1.05, .25, .8, { glow: 1.3 }); }
function person(k: Kit, r: () => number, u: number, out: number, o: Place = {}) {
  const coat = pickFrom(r, ['rose', 'orange', 'teal', 'sun', 'plum', 'white', 'sea'] as const), skin = pickFrom(r, ['#8d5a3a', '#a96d45', '#c08457'] as const), hat = r();
  k.put(u, out, { hop: .16, ...o }).roll(coat, 0, 0, 0, .34, 1.15, { seg: 7, top: .5 }).ball(skin, 0, 1.38, 0, .25);
  if (hat < .4) k.ball(pickFrom(r, ['sun', 'orange', 'rose', 'teal', 'white'] as const), 0, 1.52, -.02, .29, .72); // turban
  else if (hat < .7) k.roll(coat, 0, .75, -.08, .33, .85, { seg: 7, top: .35 });                                   // dupatta
  else k.ball('tank', 0, 1.47, -.05, .25, .8);
}

/** Giant standing letters along the kerb, one word for each chapter, sized to fit the view. They swing up one after another. */
function word(s: Kit, p: Prints, stop: Stop, c: Ink, back: Ink, x0 = -6.8) {
  const t = [...WORDS[stop]], wide = (h: number) => t.reduce((w, g) => w + p.wide[g] * h + h * .06, 0), h = Math.min(4.2, 17.4 / wide(1)), gap = h * .06;
  let x = x0 + Math.max(0, (17.4 - wide(h)) / 2) * (x0 > 0 ? 0 : 1);
  for (const g of t) {
    const w = p.wide[g] * h;
    s.put(STOPS[stop], -5.2, { stand: 1, x: x + w / 2 });
    for (let i = 0; i < 5; i++) s.print(p.uv[g], 0, .02, i * .11, w, h, i === 4 ? c : back);
    x += w + gap;
  }
}

/* ── The eight places ── */
type Draw = (k: Kit, p: Prints, s: Kit, r: () => number) => void;
const places: Record<Stop, Draw> = {
  // A sweet shop whose front is a browser window, and the same shop on a phone beside it
  web(k, p, s) {
    const u = STOPS.web, out = -13.5;
    k.put(u, out, { x: 1 }).box('white', 0, 0, 0, 11, 9.4, 4).box('ink', 0, 9.4, 0, 11.4, .5, 4.4).box('ink', 0, 8.1, 2.1, 11, 1.3, .25);
    (['rose', 'sun', 'sea'] as const).forEach((c, i) => k.ball(c, -4.7 + i * .8, 8.75, 2.3, .27));
    k.box('white', 1.2, 8.42, 2.24, 7, .66, .12).pane('ink', 0, .2, 2.06, 9.8, 3.3, .8);
    for (let i = 0; i < 12; i++) k.box(i % 2 ? 'white' : 'rose', (i - 5.5) * .86, 3.7, 2.9, .86, .1, 2, { rx: .4 });
    for (let i = 0; i < 18; i++) k.ball((['sun', 'orange', 'rose'] as const)[i % 3], -3.6 + (i % 9) * .9, .9 + Math.floor(i / 9) * 1.05, 2.35, .3);
    k.box('sand', 0, .55, 2.3, 8.6, .18, .7).box('sand', 0, 1.6, 2.3, 8.6, .18, .7);
    for (const x of [-3.6, 0, 3.6]) k.box('mint', x, 5.9, 2.1, 2.9, 1.7, .16).box('teal', x - .5, 6.3, 2.2, 1.3, .2, .1).box('orange', x - .7, 5.98 + .1, 2.2, .9, .2, .1);
    s.put(u, out, { x: 1, stand: 1 }); for (let i = 0; i < 3; i++) s.print(p.uv['sign:sweets'], 0, 4.05, 2.35 + i * .1, 6, 1.76);
    k.put(u, -10.6, { x: 9.2, turn: -.25, stand: 1 }).box('ink', 0, 0, 0, 3.3, 6.4, .4).box('white', 0, .45, .16, 2.9, 5.5, .2).box('ink', 0, 5.2, .28, 2.9, .75, .06).box('rose', 0, 3.5, .3, 2.5, .34, .5, { rx: .4 })
      .pane('ink', 0, 1.9, .28, 2.4, 1.5, .8).ball('sun', -.6, 2.4, .36, .28).ball('orange', .1, 2.4, .36, .28).ball('rose', .8, 2.4, .36, .28).box('orange', 0, .8, .28, 2, .5, .1);
    s.put(u, -10.6, { x: 9.2, turn: -.25, stand: 1 }).print(p.uv['sign:sweets'], 0, 4.2, .34, 2.4, .7);
    // the tea stall
    k.put(u, -9.4, { x: -10.5 }).box('teal', 0, 0, 0, 3.4, 1.3, 1.6).box('brick', -1.5, 0, 0, .14, 3.2, .14).box('brick', 1.5, 0, 0, .14, 3.2, .14).box('sun', 0, 3.1, .3, 4, .14, 2.6, { rx: .16 }).roll('grey', -.6, 1.3, 0, .42, .5).roll('grey', .5, 1.3, 0, .3, .8, { top: .7 });
    s.put(u, -9.4, { x: -10.5 }).print(p.uv['sign:chai'], 0, 3.3, 1.5, 3, .88);
  },
  // The hosiery works: saw-tooth roof, two chimneys, towers of registers
  software(k, p, s, r) {
    const u = STOPS.software, out = -14.5;
    k.put(u, out, { x: 1 }).box('brick', 0, 0, 0, 19, 6, 6).box('white', 0, 5.8, 0, 19.3, .35, 6.3);
    for (let i = 0; i < 6; i++) k.cut('sky', [[0, 0], [3.1, 0], [3.1, 2.7]], -9.4 + i * 3.14, 6.1, -2.8, 5.6).box('white', -9.4 + i * 3.14 + 3.08, 6.1, 0, .16, 2.8, 5.8);
    for (let i = 0; i < 7; i++) k.pane('white', -7.8 + i * 2.6, 1.5, 3.04, 1.9, 2.9).pane('ink', -7.8 + i * 2.6, 1.62, 3.07, 1.66, 2.66, 1);
    for (const [x, h] of [[-6.4, 13], [-3.6, 15]] as const) { k.roll('brick', x, 6, -1.4, .95, h - 6, { top: .75 }).roll('white', x, h - 2.2, -1.4, .84, .7).roll('white', x, h - .1, -1.4, .88, .4); }
    s.put(u, out, { x: 3.4, stand: 1, y: 8.9 }); for (let i = 0; i < 3; i++) s.print(p.uv['sign:hosiery'], 0, 0, 1 + i * .12, 8.4, 2.46);
    k.put(u, out, { x: 3.4 }).box('ink', -3.4, 6, .9, .16, 3.4, .16).box('ink', 3.4, 6, .9, .16, 3.4, .16);
    for (const [x, n] of [[-11.4, 11], [-9.9, 7], [12, 9]] as const) { k.put(u, -9, { x }); for (let i = 0; i < n; i++) k.box((['rose', 'teal', 'sun', 'orange', 'white'] as const)[i % 5], (r() - .5) * .3, i * .36, 0, 1.5, .32, 1.15, { ry: (r() - .5) * .5 }); }
  },
  // The mill: a wall for the gears (they are loose parts), a press and trays of finished bills
  automation(k, p, s) {
    const u = STOPS.automation, out = -14;
    k.put(u, out).box('sun', 0, 0, 0, 20, 10.5, 4.6).box('white', 0, 10.5, 0, 20.4, .4, 5).cut('orange', [[-10.6, 0], [10.6, 0], [0, 4]], 0, 10.9, -2.2, 4.4).roll('white', 0, 11.9, 2.1, 1.1, .3, { rx: Math.PI / 2, seg: 14 });
    for (const x of [-8.6, 8.6]) k.box('white', x, 0, 2.4, .7, 10.5, .5);
    k.put(u, -9.6, { x: 1 }).box('ink', 0, .9, 0, 19, .22, 1.7); for (let i = 0; i < 10; i++) k.roll('grey', -8.6 + i * 1.95, .74, .9, .28, .16, { rx: Math.PI / 2 }).box('ink', -8.6 + i * 1.95, 0, 0, .18, .9, 1.2);
    for (const [x, t] of [[-11.5, 'orders'], [12.6, 'bills']] as const) { k.put(u, -9.6, { x }).box('teal', 0, 0, 0, 3, 2, 2.2).box('white', 0, 2, 0, 2.2, .7, 1.5); s.put(u, -9.6, { x }).print(p.uv['sign:' + t], 0, .6, 1.14, 2.7, .79); }
  },
  // The launch yard: the box from under the stairs, and the stairs
  cloud(k, _p, _s) {
    const u = STOPS.cloud;
    k.put(u, -13, { x: 4 }).box('sky', 0, 0, 0, 14, .5, 7).box('white', 0, .5, 0, 13.4, .12, 6.4);
    for (let i = 0; i < 7; i++) k.box(i % 2 ? 'white' : 'sea', -5 + i * .9, .6, -1.6, .9, .6 + i * .62, 3);
    k.box('tank', -1.6, .6, .7, 1.5, 2, 1.4).pane('sun', -1.6, 1.9, 1.42, 1.1, .16, 1.6).pane('rose', -1.6, 1.5, 1.42, 1.1, .16, 1.6);
    for (const x of [2.8, 6]) k.roll('brick', x, .6, 1, .5, 1.1, { seg: 8, top: .8 });
    for (const [x, o, y, z] of [[-9, -19, 9, 1.5], [9, -21, 12.5, 1.9], [0, -24, 15, 2.2], [17, -18, 8, 1.2]] as const)
      k.put(u, o, { x, y, sway: .02, stand: 1, early: .01 }).cut('white', puff(z), 0, 0, 0, .3).cut('sky', puff(z * .8), z * .9, -.5, .45, .3);
  },
  // The fort: the gate itself is a loose part that shuts behind the bicycle
  security(k, _p, _s) {
    const u = STOPS.security, out = -14;
    const battlement = (w: number): [number, number][] => { const a: [number, number][] = [[-w / 2, 0], [w / 2, 0], [w / 2, 1.5]]; const n = Math.round(w / 1.5); for (let i = 0; i < n; i++) { const x = w / 2 - i * (w / n); a.push([x - w / n * .55, 1.5], [x - w / n * .55, .75], [x - w / n, .75], [x - w / n, 1.5]); } a[a.length - 1] = [-w / 2, 1.5]; return a; };
    for (const x of [-8.2, 8.6]) k.put(u, out, { x }).box('brick', 0, 0, 0, 9.4, 6.6, 2.6).box('white', 0, 5.3, 1.36, 9.4, .3, .2).cut('brick', battlement(9.4), 0, 6.6, .7, .7).pane('ink', -2, 2, 1.34, .5, 1.6, 1).pane('ink', 1.6, 2, 1.34, .5, 1.6, 1);
    k.put(u, out, { x: .2 }).box('deep', -4.2, 0, .3, 2.6, 10, 4).box('deep', 4.2, 0, .3, 2.6, 10, 4).box('deep', 0, 6.8, .3, 6, 3.2, 4).cut('brick', battlement(12), 0, 10, 1.4, .8).box('sun', 0, 9.2, 2.36, 11, .35, .16).pane('ink', -4.2, 5, 2.33, .7, 2.2, 1.2).pane('ink', 4.2, 5, 2.33, .7, 2.2, 1.2).pane('#3a1a14', 0, 0, .2, 6, 6.9);
    for (const x of [-13.6, 14]) k.put(u, out, { x }).roll('deep', 0, 0, 0, 2.3, 9.4, { seg: 12, top: .92 }).roll('brick', 0, 9.4, 0, 2.5, 1, { seg: 12 }).roll('sun', 0, 10.4, 0, 2.2, 3, { seg: 12, top: 0 }).pane('ink', 0, 5, 2.3, .6, 1.8, 1.2);
    for (const [x, y, c] of [[-13.6, 13.2, 'rose'], [14, 13.2, 'sea'], [.2, 11.6, 'orange']] as const) k.put(u, out, { x, y, sway: .05 }).roll('ink', 0, 0, 0, .07, 3.6, { seg: 5 }).cut(c, [[0, 0], [2.4, .65], [0, 1.4]], .05, 2.1, 0, .08);
  },
  // Nine at night: the clock tower and the yellow phone booth
  ai(k, p, s) {
    const u = STOPS.ai, out = -15;
    k.put(u, out, { x: -5 }).box('brick', 0, 0, 0, 5.4, 11, 5.4).box('white', 0, 4, 0, 5.7, .4, 5.7).box('white', 0, 10.6, 0, 6, .6, 6).box('brick', 0, 11.2, 0, 4.6, 5, 4.6).box('white', 0, 16, 0, 5.2, .5, 5.2).roll('teal', 0, 16.5, 0, 3.2, 3.6, { seg: 4, top: 0, ry: Math.PI / 4 }).roll('sun', 0, 19.8, 0, .12, 1.6)
      .roll('sun', 0, 13.7, 2.3, 1.95, .16, { rx: Math.PI / 2, seg: 28, glow: .9 }).roll('white', 0, 13.7, 2.42, 1.65, .12, { rx: Math.PI / 2, seg: 28, glow: 1.3 });
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; k.box('ink', Math.sin(a) * 1.35, 13.7 + Math.cos(a) * 1.35 - .11, 2.62, .12, .22, .06); }
    k.box('ink', 0, 13.7, 2.64, .12, 1.2, .06).box('ink', -.42, 13.64, 2.64, .9, .14, .06); // nine o'clock
    for (const x of [-1.2, 1.2]) for (const y of [1, 5.4, 8]) k.pane('ink', x, y, 2.74, .9, 1.7, .9);
    k.put(u, -11, { x: 5.4 }).box('sun', 0, 0, 0, 4.4, 5.4, 3.4).box('orange', 0, 5.4, 0, 4.9, .5, 3.9).pane('ink', 0, .5, 1.73, 3.4, 3.2, 1.5).box('sun', 0, .5, 1.76, .16, 3.2, .1).box('sun', 0, 2, 1.76, 3.4, .16, .1);
    s.put(u, -11, { x: 5.4 }).print(p.uv['sign:pco'], 0, 4.1, 1.82, 4, 1.17);
    for (const [x, y, t, d] of [[9.8, 6.4, 'hello', 0], [9, 8.7, 'yes', -.012]] as const) s.put(u, -10.6, { x, y, stand: 1, early: d }).print(p.uv['sign:' + t], 0, 0, 0, 4.6, 1.35).print(p.uv['sign:' + t], 0, 0, .1, 4.6, 1.35);
  },
  // The fair: tents, bulbs, a hoarding. The wheel and the kites are loose parts
  growth(k, p, s) {
    const u = STOPS.growth;
    const tent = (x: number, out: number, rr: number, a: Ink, b: Ink) => {
      k.put(u, out, { x });
      for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; k.box(i % 2 ? a : b, Math.sin(t) * rr * .86, 0, Math.cos(t) * rr * .86, rr * .5, 2.6, .12, { ry: t }); }
      for (let i = 0; i < 12; i++) { const t0 = (i / 12) * Math.PI * 2 - .262, t1 = t0 + .524; k.cut(i % 2 ? b : a, [[-Math.sin(.262) * rr * 1.12, 0], [Math.sin(.262) * rr * 1.12, 0], [0, rr * 1.18]], Math.sin((t0 + t1) / 2) * rr * 1.06, 2.6, Math.cos((t0 + t1) / 2) * rr * 1.06, .05, { ry: (t0 + t1) / 2, rx: -1.02 }); }
      k.ball('sun', 0, 2.6 + rr * .78, 0, .3, 1, { glow: 2 });
    };
    tent(-8.4, -12.6, 3.6, 'rose', 'white'); tent(13.2, -13, 3, 'sea', 'white'); tent(17.6, -10.5, 2.1, 'orange', 'white');
    k.put(u, -10.2, { x: 8 }).box('ink', -2.6, 0, 0, .2, 6.2, .2).box('ink', 2.6, 0, 0, .2, 6.2, .2);
    s.put(u, -10.2, { x: 8, stand: 1 }); for (let i = 0; i < 3; i++) s.print(p.uv['sign:mela'], 0, 4.1, i * .1, 6.8, 2);
    k.put(u, -10.2, { x: 8, stand: 1 }); for (let i = 0; i < 12; i++) k.ball('sun', -3.3 + i * .6, 6.25, .1, .13, 1, { glow: 2.6 }).ball('sun', -3.3 + i * .6, 3.98, .2, .13, 1, { glow: 2.6 });
    for (let j = 0; j < 6; j++) { const x = -14 + j * 6; k.put(u, -7.4, { x }).roll('ink', 0, 0, 0, .07, 5.6, { seg: 5 }); for (let i = 1; i < 8; i++) k.ball(i % 2 ? 'sun' : 'rose', (i / 8) * 6, 5.5 - Math.sin((i / 8) * Math.PI) * 1.1, 0, .15, 1, { glow: 2.6 }); }
  },
  // The crossroads: nine arrows, and a house going up the right way round (the crane is a loose part)
  consulting(k, p, s) {
    const u = STOPS.consulting;
    k.put(u, -9.4, { x: 8.4 }).roll('brick', 0, 0, 0, .22, 9.6, { seg: 7 }).ball('sun', 0, 9.7, 0, .4);
    (['app', 'ads', 'erp', 'rebuild', 'aiq'] as const).forEach((t, i) => { s.put(u, -9.4, { x: 8.4, y: 3.4 + i * 1.18, stand: 1, turn: [.5, -.6, .25, -.35, .65][i], early: i * .002 }); for (let j = 0; j < 2; j++) s.print(p.uv['sign:' + t], i % 2 ? -1.5 : 1.5, 0, .25 + j * .1, 3.6, 1.06); });
    s.put(u, -9.4, { x: 8.4, y: 1.2, stand: 1 }); for (let j = 0; j < 3; j++) s.print(p.uv['sign:first'], 0, 0, .4 + j * .1, 5.4, 1.58);
    k.put(u, -14, { x: -4 }).box('white', 0, 0, 0, 9, .5, 6).box('mint', -2, .5, 0, 4.4, 4.4, 5).box('mint', 2.4, .5, 0, 4.2, 2.1, 5).pane('ink', -2, 1.3, 2.53, 1.4, 2, 1);
    for (const x of [-4.8, -1.6, 1.6, 4.8]) k.box('sun', x, 0, 3.2, .16, 8, .16); for (const y of [2.6, 5.2, 7.8]) k.box('sun', 0, y, 3.2, 9.8, .14, .16).box('brick', 0, y + .14, 3, 9.4, .1, .9);
    k.box('sun', -3.2, 0, 3.22, .12, 8.6, .12, { rz: -.4 }).box('sun', 3.2, 0, 3.22, .12, 8.6, .12, { rz: .4 });
  },
};

function puff(r: number): [number, number][] {
  const a: [number, number][] = [];
  const arc = (cx: number, cy: number, rr: number, from: number, to: number) => { for (let i = 0; i <= 7; i++) { const t = from + ((to - from) * i) / 7; a.push([cx + Math.cos(t) * rr, cy + Math.sin(t) * rr]); } };
  arc(r * 1.5, r * .55, r * .55, -Math.PI / 2, Math.PI * .55); arc(r * .5, r * 1.05, r * .85, Math.PI * .12, Math.PI * .8); arc(-.75 * r, r * .8, r * .65, Math.PI * .35, Math.PI * .95); arc(-1.6 * r, r * .45, r * .45, Math.PI * .6, Math.PI * 1.5);
  return a;
}

export function buildTown(p: Prints) {
  const k = new Kit(), s = new Kit(), r = dice(20261216);
  const stops = Object.values(STOPS), near = (u: number) => Math.min(...stops.map((x) => Math.abs(x - u))) * LEN;

  // Road: a strip, its kerbs and its centre line
  const step = 1 / 260;
  for (let i = 0; i < 260; i++) { const len = LEN * step + .9; k.put(i * step, 0, { stand: 2 }).box('#2b5a56', 0, .02, 0, len, .06, 5.4).box('white', 0, .02, 2.9, len, .2, .3).box('white', 0, .02, -2.9, len, .2, .3); if (i % 2) k.box('sun', 0, .09, 0, 1, .02, .16); }

  // Planorah's own house at the start of the road
  const home: Place = { x: 5, turn: 0 };
  k.put(0, -11.5, home).box('teal', 0, 0, 0, 8, 7.4, 5).box('white', 0, 7.4, 0, 8.4, .4, 5.4).pane('white', -2, 4.1, 2.53, 2.3, 2.1).pane('ink', -2, 4.24, 2.56, 2, 1.82, 1.1).pane('white', 2, 4.1, 2.53, 2.3, 2.1).pane('ink', 2, 4.24, 2.56, 2, 1.82, 1.1)
    .box('orange', 0, 0, 2.5, 1.7, 2.6, .2).ball('sun', .55, 1.25, 2.66, .12).box('white', 0, 2.75, 3.1, 3, .14, 1.4);
  s.put(0, -11.5, { ...home, stand: 1, y: 7.8 }); for (let i = 0; i < 4; i++) s.print(p.uv['sign:planorah'], 0, 0, 1.6 + i * .1, 7, 2.05);
  s.put(0, -8.2, { x: -13, stand: 1 }); for (let i = 0; i < 2; i++) s.print(p.uv['sign:ludhiana'], 0, 1.6, i * .1, 4.6, 1.35); k.put(0, -8.2, { x: -13, stand: 1 }).box('ink', -1.6, 0, -.1, .16, 1.8, .16).box('ink', 1.6, 0, -.1, .16, 1.8, .16);

  (Object.keys(places) as Stop[]).forEach((id) => places[id](k, p, s, r));
  word(s, p, 'web', 'orange', 'deep'); word(s, p, 'software', 'sun', 'orange'); word(s, p, 'automation', 'rose', 'plum'); word(s, p, 'cloud', 'teal', 'ink');
  word(s, p, 'security', 'sun', 'deep'); word(s, p, 'ai', 'orange', 'deep', 8.2); word(s, p, 'growth', 'sun', 'rose'); word(s, p, 'consulting', 'orange', 'plum');

  // Streets between the places: shops in front, taller houses behind
  const shops = ['cycles', 'books', 'tailor', 'medical', 'cloth', 'radio', 'tools', 'juice', 'open'];
  let n = 0;
  for (let u = 0.028; u < 0.975;) {
    const turn = Math.abs(((u * 4 + .5) % 1) - .5) < .17, w = 4.4 + r() * 2.6, gap = near(u);
    if (gap > 15.5) house(k, p, s, r, u, -8.6 - r() * .8, turn ? w * .8 : w, 5.4 + r() * 4, {}, shops[n++ % shops.length]);
    u += ((turn ? w * 1.75 : w) + .5 + r() * .8) / LEN;
  }
  for (let u = 0.02; u < 0.985;) {
    const turn = Math.abs(((u * 4 + .5) % 1) - .5) < .19, w = 5 + r() * 3, gap = near(u);
    if (!turn && gap > 11) house(k, p, s, r, u, -16.4 - r() * 1.5, w, 8 + r() * 6);
    else if (turn && r() < .6) tree(k, r, u, -14 - r() * 2);
    u += (w + .9) / LEN;
  }

  // The outer side stays low, so the road is always in view: lamps, people, trees, fields
  for (let i = 0; i < 44; i++) lamp(k, (i + .5) / 44, -3.9);
  for (let i = 0; i < 70; i++) person(k, r, r() * .98, r() < .82 ? -4 - r() * .6 : 4.1 + r() * .7);
  for (let i = 0; i < 90; i++) tree(k, r, (i + r()) / 90, 14.5 + r() * 6.5, { size: .24 + r() * .16 }); // close to the camera, so kept to the size of bushes
  for (let i = 0; i < 26; i++) {
    const u = (i + .5) / 26, crop: Ink = (['sun', 'leaf2', 'leaf', 'rose', 'sun'] as const)[i % 5];
    if (r() < .18) { k.put(u, 8, { size: .8 }).roll('brick', 0, 0, 0, 1.3, 1.5, { seg: 10 }).roll('sand', 0, 1.5, 0, 1.75, 1.6, { seg: 10, top: 0 }); continue; } // a straw hut
    for (let j = 0; j < 4; j++) { k.put(u, 8 + j * 1.7); for (let m = 0; m < 12; m++) k.roll(crop, -6 + m * 1.08, 0, (r() - .5) * .4, .3, .5 + r() * .35, { seg: 5, top: 0 }); }
  }
  return { paper: k.build(), prints: s.build() };
}

export { C, puff, at };
