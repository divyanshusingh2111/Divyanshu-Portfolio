"use client";

import { useEffect, useRef, useState } from "react";
import { type MotionValue, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";

/**
 * Dotted-sketch portrait (≈12k stipple dots) drawn with WebGL.
 *
 *  - Intro: a uniform dot grid sweeps into the portrait, left to right.
 *  - Pointer: dots part around the cursor and pick up the terra accent; a
 *    click / tap sends a ripple through them.
 *  - Scroll: the sketch loosens back into the grid as the hero leaves.
 *  - Light: a soft band of light passes over the sketch every few seconds.
 *  - Theme: light and dark have their own sketch, and dots travel between them.
 *
 * Motion lives in the vertex shader, and frames are only drawn while the
 * portrait is on screen. Reduced motion gets the finished sketch without any animation;
 * browsers without WebGL get a static picture.
 */

/* World size + grid pitch the .bin files were generated with */
const W = 826;
const H = 1056;
const PITCH = 7.5;
const RADIUS = W / 2 - 14;
/** canvas bleeds past the capsule so dots can drift outside it */
const BLEED = 0.16;

const INTRO_MS = 2600;
const THEME_MS = 1300;
const RIPPLE_MS = 1400;

const VERT = `
attribute vec2 aGrid;
attribute vec4 aLight;   /* x, y, radius, tone */
attribute vec4 aDark;
uniform vec2 uView;      /* visible world size */
uniform float uScale;    /* world unit -> device px */
uniform float uIntro;
uniform float uTheme;
uniform float uScroll;
uniform vec3 uPointer;   /* x, y, strength */
uniform vec3 uRipple;    /* x, y, progress */
uniform float uLight;    /* slow band of light, along the diagonal */
uniform vec3 uInk;
uniform vec3 uTerra;
varying vec4 vColor;
varying float vSize;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float ease(float t) { t = clamp(t, 0.0, 1.0); return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }
float bump(float t) { return sin(3.14159265 * clamp(t, 0.0, 1.0)); }

void main() {
  float rnd = hash(aGrid);
  float sweep = aGrid.x / ${W}.0 * 0.75 + aGrid.y / ${H}.0 * 0.25;

  /* light sketch <-> dark sketch */
  float th = ease(uTheme * 1.6 - sweep * 0.6);
  vec2 home = mix(aLight.xy, aDark.xy, th);
  float radius = mix(aLight.z, aDark.z, th);
  float tone = th < 0.5 ? aLight.w : aDark.w;

  /* grid -> sketch, staggered by the sweep */
  float raw = uIntro * 1.9 - sweep * 0.8 - rnd * 0.1;
  float p = ease(raw);

  /* sketch -> grid while the hero scrolls away */
  float out1 = ease(uScroll * 1.9 - 0.25 - (1.0 - aGrid.y / ${H}.0) * 0.35 - rnd * 0.15);
  float formed = p * (1.0 - out1);

  vec2 pos = mix(aGrid, home, formed);
  float flight = bump(raw);
  float angle = rnd * 6.2831853 + aGrid.y * 0.012;
  pos += vec2(cos(angle), sin(angle) - 0.6) * flight * (14.0 + 34.0 * rnd);
  pos += vec2((rnd - 0.5) * 70.0, -70.0 * rnd) * out1;

  /* pointer parts the dots */
  vec2 d = pos - uPointer.xy;
  float dist = length(d) + 0.001;
  float near = exp(-dist * dist / (2.0 * 50.0 * 50.0)) * uPointer.z;
  pos += d / dist * near * 22.0;

  /* ripple ring */
  vec2 rd = pos - uRipple.xy;
  float rl = length(rd) + 0.001;
  float ring = exp(-pow((rl - uRipple.z * 1100.0) / 60.0, 2.0)) * (1.0 - uRipple.z) * step(0.001, uRipple.z);
  pos += rd / rl * ring * 26.0;

  /* slow light passing over the sketch */
  float glow = exp(-pow((pos.x + pos.y * 0.55 - uLight) / 120.0, 2.0)) * formed;

  float r = mix(1.05, radius, formed) * (1.0 + glow * 0.3 + flight * 0.35 + near * 0.35 + ring * 0.5);
  vSize = max(r * 2.0 * uScale, 1.0) + 1.5;
  gl_PointSize = vSize;
  vec2 clip = pos - vec2(${W}.0, ${H}.0) * 0.5;
  gl_Position = vec4(clip.x / (uView.x * 0.5), -clip.y / (uView.y * 0.5), 0.0, 1.0);

  vec4 ink = vec4(uInk, 1.0);
  vec4 terra = vec4(uTerra, 1.0);
  vec4 drawn = tone < 0.5 ? ink : (tone < 1.5 ? terra : vec4(uTerra, 0.62));
  vec4 idle = vec4(uInk, 0.3);
  vec4 col = mix(idle, drawn, formed);
  vColor = mix(col, terra, clamp(flight * 0.85 + near * 1.3 + ring + glow * 0.5, 0.0, 1.0));
}`;

const FRAG = `
precision mediump float;
varying vec4 vColor;
varying float vSize;
void main() {
  float d = length(gl_PointCoord - 0.5) * vSize;
  float a = clamp(vSize * 0.5 - 0.25 - d, 0.0, 1.0) * vColor.a;
  gl_FragColor = vec4(vColor.rgb * a, a);
}`;

/** Same column-by-column grid the sketch dots were matched to. */
function buildGrid() {
  const out: number[] = [];
  for (let i = 0; (i + 0.5) * PITCH < W; i++) {
    const x = (i + 0.5) * PITCH;
    const dx = x - W / 2;
    if (Math.abs(dx) >= RADIUS) continue;
    const n = Math.floor((2 * (H / 2 - W / 2 + Math.sqrt(RADIUS * RADIUS - dx * dx))) / PITCH);
    for (let j = 0; j < n; j++) out.push(x, H / 2 + (j - (n - 1) / 2) * PITCH);
  }
  return new Float32Array(out);
}

async function loadSketch(mode: "light" | "dark", count: number) {
  const res = await fetch(`/design-assets/hero/portrait-${mode}.bin`);
  if (!res.ok) throw new Error(`hero sketch ${res.status}`);
  const view = new DataView(await res.arrayBuffer());
  if (view.byteLength !== count * 6) throw new Error("hero sketch size mismatch");
  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    out[i * 4] = (view.getUint16(i * 6, true) / 65535) * W;
    out[i * 4 + 1] = (view.getUint16(i * 6 + 2, true) / 65535) * H;
    out[i * 4 + 2] = view.getUint8(i * 6 + 4) / 50;
    out[i * 4 + 3] = view.getUint8(i * 6 + 5);
  }
  return out;
}

