import DownloadButton from "./DownloadButton";
import OtherPlatforms from "./OtherPlatforms";
import WindowsInstallerLink from "./WindowsInstallerLink";
import styles from "./HeroDownload.module.css";

/**
 * Hero CTA pair: the OS-aware download button plus an "Other platforms" menu,
 * with the .exe fallback on its own line underneath for Windows visitors.
 */
export default function HeroDownload({
  withAppName = false,
  placement = "hero",
}: {
  withAppName?: boolean;
  placement?: "hero" | "inline_cta";
}) {
  return (
    <div className={styles.row}>
      <DownloadButton size="lg" withAppName={withAppName} />
      <OtherPlatforms />
      <WindowsInstallerLink placement={placement} />
    </div>
  );
}
