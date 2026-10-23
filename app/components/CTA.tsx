import { IMG, STORES } from "../data";
import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section id="cta" className={`panel-brand ${styles.panel}`} aria-labelledby="cta-title">
      <h2 id="cta-title" className={`h2 ${styles.title}`}>
        Download Prepmate and start learning today
      </h2>

      <div className={styles.stores}>
        {STORES.map((store) => (
          <a key={store.big} className={styles.store} href={store.href} target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={store.icon} alt="" width={26} height={26} />
            <span className={styles.storeText}>
              <span className={styles.storeSmall}>{store.small}</span>
              <span className={styles.storeBig}>{store.big}</span>
            </span>
          </a>
        ))}
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" decoding="async" className={styles.hero} src={IMG.heroImage} alt="" width={1610} height={1104} />
    </section>
  );
}
