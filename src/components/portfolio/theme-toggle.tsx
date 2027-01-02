"use client";

import { useRef, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { useIsDark } from "@/hooks/use-is-dark";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

/**
 * Sun/Moon theme toggle.
 * - `useIsDark` renders the dark (Moon) variant on the server and while
 *   hydrating — no hydration mismatch.
 * - Opens the new theme as a circle from the button (View Transitions).
 * - Where that isn't supported, adds a short-lived `theme-fade` class on <html> so the switch cross-fades
 *   colors instead of snapping (see globals.css).
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { setTheme } = useTheme();
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDark = useIsDark();

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = isDark ? "light" : "dark";

    // the new theme opens as a circle from the button, where browsers support it
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = e.currentTarget.getBoundingClientRect();
      root.style.setProperty("--reveal-x", `${((r.left + r.width / 2) / window.innerWidth) * 100}%`);
      root.style.setProperty("--reveal-y", `${((r.top + r.height / 2) / window.innerHeight) * 100}%`);
      root.classList.add("theme-reveal");
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
        root.classList.remove("light", "dark");
        root.classList.add(next);
      });
      transition.finished.finally(() => root.classList.remove("theme-reveal"));
      return;
    }

    // elsewhere, cross-fade the colors
    root.classList.add("theme-fade");
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(() => root.classList.remove("theme-fade"), 480);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      onKeyDown={(e) => e.stopPropagation()}
      className={`relative inline-flex size-11 items-center justify-center overflow-hidden rounded-full border border-ink/12 bg-card/70 text-ink transition-all duration-300 hover:border-terra/50 hover:text-terra hover:shadow-[0_8px_20px_-10px_rgba(224,106,59,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra ${className}`}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isDark ? (
          <motion.span
            key="sun"
            initial={{ y: 14, opacity: 0, rotate: -40 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -14, opacity: 0, rotate: 40 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="inline-flex"
          >
            <Sun className="size-[18px]" strokeWidth={2.2} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ y: 14, opacity: 0, rotate: 40 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -14, opacity: 0, rotate: -40 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="inline-flex"
          >
            <Moon className="size-[18px]" strokeWidth={2.2} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
