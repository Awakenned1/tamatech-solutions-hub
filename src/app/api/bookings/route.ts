import { NextResponse } from "next/server";
import { saveBooking } from "@/lib/leads";
import { guardPublicPost, readJson } from "@/lib/security/guard";
import { bookingSchema, fieldErrors } from "@/lib/validation/forms";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await readJson(request);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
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
  if (input.website) return NextResponse.json({ ok: true });

  const guard = await guardPublicPost(request, {
    bucket: "booking",
    limit: 3,
    windowSeconds: 3600,
    turnstileToken: input.turnstileToken,
  });
  if (guard.blocked) return guard.blocked;

  const result = await saveBooking(
    {
      name: input.name,
      email: input.email,
      phone: input.phone,
      company: input.company,
      topic: input.topic,
      preferredDate: input.preferredDate,
      preferredTime: input.preferredTime,
      meetingFormat: input.meetingFormat,
      notes: input.notes,
      marketing: input.marketing,
    },
    guard.ipHash,
  );

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "We couldn't submit your request right now. Please email info@tamatech.co.za.",
      },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
