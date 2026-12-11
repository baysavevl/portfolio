import "server-only";

/**
 * Tiny in-memory sliding-window limiter. Note: serverless instances are
 * ephemeral and not shared, so this is a cheap abuse brake, not a hard global
 * guarantee. For a portfolio it is enough to stop a single client hammering an
 * endpoint (and the paid Gemini key behind it). Swap for Upstash/Redis if you
 * ever need a cluster-wide limit.
 */
const buckets = new Map<string, number[]>();

export interface RateResult {
  ok: boolean;
  retryAfter: number; // seconds until the next request is allowed
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateResult {
  const now = Date.now();
  const cutoff = now - windowMs;
  const hits = (buckets.get(key) ?? []).filter((t) => t > cutoff);

  if (hits.length >= limit) {
    const retryAfter = Math.ceil((hits[0] + windowMs - now) / 1000);
    buckets.set(key, hits);
    return {ok: false, retryAfter: Math.max(retryAfter, 1)};
  }

  hits.push(now);
  buckets.set(key, hits);

  // Opportunistic cleanup so the map does not grow unbounded.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => t <= cutoff)) buckets.delete(k);
    }
  }

  return {ok: true, retryAfter: 0};
}

/** Best-effort client IP from common proxy headers. */
export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return (
    headers.get("x-real-ip") ??
    headers.get("x-vercel-forwarded-for") ??
    "unknown"
  );
}
