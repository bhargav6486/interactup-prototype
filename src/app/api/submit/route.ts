import { NextResponse } from "next/server";

interface SubmitPayload {
  path?: string;
  name?: string;
  email?: string;
  phone?: string;
  age?: number | string;
  parentalConsent?: boolean;
  agreedToPrivacy?: boolean;
  organization?: string;
  city?: string;
  message?: string;
  website?: string; // honeypot
  context?: {
    sourcePage?: string;
    selectedCircle?: string;
    selectedVertical?: string;
    targetHubs?: string[];
    selectedTracks?: string[];
    lookingFor?: string;
  };
}

interface SanitizedContext {
  sourcePage?: string;
  selectedCircle?: string;
  selectedVertical?: string;
  targetHubs?: string[];
  selectedTracks?: string[];
  lookingFor?: string;
}

const VALID_PATHS = new Set(["member", "campus", "partner"]);
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16_000;
const MAX_STRING = 300;
const MAX_MESSAGE = 2_000;
const MAX_ARRAY_ITEMS = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const WEBHOOK_TIMEOUT_MS = 10_000;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  pruneRateLimits(now);
  return false;
}

/** Drop stale keys so the in-memory map cannot grow without bound. */
function pruneRateLimits(now: number): void {
  if (rateLimitMap.size <= 5_000) return;
  for (const [key, timestamps] of rateLimitMap) {
    if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) rateLimitMap.delete(key);
  }
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

/** Trim, strip control characters, and cap length of untrusted text. */
function cleanText(value: unknown, max = MAX_STRING): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

function cleanList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const cleaned = value
    .slice(0, MAX_ARRAY_ITEMS)
    .map((entry) => cleanText(entry, 120))
    .filter((entry) => entry.length > 0);
  return cleaned.length > 0 ? cleaned : undefined;
}

/** Keep only the known context fields; never forward arbitrary client JSON. */
function sanitizeContext(value: unknown): SanitizedContext | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const source = value as Record<string, unknown>;
  const context: SanitizedContext = {};
  const sourcePage = cleanText(source.sourcePage, 120);
  if (sourcePage) context.sourcePage = sourcePage;
  const selectedCircle = cleanText(source.selectedCircle, 120);
  if (selectedCircle) context.selectedCircle = selectedCircle;
  const selectedVertical = cleanText(source.selectedVertical, 120);
  if (selectedVertical) context.selectedVertical = selectedVertical;
  const lookingFor = cleanText(source.lookingFor, 500);
  if (lookingFor) context.lookingFor = lookingFor;
  const targetHubs = cleanList(source.targetHubs);
  if (targetHubs) context.targetHubs = targetHubs;
  const selectedTracks = cleanList(source.selectedTracks);
  if (selectedTracks) context.selectedTracks = selectedTracks;
  return Object.keys(context).length > 0 ? context : null;
}

function badRequest(error: string) {
  return NextResponse.json({ ok: false, error }, { status: 400 });
}

/** Read the body with a hard size cap so a huge payload cannot exhaust memory. */
async function readBody(request: Request): Promise<SubmitPayload | null> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) return null;
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) return null;
  const text = await request.text();
  if (Buffer.byteLength(text, "utf8") > MAX_BODY_BYTES) return null;
  try {
    const parsed: unknown = JSON.parse(text);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as SubmitPayload)
      : null;
  } catch {
    return null;
  }
}

function resolveWebhookUrl(): string | null {
  const raw = process.env.FORM_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  const body = await readBody(request);
  if (!body) return badRequest("Invalid request payload.");

  // Honeypot check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: false, error: "Submission rejected." }, { status: 400 });
  }

  const path = typeof body.path === "string" && VALID_PATHS.has(body.path) ? body.path : "member";
  const name = cleanText(body.name);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 20);
  const digits = phone.replace(/\D/g, "");
  const message = cleanText(body.message, MAX_MESSAGE);
  const organization = cleanText(body.organization, 160);
  const city = cleanText(body.city, 80);
  const ageNum = typeof body.age === "number" ? body.age : Number(body.age);

  if (name.length < 2) {
    return badRequest("Enter your full name (at least 2 characters).");
  }

  if (!EMAIL_PATTERN.test(email)) {
    return badRequest("Enter a valid email address like name@example.com.");
  }

  if (digits.length < 10 || digits.length > 15) {
    return badRequest("Enter a valid 10-digit phone number (with or without +91).");
  }

  if (!Number.isFinite(ageNum) || ageNum < 10 || ageNum > 99) {
    return badRequest("Please enter a valid age between 10 and 99.");
  }

  if (ageNum < 18 && body.parentalConsent !== true) {
    return badRequest("Parent or legal guardian consent is required for applicants under 18.");
  }

  if (body.agreedToPrivacy !== true) {
    return badRequest("Please accept the Privacy Policy to submit your inquiry.");
  }

  const webhookUrl = resolveWebhookUrl();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Form storage is not configured yet (FORM_WEBHOOK_URL missing). Please message us directly on WhatsApp at +91 83838 48516.",
      },
      { status: 503 }
    );
  }

  try {
    const forwardRes = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        path,
        name,
        email,
        phone,
        age: ageNum,
        parentalConsent: ageNum < 18 ? Boolean(body.parentalConsent) : null,
        agreedToPrivacy: true,
        organization,
        city,
        message,
        context: sanitizeContext(body.context),
        submittedAt: new Date().toISOString(),
      }),
      // Never let a slow upstream hold the request open.
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    if (!forwardRes.ok) {
      // Do not forward upstream details to the browser; log status only.
      console.error("[submit] Webhook rejected submission with status", forwardRes.status);
      return NextResponse.json(
        { ok: false, error: "Upstream form endpoint rejected the submission." },
        { status: 502 }
      );
    }
  } catch (error) {
    // Log the failure class only — never the submitted personal data.
    console.error(
      "[submit] Webhook request failed:",
      error instanceof Error ? error.name : "unknown error"
    );
    return NextResponse.json(
      { ok: false, error: "We could not save your submission. Please try again or use WhatsApp." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: "forwarded",
    referenceId: `IU-${Date.now().toString(36).toUpperCase()}`,
  });
}
