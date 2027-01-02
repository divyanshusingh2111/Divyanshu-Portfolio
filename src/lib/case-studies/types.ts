import type { ReactNode } from "react";

export type CaseStudyId =
  | "klimashift"
  | "autoremov"
  | "trivira"
  | "ecg-predictability"
  | "google-pay-lite"
  | "gadia-lohar";

/** Tone presets reused across blocks; maps to per-case-study theme accents. */
export type Tone =
  | "accent"
  | "blue"
  | "red"
  | "green"
  | "yellow"
  | "purple"
  | "teal"
  | "orange"
  | "cyan"
  | "neutral";

export interface PhaseItem {
  weeks: string;
  name: string;
  steps: string[];
}

export interface TokenItem {
  name: string;
  hex: string;
  usage: string;
}

export interface TypeRampItem {
  label: string;
  text: string;
  level: "display" | "h1" | "h2" | "body" | "mono";
}

export interface AnnotationItem {
  label: string;
  text: string;
}

export interface DecisionItem {
  id: string;
  title: string;
  problem: string;
  solution: string;
  outcome: string;
}

export interface StackItem {
  name: string;
  description: string;
  color?: string;
}

export interface ReflectionItem {
  label: string;
  body: string;
  color?: string;
}

export interface StatItem {
  value: string;
  label: string;
  sub?: string;
  tone?: Tone;
}

export interface CardItem {
  title?: string;
  body?: string;
  tag?: string;
  tone?: Tone;
  /** small marker label above title, e.g. "#01 Hauz Khas" */
  eyebrow?: string;
  pills?: string[];
  icon?: "square" | "check" | "x" | "arrow-down" | "arrow-up" | "dot";
}

export interface QuoteData {
  text: string;
  translation?: string;
  author?: string;
  meta?: string;
  bullets?: string[];
  tone?: Tone;
}

export interface ImageItem {
  src: string;
  alt: string;
  /** intrinsic width hint for correct aspect-ratio placeholder */
  w?: number;
  h?: number;
  /** browser chrome label, e.g. "klimashift.app/home" */
  browserUrl?: string;
  /** tag chip shown over/next to the frame, e.g. "PORTFOLIO OVERVIEW" */
  frameTag?: string;
  caption?: string;
  /** tall images render narrower with internal scroll */
  tall?: boolean;
  /** render without the browser chrome bar — image already has chrome baked in */
  plain?: boolean;
  /** hero only: show the screen large and straight, across the whole hero card */
  wide?: boolean;
}

export type Block =
  | { type: "text"; text: string; tone?: Tone; lead?: boolean }
  | { type: "subheading"; text: string; tone?: Tone }
  | { type: "stats"; items: StatItem[]; variant?: "grid" | "hero" }
  | { type: "cards"; cards: CardItem[]; columns?: 2 | 3 | 4; tone?: Tone }
  | { type: "pills"; items: string[]; label?: string; tone?: Tone }
  | { type: "quote"; quote: QuoteData }
  | { type: "callout"; title?: string; text: string; tone?: Tone; icon?: string }
  | { type: "image"; image: ImageItem }
  /** one point next to a zoomed-in part of a screen; clicking opens the whole screen.
   *  `wide` puts the zoom under the text, for tables and charts that need the width. */
  | { type: "spotlight"; title: string; text: string; points?: string[]; zoom: ImageItem; full: ImageItem; wide?: boolean }
  | { type: "gallery"; images: ImageItem[]; columns?: 2 | 3; /** keeps two small images at the size of a three-column grid */ compact?: boolean }
  | { type: "stages"; items: { stage: string; title: string; body: string; tone?: Tone }[] }
  | { type: "list"; items: string[]; ordered?: boolean; tone?: Tone }
  | { type: "flow"; items: string[]; label?: string }
  | { type: "panel"; title: string; badge?: string; rows: { left: string; right?: string; tone?: Tone }[]; note?: string; tone?: Tone }
  | { type: "compare"; works: string[]; fails: string[] }
  | { type: "metadata"; items: { label: string; value: string }[] }
  | { type: "beforeAfter" }
  | { type: "calculator" }
  | { type: "loadPlayground" }
  | { type: "phases"; items: PhaseItem[] }
  | { type: "tokens"; tokens: TokenItem[]; typeRamp: TypeRampItem[] }
  | { type: "annotations"; items: AnnotationItem[] }
  | { type: "decisions"; items: DecisionItem[] }
  | { type: "stackReflection"; stack: StackItem[]; reflections: ReflectionItem[] };

export interface Section {
  id: string;
  /** e.g. "01 · PROBLEM STATEMENT" */
  label: string;
  /** heading may contain an accent part rendered in the theme color */
  heading: string;
  /** accent-highlighted tail of the heading, rendered in theme/script color */
  headingAccent?: string;
  blocks: Block[];
}

export interface CaseStudyTheme {
  /** case page accent for labels/pills/links */
  accent: string;
  accentSoft: string;
  /** dark-mode soft tint for section label pills (defaults to accentSoft) */
  accentSoftDark?: string;
  /** hero card background (css value, can be gradient) */
  heroBg: string;
  /** hero card text color */
  heroText: string;
  /** dark-mode hero background (defaults to heroBg) */
  heroBgDark?: string;
  /** dark-mode hero text color (defaults to heroText) */
  heroTextDark?: string;
  /** closing card background */
  closingBg: string;
  /** chrome bar style: "blueprint" (klima/trivira) | "fintech" (reserved for future fintech case studies) */
  chrome: "blueprint" | "fintech";
}

export interface CaseStudy {
  id: CaseStudyId;
  /** index shown on the work card, e.g. "01" */
  index: string;
  title: string;
  subtitle: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  theme: CaseStudyTheme;
  /** hero */
  hero: {
    label: string;
    /** optional split pills replacing the single label line (e.g. tone-coloured chips) */
    labelPills?: { text: string; tone?: Tone }[];
    title: string;
    /** words rendered with gradient (comma-separated) — used by case studies with a headline accent */
    gradientWords?: string;
    paragraph: string;
    tags: string[];
    stats: StatItem[];
    image?: ImageItem;
    /** strip pinned to the bottom of the hero card, e.g. a competitive audit */
    footerStrip?: { label: string; items: string[] };
  };
  /** this project's own page on Behance — shows a link at the end of the case study when set */
  behanceUrl?: string;
  /** 30-second version shown above the full story */
  summary: { problem: string; role: string; decision: string; result: string };
  /** meta bar under hero */
  meta: { label: string; value: string }[];
  sections: Section[];
  /** closing outcome card — optional; when omitted the case study ends after
   *  the last section and flows straight into the prev/next navigation */
  closing?: {
    label: string;
    heading: string;
    text?: string;
    cards: CardItem[];
    tone?: Tone;
  };
}

export interface BlockRendererProps {
  block: Block;
  theme: CaseStudyTheme;
  children?: ReactNode;
}
