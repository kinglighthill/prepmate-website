import { STORES } from "../data";
import styles from "./StoreGrid.module.css";

export default function StoreGrid({
  mode = "responsive",
}: {
  mode?: "responsive" | "desktop";
}) {
  return (
    <div className={`${styles.stores} ${mode === "desktop" ? styles.desktopMode : ""}`}>
      {STORES.map((store, i) => (
        <a
          key={i}
          className={styles.store}
          href={store.href}
          target="_blank"
          rel="noopener"
        >
          <div className={styles.storeIcon}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={store.icon} alt="" />
          </div>
          <div className={styles.storeText}>
            <span className={styles.storeSmall}>{store.small}</span>
            <span className={styles.storeBig}>{store.big}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
