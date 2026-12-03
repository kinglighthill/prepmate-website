import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";
import StoreGrid from "../components/StoreGrid";
import OSIcon from "../components/OSIcon";
import OtherPlatforms from "../components/OtherPlatforms";
import JsonLd from "../components/JsonLd";
import FaqSection from "../components/FaqSection";
import { DOWNLOAD_LINKS, IMG, CORE_FEATURES } from "../data";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  learningResourceJsonLd,
  makeMetadata,
} from "../seo";
import styles from "../lekki-headmaster/lekki.module.css";
import own from "./wounds.module.css";

const PATH = "/wounds-to-wings";
const TITLE = "Wounds to Wings: JAMB 2027 Novel Summary and Questions";
const COVER = "/images/wounds-to-wings/cover.jpg";

const description =
  "Wounds to Wings by Samuel Adekoya is the JAMB novel for UTME 2027. See what changed, how to get the book, what to study and how many questions to expect.";

export const metadata: Metadata = makeMetadata({
  title: TITLE,
  description,
  path: PATH,
  keywords: [
    "Wounds to Wings",
    "Wounds to Wings summary",
    "Wounds to Wings chapter summary",
    "Wounds to Wings questions and answers",
    "Wounds to Wings Samuel Adekoya",
    "JAMB novel 2027",
    "JAMB 2027 novel",
    "JAMB 2027 reading text",
    "JAMB 2027 story book",
    "UTME 2027 recommended text",
    "JAMB novel questions",
    "Lekki Headmaster replacement",
  ],
});

const PLATFORMS = [
  { icon: IMG.platformAndroid, label: "Android", href: DOWNLOAD_LINKS.googlePlay },
  { icon: IMG.platformApple, label: "Apple", href: DOWNLOAD_LINKS.appStore },
  { icon: IMG.platformWindows, label: "Windows", href: DOWNLOAD_LINKS.windows },
  { icon: IMG.platformMac, label: "Mac", href: DOWNLOAD_LINKS.mac },
];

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
];

const FACTS = [
  { label: "Title", value: "Wounds to Wings" },
  { label: "Author", value: "Samuel Adekoya" },
  { label: "Exam", value: "JAMB UTME 2027" },
  { label: "Paper", value: "Use of English (compulsory)" },
  { label: "Replaces", value: "The Lekki Headmaster" },
  { label: "On Prepmate", value: "Coming soon" },
];

const STUDY_AREAS = [
  { title: "Plot", body: "What happens, in what order, and why. JAMB often asks about specific events." },
  { title: "Characters", body: "Who each character is, how they are related and how they change." },
  { title: "Setting", body: "Where and when the story takes place, and how that shapes events." },
  { title: "Themes", body: "Early reports point to resilience, widowhood, cultural pressure and personal growth." },
  { title: "Language and style", body: "Narrative voice, figures of speech and memorable lines." },
  { title: "Small details", body: "Names, places and numbers. These are easy marks that many candidates miss." },
];

const COMING = [
  "Chapter by chapter summary",
  "Character analysis",
  "Themes, setting and language",
  "Likely JAMB questions with answers",
  "Timed CBT practice on the novel",
];