function cssColor(name: string, fallback: [number, number, number]): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function HeroStipple({ scroll, alt }: { scroll: MotionValue<number>; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const themeRef = useRef<(dark: boolean) => void>(() => {});
  const darkRef = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    darkRef.current = resolvedTheme === "dark";
    themeRef.current(darkRef.current);
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    const program = gl && createProgram(gl);
    if (!gl || !program) {
      setFailed(true);
      return;
    }
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const grid = buildGrid();
    const count = grid.length / 2;
    const attribute = (name: string, size: number, data: Float32Array) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      view: uniform("uView"),
      scale: uniform("uScale"),
      intro: uniform("uIntro"),
      theme: uniform("uTheme"),
      scroll: uniform("uScroll"),
      pointer: uniform("uPointer"),
      ripple: uniform("uRipple"),
      light: uniform("uLight"),
      ink: uniform("uInk"),
      terra: uniform("uTerra"),
    };

    let disposed = false;
    let ready = false;
    let visible = true;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = 0;
    let intro = reduceMotion ? 1 : 0;
    let theme = darkRef.current ? 1 : 0;
    let themeGoal = theme;
    let ripple = 0;
    const rippleAt = { x: 0, y: 0 };
    const pointer = { x: W / 2, y: H / 2, strength: 0, gx: W / 2, gy: H / 2, goal: 0 };
    const loaded = { light: false, dark: false };

    const draw = (now: number) => {
      raf = 0;
      clearTimeout(timer);
      if (disposed || !ready || !visible) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;

      if (intro < 1) intro = Math.min(1, intro + dt / INTRO_MS);
      const step = dt / THEME_MS;
      if (reduceMotion) theme = themeGoal;
      else if (theme !== themeGoal) theme = themeGoal > theme ? Math.min(themeGoal, theme + step) : Math.max(themeGoal, theme - step);
      if (ripple > 0) ripple = ripple + dt / RIPPLE_MS >= 1 ? 0 : ripple + dt / RIPPLE_MS;
      const k = 1 - Math.exp(-dt / 110);
      pointer.x += (pointer.gx - pointer.x) * k;
      pointer.y += (pointer.gy - pointer.y) * k;
      pointer.strength += (pointer.goal - pointer.strength) * (1 - Math.exp(-dt / 220));
      if (Math.abs(pointer.goal - pointer.strength) < 0.002) pointer.strength = pointer.goal;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const viewW = W * (1 + BLEED * 2);
      gl.uniform2f(u.view, viewW, (viewW * canvas.height) / canvas.width);
      gl.uniform1f(u.scale, canvas.width / viewW);
      gl.uniform1f(u.intro, intro);
      gl.uniform1f(u.theme, theme);
      gl.uniform1f(u.scroll, reduceMotion ? 0 : scroll.get());
      gl.uniform3f(u.pointer, pointer.x, pointer.y, pointer.strength);
      gl.uniform3f(u.ripple, rippleAt.x, rippleAt.y, ripple);
      const lightAt = (now / 1000) % 13;
      /* crosses the portrait in about 9 s, then rests for 4 s */
      gl.uniform1f(u.light, reduceMotion ? -2000 : -300 + lightAt * 220);
      gl.uniform3fv(u.ink, cssColor("--ink", [0.118, 0.125, 0.133]));
      gl.uniform3fv(u.terra, cssColor("--terra", [0.878, 0.416, 0.231]));
      gl.drawArrays(gl.POINTS, 0, count);

      const moving =
        intro < 1 ||
        theme !== themeGoal ||
        ripple > 0 ||
        pointer.strength !== pointer.goal ||
        Math.abs(pointer.gx - pointer.x) + Math.abs(pointer.gy - pointer.y) > 0.3;
      if (moving) raf = requestAnimationFrame(draw);
      else {
        last = 0;
        /* only the slow light is left: half the frame rate, and no frames while it rests */
        if (!reduceMotion) timer = setTimeout(invalidate, lightAt < 9 ? 28 : (13 - lightAt) * 1000);
      }
    };
    const invalidate = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(draw);
    };

    const ensure = async (mode: "light" | "dark") => {
      if (loaded[mode]) return;
      const data = await loadSketch(mode, count);
      if (disposed || loaded[mode]) return;
      loaded[mode] = true;
      attribute(mode === "light" ? "aLight" : "aDark", 4, data);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (!w || !h || (canvas.width === w && canvas.height === h)) return;
      canvas.width = w;
      canvas.height = h;
      invalidate();
    };

    const toWorld = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scale = (W * (1 + BLEED * 2)) / rect.width;
      return {
        x: (e.clientX - rect.left - rect.width / 2) * scale + W / 2,
        y: (e.clientY - rect.top - rect.height / 2) * scale + H / 2,
      };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = toWorld(e);
      const inside = p.x > -60 && p.x < W + 60 && p.y > -60 && p.y < H + 60;
      if (!inside && pointer.goal === 0) return;
      if (inside) {
        if (pointer.strength < 0.02) {
          pointer.x = p.x;
          pointer.y = p.y;
        }
        pointer.gx = p.x;
        pointer.gy = p.y;
      }
      pointer.goal = inside ? 1 : 0;
      invalidate();
    };
    const onLeave = () => {
      pointer.goal = 0;
      invalidate();
    };
    const onClick = (e: MouseEvent) => {
      const p = toWorld(e as PointerEvent);
      rippleAt.x = p.x;
      rippleAt.y = p.y;
      ripple = 0.002;
      invalidate();
    };

    themeRef.current = (dark) => {
      ensure(dark ? "dark" : "light")
        .then(() => {
          if (disposed) return;
          themeGoal = dark ? 1 : 0;
          /* before the intro has started there is nothing to travel from */
          if (!ready) theme = themeGoal;
          ready = true;
          canvas.dataset.ready = "true";
          invalidate();
        })
        .catch(() => !disposed && !ready && setFailed(true));
    };

    attribute("aGrid", 2, grid);
    resize();
    themeRef.current(darkRef.current);

    const onLost = () => setFailed(true);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) invalidate();
    });
    io.observe(canvas);
    canvas.addEventListener("webglcontextlost", onLost);
    const stopScroll = reduceMotion ? undefined : scroll.on("change", invalidate);
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      canvas.addEventListener("click", onClick);
    }

    return () => {
      disposed = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      themeRef.current = () => {};
      ro.disconnect();
      io.disconnect();
      stopScroll?.();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [reduceMotion, scroll]);

  if (failed) {
    return (
      <>
        <img src="/design-assets/hero/portrait-light.webp" alt={alt} className="absolute inset-0 size-full dark:hidden" />
        <img src="/design-assets/hero/portrait-dark.webp" alt={alt} className="absolute inset-0 hidden size-full dark:block" />
      </>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className="absolute"
      style={{
        left: `${-BLEED * 100}%`,
        top: `${-BLEED * 100}%`,
        width: `${(1 + BLEED * 2) * 100}%`,
        height: `${(1 + BLEED * 2) * 100}%`,
      }}
    />
  );
}
