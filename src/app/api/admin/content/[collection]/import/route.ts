import {
  MAX_IMPORT_BODY_BYTES,
  replaceRecords,
  toAdminPayload,
  validateCollectionItems,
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

interface ImportContext {
  params: Promise<{ collection: string }>;
}

export async function POST(request: Request, context: ImportContext) {
  const crossSite = requireSameOrigin(request);
  if (crossSite) return crossSite;

  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { collection: rawCollection } = await context.params;
  const collection = parseCollectionParam(rawCollection);
  if (!collection) return jsonResponse(404, { ok: false, error: "Unknown collection." });

  const parsed = await readJsonBody(request, MAX_IMPORT_BODY_BYTES);
  if (!parsed.ok) return parsed.response;

  const rawItems = Array.isArray(parsed.value)
    ? parsed.value
    : asAdminRecord(parsed.value).items;
  if (!Array.isArray(rawItems)) {
    return jsonResponse(400, {
      ok: false,
      error: "Import JSON must be an array of records or an object with an items array.",
    });
  }

  const validated = validateCollectionItems(collection, rawItems);
  if (!validated.ok) {
    return jsonResponse(400, {
      ok: false,
      error: "Validation failed. No records were imported.",
      fieldErrors: validated.errors,
    });
  }

  try {
    const updated = await replaceRecords(collection, validated.items, session.adminId, "import");
    revalidateCollection(collection);
    return jsonResponse(200, toAdminPayload(updated));
  } catch (error) {
    return storeErrorResponse(error);
  }
}
