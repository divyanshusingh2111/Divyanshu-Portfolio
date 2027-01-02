"use client";

import { useEffect, useRef } from "react";

const PITCH = 26;
const FRAME_MS = 1000 / 24;

/**
 * Slow light moving through a dot grid, fixed behind the homepage.
 * Three pools of light drift around the edges, and two signals travel along the
 * grid lines. Light is dimmed towards the middle so it never competes with text.
 * Draws one still frame when reduced motion is on, and stops in hidden tabs.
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
    let colors = { terra: "#e8733f", leaf: "#3ed598", ink: "#f1eee7", dark: true };

    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      const v = (n: string) => css.getPropertyValue(n).trim();
      colors = { terra: v("--terra"), leaf: v("--leaf"), ink: v("--ink"), dark: document.documentElement.classList.contains("dark") };
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      const reach = Math.max(230, Math.min(w, h) * 0.38);
      const pools = [
        { x: w * (0.06 + 0.1 * Math.sin(t / 9)), y: h * (0.5 + 0.42 * Math.sin(t / 13)), c: colors.terra },
        { x: w * (0.95 + 0.08 * Math.sin(t / 11 + 2)), y: h * (0.45 + 0.42 * Math.cos(t / 15)), c: colors.leaf },
        { x: w * (0.5 + 0.48 * Math.sin(t / 21 + 1)), y: h * (0.96 + 0.08 * Math.sin(t / 8)), c: colors.terra },
      ];
      const peak = colors.dark ? 0.75 : 0.6;
      /* full light in the page margins, dimmed behind the content */
      const gutter = Math.max(0, w * 0.1 - 70);
      for (let x = PITCH / 2; x < w; x += PITCH) {
        const inside = Math.min(x, w - x) - gutter;
        const edge = Math.max(0.22, Math.min(1, 1 - inside / 110));
        for (let y = PITCH / 2; y < h; y += PITCH) {
          let best = 0;
          let c = colors.ink;
          for (const p of pools) {
            const d2 = (x - p.x) ** 2 + (y - p.y) ** 2;
            const g = Math.exp(-d2 / (reach * reach * 0.5));
            if (g > best) {
              best = g;
              c = p.c;
            }
          }
          /* each dot breathes at its own pace */
          const breathe = 0.72 + 0.28 * Math.sin(t * 0.9 + x * 0.37 + y * 0.71);
          const lit = best * breathe * edge;
          const r = 0.8 + lit * 1.1;
          ctx.globalAlpha = lit > 0.04 ? 0.07 + lit * peak : 0.07;
          ctx.fillStyle = lit > 0.04 ? c : colors.ink;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
      }
      /* signals: a bright dot with a fading tail, one down the left and one up the right */
      const cols = Math.floor(w / PITCH);
      for (const [k, side] of [0, 1].entries()) {
        const cycle = 16 + k * 5;
        const run = Math.floor(t / cycle + k * 0.5);
        const p = (t / cycle + k * 0.5) % 1;
        const offset = 1 + ((run * 7 + k * 3) % Math.max(2, Math.floor(cols * 0.1)));
        const x = ((side ? cols - 1 - offset : offset) + 0.5) * PITCH;
        const head = (side ? 1 - p : p) * (h + 400) - 200;
        for (let i = 0; i < 26; i++) {
          const y = head + (side ? 1 : -1) * i * 6;
          ctx.globalAlpha = (1 - i / 26) ** 2 * (colors.dark ? 0.8 : 0.6);
          ctx.fillStyle = side ? colors.leaf : colors.terra;
          ctx.fillRect(x - 0.75, y, 1.5, 6);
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 size-full print:hidden" />;
}
