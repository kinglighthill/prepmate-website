import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import SectionHeader from "../components/SectionHeader";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd, makeMetadata, webPageJsonLd } from "../seo";
import AdmissionsMarquee from "./AdmissionsMarquee";
import HighScorers from "./HighScorers";
import { ADMISSIONS, EXPECTATIONS, FAQS, GPT, HIGH_SCORER_YEARS, PLATFORMS, RESULT_STATS, PRICE, SUBJECT_GROUPS } from "./content";
import styles from "./gpt.module.css";

const PATH = "/gpt";
const partnerName = GPT.fullName || GPT.name;
const TITLE = "JAMB Online Preparatory Class";
const description =
  "Live online JAMB/UTME classes with experienced tutors, Monday to Friday, 6 to 9 PM. Past-question practice, regular tests and recorded lessons for ₦12,000 per month.";

export const metadata: Metadata = makeMetadata({
  title: `${TITLE} with ${partnerName}`,
  description,
  path: PATH,
  keywords: [
    "JAMB online class",
    "JAMB preparatory class",
    "UTME online tutorial",
    "JAMB lessons Nigeria",
    "Germane Primus Tutors",
    "GPT JAMB class",
    "online JAMB tutor",
  ],
  image: GPT.shareImage,
});

// Placeholder total until GPT confirms its real count. The screenshots prove
// 47 offers (43 named, shown in the rows, plus 4 unnamed from 2024).
const ADMISSIONS_SINCE_LABEL = "50+ since 2024";

// Until GPT sends a sign-up link, the button scrolls to the pricing card.
const joinHref = GPT.joinUrl || "#pricing";
const joinExternal = Boolean(GPT.joinUrl);

function JoinButton({ variant = "btn-primary" }: { variant?: string }) {
  return (
    <a
      className={`btn btn-lg ${variant}`}
      href={joinHref}
      {...(joinExternal ? { target: "_blank", rel: "noopener" } : {})}
    >
      Join the class
    </a>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function GptPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: TITLE, path: PATH },
          ]),
          webPageJsonLd({ name: `${TITLE} with ${partnerName}`, description, path: PATH }),
          courseJsonLd({
            name: TITLE,
            description,
            path: PATH,
            provider: { name: partnerName },
            price: 12000,
            schedule: {
              days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              startTime: "18:00",
              endTime: "21:00",
            },
          }),
          faqJsonLd([...FAQS]),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className={`container ${styles.hero}`}>
          <div className={styles.heroText}>
            <div className={styles.partner}>
              {GPT.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={styles.logo} src={GPT.logo} alt={`${partnerName} logo`} height={40} />
              ) : (
                <span className={`${styles.logo} ${styles.placeholder}`} aria-hidden="true">
                  Logo
                </span>
              )}
              <span className="tag">{partnerName} × Prepmate</span>
            </div>
            <h1 className="h1">{TITLE}</h1>
            <p className="body-lg">
              Live online classes with experienced JAMB tutors. Clear explanations, past-question
              practice and regular tests to help you excel in UTME.
            </p>
            <div className={styles.heroActions}>
              <JoinButton />
              <p className={styles.heroPrice}>
                <strong>{PRICE}</strong> / 30 days
              </p>
            </div>
            <ul className={styles.heroFacts}>
              <li>Live on Google Meet</li>
              <li>Mon to Fri, 6 to 9 PM</li>
              <li>All JAMB subject areas</li>
            </ul>
          </div>

          <div className={styles.banner}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={GPT.heroImage}
              alt="Illustration of a live online JAMB maths class on a laptop, with class times, price and subjects"
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="Results"
            title="Our students' results"
            subtitle="UTME scores, post-UTME scores and admissions from students who prepared with Germane Primus Tutors."
          />
          <ul className={styles.stats}>
            {RESULT_STATS.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <HighScorers years={HIGH_SCORER_YEARS} />

          {ADMISSIONS.length > 0 && (
            <div className={styles.admissionsBlock}>
              <h3 className={`h3 ${styles.blockTitle}`}>Where our students got in</h3>
              <p className={styles.admissionsLead}>
                <strong>
                  {ADMISSIONS[0].items.length} university admissions in {ADMISSIONS[0].year}
                </strong>
                , {ADMISSIONS_SINCE_LABEL}
              </p>
              <AdmissionsMarquee years={ADMISSIONS} />
            </div>
          )}
        </div>
      </div>

      {/* Subjects */}
      <div className="section section-muted">
        <div className="container">
          <SectionHeader
            tag="Subjects"
            title="Pick the subjects for your course"
            subtitle="Every subject below is available, so you can take the combination your course needs."
          />
          <ul className={styles.subjects}>
            {SUBJECT_GROUPS.map((group) => (
              <li key={group.title} className="card">
                <h3 className="h3">{group.title}</h3>
                <ul className={styles.subjectList}>
                  {group.subjects.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* How it works + pricing */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="How it works"
            title="Live every weekday evening"
            subtitle="Classes hold online, Monday to Friday, 6:00 PM to 9:00 PM."
          />
          <div className={styles.offer}>
            <div className={styles.offerInfo}>
              <ul className={styles.platforms}>
                {PLATFORMS.map((p) => (
                  <li key={p.name}>
                    <strong>{p.name}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
              <ul className={styles.checklist}>
                {EXPECTATIONS.map((item) => (
                  <li key={item}>
                    <span className={styles.check}>
                      <Check />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div id="pricing" className={`card card-raised card-lg ${styles.price}`}>
              <span className="tag">Fees</span>
              <p className={styles.priceValue}>
                {PRICE}
                <span>/ month</span>
              </p>
              <p className="body-md">
                Each payment covers <strong>30 days</strong> of access from the date you pay.
              </p>
              <JoinButton />
              <ul className={styles.priceNotes}>
                <li>Instalment payment is not available.</li>
                <li>Special Saturday classes may cost extra.</li>
                <li>Recordings of past classes may cost extra.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="section section-muted">
        <div className="container">
          <section className={styles.faq} aria-labelledby="gpt-faq">
            <h2 id="gpt-faq" className="h2">
              Common questions
            </h2>
            <div className={styles.faqList}>
              {FAQS.map((faq) => (
                <details key={faq.q} className={styles.faqItem}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* CTA */}
      <div className={styles.ctaBand}>
        <div className="container">
          <section className={`panel-brand ${styles.cta}`} aria-labelledby="gpt-cta">
            <h2 id="gpt-cta" className={`h2 ${styles.ctaTitle}`}>
              Start your JAMB preparation early
            </h2>
            <p className={styles.ctaText}>
              Build your knowledge. Practise consistently. Prepare to perform.
            </p>
            <JoinButton variant="btn-secondary" />
            <p className={styles.ctaNote}>
              Practise on your own too with the <a href="/jamb-cbt-practice">Prepmate JAMB CBT app</a>.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
