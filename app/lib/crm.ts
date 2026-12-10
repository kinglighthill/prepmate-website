// Server-only client for the Veracone CRM (partner webinars).
// Never import this from a client component: it reads CRM_API_KEY, which must
// stay on the server. The browser talks to /api/partner/webinar instead.
// The import below makes the build fail if a client component ever imports it.
import "server-only";

export const WEBINAR_PRODUCT = "prepmate-partner";

const TIMEOUT_MS = 5000;

export type Webinar = {
  id: number;
  title: string;
  description: string;
  starts_at: string; // ISO 8601
  duration_minutes: number;
  host: string;
  spots_left: number | null; // null = no capacity limit
};

export type WebinarRegistration = {
  webinar_id?: number;
  product: string;
  name: string;
  email: string;
  phone: string;
  state: string;
  source: string;
  answers: Record<string, string>;
  sms_opt_in: boolean;
};

/** "Add to calendar" links the CRM builds for a session. */
export type CalendarLinks = { google?: string; outlook?: string; ics?: string };

export type RegistrationResult =
  | {
      waitlisted?: false;
      registration_id: number;
      already_registered: boolean;
      webinar: {
        id: number;
        title: string;
        starts_at: string;
        duration_minutes: number;
        join_url: string;
      };
      calendar?: CalendarLinks;
      /** The person's own page for changing session (also linked from their emails). */
      manage_url?: string;
    }
  | { waitlisted: true };

export type RegisterResponse =
  | { ok: true; data: RegistrationResult }
  | { ok: false; status: number; error: string };

// Read lazily so a missing env var never breaks the build or module load.
function crmConfig() {
  const url = (process.env.CRM_API_URL ?? "").trim().replace(/\/$/, "");
  const key = (process.env.CRM_API_KEY ?? "").trim();
  return url && key ? { url, key } : null;
}

export function isCrmConfigured() {
  return crmConfig() !== null;
}

// The CRM returns 6 sessions unless asked for more (max 50).
const LIST_LIMIT = 50;

/** Open upcoming partner webinars, soonest first. Returns [] on any failure; never throws.
 * By default the response is cached for up to 60s; `fresh` asks the CRM every time. */
export async function getUpcomingWebinars({ fresh = false } = {}): Promise<Webinar[]> {
  const cfg = crmConfig();
  if (!cfg) return [];
  try {
    const res = await fetch(
      `${cfg.url}/api/v1/webinars?product=${encodeURIComponent(WEBINAR_PRODUCT)}&limit=${LIST_LIMIT}`,
      {
        headers: { "X-API-Key": cfg.key, Accept: "application/json" },
        ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: 60 } }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }
    );
    if (!res.ok) {
      console.error("CRM webinars request failed:", res.status);
      return [];
    }
    const json = (await res.json()) as { webinars?: unknown };
    if (!Array.isArray(json.webinars)) return [];
    return json.webinars.filter(isWebinar);
  } catch (err) {
    console.error("CRM webinars request error:", (err as Error)?.name ?? "error");
    return [];
  }
}

function isWebinar(w: unknown): w is Webinar {
  if (!w || typeof w !== "object") return false;
  const o = w as Record<string, unknown>;
  return (
    typeof o.id === "number" &&
    typeof o.title === "string" &&
    typeof o.starts_at === "string" &&
    !Number.isNaN(Date.parse(o.starts_at)) &&
    typeof o.duration_minutes === "number"
  );
}

/** Registers someone with the CRM. Returns null when the CRM isn't configured. */
export async function registerForWebinar(
  payload: WebinarRegistration
): Promise<RegisterResponse | null> {
  const cfg = crmConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/api/v1/webinars/register`, {
      method: "POST",
      headers: {
        "X-API-Key": cfg.key,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: typeof json?.error === "string" ? json.error : "",
      };
    }
    if (!json) return { ok: false, status: 502, error: "" };
    return { ok: true, data: json as unknown as RegistrationResult };
  } catch (err) {
    console.error("CRM register request error:", (err as Error)?.name ?? "error");
    return { ok: false, status: 502, error: "" };
  }
}
