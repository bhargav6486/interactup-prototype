import { COLLECTIONS } from "@/lib/admin/registry";
import {
  deleteRecord,
  getAdminSnapshot,
  toAdminPayload,
  updateRecord,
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
import { asAdminRecord, getRecordKey } from "@/lib/admin/types";

interface ItemContext {
  params: Promise<{ collection: string; id: string }>;
}

async function handleUpdate(request: Request, context: ItemContext) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection, id } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  const parsed = await readJsonBody(request);
  if (!parsed.ok) return parsed.response;

  try {
    const snapshot = await getAdminSnapshot(collection);
    const existing = snapshot.items.find((item) => getRecordKey(collection, item) === id);
    if (!existing) return jsonResponse(404, { ok: false, error: "Record not found." });

    const existingId = asAdminRecord(existing).id;
    const result = COLLECTIONS[collection].validate(parsed.value, {
      items: snapshot.items,
      currentKey: id,
      suggestedId:
        collection === "initiatives" && typeof existingId === "number" ? existingId : undefined,
    });
    if (!result.ok) {
      return jsonResponse(400, {
        ok: false,
        error: "Validation failed.",
        fieldErrors: result.errors,
      });
    }

    const updated = await updateRecord(collection, id, result.value, session.adminId);
    revalidateCollection(collection);
    return jsonResponse(200, toAdminPayload(updated));
  } catch (error) {
    return storeErrorResponse(error);
  }
}

export async function GET(_request: Request, context: ItemContext) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection, id } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  try {
    const snapshot = await getAdminSnapshot(collection);
    const item = snapshot.items.find((entry) => getRecordKey(collection, entry) === id);
    if (!item) return jsonResponse(404, { ok: false, error: "Record not found." });
    return jsonResponse(200, {
      ok: true,
      collection,
      item: { ...asAdminRecord(item) },
      audit: snapshot.audit[id] ?? null,
    });
  } catch (error) {
    return storeErrorResponse(error);
  }
}

export async function PATCH(request: Request, context: ItemContext) {
  return handleUpdate(request, context);
}

export async function PUT(request: Request, context: ItemContext) {
  return handleUpdate(request, context);
}

export async function DELETE(request: Request, context: ItemContext) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection, id } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  try {
    const updated = await deleteRecord(collection, id, session.adminId);
    revalidateCollection(collection);
    return jsonResponse(200, toAdminPayload(updated));
  } catch (error) {
    return storeErrorResponse(error);
  }
}
