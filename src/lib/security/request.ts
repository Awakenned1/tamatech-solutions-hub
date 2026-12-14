import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "0.0.0.0";
}

/** One-way hash so raw IP addresses are never stored (POPIA data minimisation). */
export function hashIp(ip: string) {
  const salt = process.env.IP_HASH_SALT ?? "tamatech-dev-salt";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

const memoryHits = new Map<string, number[]>();

/**
 * Sliding-window rate limit. Uses the `rate_limit_events` table when the service role is
 * configured (shared across serverless instances), otherwise an in-memory window.
 * Returns true when the request is allowed.
 */
export async function rateLimit(
  bucket: string,
  keyHash: string,
  limit: number,
  windowSeconds: number,
) {
  const since = Date.now() - windowSeconds * 1000;
  const admin = createAdminClient();
  if (admin) {
    const { count, error } = await admin
      .from("rate_limit_events")
      .select("id", { count: "exact", head: true })
      .eq("bucket", bucket)
      .eq("key_hash", keyHash)
      .gte("created_at", new Date(since).toISOString());
    if (!error) {
      if ((count ?? 0) >= limit) return false;
      await admin.from("rate_limit_events").insert({ bucket, key_hash: keyHash });
      if (Math.random() < 0.02) {
        const cutoff = new Date(Date.now() - 2 * 86_400_000).toISOString();
        await admin.from("rate_limit_events").delete().lt("created_at", cutoff);
      }
      return true;
    }
  }
  const key = `${bucket}:${keyHash}`;
  const hits = (memoryHits.get(key) ?? []).filter((t) => t > since);
  if (hits.length >= limit) {
    memoryHits.set(key, hits);
    return false;
  }
  hits.push(Date.now());
  memoryHits.set(key, hits);
  return true;
}

/** Cloudflare Turnstile verification. Passes when Turnstile is not configured. */
export async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new FormData();
    body.append("secret", secret);
    body.append("response", token);
    body.append("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}

/** Reject cross-site form posts: the Origin header must match this site when present. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const allowed = [
      new URL(request.url).host,
      request.headers.get("host"),
      request.headers.get("x-forwarded-host"),
    ];
    return allowed.includes(originHost);
  } catch {
    return false;
  }
}
