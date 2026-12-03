import { FEATURES, IMG } from "../data";
import DownloadButton from "./DownloadButton";
import PhoneCard from "./PhoneCard";
import SectionHeader from "./SectionHeader";
import { FEATURE_ICONS } from "./Features";
import features from "./Features.module.css";
import styles from "./FeaturesOverview.module.css";

// The three Proof numbers, shown as a compact row above the feature list.
const STATS = [
  { value: "20+", label: "Exams" },
  { value: "4", label: "Platforms" },
  { value: "Offline", label: "Study anywhere" },
];

/** Proof + Features merged into one section (home v2). */
export default function FeaturesOverview() {
  return (
    <section id="feature" className={features.section}>
      <div className={features.copy}>
        <SectionHeader tag="Features" title="Everything you need to pass, in one app" align="start" />

        <ul className={styles.stats}>
          {STATS.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <ul className={features.list}>
          {FEATURES.map((feature, i) => (
            <li key={feature} className={features.item}>
              <span className="icon-tile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {FEATURE_ICONS[i]}
                </svg>
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <DownloadButton />
      </div>

      <div className={features.visual}>
        <PhoneCard screen={IMG.featurePhone} alt="Prepmate subjects screen" size="lg" />
      </div>
    </section>
  );
}
