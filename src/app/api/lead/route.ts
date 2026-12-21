import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { hasGhlPrivateIntegration, upsertLeadToGhl } from "@/lib/ghl";
import { rateLimit } from "@/lib/rate-limit";
import { clampText, isValidEmail, isValidUsPhone, isValidZip } from "@/lib/utils";

const TIMELINES = new Set([
  "As soon as possible",
  "Within 30 days",
  "Within 1–3 months",
  "Within 3–6 months",
  "Just researching",
]);

const FUELS = new Set(["natural-gas", "propane", "unsure", "neither"]);

type LeadBody = {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  zip?: string;
  squareFootage?: string;
  fuel?: string;
  timeline?: string;
  comments?: string;
  consent?: boolean;
  companyWebsite?: string;
  startedAt?: number;
  page?: string;
  leadType?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  landing_page?: string;
  referrer?: string;
};

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limited = rateLimit(`lead:${ip}`);
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (body.companyWebsite) {
    return NextResponse.json({ ok: true });
  }

  if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 3000) {
    return NextResponse.json({ ok: false, error: "Please wait a moment and try again." }, { status: 400 });
  }

  const firstName = clampText(body.firstName ?? "", 60);
  const lastName = clampText(body.lastName ?? "", 60);
  const phone = clampText(body.phone ?? "", 32);
  const email = clampText(body.email ?? "", 120).toLowerCase();
  const zip = clampText(body.zip ?? "", 10);
  const squareFootage = clampText(body.squareFootage ?? "", 12);
  const comments = clampText(body.comments ?? "", 2000);
  const fuel = clampText(body.fuel ?? "", 32);
  const timeline = clampText(body.timeline ?? "", 40);

  if (!firstName || !lastName || !phone || !email || !zip) {
    return NextResponse.json(
      { ok: false, error: "First name, last name, phone, email, and ZIP code are required." },
      { status: 400 },
    );
  }
  if (!isValidUsPhone(phone)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid U.S. phone number." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!isValidZip(zip)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid ZIP code." }, { status: 400 });
  }
  if (!body.consent) {
    return NextResponse.json(
      { ok: false, error: "Consent is required so we can contact you about your request." },
      { status: 400 },
    );
  }
  if (fuel && !FUELS.has(fuel)) {
    return NextResponse.json({ ok: false, error: "Please choose a valid fuel option." }, { status: 400 });
  }
  if (timeline && !TIMELINES.has(timeline)) {
    return NextResponse.json({ ok: false, error: "Please choose a valid timeline." }, { status: 400 });
  }

  const payload = {
    source: "capital-generator-co-website",
    mode: site.operatingMode,
    leadType: clampText(body.leadType ?? "interest", 40),
    page: clampText(body.page ?? "", 200),
    firstName,
    lastName,
    phone,
    email,
    postalCode: zip,
    squareFootage,
    fuel,
    timeline,
    comments,
    tags: ["website", site.operatingMode, "south-louisiana"],
    attribution: {
      utm_source: clampText(body.utm_source ?? "", 80),
      utm_medium: clampText(body.utm_medium ?? "", 80),
      utm_campaign: clampText(body.utm_campaign ?? "", 120),
      utm_content: clampText(body.utm_content ?? "", 120),
      utm_term: clampText(body.utm_term ?? "", 120),
      gclid: clampText(body.gclid ?? "", 120),
      gbraid: clampText(body.gbraid ?? "", 120),
      wbraid: clampText(body.wbraid ?? "", 120),
      landing_page: clampText(body.landing_page ?? "", 300),
      referrer: clampText(body.referrer ?? "", 300),
    },
  };

  if (hasGhlPrivateIntegration()) {
    try {
      await upsertLeadToGhl(payload);
    } catch {
      return NextResponse.json(
        { ok: false, error: "We could not record your request. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true, stored: "crm" });
  }

  if (site.crm.webhookUrl) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (site.crm.webhookSecret) {
        headers.Authorization = `Bearer ${site.crm.webhookSecret}`;
      }
      const response = await fetch(site.crm.webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        return NextResponse.json(
          { ok: false, error: "We could not record your request. Please try again." },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "We could not record your request. Please try again." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ ok: true, stored: site.crm.webhookUrl ? "crm" : "accepted-without-crm" });
}
