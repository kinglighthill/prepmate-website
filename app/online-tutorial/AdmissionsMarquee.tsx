import styles from "./gpt.module.css";

type Admission = { name: string; course: string; school: string };
type AdmissionYear = { year: number; items: readonly Admission[] };
type Item = Admission & { year: number };

// Same speed as the homepage testimonials (~48px/s), whatever the row length.
const CARD_WIDTH = 280;
const PX_PER_SECOND = 48;

/**
 * One auto-scrolling row, built like the homepage testimonials: the list is
 * rendered twice and the track slides by exactly one copy, so the loop is
 * seamless; the second copy is hidden from assistive tech.
 */
function Row({ items, reverse = false }: { items: Item[]; reverse?: boolean }) {
  const duration = `${Math.round((items.length * CARD_WIDTH) / PX_PER_SECOND)}s`;
  return (
    <div className={styles.marquee}>
      <div
        className={`${styles.track} ${reverse ? styles.trackReverse : ""}`}
        style={{ animationDuration: duration }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.marqueeGroup} aria-hidden={copy === 1 ? true : undefined}>
            {items.map((a) => (
              <li key={`${a.year}-${a.name}-${a.course}`}>
                <div className={styles.admCard}>
                  <span className={styles.admCardSchool}>{a.school}</span>
                  <span className={styles.admCardCourse}>{a.course}</span>
                  <span className={styles.admCardMeta}>
                    {a.name}
                    <span className={styles.admCardYear}>{a.year}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Admissions as two scrolling rows: newest year on top, earlier years below. */
export default function AdmissionsMarquee({ years }: { years: readonly AdmissionYear[] }) {
  const flat = (ys: readonly AdmissionYear[]) =>
    ys.flatMap((y) => y.items.map((a) => ({ ...a, year: y.year })));
  const [latest, ...earlier] = years;
  const top = flat([latest]);
  const bottom = flat(earlier);

  return (
    <div className={styles.marqueeRows}>
      <Row items={top} />
      {bottom.length > 0 && <Row items={bottom} reverse />}
    </div>
  );
}
