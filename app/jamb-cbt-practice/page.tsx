import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ExploreScreens from "../components/ExploreScreens";
import Testimonials from "../components/Testimonials";
import DownloadButton from "../components/DownloadButton";
import HeroDownload from "../components/HeroDownload";
import FeaturesSection from "../components/FeaturesSection";
import { PlatformLinks } from "../components/StoreGrid";
import SubjectLinks from "../components/SubjectLinks";
import Link from "next/link";
import JambSeoContent, { JAMB_FAQS, JAMB_SUBJECTS } from "../components/JambSeoContent";
import InlineCta from "../components/InlineCta";
import JsonLd from "../components/JsonLd";
import { CORE_FEATURES } from "../data";
import {
  breadcrumbJsonLd,
  makeMetadata,
  softwareApplicationJsonLd,
} from "../seo";
import seo from "../components/SeoContent.module.css";
import styles from "../jamb-cbt-practice-download/download.module.css";

const description =
  "Computer Based Testing Software for UTME preparation with Practice Questions, Notes, Novels and Syllabus";

// Search snippet: the original description plus the mobile angle.
const metaDescription = `${description}. Practise JAMB CBT on your Android phone or iPhone, online or offline.`;

const FEATURES = [
  "Up-to-date past and modelled questions",
  ...CORE_FEATURES,
  "CBT practice interface",
  "Built-in timer feature",
  "Concise study notes on various subjects",
  "Detailed results breakdown",
  "Built-in Syllabus",
  "JAMB and Literature Novels",
  "CBT mode, Study mode, Mock mode, and Game mode",
  "JAMB CBT app for Android phones and iPhone",
  "Works offline on your phone after download",
];

// Mobile-focused copy for the shared JAMB prose block: the heading and body
// name the phone, Android and iPhone so the page matches mobile app searches.
const MOBILE_PARAGRAPHS = [
  "Prepmate is a JAMB CBT practice app for your phone. Download it free on Android from Google Play or on iPhone from the App Store, and practise real JAMB UTME past questions in a timed CBT interface wherever you are: at home, in school, on the bus or during a break.",
  "The Unified Tertiary Matriculation Examination (UTME), conducted by the Joint Admissions and Matriculation Board (JAMB), is fully computer based, so the more CBT practice you get, the more confident you'll be on exam day. With Prepmate on your phone, you can answer past questions with correct answers and explanations, take full mock exams against the clock and see a result breakdown after every test.",
  "Once your JAMB subjects are downloaded, the app works offline on your phone. You don't need data to practise past questions, read study notes, check the JAMB syllabus or read the recommended novel, which saves you money and lets you revise anywhere, even with poor network.",
  "Prepmate is one app across every device: revise on your Android phone or iPhone during the day, and use the Windows or macOS version on a PC or laptop for full exam-style sessions. Each device is activated separately, so you can choose the platforms that suit you.",
];

const MOBILE_FAQS = [
  {
    q: "Is there a JAMB CBT app for Android?",
    a: "Yes. Prepmate is a JAMB CBT practice app for Android phones and tablets. Download it free from Google Play and practise JAMB UTME past questions with answers, study notes, the syllabus and the recommended novel.",
  },
  {
    q: "Is there a JAMB CBT app for iPhone?",
    a: "Yes. Prepmate is available for iPhone on the App Store. It gives you the same JAMB past questions, timed CBT practice, notes, syllabus and novel as the Android app.",
  },
  {
    q: "Can I practise JAMB CBT on my phone without data?",
    a: "Yes. You only need internet to download the app and your JAMB subjects. After that you can practise past questions, take mock exams and read notes on your phone completely offline.",
  },
  {
    q: "How do I download the JAMB CBT app on my phone?",
    a: "On Android, open Google Play, search for Prepmate (or tap Download for Android on this page) and install it. On iPhone, open the App Store, search for Prepmate (or tap Download for iOS) and install it. Open the app, sign up and choose JAMB to start practising.",
  },
  {
    q: "What is the best app for JAMB CBT practice?",
    a: "A good JAMB CBT app should have up-to-date past questions with answers and explanations, a timed CBT mode like the real exam, the JAMB syllabus and recommended novel, and offline access. Prepmate includes all of these, plus study notes, mock exams and a detailed results breakdown.",
  },
  {
    q: "Is practising on my phone enough for the JAMB CBT exam?",
    a: "Your phone is perfect for daily revision and timed practice. Because the real UTME is taken on a desktop computer, it also helps to do a few full mock exams on a PC or laptop before exam day, and Prepmate is available for Windows and macOS too.",
  },
  {
    q: "Can I use one activation on my phone and my PC?",
    a: "No. Each Prepmate activation is for one exam on one platform and one device. Your Android phone or iPhone needs its own activation, separate from a Windows PC or Mac.",
  },
];

