"use client";

import { motion } from "framer-motion";
import { ArrowDown, Compass, Flag, MousePointerClick, TriangleAlert, UserRound } from "lucide-react";
import type { Block, CaseStudy } from "@/lib/case-studies/types";

const PARTS = [
  { key: "problem", label: "Problem", icon: TriangleAlert },
  { key: "role", label: "My role", icon: UserRound },
  { key: "decision", label: "Key decision", icon: Compass },
  { key: "result", label: "Result", icon: Flag },
] as const;

const TRY_IT: Partial<Record<Block["type"], string>> = {
  loadPlayground: "Try the load balancing demo",
  beforeAfter: "Try the before and after slider",
};

/** The whole case study in 30 seconds, plus shortcuts into the long version. */
export function CaseSummary({ study, onJump }: { study: CaseStudy; onJump: (id: string) => void }) {
  const demo = study.sections
    .flatMap((s) => s.blocks.map((b) => ({ id: s.id, label: TRY_IT[b.type] })))
    .find((d) => d.label);

  return (
    <section aria-labelledby="cs-summary" className="mt-5 rounded-[18px] border border-ink/10 bg-card p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 id="cs-summary" className="font-display font-semibold text-[18px] md:text-[20px] text-ink">
          The 30-second version
        </h2>
        {demo && (
          <button
            type="button"
            data-magnetic
            onClick={() => onJump(demo.id)}
            className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-terra-cta px-4 py-2 text-[13px] font-medium text-white transition-all duration-300 hover:shadow-[0_12px_28px_-12px_rgba(224,106,59,0.7)] print:hidden"
          >
            <MousePointerClick className="size-4" aria-hidden="true" />
            {demo.label}
            <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {PARTS.map(({ key, label, icon: Icon }, i) => (
          <motion.div
            key={key}
            data-glow
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="group relative rounded-[14px] border border-ink/10 bg-cream/60 p-4 md:p-5 transition-colors duration-300 hover:border-terra/35"
          >
            <dt className="flex items-center gap-2.5 text-[13px] font-semibold text-ink">
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-terra-soft text-terra transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon className="size-3.5" aria-hidden="true" />
              </span>
              {label}
            </dt>
            <dd className="mt-2.5 text-[14px] leading-[1.6] text-ink-soft">{study.summary[key]}</dd>
          </motion.div>
        ))}
      </dl>

      {/* section shortcuts for screens without the side menu */}
      <nav aria-label="Jump to a section" className="mt-5 xl:hidden print:hidden">
        <ul className="scrollbar-thin -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          {study.sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onJump(s.id)}
                className="inline-flex min-h-9 items-center rounded-full border border-ink/12 px-3.5 text-[12px] font-medium capitalize text-ink-soft transition-colors hover:border-terra/50 hover:text-terra"
              >
                {s.label.split("·").slice(1).join("·").trim().toLowerCase()}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
