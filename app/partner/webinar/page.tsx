import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import SectionHeader from "../../components/SectionHeader";
import { getUpcomingWebinars } from "../../lib/crm";
import { breadcrumbJsonLd, faqJsonLd, makeMetadata, webPageJsonLd } from "../../seo";
import PartnerAppButtons from "./PartnerAppButtons";
import WebinarForm from "./WebinarForm";
import SessionCard from "./SessionCard";
import { LEARN, WEBINAR_FAQS, WEBINARS_PATH, toSessionOption } from "./content";
import { WEBINAR_DESCRIPTION, eventJsonLd } from "./events";
import partner from "../partner.module.css";
import styles from "./webinar.module.css";

// Rendered at request time, never during `next build`, so the build never calls
// the CRM or needs its API key. The CRM response itself is still cached for 60s
// (see getUpcomingWebinars), so visits don't each hit the CRM. `revalidate = 0`
// rather than `dynamic = "force-dynamic"`: the latter would make that fetch
// no-store too.
export const revalidate = 0;

export const metadata: Metadata = makeMetadata({
  title: "Free Prepmate Partner Webinar: Learn to Earn Selling PINs",
  description: WEBINAR_DESCRIPTION,
  path: WEBINARS_PATH,
  keywords: [
    "Prepmate partner webinar",
    "Prepmate partner training",
    "how to sell JAMB activation pin",
    "earn money selling pins Nigeria",
    "free online business webinar Nigeria",
  ],
});

export default async function PartnerWebinarsPage() {
  const webinars = await getUpcomingWebinars();
  const sessions = webinars.map(toSessionOption);

  return (
    <main className={partner.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Partner program", path: "/partner" },
            { name: "Partner webinar", path: WEBINARS_PATH },
          ]),
          webPageJsonLd({
            name: "Prepmate Partner Webinar",
            description: WEBINAR_DESCRIPTION,
            path: WEBINARS_PATH,
          }),
          faqJsonLd(WEBINAR_FAQS),
          ...webinars.map(eventJsonLd),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className={`container ${partner.hero}`}>
          <span className="tag">Free live webinar</span>
          <h1 className="h1">Learn to earn selling Prepmate activation PINs</h1>
          <p className="body-lg">
            Join our free online onboarding session for new partners. We&apos;ll show you how to set
            up the Prepmate Partner app, fund your wallet, sell PINs at a discount and grow your
            earnings with referrals, then answer your questions live.
          </p>
          <a href="#sessions" className="btn btn-primary btn-lg">
            {sessions.length > 0 ? "See upcoming sessions" : "Join the waitlist"}
          </a>
          <ul className={partner.heroFacts}>
            <li>100% free</li>
            <li>Live on Google Meet, join from your phone</li>
            <li>Reminders by email &amp; SMS</li>
          </ul>
        </div>
      </section>

      {/* Sessions */}
      <div id="sessions" className={`section section-muted ${styles.register}`}>
        <div className="container">
          {sessions.length > 0 ? (
            <>
              <SectionHeader
                tag="Upcoming sessions"
                title="Pick a session"
                subtitle="Choose a date to read what's covered and save your seat. Times are in Lagos time (WAT)."
              />
              <ul className={styles.sessionGrid}>
                {sessions.map((s) => (
                  <li key={s.id}>
                    <SessionCard session={s} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className={styles.waitlist}>
              <SectionHeader
                tag="Upcoming sessions"
                title="No session is scheduled right now"
                subtitle="Join the waitlist and we'll email you the date of the next webinar as soon as it's set."
              />
              <div className={`card card-raised ${styles.formCard}`}>
                <Suspense fallback={<div className={styles.formFallback} aria-hidden="true" />}>
                  <WebinarForm session={null} />
                </Suspense>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* What you'll learn */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="What you'll learn"
            title="Everything you need to make your first sale"
            subtitle="Earn up to 50% profit on every PIN you sell. The webinar walks you through it step by step."
          />
          <ol className={partner.steps}>
            {LEARN.map((item, i) => (
              <li key={item.title} className={partner.step}>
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
        </div>
      </div>

      {/* FAQ */}
      <div className="section section-muted">
        <div className="container">
          <section className={partner.faq} aria-labelledby="webinar-faq">
            <h2 id="webinar-faq" className="h2">
              About the webinar
            </h2>
            <div className={partner.faqList}>
              {WEBINAR_FAQS.map((faq) => (
                <details key={faq.q} className={partner.faqItem}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
            <p className={styles.moreLink}>
              Want the full details first? <Link href="/partner">See how the partner program works</Link>
            </p>
          </section>
        </div>
      </div>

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
