import { NextResponse } from "next/server";
import { getAdminSession, type AdminSession } from "./auth";
import { isCollectionName, type CollectionName } from "./types";
import { MAX_BODY_BYTES } from "./store";

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
} as const;

export function jsonResponse(
  status: number,
  body: unknown,
  extraHeaders?: Record<string, string>
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { ...NO_STORE_HEADERS, ...extraHeaders },
  });
}

export function unauthorizedResponse(): NextResponse {
  return jsonResponse(401, { ok: false, error: "Unauthorized" });
}

export async function requireAdminSession(): Promise<AdminSession | null> {
  return getAdminSession();
}

export function parseCollectionParam(value: string): CollectionName | null {
  return isCollectionName(value) ? value : null;
}

type BodyResult =
  | { ok: true; value: unknown }
  | { ok: false; response: NextResponse };

export async function readJsonBody(
  request: Request,
  maxBytes = MAX_BODY_BYTES
): Promise<BodyResult> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      response: jsonResponse(415, { ok: false, error: "Content-Type must be application/json." }),
    };
  }
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return {
      ok: false,
      response: jsonResponse(413, { ok: false, error: "Request body is too large." }),
    };
  }
  const text = await request.text();
  if (Buffer.byteLength(text, "utf8") > maxBytes) {
    return {
      ok: false,
      response: jsonResponse(413, { ok: false, error: "Request body is too large." }),
    };
  }
  if (!text.trim()) {
    return {
      ok: false,
      response: jsonResponse(400, { ok: false, error: "Request body is required." }),
    };
  }
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return {
      ok: false,
      response: jsonResponse(400, { ok: false, error: "Request body must be valid JSON." }),
    };
  }
}

export function storeErrorResponse(error: unknown): NextResponse {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof (error as { code?: unknown }).code === "string"
  ) {
    const code = (error as { code: string }).code;
    if (code === "NOT_FOUND") return jsonResponse(404, { ok: false, error: "Record not found." });
    if (code === "CONFLICT") {
      return jsonResponse(409, { ok: false, error: "A record with that key already exists." });
    }
  }
  console.error("[admin] Content store error:", error);
  return jsonResponse(500, { ok: false, error: "The content store could not complete this request." });
}
