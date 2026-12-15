import { getAdminSnapshot } from "@/lib/admin/store";
import {
  jsonResponse,
  parseCollectionParam,
  requireAdminSession,
  storeErrorResponse,
  unauthorizedResponse,
} from "@/lib/admin/http";

interface ExportContext {
  params: Promise<{ collection: string }>;
}

export async function GET(_request: Request, context: ExportContext) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  try {
    const snapshot = await getAdminSnapshot(collection);
    return jsonResponse(
      200,
      {
        collection,
        exportedAt: new Date().toISOString(),
        exportedBy: session.adminId,
        meta: snapshot.meta,
        items: snapshot.items,
      },
      { "Content-Disposition": `attachment; filename="interactup-${collection}.json"` }
    );
  } catch (error) {
    return storeErrorResponse(error);
  }
}
