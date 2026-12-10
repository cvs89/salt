export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  accentColor: string;
  accentInk: string;
  image: string;
  imageAlt: string;
}

export interface MetricItem {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  description: string;
  color: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  client: string;
  category: string;
  industry: string;
  scope: string;
  duration: string;
  year: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  accentColor: string;
  challenge: string;
  approach: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  results: MetricItem[];
}

export interface JournalPost {
  id: string;
  date: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  takeaways: string[];
  accentColor: string;
}

export interface ProcessPhase {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
}

export interface AgencySignal {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
  accentColor: string;
}

export const AGENCY_SIGNALS: AgencySignal[] = [
  {
    value: 5,
    suffix: "",
    decimals: 0,
    label: "Disciplines Under One Roof",
    detail: "Content, Strategy, Media, Design & Influencer",
    accentColor: "#ec1078",
  },
  {
    value: 6,
    suffix: "x",
    decimals: 0,
    label: "Peak Earned Media Value",
    detail: "Cultural velocity compounding paid spend",
    accentColor: "#34c4f4",
  },
  {
    value: 4.8,
    suffix: "M",
    decimals: 1,
    label: "Organic Manifesto Reach",
    detail: "Driven purely by community & creators",
    accentColor: "#fcb040",
  },
  {
    value: 24,
    suffix: "h",
    decimals: 0,
    label: "Producer Brief Response",
    detail: "Bandra West, Mumbai — Worldwide",
    accentColor: "#a0cc38",
  },
];

