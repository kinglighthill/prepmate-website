import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import SectionHeader from "../components/SectionHeader";
import { breadcrumbJsonLd, courseJsonLd, faqJsonLd, makeMetadata, webPageJsonLd } from "../seo";
import AdmissionsMarquee from "./AdmissionsMarquee";
import HighScorers from "./HighScorers";
import { ADMISSIONS, EXPECTATIONS, FAQS, GPT, GROUP_PERKS, HIGH_SCORER_YEARS, PLATFORMS, RESULT_STATS, PRICE, SUBJECT_GROUPS } from "./content";
import styles from "./gpt.module.css";

const PATH = "/online-tutorial";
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

const ADMISSIONS_SINCE_LABEL = "50+ since 2024";


/** Sign up on Gettyversity, GPT's class platform. */
function RegisterButton({ variant = "btn-primary" }: { variant?: string }) {
  return (
    <a className={`btn btn-lg ${variant}`} href={GPT.registerUrl} target="_blank" rel="noopener">
      Register now
    </a>
  );
}

/** Main call to action: the class WhatsApp group, where payment details,
 *  class links and updates are shared. */
function JoinGroupButton({ variant = "btn-primary" }: { variant?: string }) {
  return (
    <a
      className={`btn btn-lg ${variant}`}
      href={GPT.whatsappGroupUrl}
      target="_blank"
      rel="noopener"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.69-1.43 1.32-1.97 1.37-.5.05-.97.23-3.27-.68-2.77-1.09-4.53-3.93-4.67-4.11-.13-.18-1.11-1.48-1.11-2.83 0-1.34.71-2 .96-2.28.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.23.55.77 1.89.84 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.35Z" />
      </svg>
      Join WhatsApp group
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.logo} src={GPT.logo} alt={`${partnerName} logo`} height={40} />
              <span className="tag">{partnerName} × Prepmate</span>
            </div>
            <h1 className="h1">{TITLE}</h1>
            <p className="body-lg">
              Prepmate helps you practise on your own. When you need a tutor for tough topics or
              extra support for JAMB and post-UTME, Germane Primus Tutors runs live online classes.
            </p>
            <div className={styles.heroActions}>
              <RegisterButton />
              <JoinGroupButton variant="btn-secondary" />
              <p className={styles.heroPrice}>
                <strong>{PRICE}</strong> / 30 days
              </p>
            </div>
            <div className={styles.groupInfo}>
              <p className={styles.groupTitle}>In the group</p>
              <ul className={styles.groupList}>
                {GROUP_PERKS.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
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
              <RegisterButton />
              <JoinGroupButton variant="btn-secondary" />
              <p className={styles.priceJoinNote}>
                Payment details are shared in the WhatsApp group.
              </p>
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
            <div className={styles.ctaActions}>
              <RegisterButton variant="btn-secondary" />
              <JoinGroupButton variant="btn-dark" />
            </div>
            <p className={styles.ctaNote}>
              Class links, free classes and updates are shared in the group.
            </p>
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
