import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Notice (POPIA)",
  description:
    "How TamaTech Business Solutions collects, uses and protects personal information under the Protection of Personal Information Act (POPIA).",
  path: "/privacy",
});

const updated = "13 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Privacy Notice", path: "/privacy" }]}
        eyebrow="Privacy & POPIA"
        title="Privacy notice"
        lead={`How we collect, use and protect your personal information. Last updated ${updated}.`}
      />
      <Section>
        <div className="prose-tt mx-auto max-w-3xl">
          <h2>1. Who we are</h2>
          <p>
            {site.name} (&ldquo;TamaTech&rdquo;, &ldquo;we&rdquo;) is the responsible party for
            personal information collected through this website. We are based in{" "}
            {site.address.locality}, {site.address.region}, South Africa. You can contact us,
            including our Information Officer, at <a href={`mailto:${site.email}`}>{site.email}</a>{" "}
            or {site.phone}.
          </p>

          <h2>2. What we collect and why</h2>
          <table>
            <thead>
              <tr>
                <th>Where</th>
                <th>Information</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Contact and project forms</td>
                <td>
                  Name, email, phone (optional), company, your message, services, budget and
                  timeline (optional)
                </td>
                <td>To respond to your enquiry and, if you ask, prepare a proposal</td>
              </tr>
              <tr>
                <td>Consultation requests</td>
                <td>Name, email, phone (optional), company, topic, preferred time</td>
                <td>To arrange and hold your consultation</td>
              </tr>
              <tr>
                <td>AI assistant</td>
                <td>Your chat messages; contact details only if you agree to share them</td>
                <td>
                  To answer your questions and, with your consent, pass your enquiry to our team
                </td>
              </tr>
              <tr>
                <td>Security and spam protection</td>
                <td>
                  A one-way hash of your IP address, and a verification check from Cloudflare
                  Turnstile
                </td>
                <td>To prevent abuse and automated spam</td>
              </tr>
            </tbody>
          </table>
          <p>
            We only collect what we need. Please don&apos;t send ID numbers, banking details, health
            information or other special personal information through our forms or assistant.
          </p>

          <h2>3. Consent and lawful processing</h2>
          <p>
            We process your information with your consent (which you give when submitting a form or
            agreeing in the assistant), to take steps you have asked for before entering into a
            contract, and for our legitimate interest in keeping the website secure. You can
            withdraw consent at any time by emailing us.
          </p>

          <h2>4. Marketing</h2>
          <p>
            We only send marketing emails if you opt in. Every message includes a way to
            unsubscribe, and you can ask us to stop at any time.
          </p>

          <h2 id="assistant">5. Our AI assistant</h2>
          <ul>
            <li>
              The assistant is an AI system. Your messages are sent to our AI provider, Anthropic
              (Claude), to generate replies. Anthropic may process them outside South Africa.
            </li>
            <li>
              We don&apos;t store chat transcripts on our servers. The conversation is kept in your
              browser for the current session so it survives page changes; use &ldquo;New
              conversation&rdquo; or close the tab to clear it.
            </li>
            <li>
              The assistant only passes your details to our team if you agree in the chat. A person
              at TamaTech reviews every enquiry, and any quotation or commitment is prepared and
              approved by a person.
            </li>
            <li>Answers may be inaccurate. Please confirm anything important with our team.</li>
          </ul>

          <h2>6. Who we share information with</h2>
          <p>
            We don&apos;t sell personal information. We use trusted service providers (operators)
            who process it on our behalf under appropriate terms:
          </p>
          <ul>
            <li>Vercel: website hosting</li>
            <li>Supabase: secure database for enquiries and bookings</li>
            <li>Email delivery providers (Resend or EmailJS): notifications and replies</li>
            <li>Cloudflare: spam protection (Turnstile)</li>
            <li>Anthropic: the AI assistant</li>
            <li>Our customer relationship management (CRM) system, if connected</li>
          </ul>

          <h2>7. Transfers outside South Africa</h2>
          <p>
            Some of these providers store or process information outside South Africa. We use
            providers that are subject to data-protection laws or contractual terms that provide an
            adequate level of protection, as required by section 72 of POPIA.
          </p>

          <h2>8. How long we keep it</h2>
          <p>
            We keep enquiry and consultation records for up to 24 months after our last contact with
            you, unless you become a client (in which case we keep records as needed for our
            agreement and legal obligations). Spam-protection records are deleted within a few days.
          </p>

          <h2>9. How we protect it</h2>
          <p>
            Information is encrypted in transit, stored in an access-controlled database, and
            available only to staff who need it, using individual accounts and role-based access.
          </p>

          <h2>10. Your rights</h2>
          <p>Under POPIA you may:</p>
          <ul>
            <li>ask whether we hold your personal information and request a copy;</li>
            <li>ask us to correct or delete it;</li>
            <li>object to processing or withdraw your consent;</li>
            <li>opt out of marketing at any time; and</li>
            <li>
              lodge a complaint with the{" "}
              <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">
                Information Regulator
              </a>
              .
            </li>
          </ul>
          <p>
            To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a> or use the
            contact form with the topic &ldquo;Privacy request (POPIA)&rdquo;. We may need to verify
            your identity before acting on a request.
          </p>

          <h2>11. Cookies</h2>
          <p>
            This website does not use advertising or analytics cookies. We use only strictly
            necessary cookies, such as those that keep staff signed in to our admin area and those
            set by Cloudflare Turnstile to protect our forms.
          </p>

          <h2>12. Changes</h2>
          <p>
            We may update this notice from time to time. The date at the top shows when it was last
            changed.
          </p>
        </div>
      </Section>
    </>
  );
}
