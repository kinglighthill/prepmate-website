import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";
import DownloadButton from "../components/DownloadButton";
import SubjectMarquee from "../components/SubjectMarquee";
import JsonLd from "../components/JsonLd";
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

export default function ExamsPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Exams", path: "/exams" },
          ]),
          examItemListJsonLd(EXAMS),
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
        <section className={`container ${styles.grid}`} aria-label="Supported exams">
          {EXAMS.map((exam, i) => (
            <article key={i} className={`card ${styles.card}`}>
              <div className={styles.logoBox}>
                <Image
                  src={exam.logo}
                  alt={`${exam.name} logo`}
                  width={110}
                  height={110}
                  sizes="72px"
                  loading={i < 8 ? "eager" : "lazy"}
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
              <h2 className={`h3 ${styles.name}`}>{exam.name}</h2>
              <div className={styles.actions}>
                <Link
                  href={exam.href}
                  className="btn btn-secondary"
                  aria-label={`View details for ${exam.name}`}
                >
                  View details
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </Link>
                <DownloadButton />
              </div>
            </article>
          ))}
        </section>
      </div>

      <div className="section section-muted">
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
          <Testimonials />
        </div>
      </div>

      <Footer />
    </main>
  );
}
