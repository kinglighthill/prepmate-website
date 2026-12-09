"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PartnerAppButtons from "./PartnerAppButtons";
import { WEBINARS_PATH, WEBINAR_TIMEZONE, formatDuration, formatWebinarDate } from "./content";
import styles from "./webinar.module.css";

// After signing up, the form saves what the confirmation needs here and loads
// REGISTERED_PATH (see content.ts), one fixed URL for every webinar so ads can
// count sign-ups by URL. Details travel in sessionStorage, never in the URL, so
// no name or email reaches ad or analytics tags.
const STORAGE_KEY = "prepmate-webinar-registration";
const PAGE_URL = "https://myprepmate.com/partner/webinar";

export type RegisteredWebinar = {
  id: number;
  title: string;
  starts_at: string;
  duration_minutes: number;
  join_url: string;
};

export type CalendarLinks = { google: string; outlook: string; ics: string };

export type Result =
  | { waitlisted: true }
  | {
      waitlisted: false;
      already_registered: boolean;
      webinar: RegisteredWebinar | null;
      calendar: CalendarLinks | null;
      manageUrl: string;
    };

/** What the confirmation page shows, saved by the form just before it navigates. */
export type Registration = { result: Result; email: string; sms: boolean; isPartner: boolean };

export function saveRegistration(registration: Registration) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(registration));
  } catch {
    // Storage blocked (private mode etc.): the page falls back to a general thank-you.
  }
}

function loadRegistration(): Registration | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const r = raw ? (JSON.parse(raw) as Registration) : null;
    return r && typeof r === "object" && r.result ? r : null;
  } catch {
    return null;
  }
}

/** The confirmation on REGISTERED_PATH. Reads the saved registration after
 * hydration; opened without one (a refresh in a new tab, a direct visit), it
 * shows a general thank-you. */
export default function RegisteredView() {
  // undefined until the browser has been checked, so server and client render alike
  const [registration, setRegistration] = useState<Registration | null | undefined>(undefined);
  useEffect(() => setRegistration(loadRegistration()), []);

  if (registration === undefined) {
    return <div className={styles.formFallback} aria-hidden="true" />;
  }
  if (registration) {
    return <Success {...registration} />;
  }
  return <ThankYou />;
}

function ThankYou() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);
  return (
    <section className={styles.success} aria-live="polite">
      <SuccessBadge />
      <h1 ref={headingRef} tabIndex={-1} className={styles.successTitle}>
        Thanks for signing up
      </h1>
      <p className={styles.successText}>
        Check your email for your confirmation, the join link and calendar links. We&apos;ll also
        send reminders before the session starts.
      </p>
      <p className={styles.successLocal}>
        Need to pick a date?{" "}
        <Link className={styles.manageLink} href={WEBINARS_PATH}>
          See upcoming sessions
        </Link>
      </p>
      <AppNextStep isPartner={false} />
    </section>
  );
}

function SuccessBadge() {
  return (
    <div className={styles.successBadge} aria-hidden="true">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}


const pad = (n: number) => String(n).padStart(2, "0");

/** 20261118T140000Z */
function icsDate(d: Date) {
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  );
}

const icsEscape = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

// Lines longer than 75 octets are folded (RFC 5545). Folding by characters is
// close enough for the short ASCII-heavy text used here.
const icsFold = (line: string) => line.replace(/(.{74})(?=.)/g, "$1\r\n ");

function eventDetails(webinar: RegisteredWebinar) {
  const start = new Date(webinar.starts_at);
  const end = new Date(start.getTime() + webinar.duration_minutes * 60_000);
  const location = webinar.join_url || PAGE_URL;
  const details =
    "Free Prepmate Partner onboarding webinar. " +
    (webinar.join_url
      ? `Join here: ${webinar.join_url}`
      : "We'll email you the join link before the session.") +
    `\n\nDownload the Prepmate Partner app: https://myprepmate.com/partner`;
  return { start, end, location, details };
}

function googleCalendarUrl(webinar: RegisteredWebinar) {
  const { start, end, location, details } = eventDetails(webinar);
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: webinar.title,
    dates: `${icsDate(start)}/${icsDate(end)}`,
    details,
    location,
    ctz: WEBINAR_TIMEZONE,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

function downloadIcs(webinar: RegisteredWebinar) {
  const { start, end, location, details } = eventDetails(webinar);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Prepmate//Partner Webinar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:prepmate-partner-webinar-${webinar.id}@myprepmate.com`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsEscape(webinar.title)}`,
    `DESCRIPTION:${icsEscape(details)}`,
    `LOCATION:${icsEscape(location)}`,
    `URL:${webinar.join_url || PAGE_URL}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT30M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(webinar.title)} starts in 30 minutes`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.map(icsFold).join("\r\n") + "\r\n"], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "prepmate-partner-webinar.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The visitor's own time, when it differs from Lagos time. */
function localTime(iso: string) {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!tz || tz === WEBINAR_TIMEZONE) return "";
    const local = formatWebinarDate(iso, tz);
    const lagos = formatWebinarDate(iso).replace(/ WAT$/, "");
    if (local === lagos) return "";
    const zone =
      new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" })
        .formatToParts(new Date(iso))
        .find((p) => p.type === "timeZoneName")?.value ?? "";
    return `${local}${zone ? ` ${zone}` : ""}`;
  } catch {
    return "";
  }
}

