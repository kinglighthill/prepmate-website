import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroDownload from "../components/HeroDownload";
import JsonLd from "../components/JsonLd";
import FaqSection from "../components/FaqSection";
import {
  allExamSlugs,
  featuresForExamSubject,
  getExam,
  subjectsForExam,
} from "../pseo";
import { absoluteUrl, breadcrumbJsonLd, makeMetadata } from "../seo";
import styles from "./hub.module.css";

type Params = { examSlug: string };

export function generateStaticParams(): Params[] {
  return allExamSlugs().map((examSlug) => ({ examSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { examSlug } = await params;
  const exam = getExam(examSlug);
  if (!exam) return {};
  const subjects = subjectsForExam(examSlug);
  return makeMetadata({
    title: `${exam.name} Subjects, Notes, Past Questions & Syllabus`,
    description: `Study for ${exam.name} on Prepmate. Browse ${subjects.length} subjects with notes, past questions, syllabus and novels for exam preparation.`,
    path: `/${examSlug}`,
    keywords: [
      `${exam.name} subjects`,
      `${exam.name} notes`,
      `${exam.name} past questions`,
      `${exam.name} syllabus`,
    ],
  });
}

export default async function ExamHubPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { examSlug } = await params;
  const exam = getExam(examSlug);
  if (!exam) notFound();

  const subjects = subjectsForExam(examSlug);

  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: exam.name, path: `/${examSlug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${exam.name} subjects on Prepmate`,
            url: absoluteUrl(`/${examSlug}`),
            hasPart: subjects.map((s) => ({
              "@type": "WebPage",
              name: `${exam.name} ${s.name}`,
              url: absoluteUrl(`/${examSlug}/${s.slug}`),
            })),
          },
        ]}
      />
      <Navbar />

      <header className={`page-hero ${styles.hero}`}>
        <div className={styles.heroInner}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{exam.name}</span>
          </nav>

          <span className="tag">{exam.name}</span>
          <h1 className="h1">
            {`${exam.name} Subjects, Notes, Past Questions & Syllabus`}
          </h1>
          <p className={`body-lg ${styles.lead}`}>
            Prepare for {exam.name} on Prepmate. Choose a subject below to study
            notes, review the syllabus, practise past questions ({exam.practiceQuestionFormat.toLowerCase()}) and,
            where available, prescribed novels.
          </p>
          <HeroDownload />
        </div>
      </header>

      <div className={`container section ${styles.body}`}>
        <section className={styles.section} aria-labelledby="subjects-title">
          <h2 id="subjects-title" className={`h2 ${styles.sectionTitle}`}>
            {subjects.length} {exam.name} subjects
          </h2>
          <div className={styles.grid}>
            {subjects.map((s) => {
              const features = featuresForExamSubject(examSlug, s.slug);
              return (
                <article key={s.slug} className={`card ${styles.card}`}>
                  <h3 className={styles.cardHeading}>
                    <Link
                      href={`/${examSlug}/${s.slug}`}
                      className={styles.cardTitle}
                    >
                      {exam.name} {s.name}
                    </Link>
                  </h3>
                  <div className={styles.featureLinks}>
                    {features.map((f) => (
                      <Link key={f.route} href={f.route}>
                        {f.feature.name}
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <FaqSection
          id="exam-faq"
          heading={`${exam.name} on Prepmate: Frequently Asked Questions`}
          faqs={[
            {
              q: `How many ${exam.name} subjects are on Prepmate?`,
              a: `Prepmate covers ${subjects.length} ${exam.name} subjects, including ${subjects.slice(0, 5).map((s) => s.name).join(", ")} and more. Each subject has notes, past questions and the syllabus.`,
            },
            {
              q: `Does Prepmate have ${exam.name} past questions with answers?`,
              a: `Yes. Every ${exam.name} subject has past questions (${exam.practiceQuestionFormat.toLowerCase()}) with correct answers and AI explanations, which you can practise by topic or as full timed papers.`,
            },
            {
              q: `Can I practise ${exam.name} questions offline?`,
              a: `Yes. After you download your ${exam.name} subjects in the app, you can study notes and practise past questions without internet. New questions and notes arrive in the app without an app update.`,
            },
            {
              q: `Which devices can I use to prepare for ${exam.name}?`,
              a: `Prepmate is available on Android phones and tablets, iPhone, Windows PCs and laptops, and macOS. Download the version for your device from this page.`,
            },
            {
              q: `How do I start preparing for ${exam.name} on Prepmate?`,
              a: `Download Prepmate, sign up and choose ${exam.name}. Then pick your subjects, follow the syllabus, study the notes and practise past questions until you are ready for timed mock exams.`,
            },
          ]}
        />
      </div>

      <Footer />
    </main>
  );
}
