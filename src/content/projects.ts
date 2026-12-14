import type { WorkCategory } from "./categories";

export type Project = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  categories: WorkCategory[];
  industry: string;
  services: string[];
  /** Markdown. Describe what was built; no invented outcomes. */
  overview: string;
  deliverables: string[];
  /** Only real, client-approved outcomes. Leave null rather than estimate. */
  results: string | null;
  url: string | null;
  cover: string;
  gallery: string[];
  year: number | null;
  featured: boolean;
  sortOrder: number;
};

/**
 * Seed portfolio. Used when the Supabase `projects` table is empty or unavailable.
 * Screenshots are captures of each live site and live in /public/work.
 */
export const seedProjects: Project[] = [
  {
    slug: "intac-global",
    client: "Intac Global",
    title: "Corporate website for a trenchless drilling contractor",
    summary: "Trenchless drilling & utility installation",
    categories: ["design", "software"],
    industry: "Construction & infrastructure",
    services: ["Web design", "Development", "Hosting & domain"],
    overview:
      "Intac Global is a trenchless construction contractor working across Southern Africa. Trenchless methods are hard to picture, so the site explains them visually, including an animated pipe-bursting explainer, and makes it easy for engineers and procurement teams to request a quote.",
    deliverables: [
      "Brand-aligned website design",
      "Animated explainer for trenchless methods",
      "Service and capability pages",
      "Quote request flow",
      "Hosting and domain setup",
    ],
    results: null,
    url: "https://intacglobal.co.za",
    cover: "/work/intac.webp",
    gallery: [],
    year: null,
    featured: true,
    sortOrder: 10,
  },
  {
    slug: "ward-resolve",
    client: "Ward Resolve",
    title: "Service-delivery fault reporting and tracking app",
    summary: "Ward 109 fault reporting app",
    categories: ["software"],
    industry: "Local government & civic",
    services: ["Product design", "Web application", "Authentication"],
    overview:
      "Ward Resolve gives residents of Ward 109 in Johannesburg one place to report service-delivery faults such as outages, leaks and potholes. Residents log a fault, follow its progress and see when it is escalated, and the ward office gets a structured view of every open issue instead of scattered messages.",
    deliverables: [
      "Resident fault reporting",
      "Progress tracking and escalation",
      "Ward office overview of open issues",
      "Mobile-first web application",
      "Secure sign-in",
    ],
    results: null,
    url: "https://ward-watch-and-resolve.vercel.app",
    cover: "/work/wardwatch.webp",
    gallery: [],
    year: null,
    featured: true,
    sortOrder: 20,
  },
  {
    slug: "bkyl-security",
    client: "BKYL Security Services",
    title: "Website for a PSIRA-registered security company",
    summary: "Guarding, CCTV & access control",
    categories: ["design", "software"],
    industry: "Security services",
    services: ["Web design", "Development", "Hosting & domain"],
    overview:
      "BKYL Security Services is a PSIRA-registered security company based in Port Shepstone. The site uses a dark, premium look to signal professionalism, presents guarding, CCTV and access-control services clearly, and introduces the team behind the business.",
    deliverables: [
      "Premium dark-theme website design",
      "Service pages for guarding, CCTV and access control",
      "Team profiles",
      "Enquiry and contact flows",
      "Hosting and domain setup",
    ],
    results: null,
    url: "https://bkylsecurity.com",
    cover: "/work/bkyl.webp",
    gallery: [],
    year: null,
    featured: true,
    sortOrder: 30,
  },
  {
    slug: "duma-capital",
    client: "Duma Capital",
    title: "Brand-led website for an investment and lending firm",
    summary: "Investment & lending",
    categories: ["design", "software"],
    industry: "Financial services",
    services: ["Web design", "Development"],
    overview:
      "Duma Capital offers investment, lending and wealth-management solutions. The landing site positions the firm as a premium, trustworthy partner and guides visitors from its core offering to making contact.",
    deliverables: [
      "Brand-led landing page design",
      "Service overview for investment and lending",
      "Responsive build",
      "Contact and enquiry flow",
    ],
    results: null,
    url: "https://duma-capital-landing.vercel.app",
    cover: "/work/duma.webp",
    gallery: [],
    year: null,
    featured: false,
    sortOrder: 40,
  },
  {
    slug: "khesed-interiors",
    client: "Khesed Interiors",
    title: "Portfolio site for an interior design consultancy",
    summary: "Interior design consultancy",
    categories: ["design", "software"],
    industry: "Interior design & property",
    services: ["Web design", "Development", "Hosting & domain"],
    overview:
      "Khesed Interiors designs residential and hospitality spaces. The site lets the work lead, with mood-board style case studies, a clear seven-step design process and transparent fee guidance, so prospective clients arrive informed and ready to talk.",
    deliverables: [
      "Portfolio-led website design",
      "Mood-board case studies",
      "Seven-step process page",
      "Fee guidance and enquiry flow",
      "Hosting and domain setup",
    ],
    results: null,
    url: "https://www.khesedinteriors.co.za",
    cover: "/work/khesed.webp",
    gallery: [],
    year: null,
    featured: false,
    sortOrder: 50,
  },
  {
    slug: "ubuntu-fibre",
    client: "Ubuntu Fibre",
    title: "Website for a fibre and telecoms services company",
    summary: "Fibre installation & telecoms",
    categories: ["design", "software"],
    industry: "Telecommunications",
    services: ["Web design", "Development"],
    overview:
      "Ubuntu Fibre works across fibre installation, ISP sales and marketing, and contact-centre services. The site brings these service lines together under one clear brand and points each audience to the right enquiry.",
    deliverables: [
      "Website design and build",
      "Service line pages",
      "Responsive, fast-loading pages",
      "Enquiry flow",
    ],
    results: null,
    url: "https://ubuntu-fibre.vercel.app",
    cover: "/work/ubuntu.webp",
    gallery: [],
    year: null,
    featured: false,
    sortOrder: 60,
  },
  {
    slug: "smartdata",
    client: "SmartData Traffic Solutions",
    title: "Website for a traffic data consultancy",
    summary: "Traffic data & transport planning",
    categories: ["design", "software"],
    industry: "Transport & engineering",
    services: ["Web design", "Development", "Hosting & domain"],
    overview:
      "SmartData Traffic Solutions is a traffic engineering and data consultancy based in Port Shepstone. The site explains technical services in plain language for municipalities, developers and engineers.",
    deliverables: [
      "Website design and build",
      "Service pages for traffic data and planning",
      "Contact and enquiry flow",
      "Hosting and domain setup",
    ],
    results: null,
    url: "https://www.smartdatas.co.za",
    cover: "/work/smartdata.webp",
    gallery: [],
    year: null,
    featured: false,
    sortOrder: 70,
  },
  {
    slug: "okhandayo",
    client: "Okhandayo PTY LTD",
    title: "Website for a construction and community development company",
    summary: "Construction & community development",
    categories: ["design", "software"],
    industry: "Construction & infrastructure",
    services: ["Web design", "Development", "Hosting"],
    overview:
      "Okhandayo is a black-owned company established in 2013, working across construction, social facilitation and supply. The site presents its three service areas and its track record for clients and procurement teams.",
    deliverables: [
      "Website design and build",
      "Service area pages",
      "Company profile content",
      "Enquiry flow",
    ],
    results: null,
    url: "https://okhandayopty.vercel.app",
    cover: "/work/okhandayo.webp",
    gallery: [],
    year: null,
    featured: false,
    sortOrder: 80,
  },
];
