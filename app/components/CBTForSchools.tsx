import { IMG } from "../data";
import styles from "./CBTForSchools.module.css";

const BENEFITS = [
  "Bring your own questions",
  "Connect locally using LAN",
  "Add students and assign them to exams",
  "Import questions from UTME and WASSCE",
  "Students can check results online",
  "And so much more",
];

export default function CBTForSchools() {
  return (
    <section className={styles.section} aria-labelledby="cbt-schools-title">
      <div className={styles.visual}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async" src={IMG.venlearnCbtLan} alt="CBT exams connected over LAN" width={1568} height={1003} />
      </div>

      <div className={styles.copy}>
        <span className="tag">CBT for Schools</span>
        <h2 id="cbt-schools-title" className={`h2 ${styles.title}`}>
          Conduct CBT for your school
        </h2>
        <p className="body-md">
          For schools, tutorials or learning centers looking to adopt CBT mode
          of testing for their students, try Venlearn CBT.
        </p>

        <ul className={styles.list}>
          {BENEFITS.map((benefit) => (
            <li key={benefit} className={styles.item}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12 5 5 9-10" />
              </svg>
              {benefit}
            </li>
          ))}
        </ul>

        <a
          className="btn btn-dark"
          href="https://venlearn.com/features/cbt-offline-online"
          target="_blank"
          rel="noopener"
        >
          Visit Venlearn CBT
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
