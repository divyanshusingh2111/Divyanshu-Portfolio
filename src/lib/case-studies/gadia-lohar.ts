import type { CaseStudy } from "./types";

export const gadiaLohar: CaseStudy = {
  id: "gadia-lohar",
  index: "06",
  title: "Gadia Lohar",
  behanceUrl: "https://www.behance.net/gallery/252790487/An-Ethnographic-Research-Gadia-Lohar",
  subtitle: "Ethnographic & Cognitive Study",
  // original cover, to restore: /design-assets/gadia-lohar-card.jpg
  cover: "/design-assets/cover-gadia-lohar.jpg",
  coverAlt: "Handmade iron tools and pans beside two phones showing LoharCraft orders on WhatsApp, on soft sand",
  tags: ["Ethnography", "Research", "Commerce"],
  theme: {
    accent: "#B5392E",
    accentSoft: "#F8E9E6",
    accentSoftDark: "rgba(248,126,137,0.14)",
    heroBg: "linear-gradient(135deg, #2B2A29 0%, #57271F 100%)",
    heroText: "#F5F1EA",
    closingBg: "linear-gradient(135deg, #2B2A29 0%, #57271F 100%)",
    chrome: "blueprint",
  },
  hero: {
    label: "CASE STUDY 06 · ETHNOGRAPHIC + COGNITIVE STUDY · DEHRADUN · 2025",
    labelPills: [
      { text: "Ethnographic + Cognitive Study", tone: "red" },
      { text: "Dehradun · 2025", tone: "orange" },
    ],
    title: "Gadia Lohar\n(Bagri) Community",
    paragraph:
      "A design research case study exploring the cognitive mindset, ethnographic practices and livelihood challenges of nomadic ironsmiths living in Dehradun, descendants of Maharana Pratap's oath-keepers.",
    tags: ["Ethnography", "Empathy Mapping", "Personas", "Ideation", "WhatsApp Commerce"],
    stats: [
      { value: "98%", label: "Own No Land", tone: "red" },
      { value: "64%", label: "Lack Toilet Access", tone: "orange" },
      { value: "57%", label: "In Temporary Housing", tone: "yellow" },
      { value: "4", label: "Ideas Explored", tone: "green" },
    ],
  },
  summary: {
    problem: "Gadia Lohar ironsmiths in Dehradun are losing work because cheap factory-made goods are easier to find and buy.",
    role: "Ethnographic and cognitive design research with the community, from fieldwork to concept.",
    decision: "Build on WhatsApp, which the community already uses, instead of asking people to learn a new app.",
    result: "LoharCraft, a WhatsApp catalogue and brand concept, chosen from four ideas.",
  },
  meta: [
    { label: "Location", value: "Dehradun, Uttarakhand" },
    { label: "Community", value: "Gadia Lohar (Bagri)" },
    { label: "Duration", value: "Primary Research 2025" },
    { label: "Craft", value: "Iron & Bamboo Smithing" },
    { label: "Solution", value: "LoharCraft, WhatsApp-based commerce" },
  ],
  sections: [
    {
      id: "why",
      label: "01 · WHY GADIA LOHAR",
      heading: "A community bound by",
      headingAccent: "a royal oath.",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "The Gadia Lohar community holds a fascinating connection to the legendary king Maharana Pratap. They are proud “Rajputs” who swore an oath never to settle permanently until Chittorgarh, taken by Akbar in 1568, was reclaimed.",
        },
        {
          type: "text",
          text: "Their story is one of resilience, identity and unbroken tradition spanning five centuries, which makes them a uniquely compelling subject for ethnographic and cognitive design research.",
        },
        {
          type: "gallery",
          columns: 3,
          images: [
            { src: "/design-assets/case-studies/gadia-lohar-workshop.jpg", alt: "Gadia Lohar artisans sitting together at a roadside workshop in Dehradun", w: 900, h: 667, plain: true, caption: "Roadside workshop" },
            { src: "/design-assets/case-studies/gadia-lohar-family.jpg", alt: "An elderly couple seated inside their shelter beside a traditional bullock cart", w: 900, h: 667, plain: true, caption: "Home and cart" },
            { src: "/design-assets/case-studies/gadia-lohar-tools.jpg", alt: "Handmade iron pans, hammers and axes laid out for sale on a wooden table", w: 900, h: 667, plain: true, caption: "Handmade iron tools" },
          ],
        },
      ],
    },
    {
      id: "objectives",
      label: "02 · INTRODUCTION",
      heading: "Origin, migration and",
      headingAccent: "research objectives.",
      blocks: [
        {
          type: "text",
          text: "The community originally hails from Chittorgarh, Rajasthan, and migrated to Dehradun about 60–70 years ago with a rich tradition of blacksmithing. Despite decades in an urban setting, they continue to live in temporary roadside settlements, worship their local deity Ramdev Pir and keep a close-knit community structure.",
        },
        {
          type: "callout",
          tone: "red",
          title: "Study objective",
          text: "To understand how the cognitive mindset and ethnographic practices of the Gadia Lohar community shape their lifestyle, education and livelihood, and to explore opportunities that enhance their awareness, skill development and social integration while preserving their cultural identity.",
        },
        {
          type: "cards",
          columns: 3,
          tone: "red",
          cards: [
            { title: "Ethnographic aspects", pills: ["Cultural identity & migration", "Occupation and craft", "Settlement patterns", "Social systems"] },
            { title: "Cognitive aspects", pills: ["Ancestral mindset", "Decision-making behaviour", "Low digital awareness"] },
            { title: "Business aspects", pills: ["Intergenerational knowledge", "Outdated market approach", "Limited branding & reach"] },
          ],
        },
      ],
    },
    {
      id: "history",
      label: "03 · HISTORY & IDENTITY",
      heading: "Nomads by oath,",
      headingAccent: "ironsmiths by heritage.",
      blocks: [
        {
          type: "list",
          tone: "red",
          items: [
            "1568, Fall of Chittorgarh — when Akbar conquered the fort, the Lohar community swore an oath never to live in permanent homes until Chittorgarh was reclaimed.",
            "The name — Gadia comes from gaadi (Hindi for “cart”) and Lohar means “blacksmith”. Their decorated bullock carts serve as both mobile homes and workshops.",
            "The sacred gadi — the cart still survives as a symbolic heirloom in many families, even after partial settlement.",
            "1955, Nehru's Chittor March — Pandit Nehru led a march to invite them back to Rajasthan, but many had already dispersed across India.",
          ],
        },
        {
          type: "callout",
          tone: "orange",
          title: "Fire belief",
          text: "The Gadiya Lohars never start a fire anew. They maintain a continuous smouldering coal from their hearth, believing that extinguishing it would disturb the spirits of their ancestors.",
        },
      ],
    },
    {
      id: "craft",
      label: "04 · CRAFT & CULTURE",
      heading: "Craft passed through",
      headingAccent: "fire and blood.",
      blocks: [
        {
          type: "cards",
          columns: 3,
          tone: "red",
          cards: [
            { title: "Blacksmithing", body: "Skills are taught intergenerationally, father to son, alongside agricultural labour and cattle rearing." },
            { title: "Bamboo & traditional crafts", body: "Skilled in bamboo crafts, rope making, mats and winnowing fans in some regions. Declining due to plastic alternatives." },
            { title: "Street trade", body: "Handmade products sold in local markets. Work runs from 10am to 6pm, mostly on order. Winter is the best selling season." },
            { title: "Faith", body: "They revere Ramdev Pir along with Pabuji, Gogaji and regional folk heroes, with rich oral folklore around marriage, harvest and childbirth." },
            { title: "Dress & identity", body: "Women wear colourful attire, silver and lac jewellery, and distinctive hand tattoos (gudna). Carts are painted dark black against the evil eye." },
            { title: "Cultural vows", body: "Not sleeping on a cot, not lighting an oil lamp and not drawing water from a well are among the vows (pratigya) still remembered." },
          ],
        },
      ],
    },
    {
      id: "challenges",
      label: "05 · LIVELIHOOD & CHALLENGES",
      heading: "Between survival",
      headingAccent: "and erasure.",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "98%", label: "No land ownership", tone: "red" },
            { value: "64%", label: "No toilet access", tone: "red" },
            { value: "44%", label: "No nearby school", tone: "orange" },
            { value: "41%", label: "No healthcare access", tone: "orange" },
          ],
        },
        {
          type: "list",
          tone: "red",
          items: [
            "Migration stress — seasonal migration for labour causes instability in children's education.",
            "Economic marginalisation — no land ownership, limited jobs and loss of traditional craft markets.",
            "Craft obsolescence — loss of traditional occupation relevance, with limited market access and branding.",
            "Education gap — less exposure to digital tools or government schemes. Women aspire to study but are limited by early marriage and gender norms.",
            "Health vulnerability — poor living conditions without sanitation.",
          ],
        },
      ],
    },
    {
      id: "empathy",
      label: "06 · EMPATHY MAPPING",
      heading: "Understanding",
      headingAccent: "the user.",
      blocks: [
        {
          type: "cards",
          columns: 2,
          cards: [
            { eyebrow: "Say", title: "“We don't need houses, just give us land.”", body: "“We never extinguish our fire.” “We don't beg; we work.”", tone: "neutral" },
            { eyebrow: "Do", title: "Forge iron and bamboo, 10am–6pm", body: "Women and youth sell goods in local markets. Families travel to Rajasthan for Ramdev Pir worship.", tone: "neutral" },
            { eyebrow: "Feel", title: "Pride in their ancestry and craft", body: "Frustration from being ignored by the system, and hope for their children's future.", tone: "neutral" },
            { eyebrow: "Think", title: "Dignity comes from work and faith", body: "Education can uplift their children. Officials are mistrusted after repeated neglect. Plastic is stealing their livelihood.", tone: "neutral" },
            { eyebrow: "Pain points", title: "Basic needs and belonging", body: "No electricity, sanitation or water, frequent evictions, disrupted schooling, social stigma, and bureaucratic neglect despite having identity documents.", tone: "red" },
            { eyebrow: "Gains & strengths", title: "Community, craft and WhatsApp", body: "Strong mutual support, skilled craftsmanship passed down for generations, and digital comfort with WhatsApp and basic smartphone use.", tone: "green" },
          ],
        },
        { type: "subheading", text: "Voices from the community" },
        {
          type: "quote",
          quote: {
            text: "Agar hame sample dikha do toh hum kuch bhi bana sakte hai lohe se, par ab log itna kharedte nahi hai kyunki plastic ka saman aa gaya hai bazaar mai.",
            translation: "Show us a sample and we can make anything from iron, but people don't buy as much now that plastic goods have come to the market.",
            author: "Ram Solanki",
            meta: "Master ironsmith, 35–50",
            tone: "red",
          },
        },
        {
          type: "quote",
          quote: {
            text: "Hume, hamari ladkiyo ko bathroom, saaf-safai ki bahut dikkat hoti hai.",
            translation: "We and our girls face a lot of difficulty with bathrooms and hygiene.",
            author: "Amrita Devi",
            meta: "Artisan and homemaker, 35–50",
            tone: "orange",
          },
        },
      ],
    },
    {
      id: "problem",
      label: "07 · PROBLEM STATEMENT",
      heading: "The craft is strong.",
      headingAccent: "The market can't see it.",
      blocks: [
        {
          type: "callout",
          tone: "red",
          title: "Core design challenge",
          text: "The Gadia Lohar iron artisans are losing work because cheap factory-made metal products are easier for people to buy. Their handmade items are hard to find online or in markets, they don't have strong branding, and low digital skills make it tough to reach new customers.",
        },
        {
          type: "text",
          text: "As a result, they get fewer orders, their income stays unstable, and their traditional craft is slowly fading away.",
        },
      ],
    },
    {
      id: "ideation",
      label: "08 · DESIGN IDEATIONS",
      heading: "Four approaches",
      headingAccent: "to the problem.",
      blocks: [
        {
          type: "text",
          text: "Each idea was evaluated against the community's constraints: low literacy, WhatsApp familiarity and the need for a visual-first interface.",
        },
        {
          type: "cards",
          columns: 2,
          cards: [
            { eyebrow: "Ideation 01", title: "Sample-to-Product Visual Blueprint Tool", body: "Customers upload a photo of a product. The system generates a simplified line drawing for the artisan to review and quote.", tag: "Upload · Blueprint · Quote · Confirm", tone: "neutral" },
            { eyebrow: "Ideation 02", title: "Lohar Vidya: Craft-to-Skill Knowledge Transfer", body: "Turns artisans into master trainers by recording their iron and bamboo techniques and bringing the videos into government ITI / LMS platforms.", tone: "neutral" },
            { eyebrow: "Ideation 03", title: "Instagram Page for Community Commerce", body: "A dedicated Instagram presence linked to a WhatsApp Business account, so customers can place orders with a single tap.", tone: "neutral" },
            { eyebrow: "Ideation 04 · Selected", title: "LoharCraft: WhatsApp Catalogue + Visual Identity", body: "A simple WhatsApp Business commerce system with a full visual product catalogue, brand identity and logo, designed around the community's existing digital comfort zone.", tag: "Selected as final solution", tone: "red" },
          ],
        },
        {
          type: "gallery",
          columns: 2,
          images: [
            { src: "/design-assets/case-studies/gadia-lohar-blueprint-tool.jpg", alt: "Three Hindi-language screens of the sample-to-product blueprint tool: start, customer dashboard and artisan dashboard", w: 1100, h: 800, plain: true, caption: "01 · Blueprint tool" },
            { src: "/design-assets/case-studies/gadia-lohar-lohar-vidya.jpg", alt: "Lohar Vidya learning platform: craft categories with featured courses, and a tongs forging lesson page", w: 1100, h: 800, plain: true, caption: "02 · Lohar Vidya platform" },
            { src: "/design-assets/case-studies/gadia-lohar-instagram-page.jpg", alt: "Instagram profile mockup for Gadia Lohar crafts with a WhatsApp order button", w: 1100, h: 800, plain: true, caption: "03 · Instagram page" },
            { src: "/design-assets/case-studies/gadia-lohar-loharcraft-catalogue.jpg", alt: "Four LoharCraft WhatsApp Business screens: add item, catalogue manager, chats and an order confirmation", w: 1100, h: 800, plain: true, caption: "04 · LoharCraft catalogue" },
          ],
        },
      ],
    },
    {
      id: "solution",
      label: "09 · FINAL SOLUTION",
      heading: "LoharCraft:",
      headingAccent: "where tradition meets market.",
      blocks: [
        {
          type: "text",
          lead: true,
          text: "A WhatsApp Business-based commerce system that gives the Gadia Lohar community a digital storefront without requiring literacy or tech expertise.",
        },
        {
          type: "cards",
          columns: 2,
          tone: "red",
          cards: [
            { title: "WhatsApp Business catalogue", body: "Item images, prices and descriptions. Customers browse and order directly via WhatsApp." },
            { title: "Visual brand identity", body: "LoharCraft logo, earthy colour palette and consistent typography, building recognition and trust in the market." },
            { title: "Instagram discovery layer", body: "An Instagram page drives discovery. Posts link directly to WhatsApp Business for frictionless ordering." },
            { title: "Community-first design", body: "Low literacy means visual-first design. WhatsApp is the community's existing comfort zone, so no learning curve is required." },
          ],
        },
        {
          type: "panel",
          title: "Expected impact",
          tone: "red",
          rows: [
            { left: "Direct market access", right: "No middlemen, so artisans receive full order value." },
            { left: "Stronger income", right: "Stable orders through catalogue visibility." },
            { left: "Cultural preservation", right: "Traditional craft documented and celebrated." },
            { left: "Digital onboarding", right: "An entry point using a familiar platform." },
            { left: "Future pathway", right: "A foundation for expanded e-commerce presence." },
          ],
        },
      ],
    },
    {
      id: "conclusion",
      label: "10 · CONCLUSION",
      heading: "Craft is valuable.",
      headingAccent: "Visibility is the missing link.",
      blocks: [
        {
          type: "text",
          text: "Despite strong heritage and craftsmanship, the Gadia Lohars remain economically marginalised due to low visibility, lack of digital presence and limited access to modern markets.",
        },
        {
          type: "text",
          text: "A simple WhatsApp-based business system, supported by Instagram visibility, aims to bridge this gap. It offers direct market access on a platform they already understand, without disrupting their cultural way of living.",
        },
      ],
    },
  ],
};
