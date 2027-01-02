"use client";

import { useEffect, useRef } from "react";

const PITCH = 26;
const FRAME_MS = 1000 / 24;

/* one network node per block of 5 x 5 dots */
const BLOCK = 5;
const DARK = { warm: "#e8733f", cool: "#3ed598", ink: "#f1eee7", base: 0.08, dot: 0.75, link: 0.34, tail: 0.8 };
/* light needs deeper colours to be seen on cream */
const LIGHT = { warm: "#d2561f", cool: "#08835b", ink: "#1e2022", base: 0.13, dot: 0.72, link: 0.36, tail: 0.65 };

const hash = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * The background of every page: a dot grid with a network of connected nodes.
 * Three pools of light drift slowly across it and signals travel along the links.
 * It is bright in the page margins and dimmed behind the content, so text stays
 * easy to read. Draws one still frame when reduced motion is on, and stops in
 * hidden tabs.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let c = DARK;

    const readColors = () => {
      c = document.documentElement.classList.contains("dark") ? DARK : LIGHT;
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      const reach = Math.max(230, Math.min(w, h) * 0.4);
      const spread = reach * reach * 0.5;
      const pools = [
        { x: w * (0.06 + 0.1 * Math.sin(t / 9)), y: h * (0.5 + 0.42 * Math.sin(t / 13)), c: c.warm },
        { x: w * (0.95 + 0.08 * Math.sin(t / 11 + 2)), y: h * (0.45 + 0.42 * Math.cos(t / 15)), c: c.cool },
        { x: w * (0.5 + 0.48 * Math.sin(t / 21 + 1)), y: h * (0.96 + 0.08 * Math.sin(t / 8)), c: c.warm },
      ];
      /* where the 1240px content column starts */
      const content = Math.max(0, (w - 1240) / 2) + 48;
      const quiet = w < 768 ? 0.3 : 0.2;
      const edgeAt = (x: number) => Math.max(quiet, Math.min(1, (content - 10 - Math.min(x, w - x)) / 80));
      const lightAt = (x: number, y: number) => {
        let best = 0;
        let color = c.ink;
        for (const p of pools) {
          const g = Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / spread);
          if (g > best) {
            best = g;
            color = p.c;
          }
        }
        return { lit: best * edgeAt(x), color };
      };

      for (let x = PITCH / 2; x < w; x += PITCH) {
        for (let y = PITCH / 2; y < h; y += PITCH) {
          const { lit: l, color } = lightAt(x, y);
          /* each dot breathes at its own pace */
          const lit = l * (0.72 + 0.28 * Math.sin(t * 0.9 + x * 0.37 + y * 0.71));
          const r = 0.8 + lit * 1.1;
          ctx.globalAlpha = lit > 0.04 ? c.base + lit * c.dot : c.base;
          ctx.fillStyle = lit > 0.04 ? color : c.ink;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
      }

      /* the network: every node links to the next one across and below */
      const size = PITCH * BLOCK;
      const node = (i: number, j: number) => ({
        x: (i * BLOCK + Math.floor(hash(i, j) * BLOCK) + 0.5) * PITCH,
        y: (j * BLOCK + Math.floor(hash(j + 9, i) * BLOCK) + 0.5) * PITCH,
      });
      ctx.lineWidth = 1;
      for (let i = -1; i * size < w; i++) {
        for (let j = -1; j * size < h; j++) {
          const a = node(i, j);
          const from = lightAt(a.x, a.y);
          ctx.globalAlpha = Math.min(1, 0.1 + from.lit);
          ctx.fillStyle = from.color;
          ctx.beginPath();
          ctx.arc(a.x, a.y, 1.6 + from.lit * 1.6, 0, 7);
          ctx.fill();
          for (const [k, b] of [node(i + 1, j), node(i, j + 1)].entries()) {
            const mid = lightAt((a.x + b.x) / 2, (a.y + b.y) / 2);
            ctx.globalAlpha = 0.025 + mid.lit * c.link;
            ctx.strokeStyle = mid.color;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            /* now and then a signal crosses the link */
            const seed = hash(i + k * 31, j + 5);
            const p = ((t / 9 + seed * 7) % 3) * 1.15 - 0.1;
            if (p > 1.1 || mid.lit < 0.06) continue;
            for (let s = 0; s < 9; s++) {
              const q = p - s * 0.022;
              if (q < 0 || q > 1) continue;
              ctx.globalAlpha = (1 - s / 9) ** 2 * c.tail * Math.min(1, mid.lit * 1.6);
              ctx.fillStyle = mid.color;
              ctx.fillRect(a.x + (b.x - a.x) * q - 1.2, a.y + (b.y - a.y) * q - 1.2, 2.4, 2.4);
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (ms: number) => {
      raf = requestAnimationFrame(loop);
      if (ms - last < FRAME_MS) return;
      last = ms;
      draw(ms);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (still.matches) draw(4000);
      else if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min((window.devicePixelRatio || 1) * (canvas.currentCSSZoom || 1), 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    };

    readColors();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const mo = new MutationObserver(() => {
      readColors();
      if (still.matches) draw(4000);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 size-full print:hidden" />;
}
