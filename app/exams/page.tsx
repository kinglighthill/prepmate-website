import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";
import DownloadButton from "../components/DownloadButton";
import SubjectMarquee from "../components/SubjectMarquee";
import JsonLd from "../components/JsonLd";
import ExamCrest from "../components/ExamCrest";
import FaqSection from "../components/FaqSection";
import { POST_UTME_EXAMS, postUtmePath } from "../postUtme";
import { EXAMS } from "../data";
import { allExamSlugs, getExam, subjectsForExam } from "../pseo";
import {
  breadcrumbJsonLd,
  examItemListJsonLd,
  makeMetadata,
} from "../seo";
import styles from "./exams.module.css";

const description =
  "Explore exams supported by Prepmate, including UTME JAMB CBT and WASSCE past questions with practice questions, notes, novels and syllabus.";

export const metadata: Metadata = makeMetadata({
  title: "Exams Supported by Prepmate",
  description,
  path: "/exams",
  keywords: [
    "exams supported by Prepmate",
    "JAMB CBT exam app",
    "WASSCE exam app",
    "WAEC and JAMB practice",
  ],
});

/** One exam: crest, name, a short download prompt and the two actions. */
function ExamCard({
  name,
  subtitle,
  href,
  crest,
}: {
  name: string;
  subtitle?: string;
  href: string;
  crest: React.ReactNode;
}) {
  return (
    <article className={`card ${styles.card}`}>
      <div className={styles.logoBox}>{crest}</div>
      <div className={styles.cardText}>
        <h3 className="h3">{name}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        <p className={styles.prompt}>
          Download Prepmate App to prepare for {name}. Click Download below.
        </p>
      </div>
      <div className={styles.actions}>
        <Link href={href} className="btn btn-secondary" aria-label={`View details for ${name}`}>
          View details
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </Link>
        <DownloadButton withAppName />
      </div>
    </article>
  );
}

export default function ExamsPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Exams", path: "/exams" },
          ]),
          examItemListJsonLd([
            ...EXAMS,
            ...POST_UTME_EXAMS.map((e) => ({ name: `${e.abbr} Post UTME`, href: postUtmePath(e.slug) })),
          ]),
        ]}
      />
      <Navbar />

      <section className="page-hero">
        <div className={`container ${styles.head}`}>
          <span className="tag">Exams</span>
          <h1 className="h1">Prepare for your next Exam with Prepmate</h1>
          <p className="body-lg">
            Explore a growing list of exams currently available on the Prepmate
            app. App covers content including Past Questions, Notes, Novels and
            syllabus for the exams below
          </p>
        </div>
      </section>

      <div className="section">
        <section className={`container ${styles.grid}`} aria-labelledby="main-exams-title">
          <h2 id="main-exams-title" className="sr-only">
            UTME and WASSCE
          </h2>
          {EXAMS.map((exam) => (
            <ExamCard
              key={exam.href}
              name={exam.name}
              href={exam.href}
              crest={
                <Image
                  src={exam.logo}
                  alt={`${exam.name} logo`}
                  width={110}
                  height={110}
                  sizes="72px"
                  style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                />
              }
            />
          ))}
        </section>
      </div>

      <div className="section section-muted">
        <section id="post-utme" className={`container ${styles.postUtme}`} aria-labelledby="post-utme-title">
          <div className={styles.postUtmeHead}>
            <span className="tag">Post UTME</span>
            <h2 id="post-utme-title" className="h2">
              Post UTME exams
            </h2>
            <p className="body-lg">
              Past questions and answers for university screening exams across Nigeria.
            </p>
          </div>
          <div className={styles.grid}>
            {POST_UTME_EXAMS.map((exam) => (
              <ExamCard
                key={exam.slug}
                name={`${exam.abbr} Post UTME`}
                subtitle={`${exam.fullName}, ${exam.location}`}
                href={postUtmePath(exam.slug)}
                crest={<ExamCrest abbr={exam.abbr} logo={exam.logo} size={64} />}
              />
            ))}
          </div>
        </section>
      </div>

      <div className="section">
        <section className={`container ${styles.browse}`} aria-labelledby="browse-title">
          <h2 id="browse-title" className="h2">
            Browse subjects, notes, past questions &amp; syllabus
          </h2>
          <div className={styles.browseGrid}>
            {allExamSlugs().map((slug) => {
              const exam = getExam(slug);
              const subjects = subjectsForExam(slug);
              if (!exam) return null;
              return (
                <div key={slug} className={`card ${styles.browseExam}`}>
                  <Link href={`/${slug}`} className={styles.browseHead}>
                    {exam.name} Subjects →
                  </Link>
                  <SubjectMarquee examSlug={slug} subjects={subjects} />
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <div className="section">
        <div className="container">
          <FaqSection
            id="exams-faq"
            heading="Exams on Prepmate: Frequently Asked Questions"
            faqs={[
              {
                q: "Which exams does Prepmate support?",
                a: `Prepmate supports JAMB UTME (CBT), WAEC WASSCE and Post UTME screening exams for ${POST_UTME_EXAMS.length} Nigerian universities and institutions, including ${POST_UTME_EXAMS.slice(0, 4).map((e) => e.abbr).join(", ")} and more.`,
              },
              {
                q: "Does Prepmate have Post UTME past questions?",
                a: "Yes. Prepmate has Post UTME past questions and answers for each supported university, with timed CBT practice so you can prepare for the screening exam after JAMB.",
              },
              {
                q: "What do I get for each exam?",
                a: "Each exam comes with past questions and answers, practice by topic, AI explanations, timed CBT and mock modes and detailed results. JAMB and WAEC also include study notes, the syllabus and the recommended Literature novels.",
              },
              {
                q: "Can I prepare for more than one exam?",
                a: "Yes. You can add several exams in the Prepmate app, for example JAMB, WAEC and your chosen university's Post UTME. Each exam is activated separately.",
              },
              {
                q: "Can I practise for my exams offline?",
                a: "Yes. Once your exam content is downloaded, you can practise questions and study notes without internet. New content arrives in the app without an app update.",
              },
              {
                q: "Which devices can I use?",
                a: "Prepmate is available on Android phones and tablets, iPhone, Windows PCs and laptops, and macOS.",
              },
            ]}
          />
        </div>
      </div>

      <div className="section section-muted">
        <div className="container">
          <Testimonials />
        </div>
      </div>

      <Footer />
    </main>
  );
}
