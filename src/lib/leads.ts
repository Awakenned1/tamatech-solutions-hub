import "server-only";
import { after } from "next/server";
import { services } from "@/content/services";
import { formatBookingDate } from "@/lib/booking";
import { pushToCrm } from "@/lib/crm";
import { acknowledge, notifyTeam } from "@/lib/email";
import { createAdminClient } from "@/lib/supabase/admin";

type LeadSource = "contact" | "start_project" | "assistant" | "consultation";

type LeadInput = {
  source: LeadSource;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  message?: string;
  details?: Record<string, unknown>;
  quoteRequested?: boolean;
  marketing?: boolean;
};

type BookingRequest = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  topic: string;
  preferredDate?: string | null;
  preferredTime?: string | null;
  meetingFormat?: "video" | "phone" | "in_person";
  notes?: string;
  marketing?: boolean;
  source?: LeadSource;
};

type SaveResult = { ok: true; id: string | null } | { ok: false };

const sourceLabels: Record<LeadSource, string> = {
  contact: "Contact form",
  start_project: "Start your project form",
  assistant: "AI assistant",
  consultation: "Consultation booking",
};

const serviceNames = (slugs: string[] = []) =>
  slugs.map((s) => services.find((x) => x.slug === s)?.name ?? s).join(", ");

/**
 * Store a lead in the built-in CRM (Supabase `leads`), then notify the team, acknowledge the
 * visitor and sync to an external CRM after the response is sent. If the database is not
 * available, the lead is emailed to the team synchronously so it is never lost silently.
 */
export async function saveLead(input: LeadInput, ipHash: string | null): Promise<SaveResult> {
  const admin = createAdminClient();
  let id: string | null = null;

  if (admin) {
    const { data, error } = await admin
      .from("leads")
      .insert({
        source: input.source,
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone || null,
        company: input.company || null,
        services: input.services ?? [],
        budget_range: input.budget || null,
        timeline: input.timeline || null,
        message: input.message || null,
        details: input.details ?? {},
        quote_requested: input.quoteRequested ?? false,
        consent_marketing: input.marketing ?? false,
        ip_hash: ipHash,
      })
      .select("id")
      .single();
    if (error) console.error("Could not store lead", error.message);
    else id = data.id as string;
  }

  const rows: [string, string][] = [
    ["Source", sourceLabels[input.source]],
    ["Name", input.name],
    ["Email", input.email],
    ["Phone", input.phone ?? ""],
    ["Company", input.company ?? ""],
    ["Services", serviceNames(input.services)],
    ["Budget", input.budget ?? ""],
    ["Timeline", input.timeline ?? ""],
    ["Quote requested", input.quoteRequested ? "Yes: prepare for human review and approval" : ""],
    ["Message", input.message ?? ""],
    ["Marketing consent", input.marketing ? "Yes" : "No"],
    ["Lead ID", id ?? "Not stored (database unavailable)"],
  ];
  const notify = () =>
    notifyTeam({
      subject: `New lead: ${input.name}${input.company ? ` (${input.company})` : ""}`,
      rows,
      replyTo: input.email,
      emailJsParams: {
        name: input.name,
        email: input.email,
        company: input.company ?? "",
        topic: serviceNames(input.services) || sourceLabels[input.source],
        message: input.message ?? "",
      },
    });

  const followUp = async () => {
    if (input.source !== "assistant") {
      await acknowledge({ to: input.email, name: input.name, kind: "enquiry" });
    }
    const synced = await pushToCrm("lead.created", {
      id,
      source: input.source,
      name: input.name,
      email: input.email,
      phone: input.phone,
      company: input.company,
      services: input.services,
      budget: input.budget,
      timeline: input.timeline,
      message: input.message,
      quoteRequested: input.quoteRequested ?? false,
      marketingConsent: input.marketing ?? false,
    });
    if (synced && id && admin) {
      await admin.from("leads").update({ crm_synced_at: new Date().toISOString() }).eq("id", id);
    }
  };

  if (!id) {
    const delivered = await notify();
    if (!delivered) return { ok: false };
    after(followUp);
    return { ok: true, id: null };
  }

  after(async () => {
    await notify();
    await followUp();
  });
  return { ok: true, id };
}

/** Record a consultation request. A person confirms the time; nothing is booked automatically. */
export async function saveBooking(
  input: BookingRequest,
  ipHash: string | null,
): Promise<SaveResult> {
  const admin = createAdminClient();
  let leadId: string | null = null;
  let bookingId: string | null = null;
  const when = [
    input.preferredDate ? formatBookingDate(input.preferredDate) : "",
    input.preferredTime ?? "",
  ]
    .filter(Boolean)
    .join(" at ");

  if (admin) {
    const lead = await admin
      .from("leads")
      .insert({
        source: input.source ?? "consultation",
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone || null,
        company: input.company || null,
        services: ["ai-agents-automation"],
        message: input.topic,
        details: { consultation: true, preferred: when || null, notes: input.notes || null },
        consent_marketing: input.marketing ?? false,
        ip_hash: ipHash,
      })
      .select("id")
      .single();
    if (!lead.error) leadId = lead.data.id as string;

    const booking = await admin
      .from("bookings")
      .insert({
        lead_id: leadId,
        consultation_type: "ai_discovery",
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone || null,
        company: input.company || null,
        topic: input.topic,
        preferred_date: input.preferredDate || null,
        preferred_time: input.preferredTime || null,
        meeting_format: input.meetingFormat ?? "video",
        notes: input.notes || null,
        ip_hash: ipHash,
      })
      .select("id")
      .single();
    if (booking.error) console.error("Could not store booking", booking.error.message);
    else bookingId = booking.data.id as string;
  }

  const notify = () =>
    notifyTeam({
      subject: `Consultation request: ${input.name}${input.company ? ` (${input.company})` : ""}`,
      rows: [
        ["Type", "AI discovery consultation"],
        ["Name", input.name],
        ["Email", input.email],
        ["Phone", input.phone ?? ""],
        ["Company", input.company ?? ""],
        ["Topic", input.topic],
        ["Preferred time", when ? `${when} (SAST), to be confirmed` : "Not specified"],
        ["Format", input.meetingFormat ?? "video"],
        ["Notes", input.notes ?? ""],
        ["Booking ID", bookingId ?? "Not stored (database unavailable)"],
      ],
      replyTo: input.email,
      emailJsParams: {
        name: input.name,
        email: input.email,
        company: input.company ?? "",
        topic: `Consultation request${when ? `: ${when}` : ""}`,
        message: [input.topic, input.notes].filter(Boolean).join("\n\n"),
      },
    });

  const followUp = async () => {
    await acknowledge({ to: input.email, name: input.name, kind: "booking" });
    await pushToCrm("booking.requested", {
      id: bookingId,
      leadId,
      name: input.name,
      email: input.email,
      company: input.company,
      topic: input.topic,
      preferredDate: input.preferredDate,
      preferredTime: input.preferredTime,
      meetingFormat: input.meetingFormat,
    });
  };

  if (!bookingId) {
    const delivered = await notify();
    if (!delivered) return { ok: false };
    after(followUp);
    return { ok: true, id: null };
  }
  after(async () => {
    await notify();
    await followUp();
  });
  return { ok: true, id: bookingId };
}
