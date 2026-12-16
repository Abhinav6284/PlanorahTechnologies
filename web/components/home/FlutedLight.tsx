'use client';
import { useEffect, useRef } from 'react';
import { sunNow } from '@/lib/sun';

/**
 * Orange light behind fluted glass, from the Planorah visiting card. One full-screen fragment shader, no library.
 * The light drifts on its own, leans towards the pointer and brightens as the section scrolls away.
 * Its colour and height follow the real sun over Ludhiana (lib/sun.ts), checked once a minute.
 * Runs only while on screen; draws one still frame when motion is off; the CSS behind the canvas is the fallback.
 */
const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `precision mediump float;
uniform vec2 R;uniform float T,G,S,N;uniform vec2 M,F;uniform vec3 C1,C2;
vec3 light(vec2 p){
  vec2 k=R/min(R.x,R.y); vec2 q=p*k; // light sized to the shorter side, so a tall phone section is not flooded
  vec3 c=mix(vec3(.012,.105,.1),vec3(.025,.2,.19),p.y);
  vec2 a=vec2(F.x+.05*sin(T*.21),F.y+.09*sin(T*.17)+S*.35)*k;
  vec2 b=vec2(F.x+.12+.05*cos(T*.13),F.y-.24+.07*cos(T*.23)+S*.2)*k;
  vec2 m=M*k;
  c+=C1*exp(-dot(q-a,q-a)*5.5)*1.15*G;
  c+=C2*exp(-dot(q-b,q-b)*13.)*.9*G;
  c+=mix(C1,C2,.5)*exp(-dot(q-m,q-m)*9.)*.6*G;
  return c;
}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv=gl_FragCoord.xy/R;
  float x=uv.x*N,f=fract(x),cell=floor(x),l=f-.5;
  float sx=(cell+.5+l*-3.2)/N, sy=uv.y+l*l*.05;
  vec3 c=vec3(light(vec2(sx+.004,sy)).r,light(vec2(sx,sy)).g,light(vec2(sx-.004,sy)).b);
  c*=.62+.38*pow(sin(f*3.14159),.55);
  c+=smoothstep(.07,0.,abs(f-.27))*.22*(c.r+.04);
  c=mix(c/max(1.,max(c.r,max(c.g,c.b))),min(c,1.),.32); // mostly keep the hue where the light is strongest, so orange does not clip to yellow
  c+=(h(gl_FragCoord.xy+T)-.5)*.035;
  gl_FragColor=vec4(c,1.);
}`;

/** fx, fy: where the light rests, 0 to 1 across and up the section. */
export default function FlutedLight({ fx = 0.74, fy = 0.58 }: { fx?: number; fy?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    const uR = u('R'), uT = u('T'), uG = u('G'), uS = u('S'), uN = u('N'), uM = u('M'), uF = u('F');
    let glow = 1;
    const sun = () => {
      const s = sunNow();
      gl.uniform3fv(u('C1'), s.c1); gl.uniform3fv(u('C2'), s.c2);
      gl.uniform2f(uF, fx, fy + s.lift);
      glow = s.glow;
    };
    sun();

    const motion = () => document.documentElement.classList.contains('motion');
    const host = cv.parentElement!;
    let raf = 0, on = false, t0 = performance.now();
    const mouse = { x: fx, y: fy, tx: fx, ty: fy };

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uN, Math.max(14, cv.clientWidth / 26)); // one rib about every 26 CSS px
    };
    const draw = (now: number) => {
      const live = motion();
      const t = live ? (now - t0) / 1000 : 4;
      const r = host.getBoundingClientRect();
      const s = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform1f(uT, t + 20);
      gl.uniform1f(uG, glow * (live ? 1 - Math.pow(1 - Math.min(1, t / 1.8), 3) + s * 0.35 : 1)); // the light comes up once, on load
      gl.uniform1f(uS, s);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      cv.classList.add('is-on');
      raf = live && on ? requestAnimationFrame(draw) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const ro = new ResizeObserver(() => { size(); start(); });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) start(); });
    io.observe(host);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = cv.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    const leave = () => { mouse.tx = fx; mouse.ty = fy; };
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave);
    addEventListener('motionchange', start);
    const tick = setInterval(() => { sun(); start(); }, 60_000);
    size(); start();

    return () => {
      cancelAnimationFrame(raf); clearInterval(tick); ro.disconnect(); io.disconnect();
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave);
      removeEventListener('motionchange', start);
      // No loseContext() here: a remount of the same canvas (React dev mode mounts twice) would get the dead context back.
    };
  }, [fx, fy]);

  return <canvas ref={ref} className="hx-glass" aria-hidden="true" />;
}
