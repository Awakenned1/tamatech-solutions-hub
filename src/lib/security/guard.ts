import "server-only";
import { NextResponse } from "next/server";
import { getClientIp, hashIp, isSameOrigin, rateLimit, verifyTurnstile } from "./request";

type GuardOptions = {
  bucket: string;
  limit: number;
  windowSeconds: number;
  turnstileToken?: string;
};

/** Shared checks for public form endpoints. Returns a response to send, or the hashed IP. */
export async function guardPublicPost(request: Request, opts: GuardOptions) {
  if (!isSameOrigin(request)) {
    return { blocked: NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 }) };
  }
  const ip = getClientIp(request);
  const ipHash = hashIp(ip);
  const allowed = await rateLimit(opts.bucket, ipHash, opts.limit, opts.windowSeconds);
  if (!allowed) {
    return {
      blocked: NextResponse.json(
        { ok: false, error: "Too many requests. Please try again a little later." },
        { status: 429 },
      ),
    };
  }
  if (opts.turnstileToken !== undefined && !(await verifyTurnstile(opts.turnstileToken, ip))) {
    return {
      blocked: NextResponse.json(
        { ok: false, error: "We couldn't verify you're human. Please try again." },
        { status: 400 },
      ),
    };
  }
  return { ipHash };
}

export async function readJson(request: Request, maxBytes = 32_000) {
  const text = await request.text();
  if (text.length > maxBytes) throw new Error("Payload too large");
  return JSON.parse(text) as unknown;
}
