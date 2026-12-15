import { jsonResponse, requireAdminSession, unauthorizedResponse } from "@/lib/admin/http";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();
  return jsonResponse(200, {
    ok: true,
    authenticated: true,
    adminId: session.adminId,
    expiresAt: new Date(session.expiresAt * 1000).toISOString(),
  });
}
