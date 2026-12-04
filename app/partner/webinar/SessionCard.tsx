import Link from "next/link";
import {
  dateTile,
  formatDuration,
  spotsLabel,
  webinarPath,
  type SessionOption,
} from "./content";
import styles from "./webinar.module.css";

/** One upcoming session in the list; the whole card links to its page. */
export default function SessionCard({ session: s }: { session: SessionOption }) {
  const [day, month] = dateTile(s.startsAt);
  const spots = spotsLabel(s.spotsLeft);

  return (
    <Link href={webinarPath(s.id)} className={`card ${styles.sessionCard}`}>
      <div className={styles.sessionCardTop}>
        <span className={styles.dateTile} aria-hidden="true">
          <span className={styles.dateTileDay}>{day}</span>
          <span className={styles.dateTileMonth}>{month}</span>
        </span>
        {spots && (
          <span className={`${styles.spots} ${s.full ? styles.spotsFull : ""}`}>{spots}</span>
        )}
      </div>

      <h3 className={styles.sessionName}>{s.title}</h3>
      <p className={styles.sessionDate}>
        <time dateTime={s.startsAt}>{s.dateLabel}</time>
      </p>
      <p className={styles.sessionMeta}>
        {formatDuration(s.durationMinutes)}
        {s.host ? ` · Hosted by ${s.host}` : ""}
      </p>
      {s.description && <p className={`${styles.sessionDesc} ${styles.clamp}`}>{s.description}</p>}

      <span className={styles.sessionCta}>
        {s.full ? "View details" : "View details & register"}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
