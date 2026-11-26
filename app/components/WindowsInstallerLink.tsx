"use client";

import InstallerLink, { type InstallerPlacement } from "./InstallerLink";
import { useOS } from "../hooks/useOS";
import styles from "./HeroDownload.module.css";

/** Fallback .exe link shown under the download button to Windows visitors only. */
export default function WindowsInstallerLink({
  placement,
}: {
  placement: InstallerPlacement;
}) {
  const os = useOS();
  if (os !== "windows") return null;

  return (
    <p className={styles.installer}>
      Can&apos;t use the Microsoft Store?{" "}
      <InstallerLink placement={placement}>Get the .exe installer</InstallerLink>
    </p>
  );
}
