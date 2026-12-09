"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { saveRegistration, type Result } from "./Registration";
import {
  HEARD_FROM,
  NIGERIAN_STATES,
  REGISTERED_PATH,
  type SessionOption,
} from "./content";
import styles from "./webinar.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref"];
const FAILED = "We couldn't register you. Please check your connection and try again.";

type Status = "idle" | "submitting" | "error" | "done";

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
      const result: Result = json.waitlisted
        ? { waitlisted: true }
        : {
            waitlisted: false,
            already_registered: Boolean(json.already_registered),
            webinar: json.webinar ?? null,
            calendar: json.calendar ?? null,
            manageUrl: typeof json.manage_url === "string" ? json.manage_url : "",
          };
      saveRegistration({ result, email, sms: smsOptIn, isPartner: alreadyPartner === "Yes" });
      setStatus("done");
      // A full page load (not a client-side route change), so tag manager and
      // ad tags see the confirmation URL as a normal page view.
      window.location.assign(REGISTERED_PATH);
    } catch {
      setFormError(FAILED);
      setStatus("error");
    }
  };

  const submitting = status === "submitting" || status === "done";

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
