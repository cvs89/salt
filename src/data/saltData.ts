export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  capabilities: string[];
  accentColor: string;
  accentInk: string;
  image: string;
  imageAlt: string;
  featuredCaseSlug?: string;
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
  vertical: string;
  industry: string;
  scope: string;
  duration: string;
  year: string;
  summary: string;
  touchOfSalt: string;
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

export interface TierOneClient {
  name: string;
  logo: string;
}

export interface ClientSector {
  sector: string;
  accentColor: string;
  brands: string[];
}

export const FOUNDER_QUOTE = {
  text: "An effective agency is like 'Salt' in a meal—never considered a key ingredient, yet appreciated, and its presence can make all the difference.",
  author: "Parag Pandya",
  role: "SALT Worldwide Philosophy",
};

export const OFFICES = [
  { city: "Mumbai", region: "Bandra West, Maharashtra", tag: "HQ" },
  { city: "Bangalore", region: "Karnataka, India", tag: "SOUTH" },
  { city: "Dubai", region: "United Arab Emirates", tag: "MENA" },
];

export const AGENCY_SIGNALS: AgencySignal[] = [
  {
    value: 200,
    suffix: "M+",
    decimals: 0,
    label: "Audiences Reached & Impacted",
    detail: "Across social, creator, OOH & performance ecosystems",
    accentColor: "#ec1078",
  },
  {
    value: 175,
    suffix: "+",
    decimals: 0,
    label: "Campaigns Turned Success Stories",
    detail: "Outcome-led launches built for real market lift",
    accentColor: "#34c4f4",
  },
  {
    value: 60,
    suffix: "+",
    decimals: 0,
    label: "Indian & International Brands",
    detail: "Category leaders & high-growth challengers",
    accentColor: "#fcb040",
  },
  {
    value: 23,
    suffix: "+",
    decimals: 0,
    label: "Years of Experience & Expertise",
    detail: "Mumbai · Bangalore · Dubai",
    accentColor: "#a0cc38",
  },
];

export const TIER1_CLIENTS: TierOneClient[] = [
  { name: "Canon", logo: "/images/clients/canon.png" },
  { name: "JSW Cement", logo: "/images/clients/jsw.png" },
  { name: "adidas", logo: "/images/clients/adidas.png" },
  { name: "Kuku FM", logo: "/images/clients/kukufm.png" },
  { name: "JioStar", logo: "/images/clients/jiostar.png" },
  { name: "Adani", logo: "/images/clients/adani.png" },
  { name: "CaratLane", logo: "/images/clients/caratlane.png" },
  { name: "Herbalife", logo: "/images/clients/herbalife.png" },
];

export const CLIENT_SECTORS: ClientSector[] = [
  {
    sector: "FMCG & Culinary",
    accentColor: "#a0cc38",
    brands: [
      "Punjab Sind",
      "Poonjiaji's (Since 1883)",
      "Surabhi",
      "Zorka Mezze Grill",
      "The Dutch Uncle Pizzeria",
      "Winn",
    ],
  },
  {
    sector: "Retail & Lifestyle",
    accentColor: "#ec1078",
    brands: [
      "adidas Vibes",
      "Coty (Since 1904)",
      "CaratLane",
      "Gangar Eyenation",
      "Keva",
    ],
  },
  {
    sector: "Tech, Media & Education",
    accentColor: "#34c4f4",
    brands: [
      "Canon",
      "JioStar",
      "Kuku FM",
      "Unacademy",
      "Acadzo",
      "EAI Systems",
      "Bespin Global",
    ],
  },
  {
    sector: "Mobility, Finance & Infra",
    accentColor: "#fcb040",
    brands: [
      "Montra Electric",
      "Variabl",
      "JSW Cement",
      "Adani",
      "MCON Rasayan",
      "Capri Loans",
      "Torus",
      "FuelBuddy",
      "Go Garage",
      "Punch Powertrain",
      "Super Soco",
      "eBikeGo",
      "Eleczo",
      "Herbalife",
      "SRCC Children's Hospital",
    ],
  },
];

