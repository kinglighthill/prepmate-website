import StoreGrid from "./StoreGrid";
import { IMG } from "../data";
import styles from "../jamb-cbt-practice-download/download.module.css";

export default function FeaturesSection({
  features,
  heading = "Features",
  portraitSrc = IMG.lekkiStudent,
  portraitAlt = "Student using Prepmate",
}: {
  features: string[];
  heading?: string;
  portraitSrc?: string;
  portraitAlt?: string;
}) {
  return (
    <section className={styles.features}>
      <div className={styles.featuresLeft}>
        <h2 className={`h2 ${styles.featuresTitle}`}>{heading}</h2>
        <ul className={styles.featureList}>
          {features.map((feature) => (
            <li key={feature} className={styles.featureItem}>
              <span className="icon-tile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <StoreGrid />
      </div>

      <div className={styles.portrait}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async" src={portraitSrc} alt={portraitAlt} />
      </div>
    </section>
  );
}
