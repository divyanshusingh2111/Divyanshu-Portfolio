"use client";

import { useEffect, type RefObject } from "react";
import { type MotionValue, useMotionValue } from "framer-motion";

/**
 * 0 → 1 as an element scrolls through the window.
 *
 * `start` is how far down the window (0 = top, 1 = bottom) the element's top
 * is when progress begins, `end` is where its bottom is when it finishes.
 * Reads on-screen positions instead of framer's useScroll({ target }), which
 * measures wrongly once the page is scaled for large screens (globals.css).
 */
export function useElementScroll(
  ref: RefObject<HTMLElement | null>,
  start: number,
  end: number
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const distance = rect.height + (start - end) * vh;
      const value = distance > 0 ? (start * vh - rect.top) / distance : 0;
      progress.set(Math.min(1, Math.max(0, value)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, [ref, start, end, progress]);

  return progress;
}
