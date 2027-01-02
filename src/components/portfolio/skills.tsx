"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { SectionLabel } from "./section-label";
import { Reveal } from "./reveal";
import {
  UserResearchIcon,
  SystemWireframingIcon,
  InteractivePrototypingIcon,
  CognitiveLoadIcon,
  GenerativeUIIcon,
  SpatialInteractionIcon,
} from "./skill-icons";

type TagTone = "mint" | "black" | "peach";

const SKILLS: {
  title: string;
  description: string;
  tag: string;
  tone: TagTone;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** where on this site a visitor can see the skill used */
  proof: { label: string; href: string }[];
}[] = [
  {
    title: "User research",
    description: "Field visits, interviews and task tests that decide what gets built.",
    tag: "Research",
    tone: "mint",
    icon: UserResearchIcon,
    proof: [
      { label: "Google Pay Lite", href: "/work/google-pay-lite" },
      { label: "Gadia Lohar", href: "/work/gadia-lohar" },
    ],
  },
  {
    title: "Flows and wireframes",
    description: "Turning messy workflows into clear steps and screens before any visual design.",
    tag: "UX",
    tone: "black",
    icon: SystemWireframingIcon,
    proof: [{ label: "KlimaShift setup flow", href: "/work/klimashift#cs-onboarding" }],
  },
  {
    title: "Prototyping",
    description: "Interactive prototypes in Figma and working front-end code to test ideas early.",
    tag: "UI",
    tone: "black",
    icon: InteractivePrototypingIcon,
    proof: [{ label: "Try the KlimaShift demo", href: "/work/klimashift#cs-optimization" }],
  },
  {
    title: "Data-heavy interfaces",
    description: "Dashboards that show what needs attention first and keep the detail one step away.",
    tag: "Data",
    tone: "peach",
    icon: CognitiveLoadIcon,
    proof: [{ label: "KlimaShift screens", href: "/work/klimashift#cs-gallery" }],
  },
  {
    title: "AI product design",
    description: "AI features that suggest a next step and leave people in control.",
    tag: "AI",
    tone: "peach",
    icon: GenerativeUIIcon,
    proof: [
      { label: "Avrio Advisor", href: "/work/klimashift#cs-advisor" },
      { label: "Autoremov", href: "/work/autoremov" },
    ],
  },
  {
    title: "AR and field tools",
    description: "Mobile tools for technicians who register equipment on site.",
    tag: "AR",
    tone: "mint",
    icon: SpatialInteractionIcon,
    proof: [{ label: "My KlimaShift role", href: "#process" }],
  },
];

const TAG_STYLES: Record<TagTone, string> = {
  mint: "bg-leaf-soft text-[#0B6B4F] dark:text-[#3ED598]",
  black: "bg-night text-white",
  peach: "bg-terra-soft text-terra-deep",
};

export function Skills() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-portfolio">
        <Reveal>
          <SectionLabel text="Skills" className="mb-5" />
          <h2 className="font-display font-semibold text-ink text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] tracking-[-0.01em]">
            What I do, and where to see it
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SKILLS.map((skill, i) => (
            <motion.article
              key={skill.title}
              data-glow
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="group relative flex flex-col rounded-[22px] bg-card border border-border/60 p-6 md:p-7 shadow-[0_8px_30px_-14px_rgba(30,32,34,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-16px_rgba(30,32,34,0.2)] hover:border-terra/30"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center justify-center size-11 rounded-xl bg-terra-soft text-terra transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]">
                  <skill.icon className="size-[21px]" aria-hidden="true" />
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[10.5px] font-medium tracking-[0.02em] ${TAG_STYLES[skill.tone]}`}
                >
                  {skill.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display font-semibold text-ink text-[17.5px] md:text-[19px] leading-snug">
                {skill.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-soft">{skill.description}</p>
              <p className="mt-auto flex flex-wrap gap-x-5 pt-4">
                {skill.proof.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="group/link inline-flex min-h-8 items-center gap-1 text-[13px] font-medium text-terra-deep underline decoration-terra/30 underline-offset-4 transition-colors hover:decoration-terra"
                  >
                    {p.label}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                ))}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Script divider */}
        <Reveal delay={0.1} className="mt-12 md:mt-14">
          <div className="flex items-center gap-5">
            <p className="font-script text-terra text-[22px] md:text-[26px] leading-tight sm:whitespace-nowrap">
              Keep it simple but significant.
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-ink/12" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
