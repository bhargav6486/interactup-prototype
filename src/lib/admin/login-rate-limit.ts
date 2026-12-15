const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;

/** In-memory, per-instance login throttling. */
const failures = new Map<string, number[]>();

export interface LoginRateLimit {
  limited: boolean;
  retryAfterSeconds: number;
}

export function getLoginRateLimit(ip: string): LoginRateLimit {
  const now = Date.now();
  const recent = (failures.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  if (recent.length === 0) {
    failures.delete(ip);
    return { limited: false, retryAfterSeconds: 0 };
  }
  failures.set(ip, recent);
  if (recent.length < MAX_FAILURES) {
    return { limited: false, retryAfterSeconds: 0 };
  }
  const retryAfterMs = recent[0] + WINDOW_MS - now;
  return { limited: true, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
}

export function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const recent = (failures.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
  recent.push(now);
  failures.set(ip, recent);
  if (failures.size > 5000) {
    for (const [key, timestamps] of failures) {
      if (timestamps.every((timestamp) => now - timestamp >= WINDOW_MS)) failures.delete(key);
    }
  }
}

export function clearLoginFailures(ip: string): void {
  failures.delete(ip);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
