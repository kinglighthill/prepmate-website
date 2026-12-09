// Copy, options and date helpers for /partner/webinar. Safe to import from
// both the server pages and the client form (no secrets here).

import type { Webinar } from "../../lib/crm";

export const WEBINARS_PATH = "/partner/webinar";
export const webinarPath = (id: number) => `${WEBINARS_PATH}/${id}`;
/** Confirmation after any sign-up: one fixed URL for every webinar (ads count
 * sign-ups by it), so it carries no session id or query string. */
export const REGISTERED_PATH = `${WEBINARS_PATH}/registered`;

export const WEBINAR_TIMEZONE = "Africa/Lagos";
export const WEBINAR_TZ_LABEL = "WAT";

export const LEARN = [
  {
    title: "Set up the partner app",
    text: "Download Prepmate Partner, create your account and find your way around the app.",
  },
  {
    title: "Fund your wallet",
    text: "Top up your credits wallet and see how your top-up sets your Pin Purchase Discount (PPD).",
  },
  {
    title: "Sell activation PINs",
    text: "Buy and sell PINs for UTME, WASSCE, NECO, BECE and Post UTME, and keep the profit.",
  },
  {
    title: "Grow with referrals",
    text: "Earn 20% when students you refer activate, and 10% on sales by partners you refer.",
  },
  {
    title: "Ask anything",
    text: "Live Q&A with the Prepmate team, so you leave ready to make your first sale.",
  },
];

export const WEBINAR_FAQS = [
  {
    q: "Is the webinar free?",
    a: "Yes. The onboarding webinar is free for anyone who wants to become a Prepmate Partner, and for new partners getting started.",
  },
  {
    q: "How do I join?",
    a: "After you register we send the join link to your email, with reminders by email and SMS before the session starts. It's online, so you can join from your phone or computer.",
  },
  {
    q: "Do I need the partner app before the webinar?",
    a: "It helps. Download the free Prepmate Partner app before the session so you can follow along, but you can also join first and set it up afterwards.",
  },
  {
    q: "What if I can't make any of the dates?",
    a: "Register anyway. If there's no session that suits you, we'll let you know when the next one is scheduled.",
  },
];

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara", "Outside Nigeria",
];

export const HEARD_FROM = [
  "WhatsApp",
  "Facebook",
  "Instagram",
  "TikTok",
  "Friend/Referral",
  "Google",
  "Other",
];

/** A session as the form needs it: labels are formatted on the server so the
 * client renders exactly the same text (no hydration mismatch). */
export type SessionOption = {
  id: number;
  title: string;
  description: string;
  startsAt: string;
  durationMinutes: number;
  host: string;
  spotsLeft: number | null;
  dateLabel: string;
  full: boolean;
};

export function toSessionOption(w: Webinar): SessionOption {
  const spotsLeft = w.spots_left ?? null;
  return {
    id: w.id,
    title: w.title,
    description: w.description ?? "",
    startsAt: w.starts_at,
    durationMinutes: w.duration_minutes,
    host: w.host ?? "",
    spotsLeft,
    dateLabel: formatWebinarDate(w.starts_at),
    full: spotsLeft !== null && spotsLeft <= 0,
  };
}

/** Day and short month for a session's date tile, in Lagos time: ["18", "Nov"]. */
export function dateTile(iso: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: WEBINAR_TIMEZONE,
    day: "numeric",
    month: "short",
  }).formatToParts(new Date(iso));
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  return [part("day"), part("month")] as const;
}

/** Plain-text description from the CRM, split into paragraphs. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n|\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/** "Wednesday, 18 November · 3:00 PM WAT" in Lagos time. */
export function formatWebinarDate(iso: string, timeZone = WEBINAR_TIMEZONE) {
  const d = new Date(iso);
  // Built from parts so the comma is the same in every runtime.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).formatToParts(d);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const date = `${part("weekday")}, ${part("day")} ${part("month")}`;
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(d)
    .replace(/ | /g, " ");
  const tz = timeZone === WEBINAR_TIMEZONE ? WEBINAR_TZ_LABEL : "";
  return `${date} · ${time}${tz ? ` ${tz}` : ""}`;
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = `${h} hour${h > 1 ? "s" : ""}`;
  return m ? `${hours} ${m} min` : hours;
}

export function spotsLabel(spotsLeft: number | null) {
  if (spotsLeft === null) return "";
  if (spotsLeft <= 0) return "Full";
  return `${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left`;
}
