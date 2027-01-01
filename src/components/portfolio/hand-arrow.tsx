"use client";

import { motion } from "framer-motion";

/**
 * Hand-drawn arrow in the current text colour. The curve draws first, then the
 * head, which must be given in line with the end of the curve.
 */
export function HandArrow({
  shaft,
  head,
  width,
  height,
  delay,
  className,
}: {
  shaft: string;
  head: string;
  width: number;
  height: number;
  delay: number;
  className?: string;
}) {
  const line = {
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  const draw = (at: number, duration: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
    transition: { pathLength: { delay: at, duration, ease: "easeInOut" as const }, opacity: { delay: at, duration: 0.01 } },
  });
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true" className={className}>
      <motion.path d={shaft} {...line} {...draw(delay, 0.7)} />
      <motion.path d={head} {...line} {...draw(delay + 0.65, 0.25)} />
    </svg>
  );
}
