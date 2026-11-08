import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ExploreScreens from "../../components/ExploreScreens";
import Testimonials from "../../components/Testimonials";
import DownloadButton from "../../components/DownloadButton";
import HeroDownload from "../../components/HeroDownload";
import FeaturesSection from "../../components/FeaturesSection";
import { CORE_FEATURES } from "../../data";
import ExamCrest from "../../components/ExamCrest";
import { PlatformLinks } from "../../components/StoreGrid";
import JsonLd from "../../components/JsonLd";
import {
  POST_UTME_EXAMS,
  getPostUtmeByPageSlug,
  postUtmeFaqs,
  postUtmePageSlug,
  postUtmePath,
  type PostUtmeExam,
} from "../../postUtme";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  makeMetadata,
  softwareApplicationJsonLd,
} from "../../seo";
import styles from "../../jamb-cbt-practice-download/download.module.css";
import seo from "../../components/SeoContent.module.css";
import local from "./post-utme.module.css";

type Params = { examPage: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return POST_UTME_EXAMS.map((exam) => ({ examPage: postUtmePageSlug(exam.slug) }));
}

function describe(exam: PostUtmeExam) {
  return `Prepare for ${exam.fullName} (${exam.abbr}) Post UTME with past questions and answers, timed CBT practice and detailed results on Prepmate. Free on Android, iOS, Windows and macOS.`;
}

function featuresFor(exam: PostUtmeExam) {
  return [
    `${exam.abbr} Post UTME past questions and answers`,
    ...CORE_FEATURES,
    "CBT practice interface",
    "Built-in timer feature",
    "Detailed results breakdown",
    "CBT mode, Study mode, Mock mode, and Game mode",
    "Works offline once downloaded",
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const exam = getPostUtmeByPageSlug((await params).examPage);
  if (!exam) return {};
  return makeMetadata({
    title: `${exam.abbr} Post UTME Past Questions and Answers`,
    description: describe(exam),
    path: postUtmePath(exam.slug),
    keywords: [
      `${exam.abbr} Post UTME`,
      `${exam.abbr} Post UTME past questions`,
      `${exam.fullName} Post UTME`,
      `${exam.abbr} screening exam`,
    ],
  });
}

export default async function PostUtmePage({ params }: { params: Promise<Params> }) {
  const exam = getPostUtmeByPageSlug((await params).examPage);
  if (!exam) notFound();

  const name = `${exam.abbr} Post UTME`;
  const path = postUtmePath(exam.slug);
  const faqs = postUtmeFaqs(exam);
  const features = featuresFor(exam);
  const others = POST_UTME_EXAMS.filter((e) => e.slug !== exam.slug);

  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Exams", path: "/exams" },
            { name, path },
          ]),
          softwareApplicationJsonLd({
            name: `Prepmate ${name} Past Questions and Answers`,
            description: describe(exam),
            path,
            featureList: features,
          }),
          faqJsonLd(faqs),
        ]}
      />
      <Navbar />

      <section className={`page-hero ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <div className={local.crest}>
            <ExamCrest abbr={exam.abbr} logo={exam.logo} size={64} />
          </div>
          <span className="tag">Post UTME</span>

          <h1 className="h1">{name} Past Questions and Answers</h1>
          <p className={`body-lg ${styles.lead}`}>
            Prepare for the <strong>{exam.fullName}</strong> ({exam.abbr}) Post UTME with{" "}
            <strong>past questions, answers and CBT practice</strong>. Download Prepmate App to
            prepare for {name}. Click Download below.
          </p>

          <div className={styles.heroActions}>
            <HeroDownload withAppName />
            <PlatformLinks />
          </div>
        </div>

        <div className={styles.slider}>
          <ExploreScreens variant="compact" />
          <DownloadButton />
        </div>
      </section>

      <div className={`container ${styles.body}`}>
        <FeaturesSection
          features={features}
          portraitAlt={`Student practising ${name} past questions on Prepmate`}
        />

        <section className={seo.prose} aria-labelledby="post-utme-about">
          <h2 id="post-utme-about" className="h2">
            What is {name}?
          </h2>
          <p>
            <strong>{name}</strong> stands for <strong>{exam.fullName} Post UTME</strong>. It is the
            screening exam {exam.fullName} ({exam.abbr}), {exam.location}, holds for candidates who
            chose the school in their JAMB UTME.
            {exam.currentName && ` The school is now known as ${exam.currentName}.`}
          </p>
          <p>
            Prepmate brings {name} past questions and answers together in one app, so you can
            practise anytime, online or completely offline. You get a timed, exam-realistic CBT
            experience on your phone, tablet or computer, with answers to learn from every question
            you attempt.
          </p>
          <p>
            Practising past questions under exam conditions helps you understand how {exam.abbr}{" "}
            sets its questions, manage your time and walk into the screening with confidence.
          </p>
        </section>

        <section className={seo.faq} aria-labelledby="post-utme-faq">
          <h2 id="post-utme-faq" className="h2">
            {name} Frequently Asked Questions
          </h2>
          <div className={seo.faqList}>
            {faqs.map((faq) => (
              <details key={faq.q} className={seo.faqItem}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={local.others} aria-labelledby="other-post-utme">
          <h2 id="other-post-utme" className="h2">
            Other Post UTME exams
          </h2>
          <ul className={local.otherList}>
            {others.map((e) => (
              <li key={e.slug}>
                <Link href={postUtmePath(e.slug)}>{e.abbr} Post UTME</Link>
              </li>
            ))}
          </ul>
        </section>

        <Testimonials />
      </div>

      <Footer />
    </main>
  );
}
