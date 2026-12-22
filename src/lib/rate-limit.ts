import { createHash } from "node:crypto";
import { sql } from "./db";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 8;

export function hashIp(ip: string) {
  return createHash("sha256").update(`rrhp:${ip}`).digest("hex");
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function enforceRateLimit(bucket: string, maxHits = MAX_HITS) {
  const windowStart = new Date(Math.floor(Date.now() / WINDOW_MS) * WINDOW_MS).toISOString();
  const rows = await sql<{ count: number }>(
    `insert into rate_limits (bucket, window_start, count)
     values ($1, $2, 1)
     on conflict (bucket, window_start)
     do update set count = rate_limits.count + 1
     returning count`,
    [bucket, windowStart],
  );
  const count = rows[0]?.count ?? 1;
  return { allowed: count <= maxHits, count, remaining: Math.max(0, maxHits - count) };
}
