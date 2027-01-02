"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BellRing, Check, Gauge, ReceiptText } from "lucide-react";
import { AgentCore } from "./agent-core";
import { Reveal } from "./reveal";
import { SectionLabel } from "./section-label";

const INPUTS = [
  { label: "Energy meters", icon: Gauge },
  { label: "Utility bills", icon: ReceiptText },
  { label: "Equipment alerts", icon: BellRing },
];

/* rows from the AI Advisor screen in the KlimaShift case study (sample data) */
const SUGGESTIONS = [
  { building: "Hauz Khas", found: "Highest energy use and peak demand", reading: "3,777.56 kWh", advice: "Run an energy audit" },
  { building: "Ghitorni", found: "Lower power factor", reading: "Power factor 0.961", advice: "Look into power factor correction" },
  { building: "Janakpuri", found: "Unusual consumption pattern", reading: "49.59 kWh", advice: "Check the meter and its data" },
];

/** Curved wires with light running along them. Decorative. */
function Wires({ paths, delay = 0 }: { paths: string[]; delay?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 300" preserveAspectRatio="none" className="hidden h-[300px] w-full lg:block">
      {paths.map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} className="stroke-ink/15" strokeWidth="1.2" />
          <path d={d} pathLength={1} className="light-run stroke-terra" strokeWidth="2" style={{ animationDelay: `${delay - i * 1.7}s` }} />
        </g>
      ))}
    </svg>
  );
}

/** The same wire for stacked layouts. */
function DownWire() {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 56" className="mx-auto h-14 w-2.5 lg:hidden">
      <path d="M5 0V56" className="stroke-ink/15" strokeWidth="1.2" />
      <path d="M5 0V56" pathLength={1} className="light-run stroke-terra" strokeWidth="2" />
    </svg>
  );
}

export function AgentDemo() {
  const [step, setStep] = useState(0);
  const [approved, setApproved] = useState(false);
  const [pulse, setPulse] = useState(0);
  const s = SUGGESTIONS[step % SUGGESTIONS.length];

  const next = () => {
    setApproved(false);
    setStep((v) => v + 1);
    setPulse((v) => v + 1);
  };

  return (
    <section id="ai" className="relative py-16 md:py-24">
      <div className="container-portfolio">
        <Reveal className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-14">
          <div>
            <SectionLabel text="Designing for AI" className="mb-5" />
            <h2 className="font-display font-semibold text-ink text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.06] tracking-[-0.01em]">
              The agent suggests,
              <br />
              <span className="font-script font-semibold text-terra text-[clamp(2.3rem,4.4vw,3.7rem)]">people decide.</span>
            </h2>
          </div>
          <p className="max-w-[480px] text-[14.5px] md:text-[15.5px] leading-[1.65] text-ink-soft lg:pb-2">
            An AI agent should show what it found, explain its advice and wait for a yes. This is how I
            approached it at KlimaShift.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 md:mt-12">
          <div className="relative overflow-hidden rounded-[24px] border border-border/60 bg-card/80 px-5 py-8 md:px-9 md:py-10">
            <div className="relative grid items-center lg:grid-cols-[190px_minmax(40px,1fr)_230px_minmax(40px,1fr)_340px]">
              {/* what the agent reads */}
              <ul aria-label="What the agent reads" className="grid grid-cols-3 gap-2.5 lg:h-[300px] lg:grid-cols-1 lg:content-between lg:gap-0 lg:py-4">
                {INPUTS.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex flex-col items-center gap-2 rounded-[16px] border border-border/70 bg-cream/70 px-2 py-3 text-center text-[12.5px] font-medium leading-tight text-ink lg:flex-row lg:gap-3 lg:px-3.5 lg:text-left lg:text-[14px]"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-terra-soft text-terra">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>

              <Wires paths={["M0 46 C 55 46 45 150 100 150", "M0 150 H100", "M0 254 C 55 254 45 150 100 150"]} />
              <DownWire />

              <div className="relative mx-auto size-[230px]">
                <div aria-hidden="true" className="agent-halo absolute inset-0 rounded-full" />
                <AgentCore pulse={pulse} className="relative size-full" />
              </div>

              <Wires paths={["M0 150 H100"]} delay={-2.5} />
              <DownWire />

              {/* what it suggests, and the person's decision */}
              <div className="rounded-[20px] border border-border/70 bg-cream p-5 shadow-[0_24px_48px_-28px_rgba(15,23,42,0.5)] md:p-6">
                <div aria-live="polite" className="min-h-[178px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 14 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-[20px] font-semibold text-ink">{s.building}</h3>
                        <span className="text-[12.5px] tabular-nums text-ink-soft">{s.reading}</span>
                      </div>
                      <p className="mt-1.5 text-[14px] leading-[1.5] text-ink-soft">{s.found}</p>
                      <p className="mt-4 rounded-[14px] bg-terra-soft px-4 py-3 text-[14.5px] font-medium leading-[1.45] text-terra-deep">
                        {s.advice}
                      </p>
                      <p className="mt-3.5 flex items-center gap-2 text-[13px] text-ink-soft">
                        {approved ? (
                          <>
                            <Check className="size-4 text-leaf" aria-hidden="true" />
                            Approved. It becomes a ticket.
                          </>
                        ) : (
                          <>
                            <span className="wait-dot size-2 rounded-full bg-terra" aria-hidden="true" />
                            Waiting for you
                          </>
                        )}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-4 flex gap-2.5">
                  <button
                    type="button"
                    onClick={approved ? next : () => setApproved(true)}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-terra-cta px-4 text-[14px] font-medium text-white transition-shadow hover:shadow-[0_12px_28px_-12px_rgba(224,106,59,0.7)]"
                  >
                    {approved ? "Next suggestion" : "Approve"}
                    {approved && <ArrowRight className="size-4" aria-hidden="true" />}
                  </button>
                  {!approved && (
                    <button
                      type="button"
                      onClick={next}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-ink/20 px-4 text-[14px] font-medium text-ink transition-colors hover:border-terra hover:text-terra"
                    >
                      Skip
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[13px] text-ink-soft">
            <p>Simplified demo with sample data.</p>
            <Link
              href="/work/klimashift#cs-advisor"
              className="group inline-flex min-h-9 items-center gap-1.5 font-medium text-terra-deep underline decoration-terra/30 underline-offset-4 hover:decoration-terra"
            >
              See the AI Advisor I designed for KlimaShift
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
