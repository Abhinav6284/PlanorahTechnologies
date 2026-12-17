/**
 * The gate picture (public/img/gate.webp and gate-small.webp): a paper model like the Planorah shop on the main site.
 * One fort gate, locked, with the sign above it and the bicycle arriving. Rendered once by render.mjs; not shipped to visitors.
 */
import * as T from "three";
import { makeRider } from "/rider.js";

const C = { brick: "#d8552f", brick2: "#c4472a", dark: "#a93a24", cream: "#fdf3e7", sun: "#ffb81c", orange: "#ff6a13", teal: "#0e7370", sea: "#14908a", ink: "#173a38", rose: "#e2507f", lawn: "#3f9a7c", lawn2: "#2b7f6b", deep: "#123f3d", road: "#2a5a53", leaf: "#2d8f5c", leaf2: "#57ad66", sand: "#f3d9ae" };
const small = new URLSearchParams(location.search).has("small");
const W = innerWidth, H = innerHeight;
const gl = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
gl.setPixelRatio(devicePixelRatio); gl.setSize(W, H); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; document.body.append(gl.domElement);
const scene = new T.Scene();

const mats = new Map();
const mat = (c, glow = 0) => { const k = c + glow; if (!mats.has(k)) mats.set(k, new T.MeshLambertMaterial({ color: c, flatShading: true, emissive: c, emissiveIntensity: glow })); return mats.get(k); };
const flat = (c, o = 1) => new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o === 1 });
const add = (geo, m, x = 0, y = 0, z = 0, to = scene) => { const o = new T.Mesh(geo, typeof m === "string" ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = !(o.material instanceof T.MeshBasicMaterial); to.add(o); return o; };
const box = (c, x, y, z, w, h, d, to) => add(new T.BoxGeometry(w, h, d), c, x, y + h / 2, z, to);
const cyl = (c, x, y, z, r0, r1, h, n = 16, to) => add(new T.CylinderGeometry(r1, r0, h, n), c, x, y + h / 2, z, to);
const cut = (c, shape, x, y, z, d, to) => add(new T.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 20 }), c, x, y, z, to);

/** A pointed arch, as on the old gates of Punjab. */
const arch = (w, h, P = T.Shape) => { const s = new P(), a = w / 2, k = h - w * 0.78; s.moveTo(-a, 0); s.lineTo(-a, k); s.bezierCurveTo(-a, k + w * 0.42, -w * 0.2, h - w * 0.16, 0, h); s.bezierCurveTo(w * 0.2, h - w * 0.16, a, k + w * 0.42, a, k); s.lineTo(a, 0); s.closePath(); return s; };
const ring = (w, h, t) => { const s = arch(w + t * 2, h + t * 1.5); s.holes.push(arch(w, h, T.Path)); return s; };
const merlon = (w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h * 0.5); s.quadraticCurveTo(-w / 2, h * 0.82, 0, h); s.quadraticCurveTo(w / 2, h * 0.82, w / 2, h * 0.5); s.lineTo(w / 2, 0); s.closePath(); return s; };
const merlons = (x, y, z, w, n, h = 1.35) => { const s = w / n; for (let i = 0; i < n; i++) cut(C.brick2, merlon(s * 0.78, h), x - w / 2 + s * (i + 0.5), y, z - 0.3, 0.6); };
const niche = (x, y, z, w, h) => { cut(C.dark, arch(w, h), x, y, z, 0.04); };
const lit = (x, y, z, w, h) => { cut(C.cream, ring(w, h, 0.14), x, y, z, 0.16); cut(mat("#ffd98a", 0.55), arch(w, h), x, y, z, 0.06); };