const MOBILE_INSTALL = [
  {
    os: "Android phone or tablet",
    steps: [
      "Tap Download for Android (or choose Android under Other platforms) to open Prepmate on Google Play.",
      "Tap Install and wait for the download to finish.",
      "Open Prepmate, sign up and choose JAMB (UTME).",
      "Download your JAMB subjects once, then practise offline anytime.",
    ],
  },
  {
    os: "iPhone",
    steps: [
      "Tap Download for iOS (or choose iOS under Other platforms) to open Prepmate on the App Store.",
      "Tap Get, then confirm the install.",
      "Open Prepmate, sign up and choose JAMB (UTME).",
      "Download your JAMB subjects once, then practise offline anytime.",
    ],
  },
];

export const metadata: Metadata = makeMetadata({
  title: "JAMB CBT Practice Software for UTME – Android & iPhone App",
  description: metaDescription,
  path: "/jamb-cbt-practice",
  keywords: [
    "JAMB CBT practice software",
    "UTME CBT practice",
    "JAMB past questions and answers",
    "JAMB mock exam app",
    "JAMB CBT app",
    "JAMB CBT app download",
    "JAMB CBT app for Android",
    "JAMB CBT app for iPhone",
    "best JAMB CBT app",
    "JAMB CBT practice on phone",
    "offline JAMB past questions app",
    "UTME practice app",
  ],
});

export default function JambCbtPracticePage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "JAMB CBT Practice", path: "/jamb-cbt-practice" },
          ]),
          softwareApplicationJsonLd({
            name: "Prepmate JAMB CBT Practice Software",
            description: metaDescription,
            path: "/jamb-cbt-practice",
            featureList: FEATURES,
          }),
        ]}
      />
      <Navbar />

      <section className={`page-hero ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <span className="tag">UTME 2027</span>

          <h1 className="h1">2027 JAMB CBT Practice Software</h1>
          <p className={`body-lg ${styles.lead}`}>
            Computer Based Testing Software for <strong>UTME</strong>{" "}
            <br />
            preparation with <strong>Practice Questions, Notes,</strong>{" "}
            <br />
            <strong>Novels and Syllabus</strong>
          </p>
          <p className={styles.platformNote}>
            Practise on your phone: Android and iPhone. Also on Windows and macOS.
          </p>

          <div className={styles.heroActions}>
            <HeroDownload />
            <PlatformLinks />
          </div>
        </div>

        <div className={styles.slider}>
          <ExploreScreens variant="compact" />
          <DownloadButton />
        </div>
      </section>

      <div className={`container ${styles.body}`}>
        <FeaturesSection features={FEATURES} />

        <JambSeoContent
          heading="Prepare for JAMB UTME with real past questions on your phone"
          paragraphs={MOBILE_PARAGRAPHS}
          subjectsIntro={`The Prepmate app covers JAMB past questions and answers across all ${JAMB_SUBJECTS.length} UTME subjects:`}
          faqHeading="JAMB CBT App: Frequently Asked Questions"
          faqs={[...MOBILE_FAQS, ...JAMB_FAQS]}
        >
          <InlineCta
            title="Start practising JAMB CBT on your phone"
            text="Free to download on Android and iPhone. On a computer? Pick Windows or macOS under Other platforms."
          />

          <section className={seo.prose} aria-labelledby="mobile-install">
            <h2 id="mobile-install" className="h2">
              How to download the JAMB CBT app on your phone
            </h2>
            {MOBILE_INSTALL.map(({ os, steps }) => (
              <div key={os}>
                <h3>On an {os}</h3>
                <ol className={seo.steps}>
                  {steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
            <p>
              Prefer a bigger screen? Get the{" "}
              <Link href="/jamb-cbt-practice-software-download">
                JAMB CBT software for PC and laptop
              </Link>{" "}
              on Windows and macOS.
            </p>
          </section>
        </JambSeoContent>

        <InlineCta
          title="Ready to ace JAMB UTME?"
          text="Download Prepmate on your phone and start practising real JAMB past questions, even offline."
        />

        <SubjectLinks examSlug="jamb" />

        <Testimonials />
      </div>

      <Footer />
    </main>
  );
}
