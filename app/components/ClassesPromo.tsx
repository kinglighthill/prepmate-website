import Link from "next/link";
import { GPT, PRICE, RESULT_STATS } from "../online-tutorial/content";
import styles from "./ClassesPromo.module.css";

const POINTS = [
  "Live classes Monday to Friday, 6 to 9 PM",
  "Experienced tutors, regular tests and past-question practice",
  "Recorded lessons to rewatch what you missed",
];

// The two UTME scores make the strongest first impression on the homepage.
const STATS = RESULT_STATS.filter((s) => s.label.startsWith("Top UTME"));

/** Homepage teaser for the live JAMB classes, linking to /online-tutorial. */
export default function ClassesPromo() {
  return (
    <section className={styles.section} aria-labelledby="classes-promo-title">
      <div className={styles.copy}>
        <span className="tag">Live online classes</span>
        <h2 id="classes-promo-title" className={`h2 ${styles.title}`}>
          Prefer learning with a tutor?
        </h2>
        <p className="body-md">
          Join our JAMB online preparatory class with {GPT.fullName}. Learn live from home,
          then practise on Prepmate between lessons.
        </p>

        <ul className={styles.points}>
          {POINTS.map((point) => (
            <li key={point}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12 5 5 9-10" />
              </svg>
              {point}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link className="btn btn-primary btn-lg" href="/online-tutorial">
            See online classes
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
          <span className={styles.price}>
            <strong>{PRICE}</strong> per month
          </span>
        </div>
      </div>

      <div className={styles.panel}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.logo} src="/images/partners/gpt/gpt-logo-transparent.png" alt={GPT.fullName} height={48} />
        <ul className={styles.stats}>
          {STATS.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <p className={styles.panelNote}>Recent results from students in the class</p>
      </div>
    </section>
  );
}
