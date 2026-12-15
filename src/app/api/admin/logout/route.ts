import { SESSION_COOKIE_NAME, adminCookieOptions } from "@/lib/admin/auth";
import { jsonResponse, requireSameOrigin } from "@/lib/admin/http";

export async function POST(request: Request) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const response = jsonResponse(200, { ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", adminCookieOptions(0));
  return response;
}
