import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import JsonLd from "../../../components/JsonLd";
import { getUpcomingWebinars, type Webinar } from "../../../lib/crm";
import { breadcrumbJsonLd, makeMetadata } from "../../../seo";
import PartnerAppButtons from "../PartnerAppButtons";
import WebinarForm from "../WebinarForm";
import SessionCard from "../SessionCard";
import {
  LEARN,
  WEBINARS_PATH,
  formatDuration,
  paragraphs,
  spotsLabel,
  toSessionOption,
  webinarPath,
} from "../content";
import { WEBINAR_DESCRIPTION, eventJsonLd } from "../events";
import partner from "../../partner.module.css";
import styles from "../webinar.module.css";

type Params = { id: string };

// Rendered on every visit from a fresh CRM response, so the description, time
// and seats left are what the CRM says right now. (The CRM has no single-session
// endpoint, so the session is picked from the list; metadata and page share one
// request.)
export const dynamic = "force-dynamic";

async function load(params: Promise<Params>) {
  const { id: raw } = await params;
  const id = /^\d+$/.test(raw) ? Number(raw) : NaN;
  const webinars = await getUpcomingWebinars({ fresh: true });
  const webinar = webinars.find((w) => w.id === id) ?? null;
  const others = webinars.filter((w) => w.id !== id);
  return { id: raw, webinar, others };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id, webinar } = await load(params);
  if (!webinar) {
    return {
      ...makeMetadata({
        title: "Webinar session not available",
        description: WEBINAR_DESCRIPTION,
        path: webinarPath(Number(id) || 0),
      }),
      robots: { index: false, follow: true },
    };
  }
  const s = toSessionOption(webinar);
  return makeMetadata({
    title: `${s.title}: ${s.dateLabel}`,
    description: webinar.description
      ? `${paragraphs(webinar.description).join(" ").slice(0, 150)} Free live webinar on ${s.dateLabel}.`
      : `Free live Prepmate Partner webinar on ${s.dateLabel}. ${WEBINAR_DESCRIPTION}`,
    path: webinarPath(webinar.id),
  });
}

function MetaIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICON = {
  calendar: "M3 10h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  video: "M15 10l5-3v10l-5-3M4 6h11v12H4z",
};

