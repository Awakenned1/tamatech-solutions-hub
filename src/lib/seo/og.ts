import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Shared pieces for the generated link-preview images (the opengraph-image routes). */
export const ogSize = { width: 1200, height: 630 };

/** The light logo as a data URL; ImageResponse can't load project files by path. */
export async function ogLogo() {
  const logo = await readFile(join(process.cwd(), "src/assets/og-logo-light.png"));
  return `data:image/png;base64,${logo.toString("base64")}`;
}

/** Full-bleed navy card matching the site's hero. */
export const ogFrame = {
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "72px 80px",
  background: "#07142f",
  backgroundImage: "radial-gradient(ellipse at top left, rgba(30,58,95,0.95), rgba(7,20,47,1) 60%)",
  color: "white",
  fontFamily: "sans-serif",
} as const;

/** Blue-to-teal text, as on the site. */
export const ogGradientText = {
  backgroundImage: "linear-gradient(135deg, #37a2d6, #1ad1d1)",
  backgroundClip: "text",
  color: "transparent",
} as const;
