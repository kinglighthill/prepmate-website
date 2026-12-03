// Home page v2 (dev preview). Same as app/page.tsx with fewer, reordered
// sections: Proof + Features merged, Explore Screens moved up after them, and
// the school and partner pitches moved after the student-facing sections.
// Visitors reach it at "/" through the A/B test in proxy.ts (direct visits to
// /home-v2 redirect to "/" outside development). In development, switch
// versions with the DevHomeToggle in the layout. Metadata and structured data
// match app/page.tsx, since this page is served at "/".
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ExamTicker from "../components/ExamTicker";
import FeaturesOverview from "../components/FeaturesOverview";
import CBTForSchools from "../components/CBTForSchools";
import HowToUse from "../components/HowToUse";
import Testimonials from "../components/Testimonials";
import ExploreScreens from "../components/ExploreScreens";
import FAQ from "../components/FAQ";
import PartnerPromo from "../components/PartnerPromo";
import ClassesPromo from "../components/ClassesPromo";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import { faqJsonLd, makeMetadata, softwareApplicationJsonLd } from "../seo";
import styles from "../page.module.css";

// Keep in step with app/page.tsx.
const description =
  "Download Prepmate for JAMB CBT, WAEC/WASSCE past questions, study notes, novels, syllabus and offline exam practice on Android, iOS, Windows and macOS.";

const TITLE = "Prepmate - JAMB CBT, WAEC Past Questions and Exam Prep App";

export const metadata: Metadata = {
  ...makeMetadata({
    title: TITLE,
    description,
    path: "/",
    keywords: [
      "JAMB CBT app",
      "WAEC exam preparation",
      "WASSCE practice questions",
      "Prepmate download",
    ],
  }),
  // The root layout's "%s | Prepmate" template applies to /home-v2 but not to
  // app/page.tsx, so opt out to keep the two titles identical.
  title: { absolute: TITLE },
};

export default function HomeV2() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          softwareApplicationJsonLd({
            name: "Prepmate",
            description,
            path: "/",
            featureList: [
              "JAMB CBT practice questions",
              "Practice by topics",
              "AI explanations for answers",
              "In-app content updates without app updates",
              "WAEC and WASSCE past questions",
              "Offline exam preparation",
              "Study notes, novels and syllabus",
              "Android, iOS, Windows and macOS downloads",
            ],
          }),
          faqJsonLd(),
        ]}
      />
      <Navbar />

      <section className={styles.hero}>
        <Hero />
        <ExamTicker />
      </section>

      {/* Students: what it does, what it looks like, how it works, what others say, extra help */}
      <div className="section">
        <div className="container">
          <FeaturesOverview />
        </div>
      </div>

      <div className="section section-muted">
        <div className="container">
          <ExploreScreens />
        </div>
      </div>

      <div className="section">
        <div className="container">
          <HowToUse />
        </div>
      </div>

      <div className="section section-muted">
        <div className="container">
          <Testimonials />
        </div>
      </div>

      <div className="section">
        <div className="container">
          <ClassesPromo />
        </div>
      </div>

      {/* Other audiences: schools, then resellers */}
      <div className="section section-muted">
        <div className="container">
          <CBTForSchools />
        </div>
      </div>

      <div className="section">
        <div className="container">
          <PartnerPromo />
        </div>
      </div>

      <div className="section section-muted">
        <div className="container">
          <FAQ />
        </div>
      </div>

      <div className={styles.ctaBand}>
        <div className="container">
          <CTA />
        </div>
      </div>

      <Footer />
    </main>
  );
}
