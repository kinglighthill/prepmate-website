"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import PartnerAppButtons from "./PartnerAppButtons";
import {
  HEARD_FROM,
  NIGERIAN_STATES,
  WEBINAR_TIMEZONE,
  formatDuration,
  formatWebinarDate,
  type SessionOption,
} from "./content";
import styles from "./webinar.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"];
const PAGE_URL = "https://myprepmate.com/partner/webinar";
const FAILED = "We couldn't register you. Please check your connection and try again.";

type RegisteredWebinar = {
  id: number;
  title: string;
  starts_at: string;
  duration_minutes: number;
  join_url: string;
};

type CalendarLinks = { google: string; outlook: string; ics: string };

type Result =
  | { waitlisted: true }
  | {
      waitlisted: false;
      already_registered: boolean;
      webinar: RegisteredWebinar | null;
      calendar: CalendarLinks | null;
      manageUrl: string;
    };

type Status = "idle" | "submitting" | "error" | "success";

type Errors = Partial<Record<"name" | "email" | "phone", string>>;

function validate(name: string, email: string, phone: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Enter your full name.";
  if (!EMAIL_RE.test(email.trim())) errors.email = "Enter a valid email address.";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) errors.phone = "Enter a valid phone number.";
  return errors;
}

/** Registration form for one partner webinar session (posts to /api/partner/webinar).
 * Without a session it joins the waitlist for the next one. */
export default function WebinarForm({ session }: { session: SessionOption | null }) {
  const params = useSearchParams();
  const tracking = useMemo(() => {
    const t: Record<string, string> = {};
    for (const key of TRACKING_KEYS) {
      const v = (params.get(key) ?? "").trim();
      if (v) t[key] = v.slice(0, 100);
    }
    return t;
  }, [params]);

  const waitlistMode = !session || session.full;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [alreadyPartner, setAlreadyPartner] = useState("");
  const [heardFrom, setHeardFrom] = useState("");
  const [smsOptIn, setSmsOptIn] = useState(true);
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  // Until the page's JavaScript has loaded, submitting would reload the page
  // instead of registering, so the button stays disabled until then.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [formError, setFormError] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const uid = useId();
  const id = (field: string) => `${uid}-${field}`;
  const errors = validate(name, email, phone);
  const visibleErrors: Errors = showErrors ? errors : {};

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    if (Object.keys(errors).length > 0) {
      setShowErrors(true);
      const first = (["name", "email", "phone"] as const).find((k) => errors[k]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }

    setFormError(null);
    setStatus("submitting");
    try {
      const res = await fetch("/api/partner/webinar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          state,
          already_partner: alreadyPartner,
          heard_from: heardFrom,
          webinar_id: waitlistMode ? undefined : session.id,
          sms_opt_in: smsOptIn,
          company_website: honeypot,
          tracking,
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) {
        setFormError(typeof json?.message === "string" ? json.message : FAILED);
        setStatus("error");
        return;
      }
      setResult(
        json.waitlisted
          ? { waitlisted: true }
          : {
              waitlisted: false,
              already_registered: Boolean(json.already_registered),
              webinar: json.webinar ?? null,
              calendar: json.calendar ?? null,
              manageUrl: typeof json.manage_url === "string" ? json.manage_url : "",
            }
      );
      setStatus("success");
    } catch {
      setFormError(FAILED);
      setStatus("error");
    }
  };

  if (status === "success" && result) {
    return (
      <Success result={result} email={email} sms={smsOptIn} isPartner={alreadyPartner === "Yes"} />
    );
  }

  const submitting = status === "submitting";

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-intro`}>
      <div className={styles.formHead}>
        <h2 id={`${uid}-intro`} className={styles.formTitle}>
          {waitlistMode ? "Join the waitlist" : "Register for free"}
        </h2>
        {!waitlistMode && (
          <p className={styles.formSession}>
            {session.title}
            <span>{session.dateLabel}</span>
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id("name")}>Full name</label>
        <input
          id={id("name")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          autoComplete="name"
          maxLength={120}
          aria-invalid={Boolean(visibleErrors.name)}
          aria-describedby={visibleErrors.name ? id("name-error") : undefined}
        />
        {visibleErrors.name && (
          <p id={id("name-error")} className={styles.fieldError}>
            {visibleErrors.name}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id("email")}>Email address</label>
        <input
          id={id("email")}
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          maxLength={200}
          aria-invalid={Boolean(visibleErrors.email)}
          aria-describedby={visibleErrors.email ? id("email-error") : undefined}
        />
        {visibleErrors.email && (
          <p id={id("email-error")} className={styles.fieldError}>
            {visibleErrors.email}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id("phone")}>WhatsApp number</label>
        <input
          id={id("phone")}
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 0810 000 0000"
          autoComplete="tel"
          maxLength={40}
          aria-invalid={Boolean(visibleErrors.phone)}
          aria-describedby={visibleErrors.phone ? id("phone-error") : id("phone-hint")}
        />
        {visibleErrors.phone ? (
          <p id={id("phone-error")} className={styles.fieldError}>
            {visibleErrors.phone}
          </p>
        ) : (
          <p id={id("phone-hint")} className={styles.hint}>
            Include your country code if you&apos;re outside Nigeria.
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor={id("state")}>State of residence</label>
        <select
          id={id("state")}
          value={state}
          onChange={(e) => setState(e.target.value)}
          autoComplete="address-level1"
        >
          <option value="">Select your state of residence</option>
          {NIGERIAN_STATES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <fieldset className={styles.field}>
        <legend>Are you already a Prepmate Partner?</legend>
        <div className={styles.choices}>
          {["Yes", "Not yet"].map((v) => (
            <label key={v} className={styles.choice}>
              <input
                type="radio"
                name={id("already-partner")}
                value={v}
                checked={alreadyPartner === v}
                onChange={() => setAlreadyPartner(v)}
              />
              <span>{v}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.field}>
        <label htmlFor={id("heard")}>How did you hear about us?</label>
        <select id={id("heard")} value={heardFrom} onChange={(e) => setHeardFrom(e.target.value)}>
          <option value="">Select an option</option>
          {HEARD_FROM.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>

      <label className={styles.consent}>
        <input type="checkbox" checked={smsOptIn} onChange={(e) => setSmsOptIn(e.target.checked)} />
        <span>Send me SMS reminders before the webinar.</span>
      </label>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={id("company-website")}>Company website</label>
        <input
          id={id("company-website")}
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {waitlistMode && (
        <p className={styles.waitlistNote}>
          {session?.full
            ? "This session is full. "
            : "No session is scheduled right now. "}
          Register and we&apos;ll email you the date of the next webinar as soon as it&apos;s set.
        </p>
      )}

      <div aria-live="assertive">
        {status === "error" && formError && (
          <p className={styles.formError} role="alert">
            {formError}
          </p>
        )}
      </div>

      <button type="submit" className={`btn btn-primary btn-lg ${styles.submit}`} disabled={submitting || !ready}>
        {submitting ? "Registering…" : waitlistMode ? "Join the waitlist" : "Reserve my free spot"}
      </button>

      <p className={styles.legal}>
        We&apos;ll only use your details for the webinar and Prepmate Partner updates. See our{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </p>
    </form>
  );
}

/* ----- Success ----- */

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

function Success({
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

      <h2 ref={headingRef} tabIndex={-1} className={styles.successTitle}>
        {result.waitlisted ? "You're on the list" : already ? "You're already registered" : "You're registered"}
      </h2>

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
