import { DOWNLOAD_LINKS, IMG } from "../data";
import InstallerLink from "./InstallerLink";
import styles from "./WindowsDownload.module.css";

/**
 * Windows download block: the official Microsoft Store badge as the main
 * action, with the direct .exe installer as a quiet fallback for PCs that
 * can't use the Store.
 */
export default function WindowsDownload() {
  return (
    <div className={styles.block}>
      <a
        className={styles.badge}
        href={DOWNLOAD_LINKS.windows}
        target="_blank"
        rel="noopener"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.badgeMicrosoft} alt="Get it from Microsoft" width={161} height={44} />
      </a>

      <p className={styles.fallback}>
        Can&apos;t use the Microsoft Store?{" "}
        <InstallerLink placement="windows_block">Download the installer (.exe)</InstallerLink>
      </p>
      <p className={styles.note}>
        Already installed from the Microsoft Store? You don&apos;t need this.
      </p>
    </div>
  );
}
