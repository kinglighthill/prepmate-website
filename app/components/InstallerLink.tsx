"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import { DOWNLOAD_LINKS } from "../data";

export type InstallerPlacement = "hero" | "inline_cta" | "windows_block" | "install_steps";

/**
 * Link to the Windows .exe installer that reports each click to GTM as a
 * `windows_installer_click` event, so clicks can be told apart by placement.
 * It goes through /download/windows, which also counts the download.
 */
export default function InstallerLink({
  placement,
  children,
}: {
  placement: InstallerPlacement;
  children: React.ReactNode;
}) {
  return (
    <a
      // Counted in Firestore by app/download/windows/route.ts, which redirects to the .exe
      href={`/download/windows?from=${placement}`}
      onClick={() =>
        sendGTMEvent({
          event: "windows_installer_click",
          placement,
          link_url: DOWNLOAD_LINKS.windowsInstaller,
        })
      }
    >
      {children}
    </a>
  );
}
