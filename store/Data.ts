export interface Event {
  year: string;
  title: string;
  img: string;
}

export const EVENTS: Event[] = [
  {
    year: "2025",
    title: "HSBC Hackathon Winner",
    img: "/archive/hsbc.jpg",
  },
  {
    year: "2023",
    title: "Full Stack Developer",
    img: "/archive/developer.jpeg",
  },
  {
    year: "2025",
    title: "Bhashini Maha Hackathon Finalist",
    img: "/archive/bhashini.jpg",
  },
  {
    year: "2025",
    title: "Co-Founder of Sanskriti",
    img: "/archive/sanskriti.png",
  },
  {
    year: "2024",
    title: "FreeLancer",
    img: "/archive/freelancer.jpeg",
  },
];

export const PROJECT_URLS = [
  "https://vex-git-main-ayushs-projects-f2a07767.vercel.app/",
  "https://sanskriti-mocha.vercel.app/",
  "https://github.com/HeatherLead/nexus",
  "https://github.com/HeatherLead/monitoring-system",
  "https://poster-git-main-ayushs-projects-f2a07767.vercel.app/",
  "https://github.com/HeatherLead/Drona_Kavach_frontend",
  "https://prodigy-wd-04-git-main-ayushs-projects-f2a07767.vercel.app/",
];

export interface ProjectBook {
  slug: string;
  roman: string;
  title: string;
  spineTitle: string;
  image: string;
  url: string;
  kind: "App" | "Repo";
  chapterNote: string;
  story: string[];
  highlights: string[];
  tags: string[];
  spineBg: string;
  heightClass: string;
}