const FAQS = [
  {
    q: "What is the JAMB novel for 2027?",
    a: "The JAMB reading text for the 2027 UTME is \"Wounds to Wings\" by Samuel Adekoya. It is read for the Use of English paper.",
  },
  {
    q: "Who wrote Wounds to Wings?",
    a: "Wounds to Wings was written by Samuel Adekoya.",
  },
  {
    q: "Does Wounds to Wings replace The Lekki Headmaster?",
    a: "Yes. The Lekki Headmaster by Kabir Alabi Garba was the reading text for the 2025 and 2026 UTME. Candidates sitting the 2027 UTME should read Wounds to Wings instead.",
  },
  {
    q: "Is the JAMB 2027 novel compulsory?",
    a: "Yes. The reading text is examined in Use of English, which every UTME candidate writes, whatever course they are applying for.",
  },
  {
    q: "How many questions come from the JAMB novel?",
    a: "JAMB does not publish a fixed number, but past reading texts have usually produced about four to six questions in the Use of English paper. Read the whole book and practise questions on it so you don't lose these marks.",
  },
  {
    q: "How do I get Wounds to Wings?",
    a: "Reports say JAMB issues the book to candidates once they complete registration at an accredited CBT centre. Wait for JAMB's official registration guidelines and avoid paying unverified sellers.",
  },
  {
    q: "Is there a Wounds to Wings summary and questions?",
    a: "Prepmate is preparing a chapter by chapter summary, character and theme analysis, and likely questions with answers for Wounds to Wings. They will appear in the Prepmate app as soon as they are ready, without needing an app update.",
  },
  {
    q: "Where can I practise JAMB Use of English questions now?",
    a: "Prepmate has JAMB Use of English past questions with answers and timed CBT practice on Android, iPhone, Windows and Mac. You can start now and add Wounds to Wings when it arrives.",
  },
];

const bookJsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "Wounds to Wings",
  author: { "@type": "Person", name: "Samuel Adekoya" },
  image: absoluteUrl(COVER),
  inLanguage: "en",
  url: absoluteUrl(PATH),
};

function DownloadRow() {
  return (
    <div className={styles.heroActions}>
      <a className="btn btn-primary btn-lg" href={DOWNLOAD_LINKS.mac} target="_blank" rel="noopener">
        <OSIcon os="macos" size={18} />
        Download for Mac
      </a>
      <OtherPlatforms current="macos" />
    </div>
  );
}

