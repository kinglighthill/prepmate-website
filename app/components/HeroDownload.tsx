import DownloadButton from "./DownloadButton";
import OtherPlatforms from "./OtherPlatforms";
import styles from "./HeroDownload.module.css";

/** Hero CTA pair: the OS-aware download button plus an "Other platforms" menu. */
export default function HeroDownload({ withAppName = false }: { withAppName?: boolean }) {
  return (
    <div className={styles.row}>
      <DownloadButton size="lg" withAppName={withAppName} />
      <OtherPlatforms />
    </div>
  );
}
