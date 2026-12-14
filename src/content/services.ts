import type { WorkCategory } from "./categories";

export type IconName =
  | "code"
  | "megaphone"
  | "bot"
  | "pen"
  | "stamp"
  | "layers"
  | "cloud"
  | "store"
  | "smartphone"
  | "workflow"
  | "search"
  | "target"
  | "chart"
  | "users"
  | "sparkles"
  | "shield"
  | "gauge"
  | "handshake"
  | "lock"
  | "compass"
  | "rocket"
  | "file"
  | "receipt"
  | "building"
  | "globe"
  | "message"
  | "database"
  | "palette"
  | "clipboard"
  | "award"
  | "sprout"
  | "lightbulb";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: IconName;
  category: WorkCategory;
  tagline: string;
  summary: string;
  intro: string;
  offerings: { icon: IconName; title: string; text: string }[];
  benefits: { title: string; text: string }[];
  useCases: { title: string; text: string }[];
  approach: string[]; // one note per methodology stage, in order
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    shortName: "Software",
    icon: "code",
    category: "software",
    tagline: "Software shaped around how your business actually works.",
    summary:
      "Web platforms, business systems, portals, e-commerce and mobile-ready apps, engineered to last.",
    intro:
      "Off-the-shelf tools force your team to work around them. We design and build software around your processes: customer portals, internal systems, e-commerce stores and integrations that remove manual work and give you data you can act on.",
    offerings: [
      {
        icon: "layers",
        title: "Web applications & portals",
        text: "Customer, staff and partner portals with secure sign-in, roles and dashboards.",
      },
      {
        icon: "workflow",
        title: "Business systems",
        text: "Job tracking, CRM, bookings, quoting and reporting tools built for your workflow.",
      },
      {
        icon: "store",
        title: "E-commerce",
        text: "Online stores with catalogues, payments, stock and checkout flows built to convert.",
      },
      {
        icon: "globe",
        title: "Websites that perform",
        text: "Fast, accessible, search-ready company websites on modern frameworks.",
      },
      {
        icon: "database",
        title: "APIs & integrations",
        text: "Connect accounting, payments, messaging and the tools you already use.",
      },
      {
        icon: "cloud",
        title: "Cloud & DevOps",
        text: "Secure hosting, automated deployments, backups and monitoring from day one.",
      },
    ],
    benefits: [
      {
        title: "Fits your process",
        text: "Built around how your team works, not the other way round.",
      },
      {
        title: "You own it",
        text: "Your code, your data and your accounts, documented and handed over.",
      },
      {
        title: "Built to scale",
        text: "Modern, maintainable stacks that grow with users, features and integrations.",
      },
      {
        title: "Secure by default",
        text: "Access control, encrypted connections and POPIA-aware data handling.",
      },
    ],
    useCases: [
      {
        title: "Replace spreadsheets",
        text: "Move quoting, job cards or stock from shared spreadsheets into one reliable system.",
      },
      {
        title: "Serve customers online",
        text: "Let clients log in to request services, track progress and download documents.",
      },
      {
        title: "Sell online",
        text: "Launch an e-commerce store with payments and order management.",
      },
      {
        title: "Report issues and track resolution",
        text: "Capture, route and follow up requests, as we did for a ward-level fault reporting app.",
      },
    ],
    approach: [
      "Map your process, users and the problem worth solving.",
      "Agree scope, priorities and a phased roadmap with clear milestones.",
      "Prototype key screens and flows before writing production code.",
      "Build in short iterations with regular demos on a staging link.",
      "Test, migrate data, deploy and train your team.",
      "Monitor, support and improve with real usage data.",
    ],
    faqs: [
      {
        q: "How much does custom software cost?",
        a: "It depends on scope. After a discovery call we send a written proposal with a fixed scope and price, or a phased plan if you'd rather start small. Nothing is binding until you approve it.",
      },
      {
        q: "How long does a project take?",
        a: "A focused website or internal tool can launch in a few weeks; larger platforms are delivered in phases so you start getting value early. Your proposal includes a timeline.",
      },
      {
        q: "Who owns the code?",
        a: "You do. On final payment we hand over source code, credentials and documentation for everything we built for you.",
      },
      {
        q: "Can you work with our existing systems?",
        a: "Yes. We integrate with accounting, payment, messaging and other platforms that offer an API, and we can migrate data from older systems.",
      },
      {
        q: "Do you offer support after launch?",
        a: "Yes. We offer monthly support and improvement plans covering hosting, monitoring, updates and new features.",
      },
    ],
    seo: {
      title: "Custom Software Development in South Africa",
      description:
        "Web applications, business systems, e-commerce and integrations built around your processes by TamaTech in Gauteng.",
    },
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    shortName: "Marketing",
    icon: "megaphone",
    category: "marketing",
    tagline: "Marketing that turns attention into enquiries.",
    summary:
      "SEO, paid ads, social media and content that bring qualified leads, tracked end to end.",
    intro:
      "Good marketing starts with knowing who you want to reach and what they need to hear. We plan and run campaigns across search, social and email, and connect them to your website and CRM so you can see what is working.",
    offerings: [
      {
        icon: "search",
        title: "Search engine optimisation",
        text: "Technical SEO, local search and content that helps the right people find you.",
      },
      {
        icon: "target",
        title: "Paid advertising",
        text: "Google, Meta and LinkedIn campaigns, from creative and targeting to reporting.",
      },
      {
        icon: "users",
        title: "Social media management",
        text: "Content calendars, publishing and community management across your channels.",
      },
      {
        icon: "message",
        title: "Email & lead nurturing",
        text: "Newsletters and automated sequences that turn enquiries into customers.",
      },
      {
        icon: "file",
        title: "Content & copywriting",
        text: "Website copy, articles and campaign messaging written for your audience.",
      },
      {
        icon: "chart",
        title: "Analytics & reporting",
        text: "Conversion tracking and clear monthly reports tied to enquiries and sales.",
      },
    ],
    benefits: [
      {
        title: "Strategy first",
        text: "Campaigns built on your goals, audience and budget, not guesswork.",
      },
      {
        title: "Measurable",
        text: "Tracking set up properly so every rand can be traced to results.",
      },
      {
        title: "Connected",
        text: "Marketing, website and CRM working together instead of in silos.",
      },
      {
        title: "Consistent",
        text: "A steady presence across channels, managed for you.",
      },
    ],
    useCases: [
      {
        title: "Launch a new business",
        text: "Get found locally with Google Business Profile, search and launch campaigns.",
      },
      {
        title: "Generate B2B leads",
        text: "Targeted LinkedIn and search campaigns feeding a structured enquiry pipeline.",
      },
      {
        title: "Grow an online store",
        text: "Shopping and social campaigns with conversion tracking and retargeting.",
      },
      {
        title: "Fix an underperforming website",
        text: "Audit, improve and measure the pages that should be bringing in work.",
      },
    ],
    approach: [
      "Audit your current channels, competitors and audience.",
      "Set goals, budget and the channels that fit them.",
      "Create campaign messaging, creative and landing pages.",
      "Set up tracking, then launch and manage campaigns.",
      "Optimise targeting, creative and spend from live data.",
      "Report monthly and refine the plan with you.",
    ],
    faqs: [
      {
        q: "What budget do I need for paid ads?",
        a: "Ad spend is paid directly to the platforms and is separate from our management fee. We recommend a starting budget during the discovery call based on your goals and market.",
      },
      {
        q: "How soon will I see results?",
        a: "Paid campaigns can produce enquiries within weeks. SEO builds over months. We set realistic expectations up front and report progress monthly.",
      },
      {
        q: "Do I keep my ad accounts?",
        a: "Yes. Ad, analytics and social accounts are set up in your business's name and you keep full access.",
      },
      {
        q: "Can you work with our in-house team?",
        a: "Yes. We can run everything, or support your team with strategy, setup and specialist work.",
      },
    ],
    seo: {
      title: "Digital Marketing, SEO & Paid Ads",
      description:
        "SEO, Google and Meta ads, social media and email marketing that generate qualified leads for South African businesses.",
    },
  },
  {
    slug: "ai-agents-automation",
    name: "AI Agents & Automation",
    shortName: "AI Agents",
    icon: "bot",
    category: "ai",
    tagline: "Put AI to work on the tasks that slow your team down.",
    summary:
      "AI assistants, agents and workflow automation that answer, qualify, process and report, with people in control.",
    intro:
      "AI is most useful when it is pointed at a specific job: answering customer questions, qualifying enquiries, processing documents or keeping systems in sync. We find those jobs, build agents and automations around them, and keep a person in the loop wherever decisions matter.",
    offerings: [
      {
        icon: "message",
        title: "Customer assistants",
        text: "Website and WhatsApp-style assistants that answer questions and capture leads.",
      },
      {
        icon: "bot",
        title: "AI agents",
        text: "Agents that research, draft, classify and act inside your tools, with approvals.",
      },
      {
        icon: "workflow",
        title: "Workflow automation",
        text: "Connect forms, email, CRM and accounting so routine steps happen on their own.",
      },
      {
        icon: "file",
        title: "Document processing",
        text: "Extract data from invoices, applications and forms into your systems.",
      },
      {
        icon: "database",
        title: "Knowledge assistants",
        text: "Internal assistants that answer questions from your policies and documents.",
      },
      {
        icon: "compass",
        title: "AI discovery & strategy",
        text: "A practical review of where AI will save time or money in your business.",
      },
    ],
    benefits: [
      {
        title: "Time back",
        text: "Hand repetitive, rules-based work to software and free your team for judgement calls.",
      },
      {
        title: "Faster response",
        text: "Answer and qualify enquiries at any hour, then pass them to your team.",
      },
      {
        title: "People in control",
        text: "Approval steps for anything binding, such as quotes, payments or contracts.",
      },
      {
        title: "Responsible by design",
        text: "Clear disclosure, data minimisation and POPIA-aware handling of personal information.",
      },
    ],
    useCases: [
      {
        title: "Qualify inbound leads",
        text: "An assistant asks the right questions, then books a call or routes the lead.",
      },
      {
        title: "Automate admin",
        text: "Turn emailed requests into tasks, records and replies without copy-and-paste.",
      },
      {
        title: "Answer staff questions",
        text: "Give your team instant answers from manuals, policies and past projects.",
      },
      {
        title: "Summarise and report",
        text: "Daily or weekly summaries of activity, tickets or sales, delivered automatically.",
      },
    ],
    approach: [
      "Run an AI discovery session to find high-value, low-risk tasks.",
      "Define the job, data sources, guardrails and approval points.",
      "Prototype the agent or automation on real examples.",
      "Build integrations, logging and human review steps.",
      "Pilot with your team, measure accuracy and adjust.",
      "Monitor, retrain prompts and extend to new tasks.",
    ],
    faqs: [
      {
        q: "Is AI safe to use with customer data?",
        a: "It can be, with the right design. We minimise the personal information sent to AI models, use providers with appropriate data terms, disclose AI use to your customers and keep records in systems you control.",
      },
      {
        q: "Will an AI agent make decisions on its own?",
        a: "Only where you decide it should. For anything binding, such as quotations, payments or contracts, we build in a human approval step.",
      },
      {
        q: "Which AI models do you use?",
        a: "We choose the model for the task. Our own website assistant runs on Anthropic's Claude through a secure server, and we work with other providers where they suit a client better.",
      },
      {
        q: "What is an AI discovery consultation?",
        a: "A free working session where we look at your processes and identify where AI or automation would save time or money, with practical next steps.",
      },
    ],
    seo: {
      title: "AI Agents & Business Automation",
      description:
        "AI assistants, agents and workflow automation for South African businesses, built with human approval and POPIA-aware data handling.",
    },
  },
  {
    slug: "design-branding",
    name: "Design & Branding",
    shortName: "Design",
    icon: "pen",
    category: "design",
    tagline: "A brand people recognise, remember and trust.",
    summary:
      "Brand identity, UI/UX and web design that make your business look as good as the work you do.",
    intro:
      "Your brand is often the first thing a customer judges you on. We create identities, websites and product interfaces that are clear, consistent and built for the places your customers actually see you.",
    offerings: [
      {
        icon: "palette",
        title: "Brand identity",
        text: "Logos, colour, typography and the rules that keep them consistent.",
      },
      {
        icon: "layers",
        title: "Website design",
        text: "Distinctive, conversion-focused sites designed around your customers.",
      },
      {
        icon: "smartphone",
        title: "UI/UX for products",
        text: "Interfaces for apps and portals, tested with real user flows.",
      },
      {
        icon: "file",
        title: "Brand collateral",
        text: "Company profiles, pitch decks, stationery and signage-ready artwork.",
      },
      {
        icon: "sparkles",
        title: "Social & campaign creative",
        text: "On-brand templates and assets for social media and advertising.",
      },
      {
        icon: "clipboard",
        title: "Brand guidelines",
        text: "A practical guide your team and suppliers can follow.",
      },
    ],
    benefits: [
      {
        title: "Credibility",
        text: "Look established and trustworthy from the first impression.",
      },
      {
        title: "Consistency",
        text: "One identity across web, social, documents and signage.",
      },
      {
        title: "Clarity",
        text: "Design that makes your offer easy to understand and act on.",
      },
      {
        title: "Built for digital",
        text: "Assets prepared for screens, social formats and print.",
      },
    ],
    useCases: [
      {
        title: "New business launch",
        text: "Name, logo, identity and a launch website, ready together.",
      },
      {
        title: "Rebrand",
        text: "Modernise an outdated look without losing what customers know.",
      },
      {
        title: "Tender-ready profile",
        text: "A professional company profile and capability statement.",
      },
      {
        title: "Product interface",
        text: "Clear, accessible screens for a web or mobile application.",
      },
    ],
    approach: [
      "Learn your story, customers, competitors and ambitions.",
      "Define positioning, personality and the creative direction.",
      "Explore concepts and refine the chosen route with you.",
      "Produce final assets, templates and website designs.",
      "Deliver files, guidelines and launch-ready artwork.",
      "Support rollout and extend the brand as you grow.",
    ],
    faqs: [
      {
        q: "How many logo concepts will I see?",
        a: "Our proposals state the number of concepts and revision rounds up front, so you know exactly what is included.",
      },
      {
        q: "Will I receive the source files?",
        a: "Yes. You receive vector, print and web formats plus the editable source files.",
      },
      {
        q: "Can you design and build the website too?",
        a: "Yes. Our design and software teams work together, so the site is built exactly as designed.",
      },
      {
        q: "Can you work with our existing logo?",
        a: "Absolutely. We can refresh and extend an existing identity rather than replace it.",
      },
    ],
    seo: {
      title: "Design & Branding: Identity, UI/UX and Web Design",
      description:
        "Brand identity, website design and UI/UX by TamaTech. Distinctive, consistent design for ambitious South African businesses.",
    },
  },
  {
    slug: "business-registration-compliance",
    name: "Business Registration & Compliance",
    shortName: "Compliance",
    icon: "stamp",
    category: "business",
    tagline: "Registered, compliant and ready to trade.",
    summary:
      "Company registration, tax and statutory compliance handled, so you can focus on the business.",
    intro:
      "Starting and running a company in South Africa comes with paperwork that can't be ignored. We handle registration and the ongoing statutory filings, and set up the foundations your business needs to bid, bank and grow.",
    offerings: [
      {
        icon: "building",
        title: "Company registration",
        text: "Name reservation and private company (Pty) Ltd registration with the CIPC.",
      },
      {
        icon: "receipt",
        title: "Tax registrations",
        text: "Income tax, VAT and employer (PAYE, UIF, SDL) registrations with SARS.",
      },
      {
        icon: "clipboard",
        title: "Annual returns & filings",
        text: "CIPC annual returns and beneficial ownership filings kept up to date.",
      },
      {
        icon: "shield",
        title: "B-BBEE affidavits",
        text: "Sworn affidavits for qualifying small enterprises.",
      },
      {
        icon: "handshake",
        title: "Supplier readiness",
        text: "Central Supplier Database (CSD) registration and tender document packs.",
      },
      {
        icon: "lock",
        title: "POPIA basics",
        text: "Privacy notices and practical data-protection steps for your website and forms.",
      },
    ],
    benefits: [
      {
        title: "Done right first time",
        text: "Avoid rejected applications, delays and penalties.",
      },
      {
        title: "Stay in good standing",
        text: "Reminders and filings handled before deadlines.",
      },
      {
        title: "Tender ready",
        text: "The documents procurement teams ask for, organised and current.",
      },
      {
        title: "One partner",
        text: "Registration, brand, website and marketing from the same team.",
      },
    ],
    useCases: [
      {
        title: "Starting a company",
        text: "From name reservation to a registered company with tax numbers.",
      },
      {
        title: "Bidding for contracts",
        text: "CSD registration, B-BBEE affidavit and a professional company profile.",
      },
      {
        title: "Catching up on filings",
        text: "Bring overdue annual returns and records back into good standing.",
      },
      {
        title: "Hiring your first staff",
        text: "Employer registrations so payroll starts on the right footing.",
      },
    ],
    approach: [
      "Understand your business structure, owners and goals.",
      "Confirm the registrations and documents you need.",
      "Prepare applications and collect supporting documents.",
      "Submit to the CIPC, SARS and other bodies and follow up.",
      "Hand over certificates, numbers and a compliance calendar.",
      "Track deadlines and file annual returns as they fall due.",
    ],
    faqs: [
      {
        q: "What do I need to register a company?",
        a: "Certified ID copies for directors, contact details, a proposed company name and the registered address. We confirm the full list for your situation.",
      },
      {
        q: "How long does registration take?",
        a: "Timelines depend on the CIPC and SARS. We submit promptly, follow up and keep you updated at each step.",
      },
      {
        q: "Do you offer accounting or audits?",
        a: "We focus on registrations and statutory compliance. For bookkeeping, financial statements or audits we can refer you to a registered accountant or auditor.",
      },
      {
        q: "Is this legal or tax advice?",
        a: "No. We handle registrations and filings on your instructions. For legal or tax advice, consult a qualified professional; we are happy to work alongside them.",
      },
    ],
    seo: {
      title: "Company Registration & Compliance in South Africa",
      description:
        "CIPC company registration, SARS tax registrations, annual returns, B-BBEE affidavits and CSD registration handled by TamaTech.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