export default function WoundsToWingsPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Wounds to Wings", path: PATH },
          ]),
          { ...learningResourceJsonLd({ name: TITLE, description, path: PATH }), about: bookJsonLd },
          bookJsonLd,
        ]}
      />
      <Navbar />

      <section className="page-hero">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className={own.newsTag}>
              <span className={own.newsDot} aria-hidden="true" />
              New JAMB reading text for UTME 2027
            </span>
            <div className={styles.heroTitleRow}>
              <span className={styles.jambBadge}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.jamb} alt="JAMB logo" width={34} height={32} />
              </span>
              <h1 className={`h1 ${styles.heroTitle}`}>Wounds to Wings</h1>
            </div>
            <p className={`body-lg ${styles.heroText}`}>
              by Samuel Adekoya, the JAMB novel for the 2027 UTME. Chapter
              summaries and likely questions are <strong>coming soon to
              Prepmate</strong>. Download now and they will appear in your app
              the moment they are ready.
            </p>

            <DownloadRow />

            <div className={styles.availableRow}>
              <span>App Available For</span>
              <ul className={styles.platforms}>
                {PLATFORMS.map((p) => (
                  <li key={p.label}>
                    <a href={p.href} target="_blank" rel="noopener" aria-label={`Download for ${p.label}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.icon} alt="" width={22} height={22} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className={`${styles.heroImage} ${own.coverStage}`}>
            <Image
              src={COVER}
              alt="Wounds to Wings by Samuel Adekoya, book cover"
              width={175}
              height={267}
              priority
              unoptimized
              className={own.coverImg}
            />
            <figcaption className={own.credit}>
              Cover of <cite>Wounds to Wings</cite> by Samuel Adekoya. Shown for
              identification.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What changed */}
      <div className="section">
        <section className={`container ${own.news}`} aria-labelledby="what-changed">
          <div className={own.newsBody}>
            <h2 id="what-changed" className="h2">
              What changed for UTME 2027?
            </h2>
            <p className="body-lg">
              The Joint Admissions and Matriculation Board (JAMB) has introduced
              a new recommended reading text, <strong>&ldquo;Wounds to Wings&rdquo;</strong>{" "}
              by Samuel Adekoya, for candidates sitting the 2027 Unified Tertiary
              Matriculation Examination (UTME).
            </p>
            <p className="body-lg">
              It replaces <Link href="/lekki-headmaster">The Lekki Headmaster</Link>{" "}
              by Kabir Alabi Garba, the reading text for the 2025 and 2026 UTME.
              If you are writing UTME 2027, Wounds to Wings is the book to read.
            </p>
            <p className="body-lg">
              Full details, including the chapter by chapter summary, will be
              added to this page shortly. Bookmark it and check back.
            </p>
            <p className="body-lg">
              The novel is examined in <strong>Use of English</strong>, which every
              candidate writes. Questions from it are some of the easiest marks in
              the paper, if you have read the book well.
            </p>
          </div>
          <dl className={own.facts}>
            {FACTS.map((f) => (
              <div key={f.label} className={own.fact}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Get the book + questions */}
      <div className="section section-muted">
        <div className={`container ${own.twoCol}`}>
          <section className={own.card} aria-labelledby="get-book">
            <h2 id="get-book" className="h3">How do I get the book?</h2>
            <p>
              Reports say JAMB gives candidates a copy of Wounds to Wings once they
              complete registration at an accredited CBT centre. Follow JAMB&apos;s
              official registration guidelines on{" "}
              <a href="https://www.jamb.gov.ng/" target="_blank" rel="noopener">jamb.gov.ng</a>{" "}
              and avoid paying unverified sellers for PDFs or copies.
            </p>
          </section>
          <section className={own.card} aria-labelledby="how-many">
            <h2 id="how-many" className="h3">How many questions come from the novel?</h2>
            <p>
              JAMB does not publish a fixed number, but past reading texts have
              usually produced <strong>about four to six questions</strong> in Use
              of English, testing events, characters, themes and small details.
              Read the full book and practise questions on it, rather than relying
              on a summary alone.
            </p>
          </section>
        </div>
      </div>

      {/* What to study */}
      <div className="section">
        <section className="container" aria-labelledby="what-to-study">
          <h2 id="what-to-study" className="h2">What to study in Wounds to Wings</h2>
          <ul className={own.studyGrid}>
            {STUDY_AREAS.map((s) => (
              <li key={s.title} className={own.studyItem}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Coming soon on Prepmate */}
      <div className="section">
        <section className={`container ${own.comingSoon}`} aria-labelledby="chapter-summary">
          <div className={own.comingCopy}>
            <span className={own.soonBadge}>Coming soon</span>
            <h2 id="chapter-summary" className="h2">
              Wounds to Wings chapter by chapter summary
            </h2>
            <p className="body-lg">
              Our team is preparing a full Wounds to Wings study guide, just like our{" "}
              <Link href="/lekki-headmaster">Lekki Headmaster guide</Link>. It
              arrives inside the Prepmate app as a content update, so you
              don&apos;t need to reinstall anything.
            </p>
            <p className="body-lg">
              Download Prepmate today, start on{" "}
              <Link href="/jamb-cbt-practice">JAMB Use of English and CBT practice</Link>,
              and Wounds to Wings will be waiting for you when it lands.
            </p>
            <DownloadRow />
          </div>
          <ul className={own.comingList}>
            {COMING.map((c) => (
              <li key={c}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Other Useful Features + portrait */}
      <div className="section">
        <section className={`container ${styles.features}`}>
          <div className={styles.featuresLeft}>
            <h2 className="h2" style={{ textAlign: "left" }}>
              Available on Prepmate today
            </h2>
            <ul className={styles.list}>
              {FEATURES.map((f) => (
                <li key={f} className={styles.item}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <StoreGrid />
          </div>

          <div className={styles.portrait}>
            <Image
              src={IMG.lekkiStudent}
              alt="Student preparing for UTME with Prepmate"
              fill
              sizes="(max-width: 960px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </section>
      </div>

      <div className="section">
        <div className="container">
          <FaqSection
            id="wounds-to-wings-faq"
            heading="Wounds to Wings: Frequently Asked Questions"
            faqs={FAQS}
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
