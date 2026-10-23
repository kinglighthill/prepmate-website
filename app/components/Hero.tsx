import Image from "next/image";
import { DOWNLOAD_LINKS, IMG } from "../data";
import DownloadButton from "./DownloadButton";
import styles from "./Hero.module.css";

const EXAM_BADGES = [
  { src: IMG.jamb, alt: "JAMB" },
  { src: IMG.waec, alt: "WAEC" },
  { src: IMG.neco, alt: "NECO" },
];

const PLATFORMS = [
  { icon: IMG.platformAndroid, label: "Android", href: DOWNLOAD_LINKS.googlePlay },
  { icon: IMG.platformApple, label: "iOS", href: DOWNLOAD_LINKS.appStore },
  { icon: IMG.platformWindows, label: "Windows", href: DOWNLOAD_LINKS.windows },
  { icon: IMG.platformMac, label: "macOS", href: DOWNLOAD_LINKS.mac },
];

export default function Hero() {
  return (
    <section id="hero" className={`page-hero ${styles.hero}`}>
      <div className={styles.content}>
        <ul className={styles.badges} aria-label="Supported exams include">
          {EXAM_BADGES.map((badge) => (
            <li key={badge.alt} className={styles.badge}>
              <Image src={badge.src} alt={badge.alt} width={30} height={30} sizes="30px" />
            </li>
          ))}
        </ul>

        <h1 className="h1">Powerful eLearning &amp; CBT Practice Software</h1>
        <p className={`body-lg ${styles.lead}`}>
          Join thousands of people using Prepmate for learning and exam preparation.
        </p>

        <div className={styles.actions}>
          <DownloadButton size="lg" />

          <div className={styles.platforms}>
            <span>Available on</span>
            <ul className={styles.platformIcons}>
              {PLATFORMS.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noopener" aria-label={`Download for ${p.label}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.icon} alt="" width={22} height={22} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.imageContainer}>
        {/* LCP element - load eagerly with high priority */}
        <Image
          className={styles.heroImage}
          src={IMG.heroImage}
          alt="Prepmate app dashboard on laptop and phone"
          width={1610}
          height={1104}
          priority
          sizes="(max-width: 809px) 92vw, 940px"
        />
      </div>
    </section>
  );
}