export const PROJECTS: ProjectBook[] = [
  {
    slug: "vex",
    roman: "I",
    title: "Vex",
    spineTitle: "VEX",
    image: "/project/vex.png",
    url: PROJECT_URLS[0],
    kind: "App",
    chapterNote: "Crafted for fast interaction and clean visual rhythm.",
    story: [
      "Vex began as an exploration into expressive web interfaces where typography, motion, and layout hierarchy work together without clutter.",
      "Every view was tuned to keep interactions crisp and direct, focusing on clarity from the first screen to the final action.",
    ],
    highlights: [
      "Custom responsive layout with balanced visual hierarchy",
      "Deployed live on Vercel for instant access",
      "Built with modern React and Next.js tooling",
    ],
    tags: ["Next.js", "Full-Stack", "UI Craft"],
    spineBg: "from-[#533f64] to-[#32243e]",
    heightClass: "h-48 sm:h-56",
  },
  {
    slug: "sanskriti",
    roman: "II",
    title: "Sanskriti",
    spineTitle: "SANSKRITI",
    image: "/project/Sanskriti.png",
    url: PROJECT_URLS[1],
    kind: "App",
    chapterNote: "Co-founded cultural & campus community hub.",
    story: [
      "As Co-Founder of Sanskriti, I helped bring a shared cultural and community space online—giving students, clubs, and creators one place to gather and showcase work.",
      "Designed around clean discovery cards and approachable navigation so communities from Mumbai colleges and interest circles can connect effortlessly.",
    ],
    highlights: [
      "Co-founded venture connecting campus communities",
      "Card-driven discovery feed for clubs and events",
      "Live production deployment serving active users",
    ],
    tags: ["Co-Founder", "Community", "Platform"],
    spineBg: "from-[#63323e] to-[#3a1b23]",
    heightClass: "h-52 sm:h-60",
  },
  {
    slug: "swift-nexus",
    roman: "III",
    title: "Swift Nexus",
    spineTitle: "SWIFT NEXUS",
    image: "/project/nexus.png",
    url: PROJECT_URLS[2],
    kind: "Repo",
    chapterNote: "A connected workspace for reports and activity tracking.",
    story: [
      "Swift Nexus was engineered to unify scattered team updates, reports, and activity notifications inside one focused dark interface.",
      "The structure prioritizes quick scanning and low-friction navigation so teams stay aligned without noisy dashboards.",
    ],
    highlights: [
      "Centralized Reports & Activity Notifications modules",
      "Clean dark-mode component architecture",
      "Open source codebase available on GitHub",
    ],
    tags: ["Workspace", "TypeScript", "Notifications"],
    spineBg: "from-[#353e58] to-[#1e2436]",
    heightClass: "h-44 sm:h-52",
  },
  {
    slug: "monitoring-system",
    roman: "IV",
    title: "Monitoring System",
    spineTitle: "MONITORING",
    image: "/project/moniter.png",
    url: PROJECT_URLS[3],
    kind: "Repo",
    chapterNote: "Live request logs, traces, and backend telemetry.",
    story: [
      "Built for visibility under pressure, Monitoring System captures incoming API requests, timestamps, and live event streams in an instant-read console.",
      "Charts and chronological logs sit side by side so anomalies and latency spikes can be spotted at a glance.",
    ],
    highlights: [
      "Real-time request log stream with route & method metadata",
      "Time-series visualization for traffic patterns",
      "Modular full-stack telemetry repository on GitHub",
    ],
    tags: ["Observability", "Telemetry", "Logs"],
    spineBg: "from-[#3e3947] to-[#232029]",
    heightClass: "h-50 sm:h-56",
  },
  {
    slug: "poster-ecommerce",
    roman: "V",
    title: "Poster E-commerce",
    spineTitle: "POSTERS",
    image: "/project/poster.png",
    url: PROJECT_URLS[4],
    kind: "App",
    chapterNote: "Editorial art-print storefront with tactile product cards.",
    story: [
      "Poster E-commerce turns browsing wall art into an editorial experience—combining clean typography, gallery framing, and smooth storefront flows.",
      "Built to spotlight artwork first while keeping category exploration and purchasing simple on both desktop and mobile.",
    ],
    highlights: [
      "Gallery-style product presentation and framing",
      "Smooth storefront browsing and responsive grid",
      "Live deployment hosted on Vercel",
    ],
    tags: ["E-Commerce", "Storefront", "Design"],
    spineBg: "from-[#574033] to-[#33241c]",
    heightClass: "h-52 sm:h-60",
  },
  {
    slug: "drona-kavach",
    roman: "VI",
    title: "Drona Kavach",
    spineTitle: "DRONA KAVACH",
    image: "/project/drona.png",
    url: PROJECT_URLS[5],
    kind: "Repo",
    chapterNote: "Restricted-airspace drone tracking & incident dispatch.",
    story: [
      "Drona Kavach is a command-center interface built for rapid airspace situational awareness—tracking sightings, restricted-zone breaches, officer assignments, and incident neutralization timelines.",
      "Every step in the incident feed is surfaced clearly to support fast coordination during critical alerts.",
    ],
    highlights: [
      "Live incident lifecycle feed from sighting to resolution",
      "Control panel for restricted-zone breach alerts",
      "Frontend command architecture hosted on GitHub",
    ],
    tags: ["Control Panel", "Real-Time", "Security"],
    spineBg: "from-[#444832] to-[#272a1c]",
    heightClass: "h-48 sm:h-56",
  },
  {
    slug: "weather",
    roman: "VII",
    title: "Weather",
    spineTitle: "WEATHER",
    image: "/project/weather.png",
    url: PROJECT_URLS[6],
    kind: "App",
    chapterNote: "Minimal atmospheric conditions and forecast companion.",
    story: [
      "A focused weather utility designed to strip away cluttered ad-heavy forecasts in favor of calm, legible atmospheric readings.",
      "Connects live weather data to clean status cards so current conditions and forecasts read effortlessly.",
    ],
    highlights: [
      "Live meteorological API integration",
      "Clean atmospheric card layout",
      "Deployed live on Vercel",
    ],
    tags: ["Weather API", "Frontend", "Minimal UI"],
    spineBg: "from-[#364956] to-[#1e2a33]",
    heightClass: "h-44 sm:h-52",
  },
];
