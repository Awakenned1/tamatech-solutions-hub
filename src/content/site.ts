export const site = {
  name: "TamaTech Business Solutions",
  shortName: "TamaTech",
  slogan: "Build Smarter. Grow Faster. Lead the Future.",
  description:
    "TamaTech builds intelligent software, powerful brands and AI-driven solutions that help ambitious South African businesses grow, innovate and lead.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tamatech.co.za").replace(/\/$/, ""),
  email: "info@tamatech.co.za",
  phone: "+27 69 441 9361",
  phoneHref: "tel:+27694419361",
  /** WhatsApp chat on the same number, opening with a short message the visitor can edit. */
  whatsappHref: `https://wa.me/27694419361?text=${encodeURIComponent("Hi TamaTech, I'd like to chat about my business.")}`,
  address: {
    locality: "Wendywood, Sandton",
    region: "Gauteng",
    country: "South Africa",
    countryCode: "ZA",
  },
  hours: "Mon–Fri, 08:00–17:00 SAST",
  /** The same hours for search engines; keep in step with `hours`. */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  locale: "en_ZA",
} as const;

/** Official company statements. Keep wording exactly as approved by TamaTech. */
export const identity = {
  mission:
    "To empower businesses through innovative software, intelligent automation, strategic marketing and creative design, delivering transformative digital solutions that drive efficiency, sustainable growth and competitive advantage.",
  vision:
    "To become a globally recognised African technology and digital innovation company, shaping the future of business through technology, artificial intelligence and creativity.",
  purpose:
    "To bridge the gap between business ambition and technological possibility, making innovation accessible to businesses of all sizes.",
  brandPromise:
    "We turn ambitious ideas into intelligent solutions that deliver real business impact.",
} as const;

type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Our Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta: NavItem = { label: "Start Your Project", href: "/start-project" };
export const consultationCta: NavItem = {
  label: "Book an AI discovery call",
  href: "/consultation",
};
