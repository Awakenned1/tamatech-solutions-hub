import { ImageResponse } from "next/og";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { ogFrame, ogGradientText, ogLogo, ogSize } from "@/lib/seo/og";

export const alt = `${site.name} service`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/** Share card for one service: its name and tagline on the brand background. */
export default async function ServiceOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  const logoSrc = await ogLogo();

  return new ImageResponse(
    <div style={ogFrame}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
      <img src={logoSrc} alt="" width={302} height={84} />
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
        <div
          style={{ fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#1ad1d1" }}
        >
          Services
        </div>
        <div
          style={{
            ...ogGradientText,
            marginTop: 20,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: -2,
          }}
        >
          {service?.name ?? site.name}
        </div>
        {service && (
          <div style={{ marginTop: 24, fontSize: 32, color: "rgba(255,255,255,0.72)" }}>
            {service.tagline}
          </div>
        )}
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.6)" }}>
        {site.slogan}
      </div>
    </div>,
    size,
  );
}
