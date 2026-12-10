import { NextResponse } from "next/server";

interface SubmitPayload {
  path?: string;
  name?: string;
  email?: string;
  organization?: string;
  city?: string;
  message?: string;
  website?: string; // honeypot
}

const VALID_PATHS = new Set(["member", "campus", "partner"]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubmitPayload;

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" });
    }

    const path = body.path && VALID_PATHS.has(body.path) ? body.path : "member";
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2 || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid name and email address." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.FORM_WEBHOOK_URL;

    if (webhookUrl) {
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
          organization: (body.organization ?? "").trim(),
          city: (body.city ?? "").trim(),
          message,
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
    }

    // Graceful local confirmation when no free-tier webhook (Formspree / Apps Script) is configured yet
    return NextResponse.json({
      ok: true,
      mode: "local-confirmation",
      referenceId: `IU-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
