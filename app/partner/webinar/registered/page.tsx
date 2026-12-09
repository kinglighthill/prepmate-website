import type { Metadata } from "next";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { makeMetadata } from "../../../seo";
import RegisteredView from "../Registration";
import { REGISTERED_PATH, WEBINAR_FAQS } from "../content";
import partner from "../../partner.module.css";
import styles from "../webinar.module.css";

// Where every webinar sign-up lands (ads conversion URL). Not for search results.
export const metadata: Metadata = {
  ...makeMetadata({
    title: "You're registered for the Prepmate Partner webinar",
    description: "Your seat for the free Prepmate Partner webinar is confirmed.",
    path: REGISTERED_PATH,
  }),
  robots: { index: false, follow: false },
};

export default function WebinarRegisteredPage() {
  return (
    <main className={partner.main}>
      <Navbar />

      <div className={`page-hero ${styles.registered}`}>
        <div className="container">
          <div className={`card card-raised ${styles.formCard} ${styles.registeredCard}`}>
            <RegisteredView />
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <section className={partner.faq} aria-labelledby="webinar-faq">
            <h2 id="webinar-faq" className="h2">
              About the webinar
            </h2>
            <div className={partner.faqList}>
              {WEBINAR_FAQS.map((faq) => (
                <details key={faq.q} className={partner.faqItem}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
