import "server-only";
import { EMAILJS_CONFIG } from "@/lib/emailjs-config";
import { site } from "@/content/site";

type Mail = {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

const isResendConfigured = () => Boolean(process.env.RESEND_API_KEY);

/** Send through Resend's REST API. Returns false when Resend is not configured or fails. */
async function sendEmail(mail: Mail) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? `TamaTech Website <website@tamatech.co.za>`,
        to: mail.to,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
        reply_to: mail.replyTo,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
    return res.ok;
  } catch (err) {
    console.error("Resend request failed", err);
    return false;
  }
}

/**
 * EmailJS REST fallback, using the same service and template as the previous website
 * (template params: name, email, company, topic, message). Server-side calls need
 * "Allow EmailJS API for non-browser applications" enabled in the EmailJS account,
 * and EMAILJS_PRIVATE_KEY set as the access token.
 */
async function sendViaEmailJs(params: Record<string, string>) {
  const serviceId = process.env.EMAILJS_SERVICE_ID ?? EMAILJS_CONFIG.serviceId;
  const templateId = process.env.EMAILJS_TEMPLATE_ID ?? EMAILJS_CONFIG.templateId;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY ?? EMAILJS_CONFIG.publicKey;
  const accessToken = process.env.EMAILJS_PRIVATE_KEY;
  if (!serviceId || !templateId || !publicKey) return false;
  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        ...(accessToken ? { accessToken } : {}),
        template_params: params,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("EmailJS error", res.status, await res.text().catch(() => ""));
    return res.ok;
  } catch (err) {
    console.error("EmailJS request failed", err);
    return false;
  }
}

const escape = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function renderTable(title: string, rows: [string, string][], footer?: string) {
  const htmlRows = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#5b6478;vertical-align:top;white-space:nowrap">${escape(k)}</td><td style="padding:6px 0;color:#0a1022;white-space:pre-wrap">${escape(v)}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;line-height:1.5"><h2 style="font-size:18px;color:#0a1022;margin:0 0 12px">${escape(title)}</h2><table style="border-collapse:collapse">${htmlRows}</table>${footer ? `<p style="color:#5b6478;font-size:12px;margin-top:16px">${escape(footer)}</p>` : ""}</div>`;
  const text = `${title}\n\n${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}${footer ? `\n\n${footer}` : ""}`;
  return { html, text };
}

/** Notify the TamaTech team about a new lead or booking. Tries Resend, then EmailJS. */
export async function notifyTeam(input: {
  subject: string;
  rows: [string, string][];
  replyTo?: string;
  emailJsParams: { name: string; email: string; company: string; topic: string; message: string };
}) {
  const { html, text } = renderTable(input.subject, input.rows, "Sent from the TamaTech website.");
  const to = process.env.NOTIFY_EMAIL ?? site.email;
  if (isResendConfigured()) {
    const sent = await sendEmail({
      to,
      subject: input.subject,
      html,
      text,
      replyTo: input.replyTo,
    });
    if (sent) return true;
  }
  return sendViaEmailJs(input.emailJsParams);
}

/** Acknowledge receipt to the visitor (Resend only; never promises a price or date). */
export async function acknowledge(input: {
  to: string;
  name: string;
  kind: "enquiry" | "booking";
}) {
  if (!isResendConfigured()) return false;
  const first = input.name.split(" ")[0] ?? input.name;
  const body =
    input.kind === "booking"
      ? `Thanks for requesting an AI discovery consultation. We'll confirm a time with you by email shortly. Your preferred slot is a request until we confirm it.`
      : `Thanks for getting in touch. A member of our team will review your message and reply within one business day.`;
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0a1022"><p>Hi ${escape(first)},</p><p>${escape(body)}</p><p>Any quotation we send is prepared and approved by our team; nothing is binding until you accept it in writing.</p><p>Kind regards,<br/>TamaTech Business Solutions<br/><a href="${site.url}">${site.url.replace(/^https?:\/\//, "")}</a> · ${site.phone}</p></div>`;
  const text = `Hi ${first},\n\n${body}\n\nAny quotation we send is prepared and approved by our team; nothing is binding until you accept it in writing.\n\nKind regards,\nTamaTech Business Solutions\n${site.url} · ${site.phone}`;
  return sendEmail({
    to: input.to,
    subject:
      input.kind === "booking"
        ? "We've received your consultation request"
        : "We've received your enquiry",
    html,
    text,
    replyTo: process.env.NOTIFY_EMAIL ?? site.email,
  });
}
