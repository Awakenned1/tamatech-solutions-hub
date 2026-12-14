import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/ui/misc";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const assistantEnabled = Boolean(process.env.ANTHROPIC_API_KEY);
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <WhatsAppButton raised={assistantEnabled} />
      {assistantEnabled && <AssistantWidget />}
    </>
  );
}
