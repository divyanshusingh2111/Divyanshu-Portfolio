"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import { CASE_STUDY_LIST, type CaseStudy } from "@/lib/case-studies";
import { useTilt } from "@/hooks/use-tilt";

export function WorkCard({ project, i, sizes }: { project: CaseStudy; i: number; sizes?: string }) {
  const { rotateX, rotateY, onMouseMove, onMouseLeave, ref } = useTilt(4);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
      style={{ rotateX, rotateY, transformPerspective: 950 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={{ y: -6 }}
      className="will-change-transform [transform-style:preserve-3d]"
    >
      <Link
        href={`/work/${project.id}`}
        className="group relative block w-full text-left rounded-[22px] outline-none focus-visible:ring-2 focus-visible:ring-terra/60 focus-visible:ring-offset-4 ring-offset-cream"
        aria-label={`Open ${project.title} case study page — ${project.subtitle}`}
      >
        {/* Card image */}
        <div className="relative overflow-hidden rounded-[20px] aspect-[4/3.1] bg-cream-deep transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-18px_rgba(30,32,34,0.25)]">
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes={sizes ?? "(max-width: 767px) 92vw, (max-width: 1279px) 31vw, (max-width: 1799px) 396px, 30vw"}
            className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.21,0.47,0.32,0.98)] group-hover:scale-[1.045]"
          />
          {/* hover sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-night/10 via-transparent to-white/10 pointer-events-none"
          />
          {/* result preview — slides up on hover or keyboard focus */}
          <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-night/90 p-4 text-white backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.21,0.47,0.32,0.98)] group-hover:translate-y-0 group-focus-visible:translate-y-0 lg:block">
            <p className="text-[11px] font-semibold text-[#F5A26F]">Result</p>
            <p className="mt-1 text-[13px] leading-[1.5]">{project.summary.result}</p>
          </div>
          {/* case study pill */}
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-night/80 text-white pl-3 pr-2.5 py-1.5 font-mono-x text-[9.5px] font-bold tracking-[0.14em] uppercase backdrop-blur-sm opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
            Open case study
            <ArrowUpRight className="size-3" />
          </span>
        </div>

        {/* Card meta */}
        <div className="pt-5 pb-2 px-0.5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono-x text-[11px] text-ink-faint tracking-[0.2em] mb-2.5">
                {project.index}
              </p>
              <h3 className="font-display font-semibold text-ink text-[19px] md:text-[21px] leading-tight transition-colors group-hover:text-terra">
                {project.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] text-ink-soft">{project.subtitle}</p>
            </div>
            <span className="mt-8 inline-flex items-center justify-center size-9 rounded-full border border-ink/10 text-ink opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:border-terra group-hover:text-terra shrink-0">
              <ArrowRight className="size-4" />
            </span>
          </div>
          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full bg-card border border-border/70 px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-ink-soft transition-colors group-hover:border-terra/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/** Full-width card for the lead project: the text on top, one large screen below.
 *  Colours are fixed because the card stays peach in both themes, like the covers. */
function FeaturedCard({ project }: { project: CaseStudy }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <Link
        href={`/work/${project.id}`}
        aria-label={`Open ${project.title} case study page — ${project.subtitle}`}
        className="group relative block overflow-hidden rounded-[24px] bg-[#F8DDCF] text-[#1e2022] outline-none transition-shadow duration-500 hover:shadow-[0_32px_64px_-28px_rgba(122,58,34,0.5)] focus-visible:ring-2 focus-visible:ring-terra/60 focus-visible:ring-offset-4 ring-offset-cream"
      >
        <div className="grid gap-7 px-5 pt-7 sm:px-8 md:pt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-14 lg:px-12 lg:pt-12">
          <div>
            <h3 className="font-display font-semibold text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02] tracking-[-0.015em]">
              {project.title}
            </h3>
            <p className="mt-3.5 max-w-[500px] text-[15px] md:text-[16.5px] leading-[1.6] text-[#4a3a33]">
              {project.hero.paragraph}
            </p>
            <span className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1e2022] px-5 text-[14px] font-medium text-white transition-colors duration-300 group-hover:bg-[#c2410c]">
              Open case study
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-[#1e2022]/15 pt-5 lg:pb-1">
            {project.hero.stats.slice(0, 3).map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-[12px] md:text-[13px] leading-[1.35] text-[#4a3a33]">{s.label}</dt>
                <dd className="font-display font-semibold text-[clamp(1.5rem,3vw,2.2rem)] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* the screen runs off the bottom edge; phones get a zoomed-in part so it stays readable */}
        <div className="mt-8 px-5 sm:px-8 md:mt-11 lg:px-12">
          <div className="translate-y-2 overflow-hidden rounded-t-[14px] bg-white shadow-[0_-4px_60px_-12px_rgba(122,58,34,0.45)] transition-transform duration-[600ms] ease-[cubic-bezier(0.21,0.47,0.32,0.98)] group-hover:translate-y-0 md:rounded-t-[18px]">
            <div aria-hidden="true" className="flex gap-1.5 border-b border-black/5 px-4 py-2.5 md:py-3">
              <i className="block size-2.5 rounded-full bg-[#FF5F57]" />
              <i className="block size-2.5 rounded-full bg-[#FEBC2E]" />
              <i className="block size-2.5 rounded-full bg-[#28C840]" />
            </div>
            <Image
              src="/design-assets/case-studies/klimashift-dashboard-home-top.jpg"
              alt={project.coverAlt}
              width={1200}
              height={640}
              sizes="(max-width: 1240px) 92vw, 1050px"
              quality={90}
              className="hidden h-auto w-full sm:block"
            />
            <Image
              src="/design-assets/case-studies/klimashift-zoom-portfolio.jpg"
              alt={project.coverAlt}
              width={537}
              height={506}
              sizes="92vw"
              className="h-auto w-full sm:hidden"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function SelectedWork() {
  const [lead, ...rest] = CASE_STUDY_LIST;

  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="container-portfolio">
        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12 md:mb-16">
          <Reveal>
            <SectionLabel text="Selected Work" className="mb-5" />
            <h2 className="font-display font-semibold text-ink text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.06] tracking-[-0.01em]">
              Three projects,
              <br />
              from problem to{" "}
              <span className="font-script font-semibold text-terra text-[clamp(2.3rem,4.4vw,3.7rem)]">
                result.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-terra pb-1.5"
            >
              View all projects
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Lead project, then the others smaller below it */}
        <FeaturedCard project={lead} />
        <div className="mt-12 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-6 lg:gap-8">
          {rest.map((project, i) => (
            <WorkCard key={project.index} project={project} i={i} sizes="(max-width: 767px) 92vw, (max-width: 1799px) 560px, 45vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
