import Link from "next/link";
import { TICKER_LOGOS } from "../data";
import styles from "./ExamTicker.module.css";

export default function ExamTicker() {
  return (
    <div className={`container ${styles.wrap}`}>
      <p className={styles.heading}>20+ exams supported</p>
      <span className={styles.rule} aria-hidden="true" />

      <ul className={styles.logos}>
        {TICKER_LOGOS.map((logo) => (
          <li key={logo} className={styles.logo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="" width={44} height={42} />
          </li>
        ))}
      </ul>

      <Link className="btn btn-ghost" href="/exams">
        See all exams
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </Link>
    </div>
  );
}
