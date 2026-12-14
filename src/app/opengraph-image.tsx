import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ogFrame, ogGradientText, ogLogo, ogSize } from "@/lib/seo/og";

export const alt = `${site.name}: ${site.slogan}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logoSrc = await ogLogo();

  return new ImageResponse(
    <div style={ogFrame}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
      <img src={logoSrc} alt="" width={302} height={84} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          <span>Building the future</span>
          <span style={ogGradientText}>of your business.</span>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 26,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#1ad1d1",
          }}
        >
          {site.slogan}
        </div>
      </div>
      <div style={{ display: "flex", gap: 28, fontSize: 24, color: "rgba(255,255,255,0.6)" }}>
        <span>Software</span>
        <span>·</span>
        <span>Marketing</span>
        <span>·</span>
        <span>AI Agents</span>
        <span>·</span>
        <span>Design</span>
        <span>·</span>
        <span>Compliance</span>
      </div>
    </div>,
    size,
  );
}
