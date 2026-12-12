import { NextRequest, NextResponse } from "next/server";
import { normaliseEnquiry, validateEnquiry } from "@/lib/enquiry";

/**
 * Enquiry endpoint.
 *
 * Delivery: set CONTACT_WEBHOOK_URL in the server environment to any endpoint
 * that accepts a JSON POST (Formspree, Make/Zapier webhook, your CRM, etc.).
 * Without it, the endpoint reports `not_configured` and the form offers the
 * visitor a pre-filled email instead — it never pretends a message was sent.
 */

function isSameOriginRequest(request: NextRequest) {
  const site = request.headers.get("sec-fetch-site");
  if (site === null) return true;
  return site === "same-origin" || site === "none";
}

export async function POST(request: NextRequest) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Cross-site requests are not allowed." },
      { status: 403 }
    );
  }

  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const enquiry = normaliseEnquiry(raw);
  const fieldErrors = validateEnquiry(enquiry);
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please correct the highlighted fields.", fieldErrors },
      { status: 422 }
    );
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        error: "Online enquiries are not connected yet.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...Object.fromEntries(
          Object.entries(enquiry).map(([k, v]) => [k, v.trim()])
        ),
        source: "rnheprojects.com",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("[RnH enquiry] delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't deliver your enquiry right now. Please try again, or call or email us directly.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
