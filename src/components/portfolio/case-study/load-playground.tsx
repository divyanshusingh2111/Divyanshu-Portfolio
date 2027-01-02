"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Check, GripVertical, Lock, RotateCcw, Sparkles, TriangleAlert } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Sample data. Phase totals match the case study: 12.4 / 10.2 / 4.6 kW */
/* ------------------------------------------------------------------ */

const PHASES = ["A", "B", "C"] as const;

const ASSETS = [
  { name: "HVAC-1", kw: 6.4 },
  { name: "Deep fryer", kw: 3.6 },
  { name: "Ice machine", kw: 2.4 },
  { name: "Oven", kw: 5.2 },
  { name: "Chiller", kw: 3.0 },
  { name: "Dishwasher", kw: 2.0 },
  { name: "Deep freezer", kw: 2.4 },
  { name: "Microwave", kw: 1.4 },
  { name: "Lighting", kw: 0.8 },
];
const START_PHASES = [0, 0, 0, 1, 1, 1, 2, 2, 2];

/** `start` is the draw while warming up, `run` the draw after that. */
const MACHINES = [
  { name: "HVAC-1", start: 6.4, run: 3.2 },
  { name: "Oven", start: 5.2, run: 2.2 },
  { name: "Deep fryer", start: 3.6, run: 1.6 },
  { name: "Microwave", start: 1.4, run: 0.8 },
];
const ALWAYS_ON = 3.0;
const SLOTS = ["9:00", "9:30", "10:00", "10:30"];
const DELAYS = ["9:00", "9:30", "10:00"];
const PEAK_TARGET = 14;

function phaseTotals(placed: number[]) {
  const t = [0, 0, 0];
  placed.forEach((p, i) => (t[p] += ASSETS[i].kw));
  return t;
}

/** How far the busiest phase is above an even split, in percent. */
function imbalance(totals: number[]) {
  const even = totals.reduce((a, b) => a + b, 0) / 3;
  return Math.round(((Math.max(...totals) - even) / even) * 100);
}

function slotLoads(starts: number[]) {
  return SLOTS.map((_, slot) =>
    MACHINES.reduce((sum, m, i) => sum + (slot === starts[i] ? m.start : slot > starts[i] ? m.run : 0), ALWAYS_ON),
  );
}

