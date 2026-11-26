"use client";

import { OS_DOWNLOAD } from "../data";
import { useOS } from "../hooks/useOS";
import OSIcon from "./OSIcon";
import styles from "./DownloadButton.module.css";

/**
 * The single, OS-aware download CTA used across the whole site.
 * Detects the visitor's OS and shows the matching label, icon and link.
 *
 * variant:
 *  - "primary" (default): purple pill button (page bodies)
 *  - "nav": compact pill for the navbar
 * size "lg" is the larger hero button with a soft brand shadow.
 * withAppName reads "Download Prepmate for <OS>" instead of "Download for <OS>".
 */
export default function DownloadButton({
  variant = "primary",
  size = "md",
  className = "",
  label: labelOverride,
  withAppName = false,
}: {
  variant?: "primary" | "nav";
  size?: "md" | "lg";
  className?: string;
  label?: string;
  withAppName?: boolean;
}) {
  const os = useOS();
  const { label: osLabel, href } = OS_DOWNLOAD[os];
  const label = withAppName
    ? osLabel.replace("Download for", "Download Prepmate for")
    : osLabel;

  return (
    <a
      className={`${styles.btn} ${variant === "nav" ? styles.nav : ""} ${size === "lg" ? styles.lg : ""} ${className}`}
      href={href}
      target="_blank"
      rel="noopener"
    >
      <OSIcon os={os} size={variant === "nav" ? 16 : 18} />
      {labelOverride ?? label}
    </a>
  );
}
