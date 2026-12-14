import "server-only";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { services } from "@/content/services";
import { bookableDates, isBookableDate, timeSlots } from "@/lib/booking";
import { saveBooking, saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/security/request";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

const contact = {
  name: z.string().trim().min(2).max(120).describe("The visitor's full name"),
  email: z.email().max(254).describe("The visitor's email address"),
  phone: z.string().trim().max(40).optional().describe("Phone number, if the visitor offered one"),
  company: z.string().trim().max(160).optional().describe("Company or organisation name"),
  consent_confirmed: z
    .boolean()
    .describe(
      "True only if the visitor explicitly agreed in this conversation to TamaTech storing their details to follow up, per /privacy",
    ),
  marketing_opt_in: z
    .boolean()
    .optional()
    .describe("True only if the visitor separately asked to receive news or updates"),
};

/** Tools are created per request so they can apply the visitor's rate limit. */
export function createAssistantTools(ctx: { ipHash: string }) {
  const saveLeadTool = betaZodTool({
    name: "save_lead",
    description:
      "Pass a qualified visitor's details and requirements to the TamaTech team so a person can follow up. Use once you have their name, email and consent, and you understand what they need. Never use it to send a quotation: quotes are prepared and approved by a person.",
    inputSchema: z.object({
      ...contact,
      services: z
        .array(z.enum(serviceSlugs))
        .max(services.length)
        .describe("Relevant TamaTech service slugs"),
      requirements_summary: z
        .string()
        .trim()
        .min(10)
        .max(1500)
        .describe("A concise, factual summary of what the visitor needs, in their terms"),
      budget_range: z.string().trim().max(80).optional().describe("Budget range, if shared"),
      timeline: z.string().trim().max(80).optional().describe("Desired timeline, if shared"),
      wants_quote: z.boolean().describe("True if the visitor asked for a price or quotation"),
    }),
    eager_input_streaming: true,
    run: async (input) => {
      if (!input.consent_confirmed) {
        return "Not saved. First ask the visitor whether they agree to TamaTech storing their details to follow up (see /privacy).";
      }
      if (!(await rateLimit("assistant_lead", ctx.ipHash, 3, 3600))) {
        return "Not saved: too many submissions from this visitor recently. Suggest they email info@tamatech.co.za instead.";
      }
      const result = await saveLead(
        {
          source: "assistant",
          name: input.name,
          email: input.email,
          phone: input.phone,
          company: input.company,
          services: input.services,
          budget: input.budget_range,
          timeline: input.timeline,
          message: input.requirements_summary,
          quoteRequested: input.wants_quote,
          marketing: input.marketing_opt_in ?? false,
          details: { via: "website_assistant" },
        },
        ctx.ipHash,
      );
      if (!result.ok) {
        return "Saving failed because of a technical problem. Apologise and suggest emailing info@tamatech.co.za or calling +27 69 441 9361.";
      }
      return `Saved. A team member will follow up by email within one business day.${
        input.wants_quote
          ? " Any quotation will be prepared and approved by a person at TamaTech; nothing is binding until the visitor accepts it in writing."
          : ""
      }`;
    },
  });

  const requestConsultationTool = betaZodTool({
    name: "request_consultation",
    description:
      "Request a free AI discovery consultation for the visitor. This records a preferred slot; a team member confirms the final time by email, so tell the visitor it is a request, not a confirmed booking.",
    inputSchema: z.object({
      ...contact,
      topic: z
        .string()
        .trim()
        .min(3)
        .max(200)
        .describe("What the visitor wants to discuss, in a sentence"),
      preferred_date: z
        .string()
        .optional()
        .describe("Preferred working day as YYYY-MM-DD, from the available dates in context"),
      preferred_time: z.enum(timeSlots).optional().describe("Preferred start time, SAST"),
      meeting_format: z.enum(["video", "phone", "in_person"]).optional(),
    }),
    eager_input_streaming: true,
    run: async (input) => {
      if (!input.consent_confirmed) {
        return "Not requested. First ask the visitor whether they agree to TamaTech storing their details to arrange the consultation (see /privacy).";
      }
      if (input.preferred_date && !isBookableDate(input.preferred_date)) {
        return `That date isn't available. Offer one of these dates instead: ${bookableDates(8).join(", ")}.`;
      }
      if (!(await rateLimit("assistant_booking", ctx.ipHash, 2, 3600))) {
        return "Not requested: too many requests from this visitor recently. Suggest they use /consultation or email info@tamatech.co.za.";
      }
      const result = await saveBooking(
        {
          source: "assistant",
          name: input.name,
          email: input.email,
          phone: input.phone,
          company: input.company,
          topic: input.topic,
          preferredDate: input.preferred_date ?? null,
          preferredTime: input.preferred_time ?? null,
          meetingFormat: input.meeting_format ?? "video",
          marketing: input.marketing_opt_in ?? false,
        },
        ctx.ipHash,
      );
      if (!result.ok) {
        return "The request failed because of a technical problem. Apologise and suggest booking at /consultation or emailing info@tamatech.co.za.";
      }
      return "Consultation requested. A team member will confirm the time by email. Make clear it is not confirmed until then.";
    },
  });

  return [saveLeadTool, requestConsultationTool];
}
