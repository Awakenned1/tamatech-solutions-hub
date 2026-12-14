import "server-only";
import { createHmac } from "node:crypto";

type CrmEvent = "lead.created" | "booking.requested";

/**
 * Push events to an external CRM (HubSpot, Zoho, Pipedrive, Zapier, Make, n8n...) via a
 * signed webhook. The receiving end verifies X-TamaTech-Signature: sha256 HMAC of the body.
 */
export async function pushToCrm(event: CrmEvent, payload: Record<string, unknown>) {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) return false;
  const body = JSON.stringify({ event, sentAt: new Date().toISOString(), data: payload });
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = process.env.CRM_WEBHOOK_SECRET;
  if (secret) {
    headers["X-TamaTech-Signature"] =
      `sha256=${createHmac("sha256", secret).update(body).digest("hex")}`;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body,
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (err) {
    console.error("CRM webhook failed", err);
    return false;
  }
}
