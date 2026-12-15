import { resetCollection, toAdminPayload } from "@/lib/admin/store";
import {
  jsonResponse,
  parseCollectionParam,
  requireAdminSession,
  requireSameOrigin,
  storeErrorResponse,
  unauthorizedResponse,
} from "@/lib/admin/http";
import { revalidateCollection } from "@/lib/admin/revalidate";

interface ResetContext {
  params: Promise<{ collection: string }>;
}

export async function POST(request: Request, context: ResetContext) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  try {
    const snapshot = await resetCollection(collection);
    revalidateCollection(collection);
    return jsonResponse(200, toAdminPayload(snapshot));
  } catch (error) {
    return storeErrorResponse(error);
  }
}
