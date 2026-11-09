import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import HeroDownload from "../../components/HeroDownload";
import JsonLd from "../../components/JsonLd";
import FaqSection from "../../components/FaqSection";
import {
  allExamSubjectPairs,
  featuresForExamSubject,
  getExam,
  getSubject,
} from "../../pseo";
import { absoluteUrl, breadcrumbJsonLd, makeMetadata } from "../../seo";
import styles from "./subject-hub.module.css";

/** Subject-specific answers for the hub FAQ, built from what the subject offers. */
function subjectFaqs(examName: string, subjectName: string, featureNames: string[]) {
  const name = `${examName} ${subjectName}`;
  const has = (f: string) => featureNames.includes(f);
  const list = featureNames.map((f) => f.toLowerCase());
  const offer =
    list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}` : list[0];
  const faqs = [
    {
      q: `What does Prepmate offer for ${name}?`,
      a: `Prepmate gives you ${name} ${offer} in one app, plus practice by topic, timed CBT and mock exams, AI explanations for answers and a detailed results breakdown.`,
    },
  ];
  if (has("Past Questions")) {
    faqs.push({
      q: `Are there ${name} past questions with answers?`,
      a: `Yes. Prepmate has ${name} past questions with correct answers, and AI explanations help you understand why each answer is right. You can practise them by topic or as a full timed paper.`,
    });
  }
  if (has("Syllabus")) {
    faqs.push({
      q: `Where can I find the ${name} syllabus?`,
      a: `The ${name} syllabus is built into Prepmate, so you can see every topic you are expected to cover and tick them off as you study the notes and practise questions.`,
    });
  }
  if (has("Novels")) {
    faqs.push({
      q: `Does Prepmate include the ${examName} Literature novels?`,
      a: `Yes. Prepmate includes the prescribed ${examName} Literature-in-English texts with summaries, themes, characters and likely questions.`,
    });
  }
  faqs.push(
    {
      q: `How should I prepare for ${name}?`,
      a: `Go through the syllabus, study the notes topic by topic, then practise past questions by topic until you are confident. Finish with timed mock exams in CBT mode and use the results breakdown to revise your weak areas.`,
    },
    {
      q: `Can I study ${name} offline?`,
      a: `Yes. Once you download ${subjectName} in the Prepmate app, you can read the notes and practise questions without internet. New content arrives in the app without needing an app update.`,
    },
  );
  return faqs;
}

type Params = { examSlug: string; subjectSlug: string };

export function generateStaticParams(): Params[] {
  return allExamSubjectPairs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { examSlug, subjectSlug } = await params;
  const exam = getExam(examSlug);
  const subject = getSubject(subjectSlug);
  if (!exam || !subject) return {};
  const features = featuresForExamSubject(examSlug, subjectSlug);
  if (features.length === 0) return {};
  return makeMetadata({
    title: `${exam.name} ${subject.name}: Notes, Past Questions & Syllabus`,
    description: `Everything you need to study ${exam.name} ${subject.name} on Prepmate — notes, syllabus, past questions and practice, all in one app.`,
    path: `/${examSlug}/${subjectSlug}`,
    keywords: [
      `${exam.name} ${subject.name}`,
      `${exam.name} ${subject.name} notes`,
      `${exam.name} ${subject.name} past questions`,
      `${exam.name} ${subject.name} syllabus`,
    ],
  });
}

export default async function SubjectHubPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { examSlug, subjectSlug } = await params;
  const exam = getExam(examSlug);
  const subject = getSubject(subjectSlug);
  const features = exam && subject
    ? featuresForExamSubject(examSlug, subjectSlug)
    : [];
  // Only valid if this exam+subject combination actually has pages.
  if (!exam || !subject || features.length === 0) notFound();

  const featureBlurb: Record<string, string> = {
    Notes: "Study clear, exam-focused lessons on every topic.",
    "Past Questions": "Attempt real past questions and review the answers.",
    Syllabus: "Review the full outline of what you're expected to cover.",
    Novels: "Study prescribed texts with summaries and likely questions.",
  };

  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: exam.name, path: `/${examSlug}` },
            { name: subject.name, path: `/${examSlug}/${subjectSlug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${exam.name} ${subject.name} on Prepmate`,
            url: absoluteUrl(`/${examSlug}/${subjectSlug}`),
            hasPart: features.map((f) => ({
              "@type": "WebPage",
              name: `${exam.name} ${subject.name} ${f.feature.name}`,
              url: absoluteUrl(f.route),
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
            <Link href={`/${examSlug}`}>{exam.name}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{subject.name}</span>
          </nav>

          <span className="tag">
            {exam.name} · {subject.name}
          </span>
          <h1 className="h1">
            {exam.name} {subject.name}
          </h1>
          <p className={`body-lg ${styles.lead}`}>
            Prepare for {exam.name} {subject.name} on Prepmate. Pick what you
            want to study below, then continue in the app for the full content
            and practice.
          </p>
          <HeroDownload />
        </div>
      </header>

      <div className={`container section ${styles.body}`}>
        <section className={styles.section} aria-labelledby="features-title">
          <h2 id="features-title" className={`h2 ${styles.sectionTitle}`}>
            Study {exam.name} {subject.name}
          </h2>
          <div className={styles.grid}>
            {features.map((f) => (
              <Link key={f.route} href={f.route} className={`card ${styles.card}`}>
                <h3 className="h3">
                  {subject.name} {f.feature.name}
                </h3>
                <p className="body-md">
                  {featureBlurb[f.feature.name] ??
                    `Study ${subject.name} ${f.feature.name.toLowerCase()} on Prepmate.`}
                </p>
                <span className={styles.cardLink}>
                  View {f.feature.name.toLowerCase()}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <FaqSection
          id="subject-faq"
          heading={`${exam.name} ${subject.name}: Frequently Asked Questions`}
          faqs={subjectFaqs(exam.name, subject.name, features.map((f) => f.feature.name))}
        />
      </div>

      <Footer />
    </main>
  );
}
