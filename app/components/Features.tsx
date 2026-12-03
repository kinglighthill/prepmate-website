import { FEATURES, IMG } from "../data";
import DownloadButton from "./DownloadButton";
import PhoneCard from "./PhoneCard";
import SectionHeader from "./SectionHeader";
import styles from "./Features.module.css";

// Stroke icons, one per FEATURES entry (same order).
export const FEATURE_ICONS = [
  <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8" /><path d="M12 16v4" /></>,
  <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  <><path d="M4 6h16" /><path d="M4 12h10" /><path d="M4 18h6" /><circle cx="18" cy="16" r="3" /></>,
  <><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" /><path d="M19 15l.8 1.9 1.9.8-1.9.8L19 20.4l-.8-1.9-1.9-.8 1.9-.8z" /></>,
  <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  <><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  <><path d="M2 8.8a15 15 0 0 1 20 0" /><path d="M5 12.5a10 10 0 0 1 14 0" /><path d="M8.5 16a5 5 0 0 1 7 0" /><path d="M3 3l18 18" /></>,
  <><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 4v5h-5" /></>,
];

export default function Features() {
  return (
    <section id="feature" className={styles.section}>
      <div className={styles.copy}>
        <SectionHeader tag="Features" title="Interesting app features" align="start" />

        <ul className={styles.list}>
          {FEATURES.map((feature, i) => (
            <li key={feature} className={styles.item}>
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

      <div className={styles.visual}>
        <PhoneCard screen={IMG.featurePhone} alt="Prepmate subjects screen" size="lg" />
      </div>
    </section>
  );
}
