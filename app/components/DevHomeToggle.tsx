"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./DevHomeToggle.module.css";

/** Dev-only switch between the current home page and the v2 preview. */
export default function DevHomeToggle() {
  const pathname = usePathname();
  if (pathname !== "/" && pathname !== "/home-v2") return null;

  return (
    <div className={styles.toggle} role="group" aria-label="Home page version (dev only)">
      <span className={styles.label}>Home</span>
      <Link href="/" className={pathname === "/" ? styles.active : undefined}>
        Current
      </Link>
      <Link href="/home-v2" className={pathname === "/home-v2" ? styles.active : undefined}>
        V2
      </Link>
    </div>
  );
}