// ── Sky, sun, hills, clouds
{
  const c = document.createElement("canvas"); c.width = 8; c.height = 1024; const g = c.getContext("2d"), l = g.createLinearGradient(0, 0, 0, 1024);
  [[0, "#4ba6a6"], [0.3, "#93c3b8"], [0.56, "#f0cfae"], [0.72, "#ffc99c"], [1, "#ffc99c"]].forEach(([k, v]) => l.addColorStop(k, v)); g.fillStyle = l; g.fillRect(0, 0, 8, 1024);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; scene.background = t;
}
[[17, 0.28], [12, 0.4], [7.6, 1]].forEach(([r, o], i) => add(new T.CircleGeometry(r, 72), flat("#ffe3b4", o), -31, 8.5, -78 + i * 0.4));
const hill = (c, z, base, amp, f, ph) => { const s = new T.Shape(); s.moveTo(-160, -30); for (let x = -160; x <= 160; x += 2) s.lineTo(x, base + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.3 + ph * 2) * amp * 0.35); s.lineTo(160, -30); add(new T.ShapeGeometry(s), flat(c), 0, 0, z); };
hill("#d9cdb2", -74, 4.6, 2.6, 0.045, 0.6); hill("#b3cbb9", -70, 2.6, 2, 0.055, 2.4); hill("#86b7a3", -66, 0.9, 1.3, 0.07, 4.4);
const cloud = (x, y, z, k) => { for (const [dx, dy, dz, c] of [[1.1, -0.45, -0.4, "#d3e6dc"], [0, 0, 0, "#fff4ea"]]) { const g = new T.Group(); g.position.set(x + dx * k, y + dy * k, z + dz); g.scale.setScalar(k); scene.add(g); const m = flat(c); for (const [a, b, r] of [[-3, 0.9, 0.9], [-1.5, 1.7, 1.4], [0.6, 2.2, 2], [2.6, 1.15, 1.15]]) add(new T.CircleGeometry(r, 48), m, a, b, 0, g); const base = new T.Shape(); base.moveTo(-3, 0); base.lineTo(2.7, 0); base.absarc(2.7, 0.9, 0.9, -Math.PI / 2, Math.PI / 2); base.lineTo(-3, 1.8); base.absarc(-3, 0.9, 0.9, Math.PI / 2, Math.PI * 1.5); add(new T.ShapeGeometry(base, 24), m, 0, 0, 0, g); } };
if (small) { cloud(-12, 23.5, -40, 1); cloud(13, 25.5, -42, 1.15); }
else { cloud(-41, 18.5, -44, 1.25); cloud(-21, 23.5, -46, 0.95); cloud(29, 22, -46, 1.3); cloud(-57, 25.5, -50, 0.8); }

// ── Ground, road, the path to the gate
add(new T.PlaneGeometry(400, 130), C.lawn, 0, 0, -50).rotation.x = -Math.PI / 2;
box(C.cream, 0, -0.1, 7.1, 400, 0.22, 0.5); box(C.road, 0, -0.16, 10.8, 400, 0.2, 7); box(C.cream, 0, -0.1, 14.5, 400, 0.22, 0.5);
for (let x = -100; x < 100; x += 4.4) box(C.sun, x, 0.02, 10.8, 1.9, 0.04, 0.16);
box(flat(C.deep), 0, -0.2, 40, 400, 0.22, 50.5); // the colour of the footer below it
box(C.sand, 0, -0.06, 4.6, 8.6, 0.14, 4.8); box(C.cream, 0, -0.04, 2.6, 10.6, 0.3, 1.2);

// ── The gatehouse
const GW = 14.4, GH = 11.4, DW = 6.2, DH = 8.2, F = 2;
{ const s = new T.Shape(); s.moveTo(-GW / 2, 0); s.lineTo(GW / 2, 0); s.lineTo(GW / 2, GH); s.lineTo(-GW / 2, GH); s.closePath(); s.holes.push(arch(DW, DH, T.Path)); cut(C.brick, s, 0, 0, F - 3.4, 3.4); }
cut(C.cream, ring(DW, DH, 0.42), 0, 0, F, 0.22);
box(C.sun, 0, GH - 1.15, F, GW + 0.3, 0.34, 0.5); box(C.cream, 0, GH, F - 1.7, GW + 1, 0.5, 4.6);
merlons(0, GH + 0.5, F + 0.1, GW + 0.6, 12);
for (const s of [-1, 1]) { lit(s * 5.5, 6.1, F, 1.15, 2.3); niche(s * 5.5, 1.5, F, 1.5, 3.2); }
// The doors: shut, banded and studded
cut(C.teal, arch(DW, DH), 0, 0, F - 1.5, 0.35);
box(C.ink, 0, 0, F - 1.1, 0.12, DH - 0.5, 0.1);
for (const y of [1, 2.9, 5]) { box(C.ink, 0, y, F - 1.12, DW - 0.1, 0.34, 0.14); for (let i = 0; i < 8; i++) { const x = -2.7 + i * 0.772; if (Math.abs(x) > 1.2 || y !== 2.9) add(new T.SphereGeometry(0.17, 12, 8), C.sun, x, y + 0.17, F - 1.02); } }
// The lock
{ const g = new T.Group(); g.position.set(0, 2.05, F - 0.72); scene.add(g);
  const t = add(new T.TorusGeometry(0.62, 0.17, 12, 40, Math.PI), C.cream, 0, 2.1, 0, g); t.castShadow = true; for (const x of [-0.62, 0.62]) cyl(C.cream, x, 1.6, 0, 0.17, 0.17, 0.5, 12, g);
  const b = new T.Shape(), w = 1.05, h = 1.75, r = 0.28; b.moveTo(-w + r, 0); b.lineTo(w - r, 0); b.quadraticCurveTo(w, 0, w, r); b.lineTo(w, h - r); b.quadraticCurveTo(w, h, w - r, h); b.lineTo(-w + r, h); b.quadraticCurveTo(-w, h, -w, h - r); b.lineTo(-w, r); b.quadraticCurveTo(-w, 0, -w + r, 0); cut(mat(C.sun, 0.12), b, 0, 0, -0.35, 0.7, g);
  add(new T.CircleGeometry(0.24, 24), flat(C.ink), 0, 1.06, 0.37, g); const k = new T.Shape(); k.moveTo(-0.1, 0.95); k.lineTo(0.1, 0.95); k.lineTo(0.17, 0.4); k.lineTo(-0.17, 0.4); add(new T.ShapeGeometry(k), flat(C.ink), 0, 0, 0.37, g); }