export const STUDIO_PROCESS: ProcessPhase[] = [
  {
    step: "01",
    title: "The Unsalted Truth",
    subtitle: "Cultural & Category Audit",
    description:
      "We strip away feature-heavy jargon and uncover the real cultural tension or everyday human moment your brand can own.",
    accentColor: "#ec1078",
  },
  {
    step: "02",
    title: "Build The World",
    subtitle: "Strategy, Identity & Content",
    description:
      "Strategists, directors, designers, and AI storytellers sit at one table to build distinctive brand shorthand and appetite-first storytelling.",
    accentColor: "#34c4f4",
  },
  {
    step: "03",
    title: "Command Every Surface",
    subtitle: "Social, OOH & Performance",
    description:
      "We synchronize full-funnel Meta/Google/YouTube performance with high-impact 3D billboards, airport corridors, and transit wraps.",
    accentColor: "#fcb040",
  },
  {
    step: "04",
    title: "Compound Outcomes",
    subtitle: "Creators, PR & Commerce",
    description:
      "Trusted creators, earned business media, and rapid optimization loops turn cultural relevance into measurable reach, clicks, and sales.",
    accentColor: "#a0cc38",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "brand-strategy",
    index: "01",
    title: "Brand Strategy",
    shortTitle: "Strategy",
    tagline: "We make brands mean more and move more.",
    description:
      "We help you figure out how your brand can win—defining what it stands for, where it shows up in people's lives, and the cultural shorthand that convinces them to choose you.",
    capabilities: [
      "Brand Audit & Positioning",
      "Go-to-Market Strategy",
      "Identity Creation & Communication Framework",
      "Brand Architecture & Portfolio Strategy",
    ],
    accentColor: "#ec1078",
    accentInk: "#f7f4ee",
    image: "/images/creds/montra-electric.jpg",
    imageAlt: "Montra Electric Naya Raasta unified commercial EV brand platform",
    featuredCaseSlug: "montra-electric",
  },
  {
    id: "public-relations",
    index: "02",
    title: "Public Relations",
    shortTitle: "PR",
    tagline: "Building reputations one story at a time.",
    description:
      "Rather than conventional corporate profiles, we anchor your leadership and brand inside larger, timely business and industry narratives to earn high-authority editorial coverage.",
    capabilities: [
      "Leadership & Thought Leadership Profiling",
      "Earned Business & Mainstream Media",
      "Category Narrative & Industry Positioning",
      "Corporate Reputation & Launch PR",
    ],
    accentColor: "#34c4f4",
    accentInk: "#0b0a0a",
    image: "/images/creds/mcon-et.jpg",
    imageAlt: "MCON Rasayan earned leadership feature in The Economic Times",
    featuredCaseSlug: "mcon-rasayan",
  },
  {
    id: "social-media",
    index: "03",
    title: "Social Media",
    shortTitle: "Social",
    tagline: "Reputation is built every day—and it leads to brand love.",
    description:
      "People follow brands they can see themselves in. We transform static product catalogues into culture-led, appetite-rich feeds that build lasting communities and consistent organic growth.",
    capabilities: [
      "Social Media Strategy & Growth",
      "Always-On Social Campaigns",
      "Community Management & Listening",
      "Analytics, Reporting & Optimisation",
    ],
    accentColor: "#fcb040",
    accentInk: "#0b0a0a",
    image: "/images/creds/punjab-sind-feed.jpg",
    imageAlt: "Punjab Sind revitalized social media feed and product reels",
    featuredCaseSlug: "punjab-sind",
  },
  {
    id: "content-production",
    index: "04",
    title: "Content Production",
    shortTitle: "Content",
    tagline: "Every day deserves a story well told.",
    description:
      "Content decides how your audience relates to your brand and influences what they choose. We craft brand films, social-first series, documentaries, podcasts, and regional storytelling engineered to travel.",
    capabilities: [
      "Brand Films, Ad Films & Brand Diaries",
      "Social-First Video (Reels, Shorts, Series)",
      "Photography, Packaging & Web Content",
      "Podcast Production & Regional Localisation",
    ],
    accentColor: "#a0cc38",
    accentInk: "#0b0a0a",
    image: "/images/creds/adidas-pbks-1.jpg",
    imageAlt: "Adidas Vibes x Punjab Kings player-led social content campaign",
    featuredCaseSlug: "adidas-vibes-pbks",
  },
  {
    id: "influencer-marketing",
    index: "05",
    title: "Influencer Marketing",
    shortTitle: "Influencer",
    tagline: "1 in 3 purchase decisions in India is shaped by creators.",
    description:
      "We find the right communities and the voices people genuinely trust—pairing brands with celebrity, macro, and nano creators for unscripted advocacy, UGC, and conversion-led creator programs.",
    capabilities: [
      "Creator Strategy, Vetting & Negotiation",
      "Celebrity, Macro & Nano Campaigns",
      "UGC Creation & Usage Rights",
      "Affiliate Programs & Product Seeding",
    ],
    accentColor: "#c0b498",
    accentInk: "#0b0a0a",
    image: "/images/creds/canon-creators.jpg",
    imageAlt: "Canon Printers nationwide creator reels showcase",
    featuredCaseSlug: "canon-printers",
  },
  {
    id: "performance-marketing",
    index: "06",
    title: "Performance Marketing",
    shortTitle: "Performance",
    tagline: "Optimising the moment before yes.",
    description:
      "We combine media intelligence, audience segmentation, and rapid creative testing to meet customers at the exact moment interest turns into clicks, leads, and commerce.",
    capabilities: [
      "Full-Funnel Planning & Segmentation",
      "Meta, Google, YouTube & LinkedIn Ads",
      "E-Commerce & Conversion Optimisation",
      "Lead Generation & App Promotion",
    ],
    accentColor: "#ec1078",
    accentInk: "#f7f4ee",
    image: "/images/creds/canon-pixma.jpg",
    imageAlt: "Canon PIXMA high-conversion UGC contest performance creatives",
    featuredCaseSlug: "canon-pixma",
  },
  {
    id: "ooh-advertising",
    index: "07",
    title: "Out-of-Home Advertising",
    shortTitle: "OOH",
    tagline: "Turning public spaces into brand experiences.",
    description:
      "OOH is all about geography—owning every high-impact touchpoint from the moment a consumer steps outside. From 3D and explosive special builds to metro wraps and airport corridors, we plan, buy, and execute.",
    capabilities: [
      "Special Builds (3D, Explosive & Cut-Out)",
      "Digital OOH, LED Screens & Hoardings",
      "Transit OOH (Metro Wraps, Bus, Cab & Train)",
      "Airport OOH, Unipoles & Wallscapes",
    ],
    accentColor: "#34c4f4",
    accentInk: "#0b0a0a",
    image: "/images/creds/ooh-airport.jpg",
    imageAlt: "Large-format illuminated Airport OOH digital corridor experience",
    featuredCaseSlug: "surabhi",
  },
  {
    id: "ai-videos",
    index: "08",
    title: "AI Videos",
    shortTitle: "AI Videos",
    tagline: "Turning ideas into visual reality—beyond reality.",
    description:
      "We harness generative AI to transform ambitious concepts, impossible worlds, and festive or topical narratives into striking visual stories—enabling brands to create faster, experiment bolder, and push creative boundaries.",
    capabilities: [
      "Concept-to-Final-Frame AI Brand Films",
      "Impossible Worlds & Surreal Storytelling",
      "Festive & Topical High-Velocity Reels",
      "AI Creative Prototyping & Visual Systems",
    ],
    accentColor: "#fcb040",
    accentInk: "#0b0a0a",
    image: "/images/creds/ai-videos.jpg",
    imageAlt: "SALT Worldwide Beyond Reality AI-generated brand storytelling reels",
    featuredCaseSlug: "punjab-sind",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "adidas-vibes-pbks",
    index: "01",
    title: "Adidas Vibes × PBKS",
    client: "Coty / adidas Vibes",
    category: "Content & Match-Day Culture",
    vertical: "Content Production",
    industry: "Retail & Lifestyle",
    scope: "Social Strategy, Player Creatives, Fan Templates & Campaign Storytelling",
    duration: "3 Months (IPL Season)",
    year: "2025",
    summary:
      "Turning Adidas Vibes—Coty's six-mood fragrance range—into a playable, fan-worn part of the Punjab Kings universe from partnership announcement to post-season.",
    touchOfSalt:
      "Adidas Vibes earned a place in the Kings' locker room and in thousands of fan cameras—turning fragrance into match-day banter and wearable mood.",
    heroImage: "/images/creds/adidas-pbks-1.jpg",
    heroAlt: "Adidas Vibes x Punjab Kings Official Fragrance Partner player campaign creatives",
    accentColor: "#ec1078",
    challenge:
      "As Punjab Kings' Official Fragrance Partner, Adidas Vibes had an opportunity far bigger than static jersey or logo placement: making a six-mood fragrance collection feel like a natural, expressive part of IPL match-day energy.",
    approach:
      "Over three months, we built the complete social strategy, creative system, and narrative arc from announcement to post-season. We crafted player-led creatives where each scent extended cricketer personality, then brought fans inside the partnership with giveaways, 'Add Yours' photo-frame templates, and mood-led Story quizzes.",
    gallery: [
      {
        src: "/images/creds/adidas-pbks-1.jpg",
        alt: "Punjab Kings players featured in Adidas Vibes Official Partner campaign posts",
        caption: "01 / Player-led 'Vibe Teri Meri Mildi Aan' & partnership launch series",
      },
      {
        src: "/images/creds/adidas-pbks-2.jpg",
        alt: "Interactive #VibeQuiz and Feel The Vibe fan Story photo-frame templates",
        caption: "02 / Interactive fan #VibeQuiz and 'Add Yours' Story frame activations",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "SALT Worldwide creative strategy and real-time match-day war room",
        caption: "03 / Match-day real-time content studio & post-season storytelling",
      },
    ],
    results: [
      {
        value: 8.07,
        suffix: "M+",
        decimals: 2,
        label: "Overall Campaign Reach",
        description:
          "Massive cricket-season visibility across player-led reels, fan-generated Stories, and giveaway drops.",
        color: "#ec1078",
      },
      {
        value: 7.67,
        suffix: "M+",
        decimals: 2,
        label: "Total Video Views",
        description:
          "High-retention video storytelling combining Punjab Kings banter with mood-led fragrance discovery.",
        color: "#34c4f4",
      },
      {
        value: 368,
        suffix: "K+",
        decimals: 0,
        label: "Total Interactions",
        description:
          "368,138+ fan engagements driven by giveaways, mood quizzes, and shareable Story templates.",
        color: "#fcb040",
      },
    ],
  },
  {
    slug: "punjab-sind",
    index: "02",
    title: "Punjab Sind",
    client: "Punjab Sind Foods (Since 1969)",
    category: "Social Transformation & Appetite Storytelling",
    vertical: "Social Media",
    industry: "FMCG & Culinary",
    scope: "Social Strategy, Appetite Content, Reels, AI Festive Videos & Growth",
    duration: "6 Months",
    year: "2026",
    summary:
      "Transforming a beloved Indian dairy and sweets brand from a cluttered product catalogue into a modern, craving-inducing social presence achieving 5% month-on-month growth.",
    touchOfSalt:
      "After a touch of SALT, Punjab Sind's feed became as tempting as the treats it serves.",
    heroImage: "/images/creds/punjab-sind-feed.jpg",
    heroAlt: "Punjab Sind modernized Instagram feed showcasing paneer, pickles, and food reels",
    accentColor: "#a0cc38",
    challenge:
      "Punjab Sind enjoyed decades of household trust since 1969, yet its social feed looked like a cluttered product catalogue—item after item with no cultural storytelling or occasion-led pull, diluting its premium quality.",
    approach:
      "We shifted the brand from displaying products to creating genuine appetite—capturing the family indulgences, small celebrations, and everyday rituals of Indian food culture across vibrant reels, lifestyle shoots, and topical AI video moments.",
    gallery: [
      {
        src: "/images/creds/punjab-sind-feed.jpg",
        alt: "Modernized Punjab Sind social feed mixing paneer, pickles, and lifestyle moments",
        caption: "01 / Revitalized Instagram & Facebook content system built around appetite",
      },
      {
        src: "/images/creds/punjab-sind-reel.jpg",
        alt: "Punjab Sind 'The Aachar Paglu' creator-style pickle reel showcase",
        caption: "02 / Culture-first short-form reels driving organic discovery & clicks",
      },
      {
        src: "/images/creds/ai-videos.jpg",
        alt: "Festive AI storytelling reels created for Guru Purnima and Janmashtami",
        caption: "03 / High-velocity festive AI video storytelling for White Butter & heritage lines",
      },
    ],
    results: [
      {
        value: 31.6,
        suffix: "M",
        decimals: 1,
        label: "Total Video & Feed Views",
        description:
          "17.9M Instagram views and 13.7M Facebook views in six months alongside 5% month-on-month growth since October 2025.",
        color: "#a0cc38",
      },
      {
        value: 28.2,
        suffix: "M",
        decimals: 1,
        label: "Combined Audience Reach",
        description:
          "16.4M accounts reached on Instagram and 11.8M on Facebook with a cohesive, modern social identity.",
        color: "#ec1078",
      },
      {
        value: 51.4,
        suffix: "K",
        decimals: 1,
        label: "Direct Link Clicks",
        description:
          "18.5K Instagram and 32.9K Facebook link clicks plus 36.9K website visits and 4,147 new followers.",
        color: "#34c4f4",
      },
    ],
  },
  {
    slug: "canon-pixma",
    index: "03",
    title: "Canon PIXMA",
    client: "Canon India",
    category: "Performance Marketing & UGC Contest",
    vertical: "Performance Marketing",
    industry: "Tech & Lifestyle",
    scope: "UGC Campaign Ideation, Meta & YouTube Performance Ads & Microsite Funnel",
    duration: "6 Months",
    year: "2025",
    summary:
      "Sparking a nationwide UGC contest—'What is the weirdest thing you've ever printed?'—that delivered 24.16M impressions and 3.06 lakh clicks at an extraordinary ₹0.82 CPC.",
    touchOfSalt:
      "After a touch of SALT, 369 participants put their weirdest prints on record at just ₹0.82 per click.",
    heroImage: "/images/creds/canon-pixma.jpg",
    heroAlt: "Canon PIXMA 'What Is Weird?' UGC contest performance campaign creatives",
    accentColor: "#ec1078",
    challenge:
      "Everyone has printed something weird, yet printers are rarely marketed with humor or cultural curiosity. Canon PIXMA needed a high-efficiency performance campaign that broke scroll fatigue among students, creators, and young professionals.",
    approach:
      "We asked a question nobody saw coming—'What is the weirdest thing you've ever printed?'—and backed the playful creative hook with precision audience segmentation and conversion-tuned campaigns across Meta and YouTube leading into a dedicated contest microsite.",
    gallery: [
      {
        src: "/images/creds/canon-pixma.jpg",
        alt: "Canon PIXMA #MyPixmaCreation contest social creatives and mobile prompts",
        caption: "01 / #MyPixmaCreation 'What Is Weird?' thumb-stopping performance creatives",
      },
      {
        src: "/images/creds/canon-creators.jpg",
        alt: "Creator-led printing reels reinforcing everyday wireless printer utility",
        caption: "02 / Creator reinforcement showing real-life home & student printing",
      },
      {
        src: "/images/collage-digital.jpg",
        alt: "Live conversion funnel and click-efficiency optimization loop",
        caption: "03 / Full-funnel Meta & YouTube optimization hitting ₹0.82 CPC",
      },
    ],
    results: [
      {
        value: 24.16,
        suffix: "M",
        decimals: 2,
        label: "Total Impressions",
        description:
          "Reached 11.63M unique people across Meta and YouTube with standout creative recall.",
        color: "#ec1078",
      },
      {
        value: 306,
        suffix: "K",
        decimals: 0,
        label: "Campaign Clicks",
        description:
          "3,06,022 clicks and 77,344 direct visits to the #MyPixmaCreation contest microsite.",
        color: "#34c4f4",
      },
      {
        value: 0.82,
        prefix: "₹",
        suffix: "",
        decimals: 2,
        label: "Overall Cost Per Click",
        description:
          "Hyper-efficient acquisition achieved through playful cultural hooks and continuous creative testing.",
        color: "#a0cc38",
      },
    ],
  },
  {
    slug: "gangar-eyenation",
    index: "04",
    title: "Gangar Eyenation",
    client: "Gangar Eyenation",
    category: "Social Media & Fashion Reels",
    vertical: "Social Media",
    industry: "Retail & Lifestyle",
    scope: "Social Strategy, Style Reels, Professional Shoots, Contests & Offers",
    duration: "6 Months",
    year: "2025",
    summary:
      "Turning a static eyewear display grid into an interactive style discovery destination—driving 83.5M reach, 968.1K content interactions, and 200.7K link clicks.",
    touchOfSalt:
      "Gangar went from displaying frames to framing attention.",
    heroImage: "/images/creds/gangar-eyenation.jpg",
    heroAlt: "Gangar Eyenation 'Some accessories steal the spotlight' eyewear social showcase",
    accentColor: "#34c4f4",
    challenge:
      "Gangar Eyenation had plenty of stylish frames on display, yet the feed lacked the visual pull and personal relatability needed to spark that 'that's my next pair' moment.",
    approach:
      "We gave the feed a fresh eye test—combining trend-led style reels, professional fashion shoots, interactive before-and-after contests, and timely offer-led campaigns that turned browsing into participation.",
    gallery: [
      {
        src: "/images/creds/gangar-eyenation.jpg",
        alt: "Gangar Eyenation spotlight eyewear styling creative on mobile",
        caption: "01 / Editorial eyewear styling & 'Steal The Spotlight' visual series",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "Production planning and trend-led reel scripting inside SALT studio",
        caption: "02 / Monthly shoot cadence blending fashion cues with retail offers",
      },
      {
        src: "/images/neon-district.jpg",
        alt: "Urban retail lifestyle aesthetic inspiring Gangar visual direction",
        caption: "03 / High-contrast metropolitan visual language for modern shoppers",
      },
    ],
    results: [
      {
        value: 83.5,
        suffix: "M",
        decimals: 1,
        label: "Total Combined Reach",
        description:
          "37.3M reach on Instagram and 46.2M reach on Facebook across six months of motion-first content.",
        color: "#34c4f4",
      },
      {
        value: 968.1,
        suffix: "K",
        decimals: 1,
        label: "Content Interactions",
        description:
          "836.6K Instagram interactions and 131.5K Facebook interactions driven by style reels and contests.",
        color: "#ec1078",
      },
      {
        value: 200.7,
        suffix: "K",
        decimals: 1,
        label: "Direct Link Clicks",
        description:
          "96.7K Instagram and 104K Facebook link clicks plus 6.8K new cross-platform followers.",
        color: "#fcb040",
      },
    ],
  },
  {
    slug: "surabhi",
    index: "05",
    title: "Surabhi",
    client: "Surabhi — Dil Se Pure",
    category: "Content Production, OOH & Retail Displays",
    vertical: "Content Production",
    industry: "FMCG & Culinary",
    scope: "Brand Diaries Film Series, Retail Store Branding, Transit Wraps & Social",
    duration: "6 Months",
    year: "2025",
    summary:
      "Bringing 'Dil Se Pure' to life across heartfelt Surabhi Diaries films, flagship retail displays, bus wraps, and social—generating 54.9M combined reach and +170.7% Instagram growth.",
    touchOfSalt:
      "After a touch of SALT, Surabhi turned everyday kitchen staples into heartfelt stories and impossible-to-miss retail presence.",
    heroImage: "/images/creds/surabhi-display.jpg",
    heroAlt: "Surabhi Dil Se Pure illuminated retail storefront display and tomato ketchup branding",
    accentColor: "#fcb040",
    challenge:
      "Surabhi makes the ketchups, sauces, pastes, and chutneys that often steal the meal—yet needed to move beyond functional product claims so 'Dil Se Pure' resonated emotionally both on screens and at retail.",
    approach:
      "We built an omnichannel storytelling engine: shooting 'Surabhi Diaries' rooted in heartfelt family memories, designing bold retail facades and bus branding that made flavour unmissable before mealtime, and publishing 171 pieces of tailored content across Jain Range, Ginger Garlic Paste, and Laal Mirchi Thecha.",
    gallery: [
      {
        src: "/images/creds/surabhi-display.jpg",
        alt: "Surabhi Dil Se Pure retail storefront signage and shelf branding",
        caption: "01 / High-impact flagship retail storefront & illuminated display branding",
      },
      {
        src: "/images/creds/surabhi-banner.jpg",
        alt: "Surabhi Tomato Ketchup 'Made From The Goodness of Real Tomatoes' campaign banner",
        caption: "02 / Warm family-led product campaign key visuals & bus wrap rollout",
      },
      {
        src: "/images/creds/ooh-airport.jpg",
        alt: "High-visibility transit and architectural outdoor media presence",
        caption: "03 / Physical-to-digital brand omnipresence across key regional markets",
      },
    ],
    results: [
      {
        value: 54.9,
        suffix: "M",
        decimals: 1,
        label: "Combined Reach",
        description:
          "171 pieces of purpose-built content spanning Surabhi Diaries, product reels, and festive storytelling.",
        color: "#fcb040",
      },
      {
        value: 170.7,
        prefix: "+",
        suffix: "%",
        decimals: 1,
        label: "Instagram Growth Rate",
        description:
          "Grew Instagram community from 4.1K to 11.3K (+7,296 followers) and Facebook by +75.9% (+4,100 followers).",
        color: "#a0cc38",
      },
      {
        value: 396.4,
        suffix: "K",
        decimals: 1,
        label: "Total Content Interactions",
        description:
          "Deep audience resonance across heartwarming family narratives and everyday culinary recipes.",
        color: "#ec1078",
      },
    ],
  },
  {
    slug: "montra-electric",
    index: "06",
    title: "Montra Electric",
    client: "Montra Electric (Murugappa Group)",
    category: "Brand Strategy & Portfolio Architecture",
    vertical: "Brand Strategy",
    industry: "Auto & Mobility",
    scope: "Brand Positioning, Portfolio Architecture & Cultural Narrative Platform",
    duration: "Strategic Sprint",
    year: "2026",
    summary:
      "Unifying five commercial EV categories and 250+ dealerships under one proud, human platform: 'Naya Raasta — Paise aur Izzat Kamaane Ka.'",
    touchOfSalt:
      "After a touch of SALT: India's working wheels found a new way to move forward.",
    heroImage: "/images/creds/montra-electric.jpg",
    heroAlt: "Montra Electric Naya Raasta campaign showcasing five commercial electric vehicles",
    accentColor: "#34c4f4",
    challenge:
      "Backed by the Murugappa Group with 250+ dealer locations and five commercial EV lines (passenger, cargo, SCVs, tractors, and trucks), Montra Electric had deep manufacturing pedigree—yet auto drivers, farmers, and fleet owners saw fragmented products instead of a brand speaking to their daily livelihood.",
    approach:
      "We stopped viewing Montra as a portfolio of vehicles and focused on the people whose livelihoods depend on them. Nobody buys a commercial vehicle just to admire it—they buy it for more rides, more deliveries, better income, and dignity ('izzat') at the end of a long day. That truth unlocked 'Naya Raasta'—one unified voice across all five EV lines.",
    gallery: [
      {
        src: "/images/creds/montra-electric.jpg",
        alt: "Montra Electric full five-vehicle commercial EV lineup under Naya Raasta",
        caption: "01 / Unified 'Naya Raasta — Paise aur Izzat Kamaane Ka' portfolio platform",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "SALT strategy roundtable crafting livelihood-first messaging architecture",
        caption: "02 / Cross-category architecture aligning passenger, cargo, SCV, tractor & truck",
      },
      {
        src: "/images/billboard-corridor.jpg",
        alt: "Dealer network and transit visibility rollout framework",
        caption: "03 / Scalable narrative rollout across 250+ nationwide dealerships",
      },
    ],
    results: [
      {
        value: 250,
        suffix: "+",
        decimals: 0,
        label: "Dealer Locations Unified",
        description:
          "Equipped the nationwide dealership network with one emotionally resonant brand platform.",
        color: "#34c4f4",
      },
      {
        value: 5,
        suffix: "",
        decimals: 0,
        label: "Commercial EV Lines Aligned",
        description:
          "Passenger, cargo, small commercial vehicles, tractors, and heavy trucks speaking with one voice.",
        color: "#a0cc38",
      },
      {
        value: 1,
        suffix: "",
        decimals: 0,
        label: "Unified Cultural Shorthand",
        description:
          "'Naya Raasta — Paise aur Izzat Kamaane Ka' bridged electric innovation with everyday pride.",
        color: "#fcb040",
      },
    ],
  },
  {
    slug: "variabl",
    index: "07",
    title: "Variabl",
    client: "Variabl Fintech",
    category: "Brand Strategy & Cultural Positioning",
    vertical: "Brand Strategy",
    industry: "Finance & Commerce",
    scope: "Brand Positioning, Cultural Shorthand & Launch Narrative System",
    duration: "Strategic Sprint",
    year: "2026",
    summary:
      "Replacing complex fintech feature lists with one unmistakable cultural shorthand for India's independent earners: 'Hisaab Variabl Karega.'",
    touchOfSalt:
      "After a touch of SALT: One line communicated every line item.",
    heroImage: "/images/creds/variabl-hisaab.jpg",
    heroAlt: "Variabl 'Hisaab Variabl Karega' campaign creative for independent professionals",
    accentColor: "#ec1078",
    challenge:
      "Most fintech brands confuse explaining more clearly with being understood. Variabl had built a genuinely complete back office for independents—invoicing, GST, TDS, taxes, a responsive CA, and an AI assistant—but was still talking in feature checklists like every competitor.",
    approach:
      "We went looking for a word every Indian earner already carries in their head: 'hisaab'—not just a task, but the private running tally of money owed, incoming, and to explain. 'Hisaab Variabl Karega' became the unmistakable front door, with every product feature living naturally inside it.",
    gallery: [
      {
        src: "/images/creds/variabl-hisaab.jpg",
        alt: "Variabl 'Hisaab Variabl Karega' campaign poster featuring independent creator desk",
        caption: "01 / 'Hisaab Variabl Karega' — cultural front-door positioning system",
      },
      {
        src: "/images/collage-digital.jpg",
        alt: "Digital user journey translating fintech capabilities into everyday clarity",
        caption: "02 / Feature-to-benefit narrative architecture across invoicing, GST & AI CA",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "SALT strategy sprint distilling category language into one line",
        caption: "03 / Category audit & brand voice playbook for India's creator-earners",
      },
    ],
    results: [
      {
        value: 1,
        suffix: " Line",
        decimals: 0,
        label: "Cultural Category Hook",
        description:
          "'Hisaab Variabl Karega' distilled a multi-module fintech back office into instant everyday comprehension.",
        color: "#ec1078",
      },
      {
        value: 6,
        suffix: "+",
        decimals: 0,
        label: "Core Modules Unified",
        description:
          "Invoicing, GST, TDS, tax filing, live CA access, and AI assistant framed under one memorable promise.",
        color: "#fcb040",
      },
      {
        value: 100,
        suffix: "%",
        decimals: 0,
        label: "Jargon Eliminated",
        description:
          "Replaced feature-heavy fintech speak with relatable human headspace for freelancers and independents.",
        color: "#a0cc38",
      },
    ],
  },
  {
    slug: "poonjiajis",
    index: "08",
    title: "Poonjiaji’s",
    client: "Poonjiaji’s (Trusted Since 1883)",
    category: "Social Media & Flavour Identity",
    vertical: "Social Media",
    industry: "FMCG & Culinary",
    scope: "Visual Refresh, Social Content System & Community Building",
    duration: "6 Months",
    year: "2025",
    summary:
      "Elevating a heritage 1883 masala and pickle house from plain pantry documentation to a vibrant feast for the eyes—driving nearly 900K combined reach and 12.69K link clicks.",
    touchOfSalt:
      "After a touch of SALT, Poonjiaji's evolved from pantry staple to the flavour fix people reach for.",
    heroImage: "/images/creds/poonjiajis-feed.jpg",
    heroAlt: "Poonjiaji's vibrant Bombay Sandwich Chutney, Moong Dal Halwa, and Madras Curry social creatives",
    accentColor: "#fcb040",
    challenge:
      "Flavour-led heritage brands often photograph products accurately and assume accuracy equals appetite. Poonjiaji's feed was visually plain and repetitive, failing to express the bold colour and warmth of its 140-year culinary legacy.",
    approach:
      "We injected appetite and personality into every frame—pairing playful illustrated stamp motifs, rich culinary colour palettes, and swipeable 'certified flavour lover' formats so the feed felt as bold as the food itself.",
    gallery: [
      {
        src: "/images/creds/poonjiajis-feed.jpg",
        alt: "Poonjiaji's vibrant social posts for Bombay Sandwich Chutney and Moong Dal Halwa",
        caption: "01 / Bold heritage visual rhythm across chutneys, halwas & spice blends",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "Art direction review pairing heritage cues with modern social pacing",
        caption: "02 / Editorial food styling & playful swipeable series formats",
      },
      {
        src: "/images/creds/surabhi-banner.jpg",
        alt: "High-appetite Indian culinary visual direction",
        caption: "03 / High-appetite storytelling tailored for everyday meal moments",
      },
    ],
    results: [
      {
        value: 899.5,
        suffix: "K+",
        decimals: 1,
        label: "Combined Organic & Social Reach",
        description:
          "657.8K Instagram reach and 241.7K Facebook reach in six months.",
        color: "#fcb040",
      },
      {
        value: 12.69,
        suffix: "K",
        decimals: 2,
        label: "Facebook Link Clicks",
        description:
          "Strong high-intent traffic paired with 4.7K Instagram and 3.62K Facebook content interactions.",
        color: "#ec1078",
      },
      {
        value: 1460,
        prefix: "+",
        suffix: "",
        decimals: 0,
        label: "New Community Members",
        description:
          "+688 Instagram and +771 Facebook followers plus 2.8K Instagram profile visits.",
        color: "#a0cc38",
      },
    ],
  },
  {
    slug: "canon-printers",
    index: "09",
    title: "Canon Printers",
    client: "Canon India",
    category: "Influencer Marketing & Creator Reels",
    vertical: "Influencer Marketing",
    industry: "Tech & Lifestyle",
    scope: "Creator Casting, Briefing, Nationwide Reels & Usage Management",
    duration: "6 Months",
    year: "2025",
    summary:
      "Skipping spec-sheet jargon to put Canon wireless printers into the hands of five relatable Indian creators—generating 203K+ views at just ₹1.30 CPV.",
    touchOfSalt:
      "After a touch of SALT, Canon turned everyday printing into a creator-first lifestyle conversation.",
    heroImage: "/images/creds/canon-creators.jpg",
    heroAlt: "Five creators across India showcasing Canon wireless printers in lifestyle reels",
    accentColor: "#c0b498",
    challenge:
      "Printers are typically marketed as cold, technical utilities. Canon wanted students, home users, and small businesses to see wireless printing as a seamless, creative everyday essential.",
    approach:
      "No hard sell and no spec sheets. We handpicked five credible creators across India who seamlessly wove wireless printing, crisp output, and creative menus/projects into scroll-stopping everyday reels.",
    gallery: [
      {
        src: "/images/creds/canon-creators.jpg",
        alt: "Creator reels featuring Canon printers creating mood menus and everyday prints",
        caption: "01 / Unscripted nationwide creator reels for students & home creators",
      },
      {
        src: "/images/creds/canon-pixma.jpg",
        alt: "Companion Canon PIXMA digital campaign visuals",
        caption: "02 / Integrated creator + social storytelling ecosystem",
      },
      {
        src: "/images/hero-salt.png",
        alt: "SALT Worldwide #NOTWITHOUTUS creator casting and production leads",
        caption: "03 / End-to-end creator vetting, briefing & performance tracking",
      },
    ],
    results: [
      {
        value: 203,
        suffix: "K+",
        decimals: 0,
        label: "Total Creator Views",
        description:
          "Organic-feeling lifestyle reels plus 30K+ additional story and video views.",
        color: "#c0b498",
      },
      {
        value: 72,
        suffix: "K+",
        decimals: 0,
        label: "Accounts Reached",
        description:
          "Targeted penetration among Indian students, home creators, and small business owners.",
        color: "#34c4f4",
      },
      {
        value: 1.3,
        prefix: "₹",
        suffix: "",
        decimals: 2,
        label: "Cost Per View (CPV)",
        description:
          "Strong creator efficiency driven by authentic utility rather than scripted reads.",
        color: "#a0cc38",
      },
    ],
  },
  {
    slug: "mcon-rasayan",
    index: "10",
    title: "MCON Rasayan",
    client: "MCON Rasayan India Ltd (NSE Listed)",
    category: "Public Relations & Thought Leadership",
    vertical: "Public Relations",
    industry: "Infrastructure & B2B",
    scope: "PR Strategy, Executive Thought Leadership & Business Media Placement",
    duration: "PR Sprint",
    year: "2025",
    summary:
      "Taking a specialized B2B construction chemicals story into mainstream business press—earning a flagship leadership feature in The Economic Times.",
    touchOfSalt:
      "Anchored a specialized B2B manufacturer inside India's national infrastructure boom.",
    heroImage: "/images/creds/mcon-et.jpg",
    heroAlt: "The Economic Times digital feature with MCON Rasayan Chairman Mahesh Bhanushali",
    accentColor: "#34c4f4",
    challenge:
      "Specialized B2B construction chemical companies rarely break into mainstream business publications when pitching conventional corporate profiles. MCON Rasayan needed authoritative visibility within India's business and investor ecosystem.",
    approach:
      "SALT reframed the pitch around a timely macro narrative—India's rapid infrastructure push fueling construction chemical demand—positioning MD & Chairman Mahesh Bhanushali as an authoritative industry voice on R&D, innovation, and manufacturing expansion.",
    gallery: [
      {
        src: "/images/creds/mcon-et.jpg",
        alt: "Earned Economic Times Digital interaction featuring Mahesh Bhanushali, MD & Chairman",
        caption: "01 / Earned feature in The Economic Times Digital — leadership interview",
      },
      {
        src: "/images/collage-team.jpg",
        alt: "SALT PR and narrative positioning strategists",
        caption: "02 / Macro-narrative PR architecture: Infrastructure → Category → MCON",
      },
      {
        src: "/images/billboard-corridor.jpg",
        alt: "Modern Indian infrastructure development backdrop",
        caption: "03 / High-trust B2B reputation building across India's growth corridors",
      },
    ],
    results: [
      {
        value: 1,
        suffix: " Tier-1",
        decimals: 0,
        label: "Economic Times Feature",
        description:
          "Earned editorial interaction in The Economic Times Digital highlighting R&D and expansion plans.",
        color: "#34c4f4",
      },
      {
        value: 3,
        suffix: " Pillars",
        decimals: 0,
        label: "Macro Narrative Anchors",
        description:
          "Connected India's infrastructure push, category growth, and MCON Rasayan's NSE-listed momentum.",
        color: "#fcb040",
      },
      {
        value: 100,
        suffix: "%",
        decimals: 0,
        label: "Earned Editorial Authority",
        description:
          "Pure editorial credibility—zero advertorial feel, positioning executive leadership at the category helm.",
        color: "#a0cc38",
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
