/** The print sheet: every standing letter and shop sign, drawn once on a canvas in the site's own typeface. */
import { CanvasTexture, SRGBColorSpace } from 'three';

export const WORDS = { web: 'WEBSITES', software: 'SOFTWARE', automation: 'AUTOMATION', cloud: 'CLOUD', security: 'SECURITY', ai: 'AI', growth: 'MARKETING', consulting: 'CONSULTING' } as const;
const GLYPHS = [...new Set(Object.values(WORDS).join(''))];

// [text, board, ink]. Gurmukhi: chai (tea) and Ludhiana.
export const SIGNS: Record<string, [string, string, string]> = {
  sweets: ['SWEETS', '#e2507f', '#fffdf8'], chai: ['ਚਾਹ', '#173a38', '#ffb81c'], open: ['OPEN', '#ffb81c', '#173a38'], cycles: ['CYCLES', '#0e7370', '#fffdf8'],
  hosiery: ['HOSIERY', '#fffdf8', '#d9480f'], pco: ['STD ISD PCO', '#ffb81c', '#173a38'], mela: ['MELA TONIGHT', '#e2507f', '#fffdf8'], planorah: ['PLANORAH', '#173a38', '#fffdf8'],
  ludhiana: ['ਲੁਧਿਆਣਾ', '#0e7370', '#fffdf8'], books: ['BOOKS', '#7a2f63', '#ffd3dc'], tailor: ['TAILOR', '#ff6a13', '#173a38'], medical: ['MEDICAL', '#fffdf8', '#0e7370'],
  cloth: ['CLOTH HOUSE', '#d9480f', '#fffdf8'], radio: ['RADIO', '#ffb81c', '#7a2f63'], tools: ['TOOLS', '#173a38', '#9adbd6'], juice: ['JUICE', '#5fb35f', '#173a38'],
  app: ['NEW APP?', '#ffb81c', '#173a38'], ads: ['MORE ADS?', '#e2507f', '#fffdf8'], erp: ['BIG ERP?', '#0e7370', '#fffdf8'], rebuild: ['REBUILD?', '#ff6a13', '#173a38'],
  aiq: ['AI FOR ALL?', '#7a2f63', '#fffdf8'], first: ['START HERE', '#fffdf8', '#d9480f'], hello: ['HELLO?', '#fffdf8', '#173a38'], yes: ['YES, OPEN TILL 10', '#fffdf8', '#0e7370'],
  bills: ['BILLS', '#fffdf8', '#173a38'], orders: ['ORDERS', '#fffdf8', '#d9480f'],
};

export function printSheet(family: string) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 2048;
  const x = cv.getContext('2d')!, uv: Record<string, number[]> = {}, wide: Record<string, number> = {};
  x.textBaseline = 'alphabetic'; x.fillStyle = '#fff';
  x.font = `800 300px ${family}`;
  GLYPHS.forEach((g, i) => {
    const cx = (i % 8) * 256, cy = Math.floor(i / 8) * 256, w = Math.min(240, x.measureText(g).width);
    x.fillText(g, cx + 8, cy + 232, 240);
    wide[g] = w / 224; uv[g] = [(cx + 8) / 2048, 1 - (cy + 234) / 2048, (cx + 8 + w) / 2048, 1 - (cy + 10) / 2048];
  });
  Object.entries(SIGNS).forEach(([k, [text, board, colour]], i) => {
    const cx = (i % 4) * 512, cy = 776 + Math.floor(i / 4) * 160;
    x.fillStyle = board; x.beginPath(); x.roundRect(cx + 4, cy + 4, 504, 148, 14); x.fill();
    x.fillStyle = colour; x.textAlign = 'center'; x.textBaseline = 'middle';
    let size = 120; do { size -= 4; x.font = `800 ${size}px ${family}`; } while (x.measureText(text).width > 456);
    x.fillText(text, cx + 256, cy + 78 + size * 0.06);
    uv['sign:' + k] = [(cx + 4) / 2048, 1 - (cy + 152) / 2048, (cx + 508) / 2048, 1 - (cy + 4) / 2048];
  });
  const map = new CanvasTexture(cv); map.colorSpace = SRGBColorSpace; map.anisotropy = 8;
  return { map, uv, wide };
}
export type Prints = ReturnType<typeof printSheet>;
