import { IMG } from "../../data";
import { PARTNER_APP_LINKS } from "../content";
import styles from "../partner.module.css";

const STORE_BUTTONS = [
  { key: "googlePlay", icon: IMG.storeGooglePlay, small: "Get it on", big: "Google Play" },
  { key: "appStore", icon: IMG.storeAppStore, small: "Download on the", big: "App Store" },
] as const;

/** Prepmate Partner app store buttons (same look as on /partner). */
export default function PartnerAppButtons({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className={`${styles.storeButtons} ${tone === "dark" ? styles.onBrand : ""}`}>
      {STORE_BUTTONS.map((store) => (
        <a
          key={store.key}
          className={styles.store}
          href={PARTNER_APP_LINKS[store.key]}
          target="_blank"
          rel="noopener"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={store.icon} alt="" width={26} height={26} />
          <span className={styles.storeText}>
            <span className={styles.storeSmall}>{store.small}</span>
            <span className={styles.storeBig}>{store.big}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
