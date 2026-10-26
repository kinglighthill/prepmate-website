import Link from "next/link";
import { PPD_MAX } from "../partner/content";
import styles from "./PartnerPromo.module.css";

const POINTS = [
  `Earn up to ${PPD_MAX}% profit on every PIN you sell`,
  "Earn extra from students and partners you refer",
  "Free Partner app, with payments secured by Paystack",
];

/** Homepage teaser for the partner program, linking to /partner. */
export default function PartnerPromo() {
  return (
    <section className={styles.section} aria-labelledby="partner-promo-title">
      <div className={styles.copy}>
        <span className="tag">Partner program</span>
        <h2 id="partner-promo-title" className={`h2 ${styles.title}`}>
          Earn money selling Prepmate activation PINs
        </h2>
        <p className="body-md">
          Become a Prepmate Partner. Buy activation PINs at a discount in the Partner app, sell
          them to students at the normal price, and keep the profit.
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
          <Link className="btn btn-primary btn-lg" href="/partner">
            Become a partner
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