/** Other open sessions, shown under a session and on the "not available" page. */
function OtherSessions({ others, title }: { others: Webinar[]; title: string }) {
  if (others.length === 0) return null;
  return (
    <section className={styles.others} aria-labelledby="other-sessions">
      <h2 id="other-sessions" className="h2">
        {title}
      </h2>
      <ul className={styles.sessionGrid}>
        {others.slice(0, 6).map((w) => (
          <li key={w.id}>
            <SessionCard session={toSessionOption(w)} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function WebinarSessionPage({ params }: { params: Promise<Params> }) {
  const { webinar, others } = await load(params);

  if (!webinar) {
    return (
      <main className={partner.main}>
        <Navbar />
        <section className="page-hero">
          <div className={`container ${partner.hero}`}>
            <span className="tag">Partner webinar</span>
            <h1 className="h1">This session isn&apos;t open for registration</h1>
            <p className="body-lg">
              It may have already taken place, or registration has closed.{" "}
              {others.length > 0
                ? "Pick another date below."
                : "Join the waitlist and we'll email you when the next one is scheduled."}
            </p>
            <Link href={WEBINARS_PATH} className="btn btn-primary btn-lg">
              {others.length > 0 ? "See all sessions" : "Join the waitlist"}
            </Link>
          </div>
        </section>
        {others.length > 0 && (
          <div className="section section-muted">
            <div className="container">
              <OtherSessions others={others} title="Upcoming sessions" />
            </div>
          </div>
        )}
        <Footer />
      </main>
    );
  }

  const s = toSessionOption(webinar);
  const spots = spotsLabel(s.spotsLeft);
  const about = paragraphs(webinar.description);
  const path = webinarPath(webinar.id);

  return (
    <main className={partner.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Partner program", path: "/partner" },
            { name: "Partner webinar", path: WEBINARS_PATH },
            { name: s.title, path },
          ]),
          eventJsonLd(webinar),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className={`container ${styles.detailHeroInner}`}>
          <Link href={WEBINARS_PATH} className={styles.back}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m11 18-6-6 6-6" />
            </svg>
            All sessions
          </Link>
          <span className="tag">Free live webinar</span>
          <h1 className="h1">{s.title}</h1>
          <ul className={styles.detailMeta}>
            <li>
              <MetaIcon d={ICON.calendar} />
              <time dateTime={s.startsAt}>{s.dateLabel}</time>
            </li>
            <li>
              <MetaIcon d={ICON.clock} />
              {formatDuration(s.durationMinutes)}
            </li>
            {s.host && (
              <li>
                <MetaIcon d={ICON.user} />
                Hosted by {s.host}
              </li>
            )}
            <li>
              <MetaIcon d={ICON.video} />
              Online on Google Meet
            </li>
          </ul>
          {spots && <span className={`${styles.spots} ${s.full ? styles.spotsFull : ""}`}>{spots}</span>}
        </div>
      </section>

      {/* Details + form */}
      <div id="register" className={`section section-muted ${styles.register}`}>
        <div className={`container ${styles.registerGrid}`}>
          <div className={styles.details}>
            {/* The description is the session's own text from the CRM; without one
                the section is left out rather than filled with made-up copy. */}
            {about.length > 0 && (
              <section aria-labelledby="about-session">
                <h2 id="about-session" className={styles.detailsTitle}>
                  About this session
                </h2>
                {about.map((p, i) => (
                  <p key={i} className={styles.detailsText}>
                    {p}
                  </p>
                ))}
              </section>
            )}

            <section aria-labelledby="learn-session">
              <h2 id="learn-session" className={styles.detailsTitle}>
                What you&apos;ll learn
              </h2>
              <ol className={styles.learnList}>
                {LEARN.map((item, i) => (
                  <li key={item.title}>
                    <span className={partner.stepNumber} aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className={partner.stepTitle}>{item.title}</h3>
                      <p className="text-sm">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="after-register">
              <h2 id="after-register" className={styles.detailsTitle}>
                After you register
              </h2>
              <ul className={styles.timeline}>
                <li>
                  <strong>Straight away:</strong> a confirmation email with the Google Meet link and
                  calendar links
                </li>
                <li>
                  <strong>24 hours before:</strong> a reminder email
                </li>
                <li>
                  <strong>3 hours before:</strong> a &ldquo;starting today&rdquo; email with the link
                </li>
                <li>
                  <strong>30 minutes before:</strong> an SMS with the link, if you opt in
                </li>
              </ul>
            </section>
          </div>

          <div className={`card card-raised ${styles.formCard} ${styles.formSticky}`}>
            {s.full ? (
              <div className={styles.fullNotice}>
                <h2 className={styles.formTitle}>This session is full</h2>
                {/* Without a session id the CRM books the next open session, so the
                    waitlist form is only offered when there isn't one. */}
                {others.length > 0 ? (
                  <>
                    <p className={styles.detailsText}>
                      Every seat has been taken. Pick another date and save your seat there.
                    </p>
                    <a href="#other-sessions" className="btn btn-primary btn-lg">
                      See other dates
                    </a>
                  </>
                ) : (
                  <>
                    <p className={styles.detailsText}>
                      Every seat has been taken. Join the waitlist and we&apos;ll email you when the
                      next session is scheduled.
                    </p>
                    <Suspense fallback={<div className={styles.formFallback} aria-hidden="true" />}>
                      <WebinarForm session={s} />
                    </Suspense>
                  </>
                )}
              </div>
            ) : (
              <Suspense fallback={<div className={styles.formFallback} aria-hidden="true" />}>
                <WebinarForm session={s} />
              </Suspense>
            )}
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <div className="section">
          <div className="container">
            <OtherSessions others={others} title="Other dates" />
          </div>
        </div>
      )}

      {/* Download */}
      <div className={partner.ctaBand}>
        <div className="container">
          <section className={`panel-brand ${partner.cta}`} aria-labelledby="webinar-cta">
            <h2 id="webinar-cta" className={`h2 ${partner.ctaTitle}`}>
              Get the app before the session
            </h2>
            <p className={partner.ctaText}>
              Download the free Prepmate Partner app so you can follow along and make your first
              sale right after the webinar.
            </p>
            <PartnerAppButtons tone="dark" />
            <div className={partner.contact}>
              <span>Questions about the webinar?</span>
              <a href="mailto:info@veracone.com">info@veracone.com</a>
              <a href="tel:+2348107993604">+234 810 799 3604</a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
