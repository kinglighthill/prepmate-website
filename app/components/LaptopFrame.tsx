import type { ReactNode } from "react";
import styles from "./LaptopFrame.module.css";

/**
 * A laptop drawn in CSS: graphite bezel with webcam inside a silver rim, a
 * glass glare over the screen, and a flat silver base with a thumb notch.
 * Everything is positioned in % of the box, so set only its width (via
 * `className`); the 16:10 screen holds `children` (usually one image that
 * fills it).
 */
export default function LaptopFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${styles.laptop} ${className}`}>
      <div className={styles.lid} aria-hidden="true">
        <span className={styles.camera} />
      </div>
      <div className={styles.screen}>{children}</div>
      <div className={styles.base} aria-hidden="true">
        <span className={styles.notch} />
      </div>
    </div>
  );
}
