import { DOWNLOAD_LINKS, IMG, STORES } from "../data";
import styles from "./StoreGrid.module.css";

const PLATFORMS = [
  { icon: IMG.platformAndroid, label: "Android", href: DOWNLOAD_LINKS.googlePlay },
  { icon: IMG.platformApple, label: "iOS", href: DOWNLOAD_LINKS.appStore },
  { icon: IMG.platformWindows, label: "Windows", href: DOWNLOAD_LINKS.windows },
  { icon: IMG.platformMac, label: "macOS", href: DOWNLOAD_LINKS.mac },
];

/** "Available on" row of platform icons, each linking to its download. */
export function PlatformLinks({ label = "Available on" }: { label?: string }) {
  return (
    <div className={styles.platforms}>
      <span>{label}</span>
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
  );
}

export default function StoreGrid({
  mode = "responsive",
}: {
  mode?: "responsive" | "desktop";
}) {
  return (
    <div className={`${styles.stores} ${mode === "desktop" ? styles.desktopMode : ""}`}>
      {STORES.map((store) => (
        <a
          key={store.big}
          className={styles.store}
          href={store.href}
          target="_blank"
          rel="noopener"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.storeIcon} src={store.icon} alt="" width={26} height={26} />
          <span className={styles.storeText}>
            <span className={styles.storeSmall}>{store.small}</span>
            <span className={styles.storeBig}>{store.big}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
