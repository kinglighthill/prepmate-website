import { TESTIMONIALS_ROW1, TESTIMONIALS_ROW2 } from "../data";
import DownloadButton from "./DownloadButton";
import SectionHeader from "./SectionHeader";
import styles from "./Testimonials.module.css";

type Review = { initials: string; name: string; text: string };

function Stars() {
  return (
    <svg className={styles.stars} viewBox="0 0 104 18" role="img" aria-label="5 out of 5 stars">
      {[0, 21, 42, 63, 84].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          d="M9 0l2.6 5.7 6.2.6-4.7 4.1 1.4 6.1L9 13.3 3.5 16.5l1.4-6.1L.2 6.3l6.2-.6z"
        />
      ))}
    </svg>
  );
}

function Card({ review }: { review: Review }) {
  return (
    <figure className={`card ${styles.card}`}>
      <Stars />
      <blockquote className={styles.text}>{review.text}</blockquote>
      <figcaption className={styles.author}>
        <span className="avatar" aria-hidden="true">{review.initials}</span>
        <span className={styles.name}>{review.name}</span>
      </figcaption>
    </figure>
  );
}

/**
 * One auto-scrolling row. The list is rendered twice and the track slides by
 * exactly one copy, so the loop is seamless; the second copy is hidden from
 * assistive tech so each review is announced once.
 */
function Row({ reviews, reverse = false }: { reviews: Review[]; reverse?: boolean }) {
  return (
    <div className={styles.marquee}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.group} aria-hidden={copy === 1 ? true : undefined}>
            {reviews.map((review) => (
              <li key={review.name}>
                <Card review={review} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <SectionHeader
        tag="Testimonials"
        title="User reviews and feedback"
        subtitle="See how Prepmate has transformed users' performance and experience."
      />

      <div className={styles.rows}>
        <Row reviews={TESTIMONIALS_ROW1} />
        <Row reviews={TESTIMONIALS_ROW2} reverse />
      </div>

      <DownloadButton />
    </section>
  );
}
