"use client";

import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import { WorkCard } from "./selected-work";
import { RESEARCH_STUDY_LIST } from "@/lib/case-studies";

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-16 md:py-24 md:pt-16">
      <div className="container-portfolio">
        {/* Section header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mb-12">
          <Reveal>
            <SectionLabel text="Case Studies" className="mb-5" />
            <h2 className="font-display font-semibold text-ink text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.06] tracking-[-0.01em]">
              Research that starts
              <br />
              with{" "}
              <span className="font-script font-semibold text-terra text-[clamp(2.3rem,4.4vw,3.7rem)]">
                real people.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-[360px] text-[14.5px] md:text-[15.5px] leading-[1.65] text-ink-soft md:pb-1.5">
              Two field studies and one research-led health concept.
            </p>
          </Reveal>
        </div>

        {/* Cards grid */}
        <div className="grid gap-10 md:grid-cols-3 md:gap-5 lg:gap-8">
          {RESEARCH_STUDY_LIST.map((project, i) => (
            <WorkCard key={project.index} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
