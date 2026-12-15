import { SESSION_COOKIE_NAME, adminCookieOptions } from "@/lib/admin/auth";
import { jsonResponse } from "@/lib/admin/http";

export async function POST() {
  const response = jsonResponse(200, { ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, "", adminCookieOptions(0));
  return response;
}
