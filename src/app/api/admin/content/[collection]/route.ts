import { COLLECTIONS } from "@/lib/admin/registry";
import {
  createRecord,
  getAdminSnapshot,
  toAdminPayload,
} from "@/lib/admin/store";
import {
  jsonResponse,
  parseCollectionParam,
  readJsonBody,
  requireAdminSession,
  requireSameOrigin,
  storeErrorResponse,
  unauthorizedResponse,
} from "@/lib/admin/http";
import { revalidateCollection } from "@/lib/admin/revalidate";
import { asAdminRecord } from "@/lib/admin/types";

interface CollectionContext {
  params: Promise<{ collection: string }>;
}

export async function GET(_request: Request, context: CollectionContext) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  try {
    const snapshot = await getAdminSnapshot(collection);
    return jsonResponse(200, toAdminPayload(snapshot));
  } catch (error) {
    return storeErrorResponse(error);
  }
}

export async function POST(request: Request, context: CollectionContext) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  const parsed = await readJsonBody(request);
  if (!parsed.ok) return parsed.response;

  try {
    const snapshot = await getAdminSnapshot(collection);
    let suggestedId: number | undefined;
    if (collection === "initiatives") {
      const maxId = snapshot.items.reduce<number>((max, item) => {
        const id = asAdminRecord(item).id;
        return typeof id === "number" && Number.isInteger(id) && id > max ? id : max;
      }, 0);
      suggestedId = maxId + 1;
    }

    const result = COLLECTIONS[collection].validate(parsed.value, {
      items: snapshot.items,
      suggestedId,
    });
    if (!result.ok) {
      return jsonResponse(400, {
        ok: false,
        error: "Validation failed.",
        fieldErrors: result.errors,
      });
    }

    const updated = await createRecord(collection, result.value, session.adminId);
    revalidateCollection(collection);
    return jsonResponse(201, toAdminPayload(updated));
  } catch (error) {
    return storeErrorResponse(error);
  }
}
