"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IMG } from "../data";
import DownloadButton from "./DownloadButton";
import styles from "./Navbar.module.css";

// `mobileOnly` links sit in the hamburger menu only, to keep the desktop bar
// short (the download button and the homepage/footer cover them there).
const LINKS = [
  { href: "/exams", label: "Exams" },
  { href: "/jamb-cbt-practice", label: "UTME 2027" },
  { href: "/jamb-cbt-practice-software-download", label: "Download for PC", mobileOnly: true },
  { href: "/online-tutorial", label: "Online Classes", mobileOnly: true },
  { href: "/cbt-for-schools", label: "CBT for Schools" },
  { href: "/partner", label: "Become a Partner" },
];

const DESKTOP_LINKS = LINKS.filter((l) => !l.mobileOnly);

/** `minimal` (used on /signup) shows only the logo. */
export default function Navbar({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.nav} aria-label="Main">
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label="Prepmate home">
          <Image
            src={IMG.logo}
            alt="Prepmate"
            width={960}
            height={173}
            priority
            sizes="150px"
            style={{ width: "100%", height: "auto" }}
          />
        </Link>

        {!minimal && (
          <>
            <div className={styles.links}>
              {DESKTOP_LINKS.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>

            <DownloadButton variant="nav" className={styles.cta} />

            {/* Mobile hamburger */}
            <button
              className={styles.burger}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`${styles.line} ${open ? styles.line1 : ""}`} />
              <span className={`${styles.line} ${open ? styles.line2 : ""}`} />
              <span className={`${styles.line} ${open ? styles.line3 : ""}`} />
            </button>
          </>
        )}
      </div>

      {/* Mobile dropdown */}
      {!minimal && (
        <div
          id="mobile-menu"
          className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ""}`}
          inert={!open}
        >
          <div className={styles.mobileInner}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <DownloadButton className={styles.mobileDownload} label="Download" />
          </div>
        </div>
      )}
    </nav>
  );
}
