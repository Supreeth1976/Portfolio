"use client";

import { useEffect, useRef, type RefObject } from "react";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// Layered, domain-warped directional waves with a satin sheen on the crests.
// Scroll (s) bends the waves and moves the palette from bronze to sapphire.
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;uniform float sgn;
uniform vec3 base;uniform vec3 bodyA;uniform vec3 bodyB;uniform vec3 crestA;uniform vec3 crestB;
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  float time=t*.09;float d=s*4.;
  vec2 w=uv;
  w.x+=sin(uv.y*2.3+time*.22+d)*.34;
  w.y+=cos(uv.x*2.1-time*.17-d*.8)*.32;
  w.x+=sin(uv.y*1.1-time*.11-d*1.4)*.22;
  w.y+=cos(uv.x*1.3+time*.19+d*1.1)*.24;
  w+=m*vec2(.06,.045);
  float a=sin(dot(w,vec2(.852,.523))*2.3+time);
  float b=cos(dot(w,vec2(.732,-.682))*3.1-time*1.35+a*.45);
  float c=sin(dot(w,vec2(.315,.949))*4.2+time*1.7+b*.5);
  float f=a*.5+b*.33+c*.17;
  float sheen=pow(max(0.,1.-abs(f-.1)),2.6);
  float spec=pow(max(0.,1.-abs(f-.16)),9.);
  float k=smoothstep(0.,1.,s);
  vec3 col=base+sgn*(mix(bodyA,bodyB,k)*smoothstep(-.5,.8,f)+mix(crestA,crestB,k)*(sheen*.5+spec*.9)*1.35);
  col=mix(base,col,clamp(1.-dot(uv,uv)*.14,0.,1.));
  gl_FragColor=vec4(col,1.);
}`;

type Palette = { sgn: number; base: number[]; bodyA: number[]; bodyB: number[]; crestA: number[]; crestB: number[] };
const DARK: Palette = {
  sgn: 1,
  base: [0.027, 0.024, 0.02],
  bodyA: [0.08, 0.04, 0.016],
  bodyB: [0.014, 0.032, 0.065],
  crestA: [0.46, 0.3, 0.17],
  crestB: [0.17, 0.33, 0.54],
};
// On paper the waves are drawn as ink: the shader subtracts colour instead of adding light.
const LIGHT: Palette = {
  sgn: -1,
  base: [0.949, 0.933, 0.902],
  bodyA: [0.012, 0.026, 0.045],
  bodyB: [0.045, 0.03, 0.01],
  crestA: [0.11, 0.18, 0.25],
  crestB: [0.24, 0.16, 0.05],
};

export function WaveField({ progress, className = "" }: { progress: RefObject<number>; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    const U = { r: u("r"), t: u("t"), m: u("m"), s: u("s"), sgn: u("sgn"), base: u("base"), bodyA: u("bodyA"), bodyB: u("bodyB"), crestA: u("crestA"), crestB: u("crestB") };

    const applyPalette = () => {
      const p = document.documentElement.dataset.theme === "light" ? LIGHT : DARK;
      gl.uniform1f(U.sgn, p.sgn);
      gl.uniform3fv(U.base, p.base);
      gl.uniform3fv(U.bodyA, p.bodyA);
      gl.uniform3fv(U.bodyB, p.bodyB);
      gl.uniform3fv(U.crestA, p.crestA);
      gl.uniform3fv(U.crestB, p.crestB);
    };
    applyPalette();
    const mo = new MutationObserver(() => {
      applyPalette();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    let mx = 0, my = 0, tx = 0, ty = 0, s = 0, raf = 0, vis = true;
    const t0 = performance.now();
    const size = () => {
      const d = Math.min(devicePixelRatio, 1.5);
      cv.width = Math.max(1, (cv.clientWidth * d) | 0);
      cv.height = Math.max(1, (cv.clientHeight * d) | 0);
      gl.viewport(0, 0, cv.width, cv.height);
    };
    function draw() {
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      s += ((progress.current ?? 0) - s) * 0.05;
      gl!.uniform2f(U.r, cv!.width, cv!.height);
      gl!.uniform1f(U.t, reduce ? 12 : ((performance.now() - t0) / 1000) % 3000);
      gl!.uniform2f(U.m, mx, my);
      gl!.uniform1f(U.s, s);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }
    const loop = () => {
      draw();
      if (vis && !reduce) raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => {
      size();
      draw();
    });
    ro.observe(cv);
    size();
    const io = new IntersectionObserver((es) => {
      vis = es[0].isIntersecting;
      cancelAnimationFrame(raf);
      if (vis) loop();
    });
    io.observe(cv);
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = -((e.clientY / innerHeight) * 2 - 1);
    };
    addEventListener("pointermove", onMove, { passive: true });
    // Reduced motion: no ambient drift, but the palette still follows scrolling.
    const onScroll = () => {
      if (!reduce) return;
      s = progress.current ?? 0;
      draw();
    };
    addEventListener("scroll", onScroll, { passive: true });
    loop();
    cv.style.opacity = "1";

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden className={`h-full w-full opacity-0 transition-opacity duration-[1.6s] ${className}`} />;
}
