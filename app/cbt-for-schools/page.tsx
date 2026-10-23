import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";
import JsonLd from "../components/JsonLd";
import { IMG } from "../data";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  makeMetadata,
  serviceJsonLd,
} from "../seo";
import styles from "./schools.module.css";
import seo from "../components/SeoContent.module.css";

const VENLEARN_CBT_URL = "https://venlearn.com/features/cbt-offline-online";

const FEATURES = [
  {
    title: "Bring your own questions",
    text: "Create exams with your institution's own questions, subjects, marking schemes and exam settings.",
  },
  {
    title: "Different question types",
    text: "Set multiple choice single-select, multiple choice multi-select, fill in the blank, and theory questions.",
  },
  {
    title: "Works 100% offline using LAN",
    text: "Venlearn CBT can be configured to work offline using a local area network (LAN). It can also be hosted online if needed.",
  },
  {
    title: "Manage students and exams",
    text: "Add learners, organize them into exam groups, assign tests and keep the testing workflow orderly.",
  },
  {
    title: "Import UTME and WASSCE questions",
    text: "Use existing UTME and WASSCE question banks to quickly prepare realistic practice and mock exams.",
  },
  {
    title: "Online result access",
    text: "Let students check results online after exams, reducing manual result handling for administrators.",
  },
  {
    title: "Built for learning centers",
    text: "Designed for schools, tutorials and learning centers that need a practical CBT setup without unnecessary complexity.",
  },
];

const STEPS = [
  "Prepare questions or import exam content",
  "Create students and assign exams",
  "Connect devices on LAN and start CBT",
  "Publish results for students to review",
];

const INTRO_PARAGRAPHS = [
  "More Nigerian schools, tutorial centres and learning centres are moving from paper-based tests to computer based testing (CBT), both to mirror how exams like UTME are now conducted and to cut down on the time and cost of printing, invigilating and marking papers. Venlearn CBT gives your institution a practical way to run those exams using your own questions, on your own schedule.",
  "The biggest hurdle for many schools is internet reliability. Venlearn CBT is built to work 100% offline over a local area network (LAN): you host the exam on one computer and students connect from other devices in the same lab or hall, with no data or public internet required. When you do want remote access, for result checking or online exams, it can be hosted online too.",
  "From importing UTME and WASSCE question banks, to setting multiple question types, to assigning learners into exam groups and publishing results, Venlearn CBT covers the full testing workflow that schools and learning centres already follow, without unnecessary complexity.",
];

const SCHOOL_FAQS = [
  {
    q: "Does Venlearn CBT work without internet?",
    a: "Yes. Venlearn CBT is designed to run completely offline over a local area network (LAN). You host the exam on one computer and students connect from other devices on the same network, so no public internet is needed during the exam. It can also be hosted online when remote access is required.",
  },
  {
    q: "Can I use my school's own questions?",
    a: "Absolutely. You can create exams using your institution's own questions, subjects and marking schemes, and you can also import existing UTME and WASSCE question banks to build realistic mock exams quickly.",
  },
  {
    q: "What types of questions are supported?",
    a: "Venlearn CBT supports multiple choice single-select, multiple choice multi-select, fill-in-the-blank, and theory questions, so you can assess a range of subjects and skills.",
  },
  {
    q: "How do students see their results?",
    a: "After an exam, results can be published for students to review, and Venlearn CBT supports online result access, reducing the manual result handling that administrators would otherwise do.",
  },
  {
    q: "Who is Venlearn CBT for?",
    a: "It is built for schools, tutorial centres and learning centres that want to conduct internal exams, mock exams and assessments in CBT mode, whether for a single class or a full hall of candidates.",
  },
];

const description =
  "Venlearn CBT helps schools, tutorials and learning centres conduct computer based testing offline or online for students or candidates using their own questions.";