/** What to do next with the Partner app: people who aren't partners yet (or
 * didn't say) are asked to download it and sign up before the session. */
function AppNextStep({ isPartner }: { isPartner: boolean }) {
  if (isPartner) {
    return (
      <div className={styles.appStep}>
        <h3 className={styles.appStepTitle}>Have the Partner app ready</h3>
        <p className={styles.appStepText}>
          Open the Prepmate Partner app before the session and make sure it&apos;s up to date, so you
          can follow along.
        </p>
        <PartnerAppButtons />
      </div>
    );
  }
  return (
    <div className={`${styles.appStep} ${styles.appStepPrompt}`}>
      <span className="tag">Next step</span>
      <h3 className={styles.appStepTitle}>Download the Prepmate Partner app and sign up</h3>
      <p className={styles.appStepText}>
        Not a partner yet? Get the free app and create your account before the session, so you can
        follow along and make your first sale straight after.
      </p>
      <ol className={styles.appStepList}>
        <li>Download the Prepmate Partner app for Android or iPhone below.</li>
        <li>Open it and create your free partner account.</li>
        <li>Join the webinar and we&apos;ll show you the rest.</li>
      </ol>
      <PartnerAppButtons />
    </div>
  );
}

export function Success({
  result,
  email,
  sms,
  isPartner,
}: {
  result: Result;
  email: string;
  sms: boolean;
  isPartner: boolean;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const webinar = !result.waitlisted ? result.webinar : null;
  const already = !result.waitlisted && result.already_registered;
  const calendar = !result.waitlisted ? result.calendar : null;
  const manageUrl = !result.waitlisted ? result.manageUrl : "";
  const yourTime = webinar ? localTime(webinar.starts_at) : "";

  return (
    <section className={styles.success} aria-live="polite">
      <SuccessBadge />

      <h1 ref={headingRef} tabIndex={-1} className={styles.successTitle}>
        {result.waitlisted ? "You're on the list" : already ? "You're already registered" : "You're registered"}
      </h1>

      {result.waitlisted ? (
        <p className={styles.successText}>
          No session is scheduled right now — you&apos;re on the list and we&apos;ll email you the
          next date.
        </p>
      ) : (
        <>
          {already && (
            <p className={styles.successText}>
              Good news: you&apos;d already signed up for this session, so your seat is saved. No
              need to register again.
            </p>
          )}
          {webinar && (
            <div className={styles.successSession}>
              <p className={styles.sessionChoiceTitle}>{webinar.title}</p>
              <p className={styles.successDate}>
                <time dateTime={webinar.starts_at}>{formatWebinarDate(webinar.starts_at)}</time>
              </p>
              {yourTime && <p className={styles.successLocal}>Your time: {yourTime}</p>}
              <p className={styles.successLocal}>{formatDuration(webinar.duration_minutes)}</p>
            </div>
          )}
          {webinar && (
            <div className={styles.calendarButtons}>
              <a
                className="btn btn-secondary btn-sm"
                href={calendar?.google || googleCalendarUrl(webinar)}
                target="_blank"
                rel="noopener"
              >
                Google Calendar
              </a>
              {calendar?.outlook && (
                <a className="btn btn-secondary btn-sm" href={calendar.outlook} target="_blank" rel="noopener">
                  Outlook
                </a>
              )}
              {calendar?.ics ? (
                <a className="btn btn-secondary btn-sm" href={calendar.ics}>
                  Apple Calendar (.ics)
                </a>
              ) : (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => downloadIcs(webinar)}>
                  Apple Calendar (.ics)
                </button>
              )}
            </div>
          )}
          <p className={styles.successText}>
            We&apos;ll send the join link and reminders to <strong>{email.trim()}</strong>
            {sms ? " and by SMS" : ""} before the session starts.
          </p>
          {manageUrl && (
            <p className={styles.successLocal}>
              Can&apos;t make it?{" "}
              <a className={styles.manageLink} href={manageUrl} target="_blank" rel="noopener">
                Change or cancel your session
              </a>
            </p>
          )}
        </>
      )}

      <AppNextStep isPartner={isPartner} />
    </section>
  );
}