// ── Walls and towers
const wall = (x0, x1, n) => { const w = x1 - x0, x = (x0 + x1) / 2; box(C.brick2, x, 0, -0.2, w, 6.9, 2.2); box(C.cream, x, 6.2, 0.95, w, 0.28, 0.2); merlons(x, 6.9, 0.6, w, n, 1.2); };
wall(-11, -7, 4); wall(7, 11, 4); wall(13, 34, 20);
for (let x = 16.6; x < 33; x += 4.1) niche(x, 1.9, 0.9, 1.3, 2.7);
const tower = (x, z, r, h, flag) => {
  cyl(C.brick, x, 0, z, r * 1.12, r, h, 20); cyl(C.cream, x, h * 0.62, z, r * 1.075, r * 1.07, 0.28, 20); cyl(C.cream, x, h, z, r * 1.2, r * 1.2, 0.4, 20);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, o = cut(C.brick2, merlon(0.95, 1.1), 0, 0, 0, 0.3); o.position.set(x + Math.sin(a) * r * 1.06, h + 0.4, z + Math.cos(a) * r * 1.06); o.rotation.y = a; }
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * Math.PI * 2; cyl(C.cream, x + Math.sin(a) * r * 0.66, h + 0.4, z + Math.cos(a) * r * 0.66, 0.13, 0.13, 2.5, 8); }
  cyl(C.cream, x, h + 2.9, z, r * 0.98, r * 0.92, 0.3, 24);
  const pts = []; for (let i = 0; i <= 18; i++) { const t = i / 18, a = t * Math.PI * 0.5; pts.push(new T.Vector2(Math.max(0.02, Math.cos(a) * r * 0.82 * (1 + 0.16 * Math.sin(t * Math.PI))), Math.sin(a) * r * 0.86 + t * t * 0.45)); }
  add(new T.LatheGeometry(pts, 20), C.sun, x, h + 3.2, z); const top = h + 3.2 + r * 0.86 + 0.4; cyl(C.ink, x, top, z, 0.06, 0.06, 2.5, 6);
  const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(2, 0.6); f.lineTo(0, 1.2); cut(flag, f, x, top + 1.25, z, 0.06);
};
tower(-12.2, 0.4, 2.5, 9.4, C.rose); tower(12.2, 0.4, 2.5, 9.4, C.teal); if (!small) tower(35, 0, 2.5, 8.6, C.orange);
for (const x of [-12.2, 12.2]) lit(x, 6.6, 3.06, 0.8, 1.7);

