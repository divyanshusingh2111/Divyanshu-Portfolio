"use client";

import { useEffect, useRef } from "react";

const COUNT = 520;
/* points spread evenly over a sphere */
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - ((i + 0.5) / COUNT) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
});

/** The agent: a dotted globe, in the style of the portrait, that turns slowly under a moving light.
 *  Change `pulse` to send one wave of light through it. */
export function AgentCore({ pulse, className }: { pulse: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pulseAt = useRef(-10);

  useEffect(() => {
    if (pulse > 0) pulseAt.current = performance.now() / 1000;
  }, [pulse]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    let raf = 0;
    let last = 0;
    const draw = (ms: number) => {
      const t = ms / 1000;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      if (canvas.width !== Math.round(size * dpr)) canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const ink = css.getPropertyValue("--ink").trim();
      const terra = css.getPropertyValue("--terra").trim();
      const R = size * 0.4;
      const turn = t * 0.16;
      const light = [Math.cos(t * 0.35), -0.55, Math.sin(t * 0.35) * 0.5 + 0.6];
      const wave = (t - pulseAt.current) * 1.5 - 1.2;
      for (const [x0, y, z0] of POINTS) {
        const x = x0 * Math.cos(turn) + z0 * Math.sin(turn);
        const z = z0 * Math.cos(turn) - x0 * Math.sin(turn);
        const lit = Math.max(0, x * light[0] + y * light[1] + z * light[2]);
        const ring = Math.exp(-(((x - wave) / 0.16) ** 2));
        const depth = (z + 1) / 2;
        const glow = Math.min(1, lit * lit * 0.75 + ring);
        ctx.globalAlpha = Math.min(1, 0.1 + depth * 0.4 + glow * 0.6);
        ctx.fillStyle = glow > 0.3 ? terra : ink;
        ctx.beginPath();
        ctx.arc(size / 2 + x * R, size / 2 + y * R, 0.6 + depth * 0.8 + glow * 0.9, 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const loop = (ms: number) => {
      raf = requestAnimationFrame(loop);
      if (ms - last < 33) return;
      last = ms;
      draw(ms);
    };
    if (still) {
      draw(2000);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
