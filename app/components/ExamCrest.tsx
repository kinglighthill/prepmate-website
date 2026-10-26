import Image from "next/image";
import styles from "./ExamCrest.module.css";

/** An exam's crest image, or a monogram of its abbreviation when we have none. */
export default function ExamCrest({
  abbr,
  logo,
  size = 56,
}: {
  abbr: string;
  logo?: string;
  size?: number;
}) {
  if (logo) {
    return (
      <Image
        className={styles.logo}
        src={logo}
        alt={`${abbr} crest`}
        width={size}
        height={size}
        sizes={`${size}px`}
      />
    );
  }
  return (
    <span
      className={styles.monogram}
      style={{ width: size, height: size, fontSize: Math.round(size / (abbr.length > 5 ? 4.4 : 3.2)) }}
      aria-hidden="true"
    >
      {abbr}
    </span>
  );
}
