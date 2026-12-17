// Serves this folder with three.js, the main site's bicycle and its typeface: `node render.mjs`, then open http://localhost:4173/ (2400×1000) or /?small (820×700).
import { createServer } from "node:http"; import { readFileSync, readdirSync } from "node:fs"; import { createRequire } from "node:module"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url)), fable = join(here, "../../../fable"), ts = createRequire(join(fable, "package.json"))("typescript");
const C = /export const C = \{[\s\S]*?\};/.exec(readFileSync(join(fable, "lib/town/kit.ts"), "utf8"))[0].replace("export ", "");
const rider = ts.transpileModule(readFileSync(join(fable, "lib/town/rider.ts"), "utf8").replace(/import \{ C \}.*/, C), { compilerOptions: { target: "ES2022", module: "ESNext" } }).outputText;
const media = join(fable, "out/_next/static/media"), font = readdirSync(media).filter((f) => f.includes("-s.p.") && f.endsWith(".woff2")).sort((a, b) => readFileSync(join(media, b)).length - readFileSync(join(media, a)).length)[0];
const page = '<!doctype html><meta charset="utf-8"><style>body{margin:0;overflow:hidden}canvas{display:block}</style><script type="importmap">{"imports":{"three":"/three/three.module.js"}}</script><script type="module" src="/scene.js"></script>';
createServer((q, s) => { const p = q.url.split("?")[0]; try {
  const [type, body] = p === "/" ? ["text/html", page] : p === "/scene.js" ? ["text/javascript", readFileSync(join(here, "scene.js"))] : p === "/rider.js" ? ["text/javascript", rider] : p === "/anek.woff2" ? ["font/woff2", readFileSync(join(media, font))] : /^\/three\/[\w.]+$/.test(p) ? ["text/javascript", readFileSync(join(fable, "node_modules/three/build", p.slice(7)))] : [];
  if (!type) throw 0; s.writeHead(200, { "content-type": type }).end(body); } catch { s.writeHead(404).end(); } }).listen(4173, "127.0.0.1", () => console.log("http://localhost:4173/"));
