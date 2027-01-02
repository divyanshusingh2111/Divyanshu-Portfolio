import type { CaseStudy } from "./types";

export const googlePayLite: CaseStudy = {
  id: "google-pay-lite",
  index: "05",
  title: "Google Pay Lite",
  behanceUrl: "https://www.behance.net/gallery/252727967/Google-Pay-Lite-A-Lite-Digital-Payment-App",
  subtitle: "Designing Payment for Real Women",
  // original cover, to restore: /design-assets/google-pay-lite-card.jpg
  cover: "/design-assets/cover-google-pay-lite.jpg",
  coverAlt: "Phone showing the G Pay Lite logo, on soft blue",
  tags: ["UPI", "Fintech", "UX Research"],
  theme: {
    accent: "#1A73E8",
    accentSoft: "#E8F0FE",
    accentSoftDark: "rgba(123,170,247,0.14)",
    heroBg: "linear-gradient(135deg, #0F1B33 0%, #1D3561 100%)",
    heroText: "#FFFFFF",
    closingBg: "linear-gradient(135deg, #0F1B33 0%, #1D3561 100%)",
    chrome: "fintech",
  },
  hero: {
    label: "CASE STUDY 05 · UPI · FINTECH · UX DESIGN",
    labelPills: [
      { text: "UPI", tone: "blue" },
      { text: "Fintech", tone: "green" },
      { text: "UX Design", tone: "yellow" },
    ],
    title: "Google\nPay Lite",
    gradientWords: "Google",
    paragraph:
      "Designing payment for real women. A UX research project exploring why small-business women struggle with digital payments, and designing an app that finally works for them.",
    tags: ["Field Research", "Interviews", "Task Testing", "Information Architecture"],
    stats: [
      { value: "5", label: "Users Interviewed", tone: "blue" },
      { value: "3", label: "Research Methods", tone: "red" },
      { value: "2", label: "Payment Apps Compared", tone: "yellow" },
      { value: "0", label: "Extra Steps to Scan a QR", tone: "green" },
    ],
  },
  summary: {
    problem: "Women running small home businesses could not tell whether a payment had gone through, so they sent ₹10 tests or asked someone else to check.",
    role: "UX researcher in a team of three, running field observation, five interviews and task tests on GPay and PhonePe.",
    decision: "Open straight to the QR scanner and show live payment status, so there is never a silent “Processing…” screen.",
    result: "An app concept with zero extra steps to scan a QR, and a clear next action when a payment fails.",
  },
  meta: [
    { label: "Role", value: "UX Researcher" },
    { label: "Method", value: "Field + Interview" },
    { label: "Year", value: "2026" },
    { label: "Team", value: "Divyanshu, Divyanshi, Kanishka" },
    { label: "Type", value: "Research project and app concept" },
  ],
  sections: [
    {
      id: "problem",
      label: "01 · CONTEXT & PROBLEM",
      heading: "The problem is not the technology.",
      headingAccent: "It is the design.",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "India has 350M+ UPI users and 10 billion transactions every month. But most of that growth was designed for people who are already comfortable with smartphones, not for the tailor who takes ₹200 orders from her doorstep.",
        },
        {
          type: "stats",
          items: [
            { value: "350M+", label: "UPI users in India", tone: "blue" },
            { value: "10B+", label: "Monthly transactions", tone: "blue" },
            { value: "60%+", label: "Small vendor usage", tone: "blue" },
          ],
        },
        {
          type: "callout",
          tone: "blue",
          title: "Problem statement",
          text: "Women running small home-based businesses (tailors, boutique owners, knitters) struggle to complete digital payments with confidence. The interface gives unclear feedback, the steps are overwhelming, and when a network delay hits, they have no idea if their money went through or not.",
        },
        {
          type: "text",
          text: "And so they work around it. They send ₹10 first to “test” the number. They ask their husband to check. They avoid unfamiliar features entirely.",
        },
      ],
    },
    {
      id: "users",
      label: "02 · MEET THE USERS",
      heading: "Two women. Two businesses.",
      headingAccent: "The same fear.",
      blocks: [
        {
          type: "text",
          text: "We spoke with women running small income-generating businesses from home. Both use UPI. Neither feels fully in control of it.",
        },
        {
          type: "callout",
          tone: "yellow",
          title: "Device reality",
          text: "Budget Android phones with low storage, patchy internet and small screens. Not flagships.",
        },
        {
          type: "cards",
          columns: 2,
          cards: [
            { eyebrow: "Home-based tailor", title: "Rekha, 38", body: "Afraid money went to the wrong person. The “Processing…” screen causes real anxiety. Avoids anything she doesn't already know.", pills: ["Uses UPI daily", "QR scan only", "Low digital literacy"], tone: "blue" },
            { eyebrow: "Boutique owner", title: "Vinita, 42", body: "Afraid of sending the wrong amount. Needs a second confirmation before every payment. Won't try new features without someone watching.", pills: ["Uses UPI occasionally", "QR + test payments", "Avoids new features"], tone: "green" },
          ],
        },
        {
          type: "quote",
          quote: { text: "Paise galat jagah chale gaye toh?", translation: "What if the money goes to the wrong place?", author: "Rekha", tone: "blue" },
        },
        {
          type: "quote",
          quote: { text: "Pehle ₹10 bhej ke check kar leti hoon.", translation: "I always send ₹10 first to make sure it works.", author: "Vinita", tone: "green" },
        },
      ],
    },
    {
      id: "research",
      label: "03 · RESEARCH APPROACH",
      heading: "We watched them pay.",
      headingAccent: "Then we asked why.",
      blocks: [
        {
          type: "text",
          text: "Three research methods, five users, two competing apps: GPay and PhonePe. We wanted to see what real payment behaviour looks like, not what users say they do.",
        },
        {
          type: "cards",
          columns: 3,
          tone: "blue",
          cards: [
            { title: "Contextual observation", body: "Watched users complete payments in their own space, on their own phones, during real transactions." },
            { title: "Interviews (5 users)", body: "One-on-one conversations about past mistakes, workarounds, and what makes them trust an app." },
            { title: "Task testing", body: "Asked users to complete the same payment on GPay, then PhonePe, and watched where they got stuck." },
          ],
        },
        { type: "subheading", text: "Key findings" },
        {
          type: "list",
          ordered: true,
          tone: "blue",
          items: [
            "QR scan is the primary, and often only, behaviour. Everything else is noise.",
            "Users follow habits, not understanding. They don't know how it works, they just know what to tap.",
            "Fear of a wrong payment leads to a workaround: the ₹10 test transfer, a fix invented by the user.",
            "Network delay creates real anxiety. A spinning loader with no message feels like something went wrong.",
          ],
        },
      ],
    },
    {
      id: "insights",
      label: "04 · PAIN POINTS & INSIGHTS",
      heading: "What breaks trust,",
      headingAccent: "in their words.",
      blocks: [
        {
          type: "cards",
          columns: 2,
          tone: "red",
          cards: [
            { eyebrow: "During a network delay with no feedback", title: "“Payment stuck hai ya ho gaya?”", body: "Is the payment stuck, or did it go through?" },
            { eyebrow: "After a QR that showed an unfamiliar name", title: "“Galat number pe paise chale gaye?”", body: "Did the money go to the wrong number?" },
          ],
        },
        {
          type: "pills",
          label: "Where the experience breaks down",
          tone: "red",
          items: ["Too many options on home screen", "Hard to find key actions", "No clear processing state", "Failure messages are confusing", "Hidden actions feel like they don't exist"],
        },
        { type: "subheading", text: "What we learned about these users" },
        {
          type: "cards",
          columns: 2,
          tone: "blue",
          cards: [
            { title: "App-trained, not digitally skilled", body: "They know which buttons to tap in GPay. Move them to a new app and they're lost, because they never understood the underlying logic." },
            { title: "Trust breaks at two moments", body: "During the processing screen and after a payment failure. These are the two moments the app goes silent when users need it most." },
            { title: "Invisible = nonexistent", body: "If a feature isn't visible on the first screen, it doesn't exist for these users. They won't search. They won't scroll." },
            { title: "Safety beats speed", body: "They will take an extra step if it means confirming the amount and recipient. Speed is not their priority. Certainty is." },
          ],
        },
      ],
    },
    {
      id: "benchmark",
      label: "05 · BENCHMARK · GOOGLE PAY",
      heading: "GPay gets a lot right.",
      headingAccent: "But not for these users.",
      blocks: [
        {
          type: "text",
          text: "Google Pay is the most familiar app our users had. Analysing it helped us understand what to keep and what to leave behind.",
        },
        {
          type: "compare",
          works: [
            "QR scan is front-and-centre, which aligns with how users actually pay.",
            "Familiar interface: most users have some experience with it.",
            "Recent contacts are visible, which reduces re-entry effort.",
          ],
          fails: [
            "Feature overload: the home screen has too many options to process.",
            "The processing screen shows nothing useful during network delays.",
            "Key actions, like checking history, are buried.",
            "Failure messages don't clearly say “your money was not deducted”.",
          ],
        },
        {
          type: "gallery",
          compact: true,
          images: [
            { src: "/design-assets/case-studies/gpay-lite-current-home.jpg", alt: "Google Pay home screen today, with a banner, shortcuts, offers, contacts and bills competing for space", w: 480, h: 641, plain: true, caption: "Google Pay today: home" },
            { src: "/design-assets/case-studies/gpay-lite-current-limit.jpg", alt: "Google Pay payment limit message in a red box that asks the person to retry after 24 hours", w: 480, h: 641, plain: true, caption: "Google Pay today: limit reached" },
          ],
        },
      ],
    },
    {
      id: "design",
      label: "06 · DESIGN PRINCIPLES & DECISIONS",
      heading: "We built around one rule:",
      headingAccent: "clarity over features.",
      blocks: [
        {
          type: "cards",
          columns: 2,
          tone: "green",
          cards: [
            { title: "Clarity over features", body: "Every screen shows only what the user needs right now. Nothing extra. No suggestions to explore." },
            { title: "Trust over speed", body: "We added a confirmation step, not removed it. Users feel safer when they can double-check before sending." },
            { title: "Recognition over memory", body: "Labels, icons and states are always visible. Users should never have to remember what a button does." },
            { title: "Designed for constraints", body: "Works on budget phones, slow connections and small screens. Low storage, low bandwidth, still fully usable." },
          ],
        },
        {
          type: "panel",
          title: "Key decision: auto-scan first",
          tone: "blue",
          rows: [
            { left: "Opens to the scanner", right: "No home screen to navigate and no menu to open. Paying via QR takes zero extra steps." },
            { left: "Clear bottom panel", right: "Quick access to activity and history." },
            { left: "Strong exit (Mini Home)", right: "Users always know how to get back." },
            { left: "Live transaction status", right: "Visible and real-time, with no guessing." },
          ],
        },
        {
          type: "gallery",
          columns: 3,
          images: [
            { src: "/design-assets/case-studies/gpay-lite-home-scan.jpg", alt: "Google Pay Lite home screen opening straight to the QR scanner, with last payment, scan, send and receive", w: 480, h: 641, plain: true, caption: "Scan first" },
            { src: "/design-assets/case-studies/gpay-lite-enter-amount.jpg", alt: "Enter amount screen with a large amount, keypad and one clear Pay button", w: 480, h: 641, plain: true, caption: "Confirm amount" },
            { src: "/design-assets/case-studies/gpay-lite-payment-failed.jpg", alt: "Payment detail screen explaining a failed payment and offering a clear next action", w: 480, h: 641, plain: true, caption: "Clear failure state" },
          ],
        },
        { type: "subheading", text: "Information architecture" },
        {
          type: "list",
          ordered: true,
          tone: "blue",
          items: [
            "Scan (Home) — camera opens immediately",
            "Pay Flow — amount, confirm, send",
            "Enter Number — manual fallback option",
            "Activity — all past transactions",
            "Mini Home — safe exit from any screen",
          ],
        },
        {
          type: "flow",
          label: "User flow · scan & pay",
          items: ["Open App", "Scan QR", "Detect amount", "Confirm details", "Processing (with status)", "Success, or Failure + Retry"],
        },
      ],
    },
    {
      id: "impact",
      label: "07 · IMPACT & KEY LEARNINGS",
      heading: "Fewer steps.",
      headingAccent: "More confidence.",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "Removing a single step from the most frequent action isn't minor. It's the difference between a payment someone completes and one they abandon.",
        },
        {
          type: "cards",
          columns: 2,
          cards: [
            { eyebrow: "↓ Less", title: "Steps in primary flow", body: "Scan-first removes friction before it starts.", tone: "blue" },
            { eyebrow: "↓ Less", title: "Cognitive load", body: "Fewer choices, clearer layout.", tone: "blue" },
            { eyebrow: "↑ More", title: "Trust during processing", body: "Real-time status, no silent loaders.", tone: "green" },
            { eyebrow: "↑ More", title: "Clarity for low-literacy users", body: "Designed for recognition, not recall.", tone: "green" },
          ],
        },
        { type: "subheading", text: "Key learnings" },
        {
          type: "list",
          ordered: true,
          tone: "blue",
          items: [
            "Simplification is harder than adding features — every feature we removed was a fight. But less, when it's the right less, builds far more trust.",
            "Trust is the core of fintech UX — these users don't need more features. They need to feel like they won't make an irreversible mistake.",
            "Designing for constraints improves usability for everyone — building for slow networks and small screens made the app better for all users.",
          ],
        },
        {
          type: "image",
          image: {
            src: "/design-assets/case-studies/gpay-lite-concept.jpg",
            alt: "Phone mockup showing the G Pay Lite logo on a white launch screen",
            w: 960,
            h: 1078,
            plain: true,
            caption: "Google Pay Lite · concept",
          },
        },
      ],
    },
  ],
};
