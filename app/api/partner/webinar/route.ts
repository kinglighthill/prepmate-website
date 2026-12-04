import { NextRequest, NextResponse } from "next/server";
import { WEBINAR_PRODUCT, isCrmConfigured, registerForWebinar } from "../../../lib/crm";

export const dynamic = "force-dynamic";

const bad = (message: string, status = 400) =>
  NextResponse.json({ message }, { status });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
] as const;

// Best-effort per-IP throttle. In-memory, so it resets on cold starts and isn't
// shared between serverless instances; it only slows down casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-nf-client-connection-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

const str = (v: unknown, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const capitalize = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// Links from the CRM are passed on to the browser only when they're https URLs.
const httpsUrl = (v: unknown) => {
  if (typeof v !== "string") return "";
  try {
    return new URL(v).protocol === "https:" ? v : "";
  } catch {
    return "";
  }
};

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
    if (!b || typeof b !== "object") throw new Error();
  } catch {
    return bad("Invalid request.");
  }

  // Honeypot: real people never fill this hidden field. Pretend it worked.
  if (str(b.company_website)) {
    return NextResponse.json({ ok: true, waitlisted: true });
  }

  if (throttled(clientIp(req))) {
    return bad("Too many attempts. Please wait a few minutes and try again.", 429);
  }

  const name = str(b.name, 120).replace(/\s+/g, " ");
  const email = str(b.email, 200).toLowerCase();
  const rawPhone = str(b.phone, 40);
  const phoneDigits = rawPhone.replace(/\D/g, "");
  const phone = (rawPhone.startsWith("+") ? "+" : "") + phoneDigits;
  const state = str(b.state, 60);

  let webinarId: number | undefined;
  if (b.webinar_id !== undefined && b.webinar_id !== null && b.webinar_id !== "") {
    const n = Number(b.webinar_id);
    if (!Number.isInteger(n) || n <= 0) return bad("Choose a valid session.");
    webinarId = n;
  }

  if (name.length < 2) return bad("Enter your full name.");
  if (!EMAIL_RE.test(email)) return bad("Enter a valid email address.");
  if (phoneDigits.length < 7 || phoneDigits.length > 15)
    return bad("Enter a valid phone number.");

  // Extra answers for the CRM (state is added by the CRM itself).
  const answers: Record<string, string> = {};
  const alreadyPartner = str(b.already_partner, 20);
  if (alreadyPartner) answers.already_partner = alreadyPartner;
  const heardFrom = str(b.heard_from, 40);
  if (heardFrom) answers.heard_from = heardFrom;

  const tracking =
    b.tracking && typeof b.tracking === "object" ? (b.tracking as Record<string, unknown>) : {};
  for (const key of TRACKING_KEYS) {
    const v = str(tracking[key], 100);
    if (v) answers[key] = v;
  }
  answers.page = "/partner/webinar";

  const utmSource = (answers.utm_source ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9_.-]/g, "")
    .slice(0, 40);
  const source = utmSource || "website";

  if (!isCrmConfigured()) {
    return bad(
      "Webinar registration is temporarily unavailable. Please try again later or email info@veracone.com.",
      503
    );
  }

  const result = await registerForWebinar({
    ...(webinarId ? { webinar_id: webinarId } : {}),
    product: WEBINAR_PRODUCT,
    name,
    email,
    phone,
    state,
    source,
    answers,
    sms_opt_in: b.sms_opt_in !== false,
  });

  if (!result) {
    return bad("Webinar registration is temporarily unavailable. Please try again later.", 503);
  }

  if (!result.ok) {
    // 400/409 etc. carry a message meant for the visitor; auth or server
    // problems on the CRM side are reported as a generic gateway error.
    if (result.status < 500 && result.status !== 401 && result.status !== 403) {
      return bad(
        capitalize(result.error) || "We couldn't register you. Please check your details.",
        result.status
      );
    }
    console.error("CRM webinar registration failed:", result.status);
    return bad("We couldn't reach our registration system. Please try again.", 502);
  }

  const data = result.data;
  if (data.waitlisted) {
    return NextResponse.json({ ok: true, waitlisted: true });
  }
  return NextResponse.json({
    ok: true,
    waitlisted: false,
    already_registered: Boolean(data.already_registered),
    webinar: data.webinar
      ? {
          id: data.webinar.id,
          title: data.webinar.title,
          starts_at: data.webinar.starts_at,
          duration_minutes: data.webinar.duration_minutes,
          join_url: data.webinar.join_url || "",
        }
      : null,
    calendar: {
      google: httpsUrl(data.calendar?.google),
      outlook: httpsUrl(data.calendar?.outlook),
      ics: httpsUrl(data.calendar?.ics),
    },
    manage_url: httpsUrl(data.manage_url),
  });
}
