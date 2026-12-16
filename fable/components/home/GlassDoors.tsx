'use client';
import { useEffect, useRef } from 'react';
import { sunNow } from '@/lib/sun';

/**
 * The opening: a wall of fluted glass panels lit from behind, standing in front of the paper town.
 * Each panel turns on its upright axis (a little under the pointer, all the way as the page scrolls) and the town shows through the gaps.
 * One full-screen shader, no library. Draws only while on screen. The light follows the sun over Ludhiana (lib/sun.ts).
 * It writes --o (0 shut, 1 open) on its section, and data-open on the ride once the town can be seen.
 * Until the visitor chooses the town (html.town-on) the doors stay shut: the panels still turn, with only light behind them.
 * With motion off the light stands still and nothing follows the scroll, but the panels still answer the pointer (owner's request); without WebGL the CSS background fades instead.
 */
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 R;uniform float T,G,O,N,H;uniform vec2 M,F;uniform vec3 C1,C2;
vec3 light(vec2 p){
  vec2 k=R/min(R.x,R.y),q=p*k;
  vec3 c=mix(vec3(.012,.105,.1),vec3(.03,.24,.22),p.y);
  vec2 a=vec2(F.x+.05*sin(T*.21),F.y+.09*sin(T*.17))*k,b=vec2(F.x+.12+.05*cos(T*.13),F.y-.24+.07*cos(T*.23))*k,m=M*k;
  c+=vec3(.10,.42,.34)*exp(-dot(q-a,q-a)*3.2)*.9;
  c+=C1*exp(-dot(q-a,q-a)*7.)*.8*G+C2*exp(-dot(q-b,q-b)*13.)*.8*G+mix(C1,C2,.5)*exp(-dot(q-m,q-m)*9.)*.5*G*H;
  return c;
}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv=gl_FragCoord.xy/R;
  float X=uv.x*N,id=floor(X),mid=(id+.5)/N,l=X-id-.5;
  // how far this panel has turned: the ones by the light go first
  float go=smoothstep(0.,1.,clamp(O*1.75-abs(mid-F.x)*.95,0.,1.)),d=(mid-M.x)*R.x/R.y;
  float side=mid<M.x?1.:-1.,near=exp(-d*d*38.)*H*(1.-go);
  float th=go*1.5708+near*.62,s=sin(th)*side,c=max(cos(th),.0001);
  float w=l/(c-l*s*.75),z=1.+w*s*.75,aa=1.6*N/R.x;        // the same point on the turned panel, with perspective
  float a=th<.004?1.:smoothstep(.5+aa,.5-aa,abs(w))*step(0.,z);
  if(a<=0.||c<.012){gl_FragColor=vec4(0.);return;}
  w=clamp(w,-.5,.5);
  float x=(w+.5)*3.,f=fract(x),rib=floor(x),g=f-.5,y=.5+(uv.y-.5)*z;   // three flutes to a panel
  float sx=mid+((rib+.5+g*-3.2)/3.-.5)/N,sy=y+g*g*.05;
  vec3 col=vec3(light(vec2(sx+.004,sy)).r,light(vec2(sx,sy)).g,light(vec2(sx-.004,sy)).b);
  col*=.62+.38*pow(max(sin(f*3.14159),0.),.55);
  col+=smoothstep(.07,0.,abs(f-.27))*.22*(col.r+.04);
  float turn=sin(th);
  col*=1.-turn*.42*(.5+w*s);                                         // the side turned away is darker
  col+=vec3(.75,1.,.92)*smoothstep(.06,0.,.5-abs(w))*turn*.75;        // light caught on the cut edge
  col=mix(col/max(1.,max(col.r,max(col.g,col.b))),min(col,1.),.32);
  col+=(h(gl_FragCoord.xy+T)-.5)*.035;
  gl_FragColor=vec4(col*a,a);
}`;

const FX = 0.74, FY = 0.56;

export default function GlassDoors() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, host = cv.closest<HTMLElement>('.gl')!, ride = host.closest<HTMLElement>('.ride')!, root = document.documentElement;
    const motion = () => root.classList.contains('motion');
    const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    let pr: WebGLProgram | null = null;
    if (gl) {
      const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
      pr = gl.createProgram()!;
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
      if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
        gl.useProgram(pr);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      } else pr = null;
    }
    const at: Record<string, WebGLUniformLocation | null> = {};
    if (gl && pr) for (const n of ['R', 'T', 'G', 'O', 'N', 'H', 'M', 'F', 'C1', 'C2']) at[n] = gl.getUniformLocation(pr, n);

    let glow = 1, raf = 0, on = false, o = -1, hover = 0, over = 0, wasOpen = false, drawn = 0;
    const t0 = performance.now(), m = { x: FX, y: FY, tx: FX, ty: FY };
    const sun = () => { if (!gl || !pr) return; const s = sunNow(); gl.uniform3fv(at.C1, s.c1); gl.uniform3fv(at.C2, s.c2); gl.uniform2f(at.F, FX, FY + s.lift); glow = s.glow; };
    const size = () => {
      if (!gl || !pr) return;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(at.R, cv.width, cv.height);
      gl.uniform1f(at.N, Math.max(5, Math.round(cv.clientWidth / 84)));
    };
    const draw = (now: number) => {
      raf = 0;
      const live = motion(), t = live ? (now - t0) / 1000 : 4, r = host.getBoundingClientRect();
      const town = root.classList.contains('town-on'), want = live && town ? Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))) : 0;
      o = o < 0 || !live || Math.abs(want - o) < 0.0005 ? want : o + (want - o) * 0.16;
      host.style.setProperty('--o', o.toFixed(4));
      ride.toggleAttribute('data-open', town && (!live || o > 0.88));
      host.toggleAttribute('data-away', o > 0.4);
      ride.toggleAttribute('data-shut', live && o < 0.002 && hover < 0.01 && !over); // Town.tsx rests while nothing of it shows
      m.x += (m.tx - m.x) * 0.09; m.y += (m.ty - m.y) * 0.09; hover += (over - hover) * 0.07; if (!over && hover < 0.01) hover = 0;
      const open = o >= 0.78, rest = live && !over && hover < 0.01 && o === want && t > 2;
      if (rest && now - drawn < 48) { if (on) raf = requestAnimationFrame(draw); return; } // only the slow drift of the light: 20 pictures a second is enough
      drawn = now;
      if (gl && pr && !(open && wasOpen)) { // fully open: the last picture is empty, nothing more to draw
        gl.uniform1f(at.T, t + 20); gl.uniform1f(at.G, glow * (live ? 1 - Math.pow(1 - Math.min(1, t / 1.8), 3) : 1));
        gl.uniform1f(at.O, Math.min(1, o / 0.78)); gl.uniform1f(at.H, hover); gl.uniform2f(at.M, m.x, m.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3); host.classList.add('is-glass');
      }
      wasOpen = open;
      if (on && (live || over || hover)) raf = requestAnimationFrame(draw);
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const ro = new ResizeObserver(() => { size(); start(); }); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; start(); }); io.observe(host);
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); m.tx = (e.clientX - r.left) / r.width; m.ty = 1 - (e.clientY - r.top) / r.height; over = 1; start(); };
    const leave = () => { over = 0; };
    host.addEventListener('pointermove', move, { passive: true }); host.addEventListener('pointerdown', move, { passive: true });
    for (const n of ['pointerleave', 'pointercancel'] as const) host.addEventListener(n, leave);
    addEventListener('motionchange', start);
    const tick = setInterval(() => { sun(); start(); }, 60_000);
    sun(); size(); start();
    return () => {
      cancelAnimationFrame(raf); raf = 0; clearInterval(tick); ro.disconnect(); io.disconnect(); removeEventListener('motionchange', start);
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerdown', move);
      for (const n of ['pointerleave', 'pointercancel'] as const) host.removeEventListener(n, leave);
    };
  }, []);

  return <canvas ref={ref} className="gl-cv" aria-hidden="true" />;
}
