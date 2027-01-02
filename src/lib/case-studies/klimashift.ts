import type { Block, CaseStudy, ImageItem } from "./types";

/* Whole screens: used in the gallery and behind each zoomed-in crop */
const SCREENS = {
  "home": { src: "/design-assets/case-studies/klimashift-dashboard-home.jpg", w: 1200, h: 1355, alt: "KlimaShift home dashboard with KPI cards, portfolio table, distribution donut and map view", browserUrl: "klimashift.app/home", frameTag: "Portfolio Overview" },
  "buildings": { src: "/design-assets/case-studies/klimashift-dashboard-buildings.jpg", w: 1200, h: 800, alt: "Buildings geographic map view with pins and buildings list table", browserUrl: "klimashift.app/buildings", frameTag: "Geographic Map" },
  "building-detail": { src: "/design-assets/case-studies/klimashift-dashboard-building-detail.jpg", w: 1200, h: 733, alt: "Building detail page with contact card, overview stats and scatter plot", browserUrl: "klimashift.app/assets", frameTag: "Building Detail" },
  "assets": { src: "/design-assets/case-studies/klimashift-dashboard-assets.jpg", w: 1200, h: 1160, alt: "Assets dashboard with equipment tables and thumbnails", browserUrl: "klimashift.app/assets/detail", frameTag: "Asset Detail" },
  "ai-advisor": { src: "/design-assets/case-studies/klimashift-dashboard-ai-advisor.jpg", w: 1200, h: 1952, alt: "Avrio Advisor AI diagnostics energy overview metric grid", browserUrl: "klimashift.app/avrio", frameTag: "AI Diagnostics", tall: true },
  "ai-insights": { src: "/design-assets/case-studies/klimashift-dashboard-ai-insights.jpg", w: 1200, h: 711, alt: "AI Insights modal with purple header about high energy consumption", browserUrl: "klimashift.app/avrio/insights", frameTag: "AI Insights" },
  "avrio-tools": { src: "/design-assets/case-studies/klimashift-dashboard-avrio-tools.jpg", w: 1200, h: 1035, alt: "Avrio Tools with building comparison line charts and seasonal comparisons", browserUrl: "klimashift.app/tools", frameTag: "Avrio Tools", tall: true },
  "savings": { src: "/design-assets/case-studies/klimashift-dashboard-savings.jpg", w: 1200, h: 800, alt: "Savings analytics dashboard with stat cards and building details table", browserUrl: "klimashift.app/savings", frameTag: "Financial ROI" },
  "tickets": { src: "/design-assets/case-studies/klimashift-dashboard-tickets.jpg", w: 1200, h: 1006, alt: "Maintenance ticket queue dashboard with status counters and ticket cards", browserUrl: "klimashift.app/maintenance", frameTag: "Ticket Queue" },
  "onboarding": { src: "/design-assets/case-studies/klimashift-dashboard-onboarding.jpg", w: 1200, h: 800, alt: "Four-step onboarding wizard with Add Building Details form", browserUrl: "klimashift.app/onboarding", frameTag: "Onboarding" },
} satisfies Record<string, ImageItem>;

/** One point beside a zoomed-in crop (klimashift-zoom-*.jpg) of one of the screens above. */
const spotlight = (
  crop: string,
  [w, h]: [number, number],
  alt: string,
  full: keyof typeof SCREENS,
  point: { title: string; text: string; points?: string[]; wide?: boolean },
): Block => ({
  type: "spotlight",
  ...point,
  zoom: { src: `/design-assets/case-studies/klimashift-zoom-${crop}.jpg`, w, h, alt },
  full: SCREENS[full],
});

