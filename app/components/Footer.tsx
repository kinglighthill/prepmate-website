import Image from "next/image";
import Link from "next/link";
import { IMG, STORES } from "../data";
import styles from "./Footer.module.css";

const LINK_GROUPS = [
  {
    title: "Exams",
    links: [
      { href: "/exams", label: "All exams" },
      { href: "/jamb-cbt-practice", label: "UTME 2027" },
      { href: "/wassce-past-questions-answers", label: "WASSCE" },
      { href: "/exams#post-utme", label: "Post UTME" },
    ],
  },
  {
    title: "Study",
    links: [
      { href: "/online-tutorial", label: "Online Classes" },
      { href: "/wounds-to-wings", label: "Wounds to Wings" },
      { href: "/lekki-headmaster", label: "Lekki Headmaster" },
    ],
  },
  {
    title: "Prepmate",
    links: [
      { href: "/cbt-for-schools", label: "CBT for Schools" },
      { href: "/partner", label: "Become a partner" },
      { href: "/jamb-cbt-practice-software-download", label: "Download for PC" },
    ],
  },
];

/** `minimal` (used on /signup) keeps only the copyright and legal links. */
export default function Footer({ minimal = false }: { minimal?: boolean }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {!minimal && (
          <div className={styles.top}>
            <div className={styles.brand}>
              <Link href="/" className={styles.logo} aria-label="Prepmate home">
                <Image src={IMG.logo} alt="Prepmate" width={960} height={173} sizes="144px" />
              </Link>
              <p className="text-sm">JAMB CBT, WAEC past questions and exam preparation on every device.</p>
              <ul className={styles.contact}>
                <li>
                  <a href="mailto:info@veracone.com">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    info@veracone.com
                  </a>
                </li>
                <li>
                  <a href="tel:+2348107993604">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                    +234 810 799 3604
                  </a>
                </li>
              </ul>
            </div>

            <nav className={styles.groups} aria-label="Footer">
              {LINK_GROUPS.map((group) => (
                <div key={group.title} className={styles.group}>
                  <h2 className={styles.groupTitle}>{group.title}</h2>
                  <ul>
                    {group.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className={styles.group}>
                <h2 className={styles.groupTitle}>Download</h2>
                <ul>
                  {STORES.map((store) => (
                    <li key={store.big}>
                      <a href={store.href} target="_blank" rel="noopener">
                        {store.big}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>
        )}

        <div className={minimal ? styles.bottomMinimal : styles.bottom}>
          <p>© {new Date().getFullYear()} Veracone Technologies Ltd. All rights reserved.</p>
          <div className={styles.legal}>
            <Link href="/terms-of-use">Terms of Use</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
