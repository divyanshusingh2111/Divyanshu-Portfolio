"use client";

import { useEffect } from "react";

/**
 * One pointer listener for the whole site:
 * - [data-glow] cards get --glow-x/--glow-y, so a soft light follows the cursor
 *   (drawn in globals.css)
 * - [data-magnetic] buttons lean a few pixels towards the cursor
 * Does nothing on touch screens or when reduced motion is on.
 */
export function PointerEffects() {
  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    let last: PointerEvent | null = null;
    let magnet: HTMLElement | null = null;

    const release = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const apply = () => {
      raf = 0;
      if (!last || !ok.matches) return;
      const target = last.target instanceof Element ? last.target : null;

      const card = target?.closest<HTMLElement>("[data-glow]");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--glow-x", `${((last.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty("--glow-y", `${((last.clientY - r.top) / r.height) * 100}%`);
      }

      const next = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (next !== magnet) release();
      if (next) {
        magnet = next;
        const r = next.getBoundingClientRect();
        const dx = (last.clientX - r.left) / r.width - 0.5;
        const dy = (last.clientY - r.top) / r.height - 0.5;
        next.style.transform = `translate(${dx * 12}px, ${dy * 10}px)`;
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      cancelAnimationFrame(raf);
      release();
    };
  }, []);

  return null;
}