export const metadata: Metadata = makeMetadata({
  title: "CBT for Schools and Learning Centres",
  description,
  path: "/cbt-for-schools",
  keywords: [
    "CBT for schools",
    "Venlearn CBT",
    "offline CBT software",
    "LAN CBT exams",
    "computer based testing for schools",
  ],
  image: IMG.venlearnCbtLan,
});

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export default function CBTForSchoolsPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "CBT for Schools", path: "/cbt-for-schools" },
          ]),
          serviceJsonLd({
            name: "Venlearn CBT for Schools",
            description,
            path: "/cbt-for-schools",
            serviceUrl: VENLEARN_CBT_URL,
          }),
          faqJsonLd(SCHOOL_FAQS),
        ]}
      />
      <Navbar />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className="tag">CBT for Schools</span>
            <h1 className={`h1 ${styles.title}`}>Conduct CBT for your School</h1>
            <p className={`body-lg ${styles.lead}`}>
              Venlearn CBT helps schools, tutorials and learning centres conduct
              computer based testing offline or online for students or candidates
              using their own questions.
            </p>
            <div className={styles.actions}>
              <a className="btn btn-primary btn-lg" href={VENLEARN_CBT_URL} target="_blank" rel="noopener">
                Visit Venlearn CBT
                <ArrowIcon />
              </a>
              <a className="btn btn-secondary btn-lg" href="#features">
                View features
              </a>
            </div>
          </div>

          <div className={styles.heroImage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.venlearnCbtLan} alt="CBT exams connected over LAN" width={1568} height={1003} />
          </div>
        </div>
      </section>

      <div className="section">
        <div className="container">
          <section className={`${seo.prose} ${styles.about}`} aria-labelledby="cbt-schools-about">
            <h2
              id="cbt-schools-about"
              className="h2"
              style={{ textAlign: "left" }}
            >
              Computer based testing for schools and learning centres
            </h2>
            {INTRO_PARAGRAPHS.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </section>
        </div>
      </div>

      <div className="section section-muted">
        <section id="features" className={`container ${styles.features}`}>
          <div className="section-head">
            <span className="tag">What Venlearn CBT Supports</span>
            <h2 className="h2">Everything needed to run CBT exams</h2>
            <p className="body-lg">
              Set up practical CBT sessions for internal exams, mock exams,
              tutorials and learning-center assessments.
            </p>
          </div>

          <div className={styles.grid}>
            {FEATURES.map((feature) => (
              <article key={feature.title} className={`card ${styles.card}`}>
                <span className="icon-tile">
                  <CheckIcon />
                </span>
                <h3 className="h3">{feature.title}</h3>
                <p className="body-md">{feature.text}</p>
              </article>
            ))}
          </div>

          <a className="btn btn-dark" href={VENLEARN_CBT_URL} target="_blank" rel="noopener">
            Learn more
            <ArrowIcon />
          </a>
        </section>
      </div>

      <div className="section">
        <section className={`container ${styles.flow}`}>
          <div className={styles.flowCopy}>
            <span className="tag">How it works</span>
            <h2 className={`h2 ${styles.left}`}>From question setup to published results</h2>
            <p className="body-md">
              Venlearn CBT is built around the practical workflow schools and
              tutorial centers already use when conducting exams.
            </p>
          </div>

          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step} className={`card card-muted ${styles.step}`}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="container">
        <section className={`panel-brand ${styles.ctaBand}`}>
          <div className={styles.ctaCopy}>
            <span className={styles.ctaTag}>Venlearn CBT</span>
            <h2 className={`h2 ${styles.left}`}>Ready to conduct CBT in your school?</h2>
            <p>
              Try Venlearn CBT for local-network exams, student assignment,
              question imports and result access.
            </p>
          </div>
          <a className={`btn btn-lg ${styles.ctaButton}`} href={VENLEARN_CBT_URL} target="_blank" rel="noopener">
            Visit Venlearn CBT
            <ArrowIcon />
          </a>
        </section>
      </div>

      <div className="section">
        <div className="container">
          <section className={seo.faq} aria-labelledby="cbt-schools-faq">
            <h2 id="cbt-schools-faq" className="h2">
              CBT for Schools - Frequently Asked Questions
            </h2>
            <div className={seo.faqList}>
              {SCHOOL_FAQS.map((faq) => (
                <details key={faq.q} className={seo.faqItem}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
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
