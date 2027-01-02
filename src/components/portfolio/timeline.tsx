"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useElementScroll } from "@/hooks/use-element-scroll";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

const TIMELINE: { role: string; company: string | null; description: string; highlights: string[]; period: string; current: boolean }[] = [
  {
    role: "Lead Product Designer",
    company: "KlimaShift",
    description:
      "Leading design for an AI energy platform: the dashboard, the field app and the design system behind them.",
    highlights: [
      "Led UX for the AI energy dashboard, which serves 500+ small building owners.",
      "Designed and shipped an AR mobile app for adding equipment on site. Client onboarding time fell by 40%.",
      "Redesigned the admin dashboard used by 50+ internal users.",
      "Set up the design system across 5+ product touchpoints, which sped up development by 30%.",
      "Mentored around 12 designers and front-end developers.",
    ],
    period: "2023 Sep - Present",
    current: true,
  },
  {
    role: "UI/UX Designer",
    company: "Quantumhill IT Service & Consultancy",
    description:
      "Designed enterprise software for IT consulting clients.",
    highlights: [
      "Designed interfaces around clear navigation and finishing tasks quickly.",
      "Ran user research and usability tests, and turned the findings into design changes.",
    ],
    period: "2023 Apr - 2023 Sep",
    current: false,
  },
  {
    role: "UI/UX Designer",
    company: "Learniphi Technology Pvt. Ltd.",
    description:
      "Designed learning platforms for companies and schools.",
    highlights: [
      "Designed a gamified learning platform that raised employee engagement by 60% and course completion by 35%.",
      "Created a learning management system used by 1,000+ students.",
    ],
    period: "2022 Sep - 2023 Mar",
    current: false,
  },
  {
    role: "Freelance Product & Brand Designer",
    company: null,
    description:
      "Brand, packaging, website and product design for startups and growing businesses.",
    highlights: [
      "Delivered the brand, packaging and online store for Trivira.",
      "Designed and built the website and product interface for Autoremov.",
      "Created social media work that raised client engagement by 45%.",
    ],
    period: "2020 Aug - Present",
    current: false,
  },
];

export function Timeline() {
  const listRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  /* Scroll-linked spine fill — the terracotta line grows as the visitor reads
     through the ledger. Reduced-motion keeps the static spine. */
  const scrollYProgress = useElementScroll(listRef, 0.78, 0.45);
  const spineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const spineHeight = useTransform(spineScale, (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`);

  return (
    <section id="process" className="relative py-16 md:py-24">
      <div className="container-portfolio grid gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-14">
        {/* Heading stays in view beside the list on wide screens */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionLabel text="Experience" className="mb-5" />
            <h2 className="font-display font-semibold text-ink text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] tracking-[-0.01em]">
              Where I&apos;ve worked
            </h2>
          </Reveal>
        </div>

        {/* Timeline entries */}
        <div className="relative ml-2 md:ml-3" ref={listRef}>
          {/* Spine — base track */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-[10px] bottom-[10px] w-px bg-ink/15"
          />
          {/* Spine — scroll-linked terra fill */}
          <motion.div
            aria-hidden="true"
            style={reduceMotion ? undefined : { height: spineHeight }}
            className="absolute left-[6.5px] top-[10px] w-[2px] rounded-full bg-gradient-to-b from-terra via-terra to-terra/70 shadow-[0_0_10px_rgba(224,106,59,0.45)]"
          />

          <ol className="space-y-12 md:space-y-14">
            {TIMELINE.map((entry, i) => (
              <motion.li
                key={`${entry.role}-${entry.company ?? "freelance"}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative pl-8 md:pl-12"
              >
                {/* Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[7px] size-[15px] rounded-full border-[3px] ${
                    entry.current ? "bg-terra border-terra/25" : "bg-card border-ink/25"
                  }`}
                >
                  {entry.current && (
                    <span className="absolute inset-0 rounded-full bg-terra/40 animate-ping" />
                  )}
                </span>

                <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
                  <div className="min-w-0 basis-full md:flex-1 md:basis-0">
                    <h3 className="font-display font-semibold text-ink text-[19px] md:text-[22px] leading-snug">
                      {entry.role}
                      {entry.company && (
                        <>
                          {" "}
                          <span className="font-normal text-ink-soft">@ {entry.company}</span>
                        </>
                      )}
                    </h3>
                    <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.6] text-ink-soft max-w-[540px]">
                      {entry.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpen(open === i ? null : i)}
                      aria-expanded={open === i}
                      aria-controls={`role-${i}`}
                      className="group mt-3 inline-flex min-h-9 items-center gap-2 text-[13.5px] font-medium text-terra-deep"
                    >
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-terra-soft transition-transform duration-300 group-hover:scale-110">
                        <Plus className={`size-3.5 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} aria-hidden="true" />
                      </span>
                      {open === i ? "Hide what I did" : "See what I did"}
                      <span className="sr-only"> at {entry.company ?? "my freelance work"}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open === i && (
                        <motion.div
                          id={`role-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                          className="overflow-hidden"
                        >
                          <ul className="max-w-[540px] space-y-2 pt-2">
                            {entry.highlights.map((h, hi) => (
                              <motion.li
                                key={h}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.08 + hi * 0.06, duration: 0.3 }}
                                className="flex gap-3 text-[14px] leading-[1.6] text-ink-soft"
                              >
                                <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-[2px] bg-terra" />
                                {h}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center rounded-full px-4 py-1.5 text-[11.5px] md:text-xs font-medium whitespace-nowrap ${
                      entry.current
                        ? "bg-terra-soft text-terra-deep border border-terra/25"
                        : "bg-card text-ink-soft border border-border"
                    }`}
                  >
                    {entry.period}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