/** Tries every placement in three groups and keeps the lowest score. */
function best(count: number, score: (pick: number[]) => number) {
  let top: number[] = [];
  let low = Infinity;
  for (let n = 0; n < 3 ** count; n++) {
    const pick = Array.from({ length: count }, (_, i) => Math.floor(n / 3 ** i) % 3);
    const s = score(pick);
    if (s < low) {
      low = s;
      top = pick;
    }
  }
  return top;
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function Status({ good, children }: { good: boolean; children: React.ReactNode }) {
  const Icon = good ? Check : TriangleAlert;
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-[12px] px-4 py-3 text-[13.5px] leading-snug transition-colors duration-300 ${
        good ? "bg-leaf-soft text-leaf-deep" : "bg-terra-soft text-terra-deep"
      }`}
    >
      <motion.span key={String(good)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="mt-px">
        <Icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
      </motion.span>
      <span>{children}</span>
    </div>
  );
}

function Actions({ onSuggest, onReset, label }: { onSuggest: () => void; onReset: () => void; label: string }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        type="button"
        onClick={onSuggest}
        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-terra-cta px-4 text-[13px] font-medium text-white transition-shadow hover:shadow-[0_12px_28px_-12px_rgba(224,106,59,0.7)]"
      >
        <Sparkles className="size-4" aria-hidden="true" />
        {label}
      </button>
      <button
        type="button"
        onClick={onReset}
        className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-[13px] font-medium text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
      >
        <RotateCcw className="size-3.5 transition-transform duration-500 group-hover:-rotate-180" aria-hidden="true" />
        Reset
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tool 1: move equipment between phases                               */
/* ------------------------------------------------------------------ */

const MOUSE = "(pointer: fine)";
function watchMouse(cb: () => void) {
  const mq = window.matchMedia(MOUSE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function PhaseBalance() {
  /* dragging is mouse-only: on touch it would block scrolling the page */
  const canDrag = useSyncExternalStore(watchMouse, () => window.matchMedia(MOUSE).matches, () => false);
  const [placed, setPlaced] = useState(START_PHASES);
  const [over, setOver] = useState<number | null>(null);
  const columns = useRef<(HTMLDivElement | null)[]>([]);
  const dragged = useRef(false);

  const totals = phaseTotals(placed);
  const gap = imbalance(totals);
  const good = gap <= 10;
  const busiest = PHASES[totals.indexOf(Math.max(...totals))];

  const move = (asset: number, phase: number) => setPlaced((p) => p.map((v, i) => (i === asset ? phase : v)));

  const columnAt = (event: MouseEvent | TouchEvent | PointerEvent) => {
    const at = "changedTouches" in event ? event.changedTouches[0] : event;
    const i = columns.current.findIndex((el) => {
      const r = el?.getBoundingClientRect();
      return !!r && at.clientX >= r.left && at.clientX <= r.right && at.clientY >= r.top && at.clientY <= r.bottom;
    });
    return i < 0 ? null : i;
  };

  return (
    <div className="space-y-5">
      <p className="text-[14px] leading-[1.6] text-ink-soft">
        {canDrag
          ? "Drag equipment to another phase, or click it to move it to the next one."
          : "Tap a piece of equipment to move it to the next phase."}{" "}
        Aim for three even bars.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {PHASES.map((phase, p) => (
          <div
            key={phase}
            ref={(el) => {
              columns.current[p] = el;
            }}
            className={`rounded-[14px] border p-3.5 transition-colors duration-200 ${
              over === p ? "border-terra bg-terra-soft/60" : "border-ink/10 bg-cream/60"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <p className="text-[13px] font-semibold text-ink">Phase {phase}</p>
              <p className="font-display font-semibold text-[17px] tabular-nums text-ink">{totals[p].toFixed(1)} kW</p>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10">
              <motion.div
                className="h-full rounded-full transition-colors duration-300"
                initial={false}
                animate={{ width: `${Math.min(100, (totals[p] / 16) * 100)}%` }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                style={{ background: good ? "var(--leaf)" : PHASES[p] === busiest ? "var(--terra)" : "var(--ink-faint)" }}
              />
            </div>
            <ul className="mt-3 flex min-h-11 flex-wrap gap-2 sm:min-h-[150px] sm:flex-col">
              {ASSETS.map((a, i) =>
                placed[i] === p ? (
                  <li key={a.name}>
                    <motion.button
                      type="button"
                      layoutId={`asset-${a.name}`}
                      drag={canDrag}
                      dragSnapToOrigin
                      dragMomentum={false}
                      whileDrag={{ scale: 1.06, zIndex: 20 }}
                      whileTap={{ scale: 0.97 }}
                      onPointerDown={() => {
                        dragged.current = false;
                      }}
                      onDragStart={() => {
                        dragged.current = true;
                      }}
                      onDrag={(e) => setOver(columnAt(e))}
                      onDragEnd={(e: MouseEvent | TouchEvent | PointerEvent) => {
                        const to = columnAt(e);
                        setOver(null);
                        if (to !== null) move(i, to);
                      }}
                      onClick={() => {
                        if (dragged.current) {
                          dragged.current = false;
                          return;
                        }
                        move(i, (p + 1) % 3);
                      }}
                      aria-label={`${a.name}, ${a.kw} kilowatts, on phase ${phase}. Move to phase ${PHASES[(p + 1) % 3]}`}
                      className="relative inline-flex min-h-10 w-full cursor-grab items-center gap-1.5 rounded-[10px] border border-ink/12 bg-card pl-2 pr-3 text-[13px] font-medium text-ink shadow-[0_4px_12px_-8px_rgba(15,23,42,0.4)] transition-colors hover:border-terra/50 active:cursor-grabbing"
                    >
                      {canDrag && <GripVertical className="size-3.5 shrink-0 text-ink-faint" aria-hidden="true" />}
                      <span className="flex-1 text-left">{a.name}</span>
                      <span className="tabular-nums text-[12px] text-ink-soft">{a.kw.toFixed(1)}</span>
                    </motion.button>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ))}
      </div>
      <Status good={good}>
        {good
          ? `Balanced. The busiest phase is only ${gap}% above an even split.`
          : `Phase ${busiest} carries ${gap}% more than an even split. Move something off it.`}
      </Status>
      <Actions
        label="Balance it for me"
        onSuggest={() => setPlaced(best(ASSETS.length, (pick) => Math.max(...phaseTotals(pick))))}
        onReset={() => setPlaced(START_PHASES)}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tool 2: spread out start times                                      */
/* ------------------------------------------------------------------ */

function PeakStagger() {
  const [starts, setStarts] = useState([0, 0, 0, 0]);
  const loads = useMemo(() => slotLoads(starts), [starts]);
  const peak = Math.max(...loads);
  const good = peak <= PEAK_TARGET;
  const scale = 21;

  return (
    <div className="space-y-5">
      <p className="text-[14px] leading-[1.6] text-ink-soft">
        Starting everything at 9:00 creates a costly peak. Pick later start times to bring every bar under the dashed
        line.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <ul className="space-y-3">
          {MACHINES.map((m, i) => (
            <li key={m.name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <span className="text-[13.5px] font-medium text-ink">{m.name}</span>
              <div role="group" aria-label={`${m.name} start time`} className="flex rounded-full border border-ink/12 bg-cream/60 p-1">
                {DELAYS.map((d, slot) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={starts[i] === slot}
                    onClick={() => setStarts((s) => s.map((v, j) => (j === i ? slot : v)))}
                    className={`relative min-h-8 rounded-full px-3 text-[12px] font-medium tabular-nums transition-colors ${
                      starts[i] === slot ? "text-white" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {starts[i] === slot && (
                      <motion.span
                        layoutId={`start-${m.name}`}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-terra"
                      />
                    )}
                    <span className="relative">{d}</span>
                  </button>
                ))}
              </div>
            </li>
          ))}
          <li className="flex items-center justify-between gap-3 text-[13.5px] font-medium text-ink-soft">
            Chiller
            <span className="inline-flex min-h-8 items-center gap-1.5 text-[12px]">
              <Lock className="size-3.5" aria-hidden="true" /> Always on
            </span>
          </li>
        </ul>

        <div
          role="img"
          aria-label={`Load by start time: ${SLOTS.map((s, i) => `${s}, ${loads[i].toFixed(1)} kilowatts`).join("; ")}. Target is ${PEAK_TARGET} kilowatts.`}
          className="relative h-[210px]"
        >
          <div className="absolute inset-x-0 bottom-6 top-0">
            <div
              className="absolute inset-x-0 z-10 border-t border-dashed border-ink/50"
              style={{ bottom: `${(PEAK_TARGET / scale) * 100}%` }}
            >
              <span className="absolute right-0 bottom-1 text-[11px] text-ink-soft">Target {PEAK_TARGET} kW</span>
            </div>
            <div className="flex h-full items-end gap-3">
              {loads.map((l, i) => (
                <div key={SLOTS[i]} className="relative flex h-full flex-1 items-end">
                  <motion.div
                    initial={false}
                    animate={{ height: `${(l / scale) * 100}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 22 }}
                    className="flex w-full justify-center rounded-t-[8px] pt-1.5 text-[12px] font-semibold tabular-nums transition-colors duration-300"
                    style={{
                      background: l > PEAK_TARGET ? "var(--terra)" : "var(--leaf)",
                      color: "#0f1116",
                    }}
                  >
                    {l.toFixed(1)}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex gap-3">
            {SLOTS.map((s) => (
              <span key={s} className="flex-1 text-center text-[11px] tabular-nums text-ink-soft">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Status good={good}>
        {good
          ? `Peak is ${peak.toFixed(1)} kW, under the ${PEAK_TARGET} kW target.`
          : `Peak is ${peak.toFixed(1)} kW, which is ${(peak - PEAK_TARGET).toFixed(1)} kW over the target.`}
      </Status>
      <Actions
        label="Suggest a schedule"
        onSuggest={() => setStarts(best(MACHINES.length, (pick) => Math.max(...slotLoads(pick))))}
        onReset={() => setStarts([0, 0, 0, 0])}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */

const TOOLS = [
  { label: "Balance the phases", view: PhaseBalance },
  { label: "Lower the peak", view: PeakStagger },
];

/** Playable version of two Avrio Tools features, on sample data. */
export function LoadPlayground() {
  const [tool, setTool] = useState(0);
  const View = TOOLS[tool].view;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
      className="rounded-[18px] border border-ink/10 bg-card p-4 shadow-[0_14px_36px_-22px_rgba(15,23,42,0.3)] sm:p-6 print:hidden"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Choose a tool" className="flex max-w-full rounded-full border border-ink/12 bg-cream/60 p-1">
          {TOOLS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={tool === i}
              onClick={() => setTool(i)}
              className={`relative min-h-9 rounded-full px-3 text-[13px] font-medium transition-colors sm:px-4 ${
                tool === i ? "text-cream" : "text-ink-soft hover:text-ink"
              }`}
            >
              {tool === i && (
                <motion.span
                  layoutId="playground-tool"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <span className="text-[12px] text-ink-faint">Simplified demo, sample data</span>
      </div>
      <motion.div key={tool} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <View />
      </motion.div>
    </motion.div>
  );
}