// ── The sign: a board like the one on the Planorah shop
{ const bw = 13, bh = 3.5, y = GH + 2.5, z = F - 1.2; for (const x of [-4.4, 4.4]) box(C.ink, x, GH + 0.5, z - 0.1, 0.35, 2.4, 0.35);
  const s = new T.Shape(), w = bw / 2, r = 0.35; s.moveTo(-w + r, 0); s.lineTo(w - r, 0); s.quadraticCurveTo(w, 0, w, r); s.lineTo(w, bh - r); s.quadraticCurveTo(w, bh, w - r, bh); s.lineTo(-w + r, bh); s.quadraticCurveTo(-w, bh, -w, bh - r); s.lineTo(-w, r); s.quadraticCurveTo(-w, 0, -w + r, 0); cut(C.ink, s, 0, y, z, 0.5);
  const f = new FontFace("Anek", "url(/anek.woff2)", { weight: "100 800", stretch: "75% 125%" }); await f.load(); document.fonts.add(f);
  const c = document.createElement("canvas"); c.width = 2600; c.height = 700; const g = c.getContext("2d"); g.font = "800 560px Anek"; g.fontStretch = "normal"; g.letterSpacing = "14px"; g.fillStyle = "#fff6ea"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const m = g.measureText("SECURITY"); const k = Math.min(1, 2380 / m.width); g.translate(1307, 350 + (m.actualBoundingBoxAscent * k) / 2); g.scale(k, 1); g.fillText("SECURITY", 0, 0);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; add(new T.PlaneGeometry(bw, bh), new T.MeshBasicMaterial({ map: t, transparent: true }), 0, y + bh / 2, z + 0.52); }

// ── Lamps, trees
const lamp = (x, z, d) => { cyl(C.ink, x, 0, z, 0.1, 0.1, 5.2, 8); box(C.ink, x + d * 0.5, 5.1, z, 1.2, 0.13, 0.13); cyl(C.ink, x + d * 0.95, 4.85, z, 0.5, 0.14, 0.34, 12); add(new T.SphereGeometry(0.27, 14, 10), mat("#ffd36b", 0.8), x + d * 0.95, 4.8, z); };
lamp(-6.2, 5.2, 1); lamp(6.2, 5.2, -1); if (!small) { lamp(-25, 5.6, 1); lamp(24, 5.6, 1); }
const ball = (x, z, k, c = C.leaf) => { cyl("#7c4a2d", x, 0, z, 0.16 * k, 0.13 * k, 1.6 * k, 7); const o = add(new T.IcosahedronGeometry(1.3 * k, 1), c, x, 2.6 * k, z); o.scale.y = 1.15; };
const pine = (x, z, k, c = C.leaf) => { cyl("#7c4a2d", x, 0, z, 0.15 * k, 0.15 * k, 0.8 * k, 7); for (let i = 0; i < 3; i++) cyl(c, x, (0.7 + i * 1.1) * k, z, (1.35 - i * 0.32) * k, 0.02, 1.9 * k, 9); };
ball(-8.8, 4.2, 0.95); ball(9, 4.2, 0.95); ball(-16.4, 2.4, 1.3, C.leaf2); pine(-19, -1.5, 1.35); pine(16, 4, 0.9, C.leaf2); ball(19, 4.2, 1.05); ball(28.5, 4, 1.2, C.leaf2);
pine(-34, -9, 1.2, C.leaf2); pine(-37, -12, 1.5); ball(-42, -8, 1.2); pine(-30.5, -14, 1.1);

// ── Birds
const bird = (x, y, z, k, a) => { const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(k); g.rotation.z = a; scene.add(g); for (const [p, c] of [[[[0, 0], [-0.5, 1], [0.55, 0.05]], "#fffaf2"], [[[-0.1, 0], [-1.1, 0.75], [0.4, 0.05]], "#bcd4cd"], [[[-0.8, 0.02], [0.9, 0.12], [0, -0.16]], "#fffaf2"]]) { const q = new T.Shape(); p.forEach(([u, v], i) => (i ? q.lineTo(u, v) : q.moveTo(u, v))); add(new T.ShapeGeometry(q), flat(c), 0, 0, 0, g); } };
bird(-28.5, 19.4, -6, 0.95, 0.12); bird(-26, 20.9, -6, 0.75, 0.2); bird(-31.5, 21, -6, 0.65, 0.05);

// ── The bicycle, on its way in
const r = makeRider(); r.pose(1.2, 14, 0.4, 0.5); r.group.position.set(small ? -9.5 : -19.5, 0.04, 11.6); r.group.traverse((o) => { o.castShadow = true; }); scene.add(r.group);

// ── Light: low evening sun from the left
scene.add(new T.HemisphereLight("#e2f4ee", "#a8957c", 1.75));
const sun = new T.DirectionalLight("#ffe2b8", 2.7); sun.position.set(-26, 30, 38); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 3; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 40, bottom: -40, near: 1, far: 140 }); scene.add(sun);

const cam = new T.PerspectiveCamera(small ? 25 : 21.5, W / H, 1, 300);
if (small) { cam.position.set(-6, 6.4, 66); cam.lookAt(-0.6, 9.8, 0); } else { cam.position.set(-15, 6, 66); cam.lookAt(-7.4, 9.7, 0); }
gl.render(scene, cam); document.title = "ready";
