import Navbar from "./Navbar";
import Footer from "./Footer";
import styles from "./LegalPage.module.css";

export type LegalSection = { heading: string; body: string[] };

export default function LegalPage({
  tag,
  title,
  subtitle,
  updated,
  sections,
}: {
  tag: string;
  title: string;
  subtitle: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main className={styles.main}>
      <Navbar />

      <header className={`page-hero ${styles.head}`}>
        <div className={`container ${styles.headInner}`}>
          <span className="tag">{tag}</span>
          <h1 className={`h1 ${styles.title}`}>{title}</h1>
          <p className={`body-lg ${styles.subtitle}`}>{subtitle}</p>
          <span className={styles.updated}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            {updated}
          </span>
        </div>
      </header>

      <div className="container">
        <article className={styles.content}>
          {sections.map((section, i) => (
            <section key={i} className={styles.section}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.body.map((p, j) => (
                <p key={j} className={styles.para}>
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>

      <Footer />
    </main>
  );
}
