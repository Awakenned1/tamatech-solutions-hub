import type { IconName } from "./services";

/** Six-stage delivery methodology used across every division. */
export const methodology: { step: string; title: string; text: string }[] = [
  {
    step: "01",
    title: "Discover",
    text: "We learn your business, customers and goals, and find the problem worth solving.",
  },
  {
    step: "02",
    title: "Define",
    text: "We agree scope, priorities, budget and success measures in a written proposal.",
  },
  {
    step: "03",
    title: "Design",
    text: "We shape the brand, journeys and interfaces, and test them before building.",
  },
  {
    step: "04",
    title: "Build",
    text: "We develop in short iterations with demos, so you see progress every step.",
  },
  {
    step: "05",
    title: "Launch",
    text: "We test, deploy, train your team and make sure everything is measured.",
  },
  {
    step: "06",
    title: "Grow",
    text: "We support, optimise and add capability as your business scales.",
  },
];

/** Industries we have delivered work for (each backed by a portfolio project). */
export const industries: { icon: IconName; name: string; text: string }[] = [
  {
    icon: "building",
    name: "Construction & infrastructure",
    text: "Contractors, trenchless specialists and community development firms.",
  },
  {
    icon: "shield",
    name: "Security services",
    text: "Guarding, CCTV and access-control companies.",
  },
  {
    icon: "chart",
    name: "Financial services",
    text: "Investment, lending and wealth-management businesses.",
  },
  {
    icon: "globe",
    name: "Telecommunications",
    text: "Fibre installation, ISP and contact-centre operators.",
  },
  {
    icon: "users",
    name: "Local government & civic",
    text: "Ward-level service delivery and community engagement.",
  },
  {
    icon: "palette",
    name: "Interior design & property",
    text: "Residential and hospitality design consultancies.",
  },
  {
    icon: "gauge",
    name: "Transport & engineering",
    text: "Traffic data, transport planning and engineering consultancies.",
  },
  {
    icon: "rocket",
    name: "Start-ups & SMEs",
    text: "New ventures that need registration, brand, web and growth together.",
  },
];

/** Why choose TamaTech: commitments, not statistics. */
export const reasons: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "layers",
    title: "One team, end to end",
    text: "Software, marketing, AI, design and compliance under one roof. No hand-offs between agencies.",
  },
  {
    icon: "handshake",
    title: "Clear proposals",
    text: "Written scope, timeline and price before work starts. No surprises, nothing binding until you approve.",
  },
  {
    icon: "lock",
    title: "You own everything",
    text: "Code, designs, domains and accounts are yours, documented and handed over.",
  },
  {
    icon: "shield",
    title: "Responsible technology",
    text: "Secure engineering, POPIA-aware data handling and human approval built into every AI system.",
  },
  {
    icon: "gauge",
    title: "Built to perform",
    text: "Fast, accessible, search-ready work on modern frameworks, not templates.",
  },
  {
    icon: "rocket",
    title: "A long-term partner",
    text: "Support, optimisation and new capability as you grow, from launch to scale.",
  },
];

/** Integrated packages: scoped and quoted after discovery. */
export const packages: {
  slug: string;
  name: string;
  forWho: string;
  includes: string[];
  services: string[];
  highlight?: boolean;
}[] = [
  {
    slug: "launch",
    name: "Launch",
    forWho: "For new businesses getting ready to trade.",
    includes: [
      "Company registration and tax numbers",
      "Logo and brand identity",
      "Professional website with enquiry form",
      "Google Business Profile and domain email",
    ],
    services: [
      "business-registration-compliance",
      "design-branding",
      "custom-software-development",
    ],
  },
  {
    slug: "grow",
    name: "Grow",
    forWho: "For established businesses that need more enquiries.",
    includes: [
      "Website refresh or rebuild for conversion",
      "SEO and paid ad campaigns",
      "Social media content and management",
      "Lead tracking and monthly reporting",
    ],
    services: ["digital-marketing", "design-branding", "custom-software-development"],
    highlight: true,
  },
  {
    slug: "automate",
    name: "Automate",
    forWho: "For teams losing time to manual work.",
    includes: [
      "AI discovery and opportunity review",
      "AI assistant for enquiries or internal questions",
      "Workflow automation between your tools",
      "Human approval steps and staff training",
    ],
    services: ["ai-agents-automation", "custom-software-development"],
  },
  {
    slug: "scale",
    name: "Scale",
    forWho: "For businesses ready for their own platform.",
    includes: [
      "Custom web platform or client portal",
      "Integrations with finance and operations tools",
      "AI agents embedded in your workflows",
      "Ongoing support, hosting and improvement",
    ],
    services: ["custom-software-development", "ai-agents-automation", "digital-marketing"],
  },
];

export const budgetRanges = [
  "Under R25,000",
  "R25,000 – R75,000",
  "R75,000 – R200,000",
  "R200,000 – R500,000",
  "R500,000+",
  "Not sure yet",
] as const;

export const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Just exploring",
] as const;

/** TamaTech's official core values. */
export const coreValues: { name: string; text: string; icon: IconName }[] = [
  {
    name: "Innovation",
    text: "Continuously exploring new technologies and better ways of solving problems.",
    icon: "lightbulb",
  },
  {
    name: "Excellence",
    text: "Delivering high-quality solutions that create lasting value.",
    icon: "award",
  },
  {
    name: "Integrity",
    text: "Building relationships founded on honesty, transparency and trust.",
    icon: "shield",
  },
  {
    name: "Creativity",
    text: "Challenging conventional thinking to create meaningful digital experiences.",
    icon: "palette",
  },
  {
    name: "Customer Success",
    text: "Measuring our success through the growth and achievements of our clients.",
    icon: "rocket",
  },
  {
    name: "Collaboration",
    text: "Building strong partnerships that drive shared success.",
    icon: "handshake",
  },
  {
    name: "Continuous Growth",
    text: "Embracing learning, adaptability and continuous improvement.",
    icon: "sprout",
  },
];
