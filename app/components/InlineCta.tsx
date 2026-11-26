import HeroDownload from "./HeroDownload";
import styles from "./InlineCta.module.css";

/** Compact download prompt placed between sections of long landing pages. */
export default function InlineCta({ title, text }: { title: string; text: string }) {
  return (
    <aside className={`card card-tint ${styles.cta}`} aria-label={title}>
      <p className={styles.title}>{title}</p>
      <p className={styles.text}>{text}</p>
      <HeroDownload placement="inline_cta" />
    </aside>
  );
}
