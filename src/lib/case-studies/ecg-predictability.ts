import type { CaseStudy } from "./types";

export const ecgPredictability: CaseStudy = {
  id: "ecg-predictability",
  index: "04",
  title: "ECG Predictability",
  behanceUrl: "https://www.behance.net/gallery/257751347/ECG-predictability-gap-in-everyday-cardiac-awareness",
  subtitle: "Context-Aware Cardiac Awareness",
  // original cover, to restore: /design-assets/ecg-predictability-card.jpg
  cover: "/design-assets/cover-ecg-predictability.jpg",
  coverAlt: "Three PulseGuard app screens: home, context awareness and a 30-second reset, on soft mint",
  tags: ["Research", "Interaction", "Health"],
  theme: {
    accent: "#15857A",
    accentSoft: "#E1F3EF",
    accentSoftDark: "rgba(45,212,191,0.14)",
    heroBg: "linear-gradient(135deg, #10292F 0%, #1C474B 100%)",
    heroText: "#FFFFFF",
    closingBg: "linear-gradient(135deg, #10292F 0%, #15605B 100%)",
    chrome: "blueprint",
  },
  hero: {
    label: "CASE STUDY 04 · INTERACTION DESIGN · HEALTH",
    labelPills: [
      { text: "Interaction Design", tone: "teal" },
      { text: "Research-led concept", tone: "cyan" },
    ],
    title: "Closing the\nPredictability Gap",
    paragraph:
      "PulseGuard is a research-led concept for context-aware cardiac awareness, personal pattern reflection and low-friction wellbeing support. It helps working people notice demanding moments and find a small next step, without adding alarm to their day.",
    tags: ["UX Research", "Interaction Design", "Systems Thinking", "Privacy by Default"],
    stats: [
      { value: "5", label: "Evidence Streams Connected", tone: "teal" },
      { value: "6", label: "Research Themes", tone: "blue" },
      { value: "3", label: "Directions Compared", tone: "orange" },
      { value: "10", label: "Screens in the Final Set", tone: "green" },
    ],
  },
  summary: {
    problem: "A heart reading can be available at work and still leave people unsure what it means or what to do next.",
    role: "UX research, interaction and systems design: desk research, interviews and comparing three directions.",
    decision: "Offer a small, optional action before any label. The app never says “you are stressed” and never shares data with employers.",
    result: "A 10-screen concept called PulseGuard. It is not clinically validated, and the next step is testing the prompts with more employees.",
  },
  meta: [
    { label: "Project type", value: "UX Research, Interaction, Systems" },
    { label: "Audience", value: "Corporate employees, 25–45" },
    { label: "Concept", value: "PulseGuard" },
    { label: "Methods", value: "Secondary research, exploratory input, design critique" },
    { label: "Stage", value: "Concept, not clinically validated" },
  ],
  sections: [
    {
      id: "starting-point",
      label: "01 · THE STARTING POINT",
      heading: "Having access to signals is not the same as",
      headingAccent: "knowing what to do next.",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "Health awareness often competes with the workday. A reading can be available and still leave people unsure what it means.",
        },
        {
          type: "quote",
          quote: {
            text: "How might we support a small, timely action without creating alarm, interruption or workplace surveillance?",
            author: "Reframed design question",
            tone: "teal",
          },
        },
        {
          type: "image",
          image: {
            src: "/design-assets/case-studies/ecg-pulseguard-screens.jpg",
            alt: "Three PulseGuard screens: the personal overview, the product introduction and a guided 30-second reset",
            w: 1285,
            h: 1380,
            plain: true,
            caption: "Personal overview · introduction · guided reset",
          },
        },
      ],
    },
    {
      id: "goal",
      label: "02 · PROJECT GOAL",
      heading: "Connect personal context, available signals and",
      headingAccent: "useful guidance.",
      blocks: [
        {
          type: "list",
          ordered: true,
          tone: "teal",
          items: [
            "Understand work patterns and wellbeing awareness.",
            "Explore portable ECG, PPG wearables and notification expectations.",
            "Compare hardware and interaction directions before selecting a concept.",
            "Make privacy, signal quality and medical limitations visible.",
          ],
        },
        {
          type: "callout",
          tone: "orange",
          title: "Scope boundary",
          text: "PulseGuard does not diagnose a condition, confirm that a person is safe or predict a heart attack. Real-world use would require technical, clinical, usability and regulatory validation.",
        },
      ],
    },
    {
      id: "research",
      label: "03 · RESEARCH APPROACH",
      heading: "Human context meets",
      headingAccent: "technical limits.",
      blocks: [
        {
          type: "text",
          text: "Desk research and exploratory qualitative input helped us understand both everyday behaviour and the technology behind portable cardiac monitoring.",
        },
        {
          type: "cards",
          columns: 3,
          tone: "teal",
          cards: [
            { eyebrow: "01", title: "Secondary research", body: "ECG and PPG capabilities, reconstruction research, signal quality and workplace privacy." },
            { eyebrow: "02", title: "Exploratory input", body: "Six professional profiles, one patient interview, and clinician and product/industry input." },
            { eyebrow: "03", title: "Design critique", body: "Interaction design critique connected the evidence to language, privacy and system choices." },
          ],
        },
        {
          type: "text",
          text: "This was exploratory qualitative research, not a representative survey or clinical study. The findings are directional.",
        },
      ],
    },
    {
      id: "findings",
      label: "04 · WHAT WE LEARNED",
      heading: "The opportunity was not simply to",
      headingAccent: "collect more data.",
      blocks: [
        {
          type: "text",
          text: "Six themes shaped the concept. Each finding was translated into a restraint or design implication rather than a feature claim.",
        },
        {
          type: "cards",
          columns: 2,
          tone: "teal",
          cards: [
            { title: "Pressure can be predictable", body: "Presentations, deadlines and unresolved work may repeat, but a person's response can vary from day to day.", tag: "Use context as a prompt for reflection, not proof of a health condition" },
            { title: "Awareness does not guarantee action", body: "People may recognise that they need a pause and still feel unable to step away from unfinished work.", tag: "Offer small, realistic actions that fit into the moment" },
            { title: "A label can increase pressure", body: "A blunt “you are stressed” notification can feel inaccurate or anxiety-inducing.", tag: "Lead with a choice or action and use neutral language" },
            { title: "Patterns are personal", body: "The same recurring work event does not always lead to the same physical or emotional response.", tag: "Frame patterns as transparent observations, not universal rules" },
            { title: "Trust depends on data ownership", body: "Sensitive health information creates concern when it may be visible inside a workplace.", tag: "Keep the experience private by default and exclude employer rankings" },
            { title: "Signal quality matters", body: "Motion, contact, fit and device limits can change the reliability of a wearable or portable reading.", tag: "Show uncertainty, missing data and clear routes to professional support" },
          ],
        },
        {
          type: "callout",
          tone: "teal",
          title: "Design opportunity",
          text: "An alert is only useful when it feels relevant, trustworthy, private and possible to act on.",
        },
      ],
    },
    {
      id: "principles",
      label: "05 · DESIGN PRINCIPLES",
      heading: "Action before label.",
      headingAccent: "Context before interruption.",
      blocks: [
        {
          type: "list",
          ordered: true,
          tone: "teal",
          items: [
            "Context before interruption — consider when a prompt may be relevant, not just whether a signal changed.",
            "Action before label — offer a practical next step instead of a confident emotional or medical claim.",
            "Uncertainty made visible — use personal summaries only when enough reliable information exists.",
            "Privacy by default — health information belongs to the user, and employer visibility is not core.",
            "Safety over engagement — never imply that the concept can rule out danger or predict an event.",
          ],
        },
      ],
    },
    {
      id: "user",
      label: "06 · USER & JOURNEY",
      heading: "The useful moment may come",
      headingAccent: "before pressure peaks.",
      blocks: [
        {
          type: "panel",
          title: "Arjun · 28–34 · Corporate professional",
          tone: "teal",
          rows: [
            { left: "Context", right: "Desk-heavy or hybrid work, competing priorities, meetings, changing requirements and long workdays." },
            { left: "Behaviours", right: "Focuses on deadlines and may postpone breaks. Wants to remain productive without ignoring wellbeing." },
            { left: "Needs", right: "Guidance that is discreet, practical and understandable." },
            { left: "Frustrations", right: "Generic notifications that interrupt without helping, ambiguous scores without explanation, and uncertainty about data reliability and employer visibility." },
          ],
          note: "A composite persona based on exploratory themes, not a claim that all corporate employees share the same behaviours.",
        },
        { type: "subheading", text: "Mapping the current experience" },
        {
          type: "cards",
          columns: 3,
          tone: "teal",
          cards: [
            { eyebrow: "Start of day", title: "Tasks and meetings take priority", body: "Set preferences and sharing choices clearly." },
            { eyebrow: "Pressure builds", title: "A deadline becomes the focus", body: "Use approved context to judge whether a prompt may be useful." },
            { eyebrow: "Signals may change", title: "The user may, or may not, notice", body: "Do not assume context establishes a physical state." },
            { eyebrow: "Work continues", title: "A break may feel impractical", body: "Offer a short, optional action that fits the moment." },
            { eyebrow: "After the event", title: "Reflection often happens late", body: "Support pattern reflection without turning it into a diagnosis." },
          ],
        },
      ],
    },
    {
      id: "concepts",
      label: "07 · CONCEPT EXPLORATION",
      heading: "Three directions,",
      headingAccent: "one selected system.",
      blocks: [
        {
          type: "text",
          text: "We compared contextual relevance, signal access, actionability, feasibility and trust qualitatively, without inventing numerical scores.",
        },
        {
          type: "cards",
          columns: 3,
          cards: [
            { eyebrow: "A · Context", title: "Context-aware system", body: "Uses user-approved routines and work context to offer a timely prompt before or during a demanding situation.", pills: ["Relevant to the workday"], tag: "Unresolved: context cannot infer a condition", tone: "neutral" },
            { eyebrow: "B · Hardware", title: "Smart fingertip patch", body: "Explores PPG, motion and temperature sensing for more continuous access to personal signal trends.", pills: ["Tangible sensing direction"], tag: "Unresolved: reliability requires validation", tone: "neutral" },
            { eyebrow: "C · Selected", title: "Hybrid PulseGuard", body: "Uses your context, available wearable data, reflections and optional ECG checks to suggest clear next steps.", pills: ["Context + a clear next step"], tag: "Unresolved: technical and clinical feasibility", tone: "teal" },
          ],
        },
      ],
    },
    {
      id: "system",
      label: "08 · HOW IT WORKS",
      heading: "A calm layer between daily pressure and",
      headingAccent: "cardiac awareness.",
      blocks: [
        {
          type: "flow",
          label: "Proposed interaction and data flow",
          items: ["Consent", "Check", "Reflect", "Offer", "Explain"],
        },
        {
          type: "list",
          tone: "teal",
          items: [
            "Consent — the user chooses which compatible data and context sources to connect.",
            "Check — the concept checks availability and signal quality before using information.",
            "Reflect — sufficient data may be compared with the person's own pattern.",
            "Offer — a short, optional action can be suggested without labelling the user.",
            "Explain — limits, supported ECG options and professional next steps remain visible.",
          ],
        },
      ],
    },
    {
      id: "interface",
      label: "09 · INTERFACE",
      heading: "Designed to inform",
      headingAccent: "without creating alarm.",
      blocks: [
        {
          type: "text",
          text: "The final UI set groups the experience by user task, with calm, non-diagnostic language, low-effort interventions, and the data source and period always visible.",
        },
        {
          type: "cards",
          columns: 2,
          tone: "teal",
          cards: [
            { eyebrow: "Awareness", title: "Personal overview", body: "Combines selected calendar context with an optional pre-event check-in." },
            { eyebrow: "Awareness", title: "Pre-event nudge", body: "Offers a brief, optional reset without making a health-risk prediction." },
            { eyebrow: "Action", title: "Guided reset", body: "A calm 30-second micro-session that remains easy to end or dismiss." },
            { eyebrow: "Reflection", title: "Post-event reflection", body: "Captures a private self-report to support personal reflection over time." },
            { eyebrow: "Reflection", title: "Patterns and timeline", body: "Frames recurring check-ins as observations rather than proof of cause or cardiac risk." },
            { eyebrow: "Privacy", title: "Privacy and permissions", body: "Keeps sources, controls and zero-employer-exposure principles understandable." },
            { eyebrow: "Safety", title: "ECG companion guidance", body: "Explains compatible-device preparation, signal quality and clinical limitations." },
            { eyebrow: "Safety", title: "Safety and support", body: "Prioritises urgent medical help over waiting for an app reading." },
          ],
        },
        {
          type: "callout",
          tone: "teal",
          title: "Screening is not diagnosis",
          text: "A context cue or wearable trend is not evidence that a cardiac event is occurring, and an ordinary reading cannot rule out a serious problem.",
        },
      ],
    },
    {
      id: "outcome",
      label: "10 · OUTCOME & NEXT STEPS",
      heading: "A research-informed direction,",
      headingAccent: "not proof of health outcomes.",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "The work moved from a broad technology-led question toward a more specific interaction model grounded in consent, context, uncertainty and a useful next step. No clinical performance, prediction accuracy or user-impact result has been established by this project.",
        },
        { type: "subheading", text: "What needs to happen next" },
        {
          type: "list",
          ordered: true,
          tone: "teal",
          items: [
            "Validate the problem and language — test whether prompts feel supportive, intrusive or anxiety-inducing with a broader group of employees.",
            "Test timing and actionability — compare timing, wording, action length and dismissal in real work routines.",
            "Evaluate privacy and transparency — test permissions, retention, source explanations and understanding of what is not inferred.",
            "Verify device feasibility — assess motion artefacts, skin contact, quality indicators and missing-data states with specialists.",
            "Establish clinical boundaries — seek clinical, safety and regulatory input before making any health-related interpretation.",
          ],
        },
        {
          type: "quote",
          quote: {
            text: "More sensing does not automatically create more useful awareness.",
            author: "Reflection",
            tone: "teal",
          },
        },
      ],
    },
  ],
};
