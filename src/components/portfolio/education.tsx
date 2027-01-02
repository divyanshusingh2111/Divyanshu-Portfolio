"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";

const EDUCATION = [
  {
    degree: "M.Des in UX Design",
    school: "DIT University",
    description:
      "Currently studying UX design alongside my work, with a focus on enterprise software and making data accessible.",
    badge: "2025 – 2027",
    highlight: true,
  },
  {
    degree: "M.Sc in UX Design & Management",
    school: "PFH University of Applied Sciences",
    description:
      "Completed one year of study (2023 – 2024), then left to focus full-time on my role at KlimaShift.",
    badge: "2023 – 2024 · Göttingen, Germany",
    highlight: false,
  },
  {
    degree: "Bachelor of Design (B.Des) in Industrial Design",
    school: "Uttar Pradesh Institute of Design (UPID), Noida",
    description:
      "Studied ergonomics, modelling and user-centred design, which still shapes how I design for the screen.",
    badge: "2018 – 2022",
    highlight: false,
  },
];

export function Education() {
  return (
    <section id="resume" className="relative py-16 md:py-24">
      <div className="container-portfolio grid gap-12 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel text="Education" className="mb-5" />
          <h2 className="font-display font-semibold text-ink text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] tracking-[-0.01em]">
            What I&apos;ve studied
          </h2>
          <p className="mt-5 text-[14.5px] md:text-[15.5px] leading-[1.65] text-ink-soft max-w-[560px]">
            A background in industrial design, now focused on UX.
          </p>
        </Reveal>

        <div className="relative ml-2 md:ml-3">
          {/* Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-[10px] bottom-[10px] w-px bg-ink/15"
          />

          <ol className="space-y-12 md:space-y-14">
            {EDUCATION.map((entry, i) => (
              <motion.li
                key={entry.degree}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative pl-8 md:pl-12"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[7px] size-[15px] rounded-full border-[3px] ${
                    entry.highlight ? "bg-terra border-terra/25" : "bg-card border-ink/25"
                  }`}
                />
                <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
                  <div className="min-w-0 max-w-[480px]">
                    <h3 className="font-display font-semibold text-ink text-[19px] md:text-[22px] leading-snug">
                      {entry.degree}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] font-medium text-terra-deep">{entry.school}</p>
                    <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.6] text-ink-soft">
                      {entry.description}
                    </p>
                  </div>
                  <span
                    className={`max-w-full sm:shrink-0 inline-flex items-center rounded-md px-3.5 py-1.5 font-mono-x text-[10px] md:text-[10.5px] tracking-[0.06em] uppercase sm:whitespace-nowrap ${
                      entry.highlight
                        ? "bg-[#FFE4D6] text-[#B4370E] dark:bg-[#3A2317] dark:text-[#F5A26F]"
                        : "bg-card text-ink-soft border border-border"
                    }`}
                  >
                    [ {entry.badge} ]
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
