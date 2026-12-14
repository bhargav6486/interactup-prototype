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

const VALID_PATHS = new Set(["member", "campus", "partner"]);
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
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
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many submissions. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as SubmitPayload;

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: false, error: "Submission rejected." }, { status: 400 });
    }

    const path = body.path && VALID_PATHS.has(body.path) ? body.path : "member";
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const digits = phone.replace(/\D/g, "");
    const message = (body.message ?? "").trim();
    const ageNum = typeof body.age === "number" ? body.age : Number(body.age);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid email address like name@example.com." },
        { status: 400 }
      );
    }

    if (digits.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid 10-digit phone number (with or without +91)." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(ageNum) || ageNum < 10 || ageNum > 99) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid age between 10 and 99." },
        { status: 400 }
      );
    }

    if (ageNum < 18 && body.parentalConsent !== true) {
      return NextResponse.json(
        {
          ok: false,
          error: "Parent or legal guardian consent is required for applicants under 18.",
        },
        { status: 400 }
      );
    }

    if (body.agreedToPrivacy !== true) {
      return NextResponse.json(
        { ok: false, error: "Please accept the Privacy Policy to submit your inquiry." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.FORM_WEBHOOK_URL;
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
        organization: (body.organization ?? "").trim(),
        city: (body.city ?? "").trim(),
        message,
        context: body.context ?? null,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!forwardRes.ok) {
      return NextResponse.json(
        { ok: false, error: "Upstream form endpoint rejected the submission." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "forwarded",
      referenceId: `IU-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
