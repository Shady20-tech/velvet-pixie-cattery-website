/**
 * Best-effort in-memory throttle. Serverless instances are short-lived and
 * horizontal, so this blunts accidental double submits and casual scripted
 * abuse rather than guaranteeing a quota. Swap for a shared store (Upstash,
 * Supabase row with a timestamp) if the forms ever attract real traffic.
 */
type Bucket = number[];

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 5_000;

export type RateLimitResult =
  | { ok: true; remaining: number }
  | { ok: false; retryAfterSeconds: number };

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60_000): RateLimitResult {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((at) => now - at < windowMs);

  if (hits.length >= limit) {
    const oldest = hits[0] ?? now;
    buckets.set(key, hits);
    return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000)) };
  }

  hits.push(now);
  if (buckets.size > MAX_KEYS) buckets.clear();
  buckets.set(key, hits);
  return { ok: true, remaining: limit - hits.length };
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return (
    forwarded.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function referenceCode(prefix = "VP"): string {
  const now = new Date();
  const stamp = `${now.getUTCFullYear().toString().slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${random}`;
}
