import { NextResponse } from "next/server";
import { saveLead } from "@/lib/leads";
import { guardPublicPost, readJson } from "@/lib/security/guard";
import { enquirySchema, fieldErrors } from "@/lib/validation/forms";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await readJson(request);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fields: fieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }
  const input = parsed.data;

  // Honeypot filled in: answer like a success so bots learn nothing.
  if (input.website) return NextResponse.json({ ok: true });

  const guard = await guardPublicPost(request, {
    bucket: "enquiry",
    limit: 5,
    windowSeconds: 3600,
    turnstileToken: input.turnstileToken,
  });
  if (guard.blocked) return guard.blocked;

  const result = await saveLead(
    {
      source: input.source,
      name: input.name,
      email: input.email,
      phone: input.phone,
      company: input.company,
      services: input.services,
      budget: input.budget,
      timeline: input.timeline,
      message: input.topic ? `[${input.topic}] ${input.message}` : input.message,
      quoteRequested: input.wantsQuote,
      marketing: input.marketing,
    },
    guard.ipHash,
  );

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "We couldn't send your message right now. Please email info@tamatech.co.za.",
      },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