export const klimashift: CaseStudy = {
  id: "klimashift",
  index: "01",
  title: "KlimaShift",
  subtitle: "AI Energy Intelligence Platform",
  // original cover, to restore: /design-assets/klimashift-card.jpg
  cover: "/design-assets/cover-klimashift.jpg",
  coverAlt: "KlimaShift home dashboard with building totals, a portfolio table, a store map and top alerts, on soft peach",
  tags: ["Dashboard", "AI", "SaaS"],
  theme: {
    accent: "#E07A5F",
    accentSoft: "#FFE9E0",
    accentSoftDark: "rgba(224,122,95,0.15)",
    heroBg: "linear-gradient(135deg, #1A1D21 0%, #22252A 100%)",
    heroText: "#FFFFFF",
    closingBg: "linear-gradient(135deg, #1E2124 0%, #26292E 100%)",
    chrome: "blueprint",
  },
  hero: {
    label: "CASE STUDY 01 · AI ENERGY MANAGEMENT · ENTERPRISE SAAS",
    title: "KlimaShift",
    paragraph:
      "An AI dashboard that shows restaurant chains where their energy goes, which building needs attention first, and what fixing it is worth.",
    tags: ["Enterprise SaaS", "AI/ML Integration", "IoT Sensors", "Multi-site Operations", "Energy Management"],
    stats: [
      { value: "500+", label: "Building Owners Served", tone: "green" },
      { value: "40%", label: "Less Onboarding Time", tone: "orange" },
      { value: "50+", label: "Internal Admin Users", tone: "blue" },
      { value: "30%", label: "Faster Development", tone: "purple" },
    ],
    image: {
      src: "/design-assets/case-studies/klimashift-dashboard-home-top.jpg",
      w: 1200,
      h: 640,
      alt: "KlimaShift home dashboard with building totals, a portfolio table and a store map",
      browserUrl: "klimashift.app/home",
      frameTag: "Home · sample data",
      wide: true,
    },
  },
  summary: {
    problem: "Restaurant groups with 4–10 branches found energy leaks and failing equipment only after the damage was done, often from the monthly bill.",
    role: "Lead product designer since Sep 2023. I lead UX for the dashboard, designed the AR app for adding equipment on site, and set up the design system.",
    decision: "Rank buildings by how serious the issue is and pair each one with a next step, instead of showing managers raw data tables.",
    result: "Serves 500+ small building owners. Client onboarding takes 40% less time, and the design system sped up development by 30%.",
  },
  meta: [
    { label: "Role", value: "Lead Product Designer" },
    { label: "Company", value: "KlimaShift (Full-time)" },
    { label: "Timeline", value: "Sep 2023 — Present · Ongoing" },
    { label: "Backed by", value: "Schneider Electric & Shell Petroleum" },
    { label: "Team", value: "CEO, CTO, 4 Engineers, 2 Data Scientists" },
    { label: "Platform", value: "Enterprise SaaS · Web + Mobile" },
  ],
  sections: [
    {
      id: "problem",
      label: "01 · PROBLEM STATEMENT",
      heading: "The Visibility Gap in Multi-Site Energy",
      headingAccent: "Operations",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "Multi-site food retailers managing 4–10 branches can't see where their energy goes. Facility managers rely on monthly utility bills and word of mouth from on-site staff, so they discover equipment failures and energy leaks only after they have cost real money.",
        },
        {
          type: "cards",
          tone: "orange",
          cards: [
            {
              title: "Hidden energy leaks",
              body: "High use at one branch disappeared inside the company total. Hauz Khas had the highest peak demand, with no way to find out why.",
              icon: "square",
            },
            {
              title: "Faults found too late",
              body: "Freezer failures were noticed only after the stock had spoiled.",
              icon: "square",
            },
            {
              title: "Penalties nobody could explain",
              body: "Uneven electrical load and low power factor added charges to the bill that managers could not trace.",
              icon: "square",
            },
          ],
        },
      ],
    },
    {
      id: "ia",
      label: "02 · INFORMATION ARCHITECTURE",
      heading: "Single Source of Truth —",
      headingAccent: "Navigation Model",
      blocks: [
        {
          type: "text",
          text: "The sidebar moves from the big picture to single tasks. People start with the whole portfolio and only go deeper when something needs attention, which keeps alerts from becoming noise.",
        },
        spotlight("portfolio", [537, 506], "Portfolio totals and building table, zoomed in", "home", {
          title: "Start with every building",
          text: "Home shows totals for the whole portfolio and one row per building. High-priority tickets and low power factor are in red, so problem sites are easy to spot.",
        }),
        spotlight("buildings", [612, 500], "Map of buildings with a list of connected sites, zoomed in", "buildings", {
          title: "Find the site that needs help",
          text: "Buildings puts every site on a map, with a list below that shows whether its utility account and meter are connected.",
        }),
        spotlight("building", [600, 388], "Counts of users, assets, controllers and sensors at one building, zoomed in", "building-detail", {
          title: "Open one building",
          text: "The building page counts its users, assets, controllers and temperature sensors. From here, managers go down to a single appliance.",
        }),
      ],
    },
    {
      id: "onboarding",
      label: "03 · ONBOARDING WORKFLOW",
      heading: "4-Stage Linear",
      headingAccent: "Setup Wizard",
      blocks: [
        spotlight("onboarding", [808, 565], "Setup wizard on the Add Building step, zoomed in", "onboarding", {
          title: "Always see what is left",
          text: "Sites rarely have everything ready on day one. The four steps stay in view at the top, and people can skip one and come back to it.",
        }),
        {
          type: "stages",
          items: [
            { stage: "01", title: "Add Building", body: "Entry of foundational metadata: floor area (Sq. Ft.), brand, geographic coordinates.", tone: "orange" },
            { stage: "02", title: "Add Assets", body: "Categorize specific appliances — Deep Fryers, HVAC units, Ovens, Chillers.", tone: "orange" },
            { stage: "03", title: "Add Users", body: "Multi-user assignment with role definitions: Manager, Building Manager, Technician, Admin.", tone: "orange" },
            { stage: "04", title: "Add Utility", body: "Upload historical utility bills for baseline usage analysis and consumption profiles.", tone: "orange" },
          ],
        },
      ],
    },
    {
      id: "advisor",
      label: "04 · AVRIO ADVISOR",
      heading: "AI-Ranked Building",
      headingAccent: "Diagnostics",
      blocks: [
        spotlight("advisor", [967, 382], "Ranked list of buildings with the issue, the metric and a suggested next step, zoomed in", "ai-insights", {
          title: "The worst building comes first, with a next step",
          text: "Avrio Advisor ranks buildings by how serious the issue is. Each row names the problem in red, shows the reading behind it and suggests what to do, so nobody has to search raw data tables.",
          points: [
            "Hauz Khas ranks first for energy use and peak demand, so the advice is an energy audit.",
            "Jor Bagh is marked in green as the efficient site to copy.",
          ],
          wide: true,
        }),
      ],
    },
    {
      id: "telemetry",
      label: "05 · EQUIPMENT DETAIL",
      heading: "Interactive Asset",
      headingAccent: "Intelligence",
      blocks: [
        spotlight("assets", [530, 430], "Asset list with appliance photos, zoomed in", "assets", {
          title: "Recognise equipment at a glance",
          text: "Photos sit beside each appliance type, with its count, tickets and maintenance cost in the same row.",
          points: [
            "Each asset page shows technical specs next to live readings.",
            "Ticket history sits on the same page, so technicians see recurring faults.",
          ],
        }),
      ],
    },
    {
      id: "optimization",
      label: "06 · AVRIO TOOLS",
      heading: "The system suggests,",
      headingAccent: "people decide",
      blocks: [
        {
          type: "text",
          text: "The system can suggest a better setup, but people make the call. Try both tools below with sample data: even out the electrical load, then spread out start times to lower the peak.",
        },
        { type: "loadPlayground" },
        spotlight("compare", [958, 280], "Line chart comparing energy use at three buildings, zoomed in", "avrio-tools", {
          title: "Compare buildings before changing anything",
          text: "Managers pick the sites to compare and see their energy use on one chart. From there they can balance phases or stagger start times. Critical refrigeration can be set to “Always ON”, so it is never delayed.",
          wide: true,
        }),
      ],
    },
    {
      id: "maintenance",
      label: "07 · MAINTENANCE & TICKET SYSTEM",
      heading: "Closing the Diagnostic",
      headingAccent: "Loop",
      blocks: [
        spotlight("tickets", [681, 542], "Ticket counts by status and ticket cards, zoomed in", "tickets", {
          title: "Every alert becomes a job",
          text: "Alerts turn into tickets with a priority, a status and a due date. Colour separates open, on-hold and closed work.",
          points: [
            "Default deadlines: high priority 1 day, medium 3 days, low 4 days.",
            "Expenses export as CSV for the accounts team.",
          ],
        }),
      ],
    },
    {
      id: "savings",
      label: "08 · FINANCIAL ROI & SAVINGS",
      heading: "Show what each fix",
      headingAccent: "is worth",
      blocks: [
        spotlight("savings", [622, 472], "Savings screen with total losses, power factor savings and potential savings, zoomed in", "savings", {
          title: "Put a price on waiting",
          text: "The Savings screen puts losses and possible savings side by side, so managers can decide what to fix first. The rupee figures are sample data from that screen.",
        }),
        {
          type: "stats",
          items: [
            { value: "₹20,345", label: "Total Losses", sub: "Sample data", tone: "orange" },
            { value: "₹2,30,345", label: "Total APFC Saving", sub: "Sample data, power factor correction", tone: "cyan" },
            { value: "₹1,78,967", label: "Total Potential Saving", sub: "Sample data", tone: "green" },
          ],
        },
        {
          type: "panel",
          title: "ENERGY CHARGE BREAKDOWN — HAUZ KHAS (SAMPLE)",
          rows: [
            { left: "ENERGY CHARGE", right: "₹12,450 — 61% of total bill", tone: "orange" },
            { left: "FIXED CHARGE", right: "₹4,200 — 21% of total bill", tone: "purple" },
            { left: "TIME-OF-DAY (TOD)", right: "₹3,695 — 18% of total bill", tone: "cyan" },
          ],
        },
      ],
    },
    {
      id: "gallery",
      label: "09 · DASHBOARD SCREEN GALLERY",
      heading: "KlimaShift —",
      headingAccent: "All Screens",
      blocks: [
        {
          type: "text",
          text: "Final dashboard screens, from the portfolio home to Avrio Advisor and the tools. They use sample data for a restaurant chain called 'Burger Bites'.",
        },
        {
          type: "gallery",
          images: [
            SCREENS["home"],
            SCREENS["buildings"],
            SCREENS["building-detail"],
            SCREENS["assets"],
            SCREENS["ai-advisor"],
            SCREENS["ai-insights"],
            SCREENS["avrio-tools"],
            SCREENS["savings"],
            SCREENS["tickets"],
            SCREENS["onboarding"],
          ],
        },
      ],
    },
  ],
  closing: {
    label: "10 · KEY LEARNINGS & DESIGN PRINCIPLES",
    heading: "Trust Over Absolute Automation",
    text: "Domain experts don't want magic — they want instruments they can trust. Three principles shaped every system decision.",
    cards: [
      {
        title: "Experts Need Visible Control",
        body: "Domain specialists don't want automation that hides details. They need clear control over system rules and transparent feedback on every automated decision.",
      },
      {
        title: "Hierarchy Mitigates Alarm Fatigue",
        body: "A structured data hierarchy — portfolio → building → asset → sensor — prevents cognitive overload. Users navigate 'down' only when context requires it.",
      },
      {
        title: "ROI Visibility Drives Adoption",
        body: "Connecting optimization actions (Peak Load Stagger) directly to financial outcomes (ToD savings) transformed the app from passive monitoring to active management.",
      },
    ],
  },
};
