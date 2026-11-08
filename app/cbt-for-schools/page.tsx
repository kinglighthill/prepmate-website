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

const BENEFITS = [
  "Students get used to the computer based format of exams like JAMB UTME before exam day",
  "Less time and money spent printing, invigilating and marking paper scripts",
  "Exams run over your own local network (LAN), with no internet or data needed",
  "Your own questions, subjects and marking schemes, or imported UTME and WASSCE questions",
  "Results published for students to review online",
];

const USE_CASES = [
  {
    title: "Internal tests and exams",
    text: "Run continuous assessments, termly tests and end-of-term exams in CBT mode with your own questions.",
  },
  {
    title: "JAMB UTME mock exams",
    text: "Import UTME questions and run timed JAMB-style mock exams in your computer lab.",
  },
  {
    title: "WAEC / WASSCE mock exams",
    text: "Prepare SS3 students with WASSCE practice exams built from imported question banks.",
  },
  {
    title: "Entrance and screening exams",
    text: "Conduct admission, scholarship or placement tests using questions your school sets.",
  },
  {
    title: "Tutorial and learning centres",
    text: "Give candidates realistic CBT practice and organise them into exam groups by class or batch.",
  },
  {
    title: "Computer labs without internet",
    text: "Host the exam on one computer and let the other computers in the lab connect over LAN.",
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
    q: "What is CBT software for schools?",
    a: "CBT (computer based testing) software lets a school set exams on a computer and have students answer them on computers instead of on paper. Venlearn CBT is a CBT software for schools, tutorial centres and learning centres in Nigeria that handles questions, students, exams and results in one place.",
  },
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
  {
    q: "What do we need to set up CBT in our school?",
    a: "A computer to host the exam and the computers or devices students will write on, all connected to the same local area network (LAN) in your lab or hall. No internet connection is needed to conduct the exam offline.",
  },
  {
    q: "Can we conduct JAMB and WAEC mock exams with Venlearn CBT?",
    a: "Yes. You can import UTME and WASSCE questions and set timed mock exams, so students practise in the same computer based format they will meet in JAMB UTME, while you track how each class performs.",
  },
  {
    q: "Can we use it for entrance or screening exams?",
    a: "Yes. Because you can set exams with your own questions, subjects and marking schemes, Venlearn CBT works for entrance exams, scholarship tests and placement tests as well as regular school exams.",
  },
  {
    q: "Can Venlearn CBT be used for online exams?",
    a: "Yes. Besides running offline over LAN, Venlearn CBT can be hosted online when you need students to take exams or check results remotely.",
  },
  {
    q: "Why should schools switch from paper exams to CBT?",
    a: "CBT saves the time and cost of printing, invigilating and marking paper scripts, makes results available faster, and gets students comfortable with computer based exams such as JAMB UTME long before exam day.",
  },
  {
    q: "How is Venlearn CBT different from the Prepmate app?",
    a: "Prepmate is a study app students use on their own phone or computer to practise past questions for exams like JAMB and WAEC. Venlearn CBT is for institutions: it lets a school or learning centre set and conduct its own CBT exams for many students at once.",
  },
  {
    q: "How do we get started with Venlearn CBT?",
    a: "Visit the Venlearn CBT website to see the full feature list and get your school set up. You can then prepare or import questions, add students, assign exams and start your first CBT session.",
  },
];

const description =
  "Venlearn CBT helps schools, tutorials and learning centres conduct computer based testing offline or online for students or candidates using their own questions.";

const metaDescription =
  "Offline CBT software for schools in Nigeria. Venlearn CBT helps schools, tutorials and learning centres conduct computer based testing over LAN or online, using their own questions or UTME and WASSCE question banks.";

export const metadata: Metadata = makeMetadata({
  title: "CBT Software for Schools and Learning Centres",
  description: metaDescription,
  path: "/cbt-for-schools",
  keywords: [
    "CBT for schools",
    "Venlearn CBT",
    "offline CBT software",
    "LAN CBT exams",
    "computer based testing for schools",
    "CBT software for schools",
    "CBT software for schools in Nigeria",
    "offline CBT software for schools",
    "school CBT exam software",
    "computer based test software",
    "CBT exam software for tutorial centres",
    "JAMB mock exam CBT software",
    "LAN based CBT software",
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
            { name: "CBT Software for Schools", path: "/cbt-for-schools" },
          ]),
          serviceJsonLd({
            name: "Venlearn CBT Software for Schools",
            description: metaDescription,
            path: "/cbt-for-schools",
            serviceUrl: VENLEARN_CBT_URL,
          }),
          faqJsonLd(SCHOOL_FAQS),
        ]}
      />
      <Navbar />

      <section className="page-hero">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className="tag">CBT for Schools</span>
            <h1 className={`h1 ${styles.title}`}>CBT Software for Schools: Conduct CBT Offline or Online</h1>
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
            <img src={IMG.venlearnCbtLan} alt="CBT exams connected over LAN" fetchPriority="high" width={1568} height={1003} />
          </div>
        </div>
      </section>

      <div className="section">
        <div className="container">
          <section className={seo.prose} aria-labelledby="cbt-schools-about">
            <h2 id="cbt-schools-about" className="h2">
              Computer based testing for schools and learning centres
            </h2>
            {INTRO_PARAGRAPHS.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </section>
        </div>
      </div>

      <div className="section section-muted">
        <section className={`container ${styles.why}`} aria-labelledby="cbt-schools-why">
          <div className={styles.whyImage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              src="/images/jamb/students-jamb-cbt-computer-lab.webp"
              alt="Secondary school students writing a CBT exam on desktop computers in a school computer lab"
              width={1254}
              height={1254}
            />
          </div>
          <div className={styles.whyCopy}>
            <span className="tag">Why CBT</span>
            <h2 id="cbt-schools-why" className={`h2 ${styles.left}`}>
              Why schools are switching to CBT software
            </h2>
            <ul className={styles.benefits}>
              {BENEFITS.map((benefit) => (
                <li key={benefit}>
                  <span className="icon-tile">
                    <CheckIcon />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <div className="section">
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
            Explore Venlearn CBT features
            <ArrowIcon />
          </a>
        </section>
      </div>

      <div className="section section-muted">
        <section className={`container ${styles.features}`} aria-labelledby="cbt-schools-uses">
          <div className="section-head">
            <span className="tag">Use cases</span>
            <h2 id="cbt-schools-uses" className="h2">What schools use Venlearn CBT for</h2>
            <p className="body-lg">
              One CBT software for every kind of exam your school or learning centre runs.
            </p>
          </div>

          <div className={styles.grid}>
            {USE_CASES.map((useCase) => (
              <article key={useCase.title} className={`card ${styles.card}`}>
                <h3 className="h3">{useCase.title}</h3>
                <p className="body-md">{useCase.text}</p>
              </article>
            ))}
          </div>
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
              CBT Software for Schools: Frequently Asked Questions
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
