import { z } from "zod";
import { budgetRanges, timelines } from "@/content/company";
import { services } from "@/content/services";
import { isBookableDate, timeSlots } from "@/lib/booking";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

const name = z
  .string({ error: "Please enter your name." })
  .trim()
  .min(2, "Please enter your name.")
  .max(120, "That name is too long.");
const email = z.email("Please enter a valid email address.").max(254);
const optionalText = (max: number) => z.string().trim().max(max).optional().default("");
const phone = z
  .string()
  .trim()
  .max(40)
  .regex(/^[+\d\s()-]*$/, "Please enter a valid phone number.")
  .optional()
  .default("");

const common = {
  name,
  email,
  phone,
  company: optionalText(160),
  consent: z.literal(true, { error: "Please confirm you have read the privacy notice." }),
  marketing: z.boolean().optional().default(false),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(500).optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
};

export const enquirySchema = z.object({
  ...common,
  source: z.enum(["contact", "start_project"]),
  services: z.array(z.enum(serviceSlugs)).max(services.length).optional().default([]),
  topic: optionalText(120),
  budget: z
    .union([z.enum(budgetRanges), z.literal("")])
    .optional()
    .default(""),
  timeline: z
    .union([z.enum(timelines), z.literal("")])
    .optional()
    .default(""),
  wantsQuote: z.boolean().optional().default(false),
  message: z
    .string({ error: "Please tell us a little about your project." })
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(5000, "Please keep your message under 5,000 characters."),
});

export const bookingSchema = z.object({
  ...common,
  topic: z
    .string({ error: "Tell us briefly what you'd like to discuss." })
    .trim()
    .min(3, "Tell us briefly what you'd like to discuss.")
    .max(200, "Please keep this under 200 characters."),
  preferredDate: z
    .string({ error: "Please choose a date." })
    .refine((v) => isBookableDate(v), "Please choose an available working day."),
  preferredTime: z.enum(timeSlots, { error: "Please choose a time." }),
  meetingFormat: z.enum(["video", "phone", "in_person"], { error: "Please choose a format." }),
  notes: optionalText(3000),
});

/** Flatten zod issues into { field: message } for the form UI. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
