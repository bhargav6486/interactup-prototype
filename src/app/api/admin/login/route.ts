import {
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  adminCookieOptions,
  createSessionToken,
  getAdminConfig,
  verifyAdminCredentials,
} from "@/lib/admin/auth";
import {
  clearLoginFailures,
  getClientIp,
  getLoginRateLimit,
  recordLoginFailure,
} from "@/lib/admin/login-rate-limit";
import { jsonResponse, readJsonBody, requireSameOrigin } from "@/lib/admin/http";
import { asAdminRecord } from "@/lib/admin/types";

export async function POST(request: Request) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const ip = getClientIp(request);
  const limit = getLoginRateLimit(ip);
  if (limit.limited) {
    return jsonResponse(
      429,
      { ok: false, error: "Too many sign-in attempts. Please try again later." },
      { "Retry-After": String(limit.retryAfterSeconds) }
    );
  }

  const parsed = await readJsonBody(request, 8_000);
  if (!parsed.ok) return parsed.response;

  const body = asAdminRecord(parsed.value);
  const id = typeof body.id === "string" ? body.id.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!id || !password) {
    recordLoginFailure(ip);
    return jsonResponse(401, { ok: false, error: "Invalid credentials." });
  }

  const config = getAdminConfig();
  if (!config) {
    return jsonResponse(503, { ok: false, error: "Admin sign-in is not configured." });
  }

  if (!verifyAdminCredentials(id, password)) {
    recordLoginFailure(ip);
    return jsonResponse(401, { ok: false, error: "Invalid credentials." });
  }

  clearLoginFailures(ip);
  const token = createSessionToken(config.id, config.sessionSecret);
  const response = jsonResponse(200, { ok: true, adminId: config.id });
  response.cookies.set(SESSION_COOKIE_NAME, token, adminCookieOptions(SESSION_TTL_SECONDS));
  return response;
}
