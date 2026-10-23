import { IMG } from "../data";
import styles from "./PhoneCard.module.css";

/** A framed phone screenshot on a tinted panel, optionally headed by a step and title. */
export default function PhoneCard({
  eyebrow,
  title,
  screen,
  alt = "App screen",
  size = "md",
}: {
  eyebrow?: string;
  title?: string;
  screen: string;
  alt?: string;
  size?: "md" | "lg";
}) {
  return (
    <div className={`${styles.card} ${size === "lg" ? styles.lg : ""}`}>
      {title && (
        <div className={styles.textBox}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h3 className="h3">{title}</h3>
        </div>
      )}

      <div className={styles.phoneArea}>
        <div className={styles.phone}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" className={styles.frame} src={IMG.phoneFrame} alt="" />
          <div className={styles.uiImage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={screen} alt={alt} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" className={styles.camera} src={IMG.phoneCamera} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
