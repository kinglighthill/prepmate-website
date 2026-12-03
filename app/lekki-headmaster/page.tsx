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
import { DOWNLOAD_LINKS, IMG, CORE_FEATURES } from "../data";
import {
  breadcrumbJsonLd,
  learningResourceJsonLd,
  makeMetadata,
} from "../seo";
import styles from "./lekki.module.css";

const description =
  "Study The Lekki Headmaster on Prepmate with chapter by chapter summary, analysis, likely questions, answers and references for exam preparation.";

export const metadata: Metadata = makeMetadata({
  title: "Lekki Headmaster Summary, Questions and Answers",
  description,
  path: "/lekki-headmaster",
  keywords: [
    "Lekki Headmaster summary",
    "Lekki Headmaster questions and answers",
    "JAMB literature novel",
    "Lekki Headmaster analysis",
  ],
  image: IMG.lekkiHeroScreen,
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

export default function LekkiHeadmasterPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Lekki Headmaster", path: "/lekki-headmaster" },
          ]),
          learningResourceJsonLd({
            name: "Lekki Headmaster Summary, Questions and Answers",
            description,
            path: "/lekki-headmaster",
          }),
        ]}
      />
      <Navbar />

      <section className="page-hero">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Link href="/wounds-to-wings" className={styles.newTextLink}>
              Writing UTME 2027? The new JAMB novel is <strong>Wounds to Wings</strong> →
            </Link>
            <div className={styles.heroTitleRow}>
              <span className={styles.jambBadge}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.jamb} alt="JAMB logo" width={34} height={32} />
              </span>
              <h1 className={`h1 ${styles.heroTitle}`}>Lekki Headmaster</h1>
            </div>
            <p className={`body-lg ${styles.heroText}`}>
              Chapter by Chapter Summary and Analysis including
              <br />
              200 Likely Questions, Answers and References
            </p>

            <div className={styles.heroActions}>
              <a
                className="btn btn-primary btn-lg"
                href={DOWNLOAD_LINKS.mac}
                target="_blank"
                rel="noopener"
              >
                <OSIcon os="macos" size={18} />
                Download for Mac
              </a>
              <OtherPlatforms current="macos" />
            </div>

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

          <div className={styles.heroImage}>
            <Image
              src={IMG.lekkiHeroScreen}
              alt="Lekki Headmaster on Prepmate"
              width={2919}
              height={1983}
              priority
              sizes="(max-width: 960px) 100vw, 640px"
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </div>
        </div>
      </section>

      {/* Other Useful Features + portrait */}
      <div className="section">
        <section className={`container ${styles.features}`}>
          <div className={styles.featuresLeft}>
            <h2 className="h2" style={{ textAlign: "left" }}>
              Other Useful Features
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
              alt="Student preparing for exams with Prepmate"
              fill
              sizes="(max-width: 960px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </section>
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
