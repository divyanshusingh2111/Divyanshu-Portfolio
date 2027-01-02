"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useElementScroll } from "@/hooks/use-element-scroll";
import { HandArrow } from "./hand-arrow";
import { HeroStipple } from "./hero-stipple";
import { LocalTime } from "./gurugram-time";

const heroAnim = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
});

/** Headline lines rise out of a mask, one after the other. */
function MaskedLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
      <motion.span
        initial={{ y: "115%", rotate: 5 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block origin-bottom-left"
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Rings around the portrait, with a slow light on each. */
function Orbits() {
  return (
    <svg aria-hidden="true" viewBox="-60 -60 533 648" className="pointer-events-none absolute -left-[14.5%] -top-[11.4%] w-[129%] max-w-none" fill="none">
      {[22, 48].map((g, i) => (
        <g key={g} className={i ? "max-xl:hidden" : undefined}>
          <rect x={-g} y={-g} width={413 + g * 2} height={528 + g * 2} rx={206.5 + g} className={i ? "stroke-ink/8" : "stroke-ink/12"} strokeDasharray={i ? "2 9" : undefined} strokeLinecap="round" />
          <rect
            x={-g}
            y={-g}
            width={413 + g * 2}
            height={528 + g * 2}
            rx={206.5 + g}
            pathLength={1}
            strokeWidth="1.8"
            strokeLinecap="round"
            className={`light-run ${i ? "stroke-leaf" : "stroke-terra"}`}
            style={{ animationDuration: i ? "26s" : "18s", animationDirection: i ? "reverse" : undefined }}
          />
        </g>
      ))}
      <circle cx="435" cy="160" r="4" className="fill-terra" />
      <circle cx="-48" cy="330" r="3.5" className="fill-leaf max-xl:hidden" />
    </svg>
  );
}

const FOCUS_AREAS = [
  "AI and agentic experiences",
  "Enterprise SaaS software",
  "UX consultancy projects",
  "Cognitive and ethnographic research",
  "Education products",
];

/** The kinds of work Divyanshu does; a slow light moves down the list. */
function FocusCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24, y: 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: 1.9, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative z-20 -mt-9 rounded-2xl border border-border/40 bg-card/95 px-5 py-4 shadow-[0_18px_44px_-14px_rgba(30,32,34,0.28)] backdrop-blur md:absolute md:-bottom-6 md:-left-14 md:mt-0 lg:-bottom-10 lg:-left-2 xl:-bottom-6 xl:-left-20"
    >
      <p className="font-display text-[14px] font-semibold text-ink">My work and interests</p>
      <ul className="mt-2.5 space-y-2">
        {FOCUS_AREAS.map((step, i) => (
          <li key={step} className="agent-step flex items-center gap-2.5 text-[12.5px] text-ink" style={{ animationDelay: `${i * 3 - 15}s` }}>
            <span aria-hidden="true" className={`size-2 rounded-full ${i % 2 ? "bg-leaf" : "bg-terra"}`} />
            {step}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  /* Scroll-driven parallax — portrait drifts down, badge/annotation float up,
     blob sinks. Springs keep it buttery; reduced-motion gets a static hero. */
  const scrollYProgress = useElementScroll(heroRef, 0, 0);
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.6 });
  const portraitY = useTransform(progress, [0, 1], [0, 76]);
  const badgeY = useTransform(progress, [0, 1], [0, -52]);
  const annotationY = useTransform(progress, [0, 1], [0, -30]);
  const blobY = useTransform(progress, [0, 1], [0, 120]);

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden pt-[150px] md:pt-[170px] pb-0 grain">
      {/* Decorative blurred terracotta blob — top left */}
      <motion.div
        aria-hidden="true"
        style={{
          ...(reduceMotion ? {} : { y: blobY }),
          background:
            "radial-gradient(closest-side, rgba(224,106,59,0.32), rgba(224,106,59,0.12) 60%, transparent 100%)",
          filter: "blur(48px)",
          rotate: -18,
        }}
        className="absolute -top-32 -left-40 w-[620px] h-[520px] pointer-events-none"
      />
      {/* a second, cooler light behind the portrait balances the one on the left */}
      <div
        aria-hidden="true"
        className="agent-halo pointer-events-none absolute -right-52 top-40 hidden h-[640px] w-[640px] rounded-full lg:block"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--leaf) 13%, transparent), transparent)" }}
      />

      <div className="container-portfolio relative">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-24 lg:gap-8 items-center">
          {/* ── Left column: copy ─────────────────────────── */}
          <div className="relative z-10 max-w-[600px]">
            <motion.p {...heroAnim(0.05)} className="flex items-center gap-2.5 mb-6 md:mb-7">
              <span className="inline-block size-[7px] rounded-full bg-terra" aria-hidden="true" />
              <span className="font-mono-x text-[11px] md:text-xs font-medium tracking-[0.22em] uppercase text-terra-deep">
                Product Designer · KlimaShift
              </span>
            </motion.p>

            <h1 className="font-display font-semibold text-ink text-[clamp(2.75rem,6.2vw,4.6rem)] leading-[1.02] tracking-[-0.015em]">
              <MaskedLine delay={0.15}>Designing</MaskedLine>{" "}
              {/* script word is written in from left to right */}
              <motion.span
                initial={{ clipPath: "inset(-20% 105% -35% -6%)" }}
                animate={{ clipPath: "inset(-20% -6% -35% -6%)" }}
                transition={{ duration: 1.15, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
                className="font-script font-semibold text-terra text-[clamp(3rem,7vw,5.2rem)] relative inline-block -mt-1 align-baseline"
              >
                clear
              </motion.span>
              <br />
              <MaskedLine delay={0.27}>AI and energy</MaskedLine>
              <br />
              <MaskedLine delay={0.39}>dashboards.</MaskedLine>
            </h1>

            <motion.p
              {...heroAnim(0.28)}
              className="mt-6 md:mt-7 text-[15px] md:text-[17px] leading-[1.65] text-ink-soft max-w-[540px]"
            >
              3+ years of product design, from research to shipped product. I currently lead design
              at KlimaShift, an AI energy platform serving 500+ small building owners.
            </motion.p>

            <motion.div
              {...heroAnim(0.38)}
              className="mt-6 md:mt-7 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-[13.5px] md:text-[14px] text-ink-soft"
            >
              <span className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="inline-block size-[10px] rounded-[2px] bg-terra" />
                Gurugram, India
                <LocalTime />
              </span>
              <span className="inline-flex items-center gap-2.5">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-leaf opacity-40 animate-ping" />
                  <span className="relative inline-flex rounded-full size-2.5 bg-leaf" />
                </span>
                Available for new opportunities
              </span>
            </motion.div>

            <motion.div {...heroAnim(0.48)} className="mt-8 md:mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#work"
                data-magnetic
                className="group inline-flex items-center gap-2.5 rounded-full bg-terra-cta text-white font-medium text-[15px] h-[52px] pl-7 pr-6 transition-all duration-300 hover:shadow-[0_16px_36px_-12px_rgba(224,106,59,0.6)] hover:-translate-y-0.5"
              >
                View my work
                <ArrowRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="/design-assets/divyanshu-singh-resume.pdf"
                download="divyanshu-singh-resume.pdf"
                data-magnetic
                className="group inline-flex items-center gap-2 font-medium text-[15px] text-ink pb-1 border-b-[1.5px] border-ink/70 transition-colors hover:text-terra hover:border-terra"
              >
                Download Resume
                <Download className="size-[17px] transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* ── Right column: portrait capsule ────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mx-auto w-full max-w-[400px] lg:max-w-[440px]"
          >
            {/* Annotation + hand-drawn arrow */}
            <motion.div
              style={reduceMotion ? undefined : { y: annotationY }}
              className="absolute -top-12 md:-top-14 -left-2 md:-left-16 z-20 pointer-events-none select-none"
            >
              <motion.p
                initial={{ opacity: 0, rotate: -6 }}
                animate={{ opacity: 1, rotate: -3 }}
                transition={{ delay: 1.9, duration: 0.6 }}
                className="font-script text-terra-cta dark:text-terra text-[23px] md:text-[27px] leading-[1.15] max-w-[220px]"
              >
                Keep it simple but significant.
              </motion.p>
              <HandArrow
                width={120}
                height={92}
                shaft="M8 8 C 10 44, 52 54, 104 76"
                head="M94.4 63.2 L104 76 L88.1 78"
                delay={2.2}
                className="mt-0.5 ml-16 hidden text-terra sm:block"
              />
            </motion.div>

            {/* Capsule portrait — dotted sketch */}
            <motion.div
              style={reduceMotion ? undefined : { y: portraitY }}
              className="relative w-full aspect-[413/528]"
            >
              <Orbits />
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-ink/8 bg-card"
                style={{ borderRadius: "999px", boxShadow: "0 32px 64px -24px rgba(15,23,42,0.35)" }}
              />
              <HeroStipple scroll={scrollYProgress} alt="Dotted sketch portrait of Divyanshu Singh, product designer" />

              {/* Floating experience badge */}
              <motion.div
                initial={{ opacity: 0, x: 24, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.7, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="absolute right-1 sm:-right-3 md:-right-14 lg:-right-5 xl:-right-14 top-[54%] md:top-[60%] z-20"
              >
                <motion.div
                  style={reduceMotion ? undefined : { y: badgeY }}
                  className="animate-float-soft -rotate-[4deg] rounded-2xl bg-card/95 backdrop-blur px-5 py-4 shadow-[0_18px_44px_-14px_rgba(30,32,34,0.28)] border border-border/40 min-w-[172px]"
                >
                  <p className="font-display font-semibold text-terra text-[30px] md:text-[34px] leading-none">
                    3+
                  </p>
                  <p className="mt-2 text-[12px] leading-snug text-ink-soft max-w-[130px]">
                    Years of design experience
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>

            <FocusCard />
          </motion.div>
        </div>

        {/* Subtle separator below hero */}
        <div aria-hidden="true" className="mt-16 md:mt-16 h-px bg-ink/8 max-w-full" />
      </div>
    </section>
  );
}
