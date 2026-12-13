// Projects shown in the "Our work" (portfolio) section of the home page.
// The section and its menu link stay hidden while this list is empty.
//
// Keep it short: a client name and one line. To add a screenshot, save a 1200x750 WebP
// in src/assets/projects/, import it below and set `image` to that import.

import intacShot from "@/assets/projects/intac.webp";
import wardwatchShot from "@/assets/projects/wardwatch.webp";
import bkylShot from "@/assets/projects/bkyl.webp";
import dumaShot from "@/assets/projects/duma.webp";
import khesedShot from "@/assets/projects/khesed.webp";
import ubuntuShot from "@/assets/projects/ubuntu.webp";
import smartdataShot from "@/assets/projects/smartdata.webp";
import okhandayoShot from "@/assets/projects/okhandayo.webp";

export type ProjectCategory =
  | "Website"
  | "Software"
  | "E-Commerce"
  | "Marketing"
  | "Registration"
  | "Compliance";

export interface Project {
  /** Client or product name: the card heading */
  client: string;
  /** One short line */
  summary: string;
  category: ProjectCategory;
  /** Imported image URL from src/assets/projects/ */
  image?: string;
  /** Public link to the live project; makes the whole card clickable */
  url?: string;
}

export const projects: Project[] = [
  {
    client: "Intac Global",
    summary: "Trenchless drilling & utility installation",
    category: "Website",
    image: intacShot,
    url: "https://intacglobal.co.za",
  },
  {
    client: "Ward Resolve",
    summary: "Ward 109 fault reporting app",
    category: "Software",
    image: wardwatchShot,
    url: "https://ward-watch-and-resolve.vercel.app",
  },
  {
    client: "BKYL Security Services",
    summary: "Guarding, CCTV & access control",
    category: "Website",
    image: bkylShot,
    url: "https://bkylsecurity.com",
  },
  {
    client: "Duma Capital",
    summary: "Investment & lending",
    category: "Website",
    image: dumaShot,
    url: "https://duma-capital-landing.vercel.app",
  },
  {
    client: "Khesed Interiors",
    summary: "Interior design consultancy",
    category: "Website",
    image: khesedShot,
    url: "https://www.khesedinteriors.co.za",
  },
  {
    client: "Ubuntu Fibre",
    summary: "Fibre installation & telecoms",
    category: "Website",
    image: ubuntuShot,
    url: "https://ubuntu-fibre.vercel.app",
  },
  {
    client: "SmartData Traffic Solutions",
    summary: "Traffic data & transport planning",
    category: "Website",
    image: smartdataShot,
    url: "https://www.smartdatas.co.za",
  },
  {
    client: "Okhandayo PTY LTD",
    summary: "Construction & community development",
    category: "Website",
    image: okhandayoShot,
    // okhandayo.co.za was not resolving on 2026-12-13; switch back once the domain is fixed
    url: "https://okhandayopty.vercel.app",
  },
];