export const STUDIO_PROCESS: ProcessPhase[] = [
  {
    step: "01",
    title: "Decode Tension",
    subtitle: "Cultural Intelligence",
    description:
      "We immerse in category codes, street-level subcultures, and audience behavior to isolate the exact tension your brand can own.",
    accentColor: "#ec1078",
  },
  {
    step: "02",
    title: "Build The World",
    subtitle: "Identity & Storytelling",
    description:
      "Strategists, directors, and designers sit at one table to craft living identities, films, and editorial formats engineered to travel.",
    accentColor: "#34c4f4",
  },
  {
    step: "03",
    title: "Command Space",
    subtitle: "OOH & Performance Media",
    description:
      "We pair architectural transit corridors and physical landmarks with precision full-funnel media so the brand feels impossible to miss.",
    accentColor: "#fcb040",
  },
  {
    step: "04",
    title: "Compound Culture",
    subtitle: "Unscripted Creator Velocity",
    description:
      "Trusted voices, tastemakers, and rapid-response creative sprints turn launch day into sustained organic momentum and measurable lift.",
    accentColor: "#a0cc38",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "content",
    index: "01",
    title: "Content",
    tagline: "Culture-first storytelling engineered to travel.",
    description:
      "We build editorial engines, film campaigns, and social-native formats that earn attention without begging for it. Every frame is crafted to hold cultural weight across feeds, screens, and physical spaces.",
    capabilities: [
      "Campaign Films & Commercials",
      "Social-First Editorial Systems",
      "Art Direction & Photography",
      "Branded Documentaries & Motion",
    ],
    accentColor: "#ec1078",
    accentInk: "#f7f4ee",
    image: "/images/collage-team.jpg",
    imageAlt: "SALT creative directors reviewing campaign storyboards around a studio table",
  },
  {
    id: "strategy",
    index: "02",
    title: "Strategy",
    tagline: "Sharp positioning that turns noise into momentum.",
    description:
      "Before a single visual is drawn, we decode the cultural tension your brand can own. Our strategists blend qualitative field research, category audits, and behavioral insight to plot unfair growth.",
    capabilities: [
      "Brand Positioning & Architecture",
      "Cultural & Category Intelligence",
      "Go-To-Market Launch Playbooks",
      "Audience & Narrative Systems",
    ],
    accentColor: "#c0b498",
    accentInk: "#0b0a0a",
    image: "/images/collage-digital.jpg",
    imageAlt: "Digital consumer sentiment and strategic brand metrics visualization",
  },
  {
    id: "media",
    index: "03",
    title: "Media",
    tagline: "Precision placement across cityscapes and feeds.",
    description:
      "Great ideas deserve unmissable real estate. From high-impact transit corridors and digital billboards to full-funnel programmatic ecosystems, we orchestrate media mixes that compound reach and recall.",
    capabilities: [
      "Out-Of-Home & Transit Takeovers",
      "Full-Funnel Performance Media",
      "Omnichannel Attribution & Planning",
      "High-Velocity Launch Sprints",
    ],
    accentColor: "#34c4f4",
    accentInk: "#0b0a0a",
    image: "/images/billboard-corridor.jpg",
    imageAlt: "Architectural transit corridor illuminated with large-format brand billboards",
  },
  {
    id: "design",
    index: "04",
    title: "Design",
    tagline: "Distinctive visual identities built for movement.",
    description:
      "We craft living design systems—typography, packaging, spatial graphics, and interactive web flagships—that make brands unmistakable at a glance and effortless to scale across every touchpoint.",
    capabilities: [
      "Brand Identity & Visual Systems",
      "Packaging & Spatial Experience",
      "Interactive Web & Digital Products",
      "Kinetic Typography & Art Direction",
    ],
    accentColor: "#fcb040",
    accentInk: "#0b0a0a",
    image: "/images/neon-district.jpg",
    imageAlt: "Illuminated urban signage and dense typographic visual identity landscape",
  },
  {
    id: "influencer",
    index: "05",
    title: "Influencer",
    tagline: "Creator partnerships rooted in real cultural cred.",
    description:
      "No scripted endorsements. We pair brands with voices, tastemakers, and niche communities that actually shape conversation—turning campaigns into participatory cultural moments.",
    capabilities: [
      "Creator Casting & Cultural Curation",
      "Co-Created Product & Content Drops",
      "Community Seeding & Live Activations",
      "Creator Performance Analytics",
    ],
    accentColor: "#a0cc38",
    accentInk: "#0b0a0a",
    image: "/images/hero-salt.png",
    imageAlt: "SALT Worldwide #NOTWITHOUTUS creative team and talent showcase",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "punjab-sind",
    index: "01",
    title: "Punjab Sind",
    client: "Punjab Sind Foods",
    category: "Brand Transformation & OOH",
    industry: "Food & Beverage",
    scope: "Strategy, Identity, OOH Media & Launch Film",
    duration: "16 Weeks",
    year: "2026",
    summary:
      "Reimagining a heritage culinary institution for a new generation through bold architectural out-of-home dominance, modernized packaging codes, and a culture-led launch blitz.",
    heroImage: "/images/billboard-corridor.jpg",
    heroAlt: "Punjab Sind large-format architectural transit corridor billboard installation",
    accentColor: "#a0cc38",
    challenge:
      "Punjab Sind enjoyed decades of fierce neighborhood loyalty, yet risked blending into an increasingly crowded modern Food & Beverage shelf. They needed a brand system and high-visibility media presence capable of honoring heritage craftsmanship while commanding urban commuter attention.",
    approach:
      "We stripped away category clichés and anchored the campaign around unmistakable typographic confidence and appetite-first minimalism. Combining synchronized metro-corridor billboard takeovers with hyper-local creator tastings and retail shelf refreshes, we turned daily commutes into sensory brand touchpoints.",
    gallery: [
      {
        src: "/images/billboard-corridor.jpg",
        alt: "Metro station corridor takeover with three sequential brand lightboxes",
        caption: "01 / High-traffic transit corridor sequential lightbox takeover",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "Creative strategy workshop reviewing packaging color systems and launch boards",
        caption: "02 / Identity sprint, packaging palette curation, and retail rollout review",
      },
      {
        src: "/images/neon-district.jpg",
        alt: "Evening flagship district illumination and outdoor signage grid",
        caption: "03 / High-density urban night signage and experiential retail beacon",
      },
    ],
    results: [
      {
        value: 2.5,
        suffix: "x",
        decimals: 1,
        label: "Brand Recall Lift",
        description:
          "Unaided brand recall more than doubled across core metro corridors within eight weeks of the synchronized OOH and social rollout.",
        color: "#ec1078",
      },
      {
        value: 31,
        suffix: "%",
        decimals: 0,
        label: "Retail Sell-Through Growth",
        description:
          "Flagship SKUs recorded a sustained 31% quarter-over-quarter lift across modern trade and quick-commerce storefronts.",
        color: "#a0cc38",
      },
      {
        value: 4,
        suffix: "x",
        decimals: 0,
        label: "Organic Creator Velocity",
        description:
          "Earned social mentions and creator-led tasting reels outperformed paid benchmarks by fourfold with zero scripted reads.",
        color: "#34c4f4",
      },
    ],
  },
  {
    slug: "neon-district",
    index: "02",
    title: "Neon District",
    client: "District Culture Collective",
    category: "Experiential & Visual Identity",
    industry: "Hospitality & Nightlife",
    scope: "Identity, Spatial Signage, Content & Influencer",
    duration: "12 Weeks",
    year: "2026",
    summary:
      "Transforming a multi-venue urban dining and culture hub into an unmistakable night-time landmark through kinetic signage, editorial social drops, and insider creator curation.",
    heroImage: "/images/neon-district.jpg",
    heroAlt: "Neon District illuminated multi-level facade signage at night",
    accentColor: "#ec1078",
    challenge:
      "Launching six distinct culinary and music concepts under one roof risked diluting each venue's personality. The collective needed a cohesive visual language that pulsed with metropolitan energy while letting every tenant shine.",
    approach:
      "Drawing cues from iconic Asian night-market density and Swiss grid discipline, we crafted a modular signage system paired with an invitation-only creator preview series that sparked immediate organic FOMO across the city.",
    gallery: [
      {
        src: "/images/neon-district.jpg",
        alt: "Illuminated exterior typographic signage across Neon District facade",
        caption: "01 / Modular night-facade identity system and wayfinding beacons",
      },
      {
        src: "/images/collage-digital.jpg",
        alt: "Real-time guest review and social sentiment dashboard tracking launch week",
        caption: "02 / Live guest feedback loop and digital reservation velocity",
      },
      {
        src: "/images/billboard-corridor.jpg",
        alt: "Nearby metro approach billboards guiding evening foot traffic",
        caption: "03 / Transit-to-table directional media corridor",
      },
    ],
    results: [
      {
        value: 3.2,
        suffix: "x",
        decimals: 1,
        label: "Opening Month Footfall",
        description:
          "Surpassed projected opening-month reservations by 3.2x with waitlists across all six culinary rooms.",
        color: "#ec1078",
      },
      {
        value: 48,
        suffix: "%",
        decimals: 0,
        label: "Repeat Visit Rate",
        description:
          "Cross-venue discovery programming drove nearly half of first-time diners back within 30 days.",
        color: "#fcb040",
      },
      {
        value: 6,
        suffix: "x",
        decimals: 0,
        label: "Earned Media Value",
        description:
          "Cultural press and organic reel sharing generated six times the paid media investment in earned reach.",
        color: "#34c4f4",
      },
    ],
  },
  {
    slug: "pulse-collective",
    index: "03",
    title: "Pulse Collective",
    client: "Pulse Consumer Labs",
    category: "Digital Strategy & Social Engine",
    industry: "Consumer Tech & Lifestyle",
    scope: "Strategy, Content Engine & Performance Media",
    duration: "20 Weeks",
    year: "2025",
    summary:
      "Turning a direct-to-consumer hardware challenger into a five-star community obsession through transparent social proof, creator storytelling, and precision performance loops.",
    heroImage: "/images/collage-digital.jpg",
    heroAlt: "Consumer product review interface and digital engagement showcase",
    accentColor: "#34c4f4",
    challenge:
      "High acquisition costs and skeptical buyers were stalling growth for Pulse's flagship launch. Traditional glossy ads failed to build trust in a comparison-heavy consumer tech category.",
    approach:
      "We flipped the funnel by elevating unfiltered customer ratings and real creator stress-tests directly into the campaign's hero visuals—pairing razor-sharp performance creative with a rapid-response editorial studio.",
    gallery: [
      {
        src: "/images/collage-digital.jpg",
        alt: "Interactive 5-star social proof creative module on mobile and desktop",
        caption: "01 / Real-time review-driven performance creative architecture",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "SALT production and strategy sprint reviewing live campaign analytics",
        caption: "02 / Weekly creative-testing war room and iteration cadence",
      },
      {
        src: "/images/hero-salt.png",
        alt: "High-energy talent-led campaign film still",
        caption: "03 / Unscripted creator film series designed for thumb-stop retention",
      },
    ],
    results: [
      {
        value: 2.9,
        suffix: "x",
        decimals: 1,
        label: "ROAS Improvement",
        description:
          "Social-proof-first creative cut cost-per-acquisition dramatically while scaling paid spend.",
        color: "#34c4f4",
      },
      {
        value: 42,
        suffix: "%",
        decimals: 0,
        label: "Lower Bounce Rate",
        description:
          "Aligned landing page storytelling lifted conversion intent from first click to checkout.",
        color: "#a0cc38",
      },
      {
        value: 5,
        suffix: "x",
        decimals: 0,
        label: "Verified Reviews",
        description:
          "Post-purchase community loops multiplied five-star customer reviews within one quarter.",
        color: "#fcb040",
      },
    ],
  },
  {
    slug: "studio-notwithoutus",
    index: "04",
    title: "#NotWithoutUs",
    client: "SALT Worldwide Culture Drop",
    category: "Brand Manifesto & Campaign",
    industry: "Creative Culture",
    scope: "Campaign Identity, Film, Talent & Digital",
    duration: "8 Weeks",
    year: "2026",
    summary:
      "Our own rallying cry turned into an industry-wide conversation—celebrating the unfiltered strategists, designers, and makers behind culturally iconic work.",
    heroImage: "/images/hero-salt.png",
    heroAlt: "SALT Worldwide #NOTWITHOUTUS campaign portrait featuring four team leads",
    accentColor: "#fcb040",
    challenge:
      "Agency self-promotion often hides behind sterile mockups and anonymous buzzwords. We wanted to put our people, energy, and conviction front and center.",
    approach:
      "Using halftone neon-lime print energy, raw monochrome portraits, and unapologetic display typography, we launched #NOTWITHOUTUS across social, merch, and live studio talks.",
    gallery: [
      {
        src: "/images/hero-salt.png",
        alt: "SALT Worldwide #NOTWITHOUTUS hero graphic with halftone lime backdrop",
        caption: "01 / Signature #NOTWITHOUTUS key visual and talent cut-outs",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "Behind-the-scenes creative roundtable inside SALT studio",
        caption: "02 / Open-table studio sessions with brand founders and creators",
      },
      {
        src: "/images/neon-district.jpg",
        alt: "City-wide night projection and poster series",
        caption: "03 / Street-level poster wave across creative neighborhoods",
      },
    ],
    results: [
      {
        value: 4.8,
        suffix: "M",
        decimals: 1,
        label: "Organic Impressions",
        description:
          "Driven purely by community shares, creator stitches, and inbound founder conversations.",
        color: "#ec1078",
      },
      {
        value: 64,
        suffix: "%",
        decimals: 0,
        label: "Inbound Brief Growth",
        description:
          "Direct brand inquiries jumped sharply in the sixty days following the manifesto launch.",
        color: "#a0cc38",
      },
      {
        value: 3,
        suffix: "x",
        decimals: 0,
        label: "Talent Applications",
        description:
          "Attracted a new wave of multidisciplinary directors, strategists, and designers.",
        color: "#fcb040",
      },
    ],
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "the-right-mix",
    date: "NOV 2026",
    category: "STRATEGY",
    title: "Why The Right Mix Beats The Loudest Budget Every Time",
    readTime: "4 MIN READ",
    excerpt:
      "Buying attention is easy; compounding cultural gravity requires synchronizing strategy, spatial media, and creator chemistry into one indivisible release.",
    takeaways: [
      "Treat OOH and social as a single feedback loop, not separate agency silos.",
      "Design distinctive brand assets that survive three-second commuter glances.",
      "Measure cultural velocity alongside short-term performance attribution.",
    ],
    accentColor: "#ec1078",
  },
  {
    id: "ooh-renaissance",
    date: "OCT 2026",
    category: "MEDIA",
    title: "The Subway Corridor As A Modern Brand Gallery",
    readTime: "5 MIN READ",
    excerpt:
      "In an era of algorithmic fatigue, physical architectural scale gives challenger brands instant legitimacy—especially when engineered to be photographed and shared.",
    takeaways: [
      "Sequential storytelling across three frames beats one crowded billboard.",
      "High-contrast monochrome + one electric brand hue owns subterranean light.",
      "Pair physical takeovers with geo-timed creator drops within 48 hours.",
    ],
    accentColor: "#34c4f4",
  },
  {
    id: "anti-scripted-creators",
    date: "SEP 2026",
    category: "INFLUENCER",
    title: "Kill The Script: How Real Creator Chemistry Drives 4x Recall",
    readTime: "3 MIN READ",
    excerpt:
      "Audiences spot rigid talking points in half a second. Here is how our casting and co-creation playbook unlocks genuine advocacy.",
    takeaways: [
      "Brief the cultural tension, never word-for-word copy.",
      "Cast for editorial voice and niche trust rather than vanity follower counts.",
      "Co-own formats that creators would proudly pin to their own grid.",
    ],
    accentColor: "#fcb040",
  },
  {
    id: "kinetic-identities",
    date: "AUG 2026",
    category: "DESIGN",
    title: "Motion Is Not Decoration—It Is Brand Posture",
    readTime: "6 MIN READ",
    excerpt:
      "How intentional easing curves, typographic reveals, and scroll choreography communicate brand confidence before a visitor finishes reading line one.",
    takeaways: [
      "Choose one signature easing vocabulary and apply it relentlessly.",
      "Pair tactile micro-interactions with instant readability and reduced-motion care.",
      "Let typography carry architectural drama instead of overloading chrome.",
    ],
    accentColor: "#a0cc38",
  },
];
