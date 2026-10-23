import styles from "./Proof.module.css";

const CARDS = [
  { value: "20+", label: "Exams", text: "All exams in one app: UTME, WASSCE and more." },
  { value: "4", label: "Platforms", text: "Works on Android, iOS, Windows and macOS." },
  { value: null, label: "Offline", text: "Content can be saved for offline use." },
];

export default function Proof() {
  return (
    <section className={styles.section} aria-labelledby="proof-title">
      <h2 id="proof-title" className="h2">
        Quality content with superior technology
      </h2>

      <div className={styles.cards}>
        {CARDS.map((card) => (
          <div key={card.label} className={`card card-muted ${styles.card}`}>
            {card.value ? (
              <span className={styles.value}>{card.value}</span>
            ) : (
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 8.8a15 15 0 0 1 20 0" />
                <path d="M5 12.5a10 10 0 0 1 14 0" />
                <path d="M8.5 16a5 5 0 0 1 7 0" />
                <path d="M3 3l18 18" />
              </svg>
            )}
            <span className={styles.label}>{card.label}</span>
            <p className="body-md">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
