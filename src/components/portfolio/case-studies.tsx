"use client";

import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import { WorkCard } from "./selected-work";
import { RESEARCH_STUDY_LIST } from "@/lib/case-studies";

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative pb-20 md:pb-28">
      <div className="container-portfolio">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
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
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {RESEARCH_STUDY_LIST.map((project, i) => (
            <WorkCard key={project.index} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
