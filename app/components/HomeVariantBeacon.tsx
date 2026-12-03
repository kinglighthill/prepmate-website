"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { HOME_VARIANT_COOKIE, isHomeVariant } from "../lib/homeExperiment";

// gtag and dataLayer are created by the analytics scripts in the layout.
type AnalyticsWindow = Window & {
  dataLayer?: object[];
  gtag?: (...args: unknown[]) => void;
};

function readVariant() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${HOME_VARIANT_COOKIE}=([^;]*)`));
  const value = match?.[1];
  return isHomeVariant(value) ? value : null;
}

/**
 * Labels home page visits with their A/B variant (set by proxy.ts):
 * a `home_variant` dataLayer event for Google Tag Manager, and a GA4
 * `home_view` event plus `home_variant` user property once gtag has loaded.
 */
export default function HomeVariantBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    const variant = readVariant();
    if (!variant) return;

    const w = window as AnalyticsWindow;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: "home_variant", home_variant: variant });

    // gtag is defined by the lazy analytics script in the layout; wait for it.
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (w.gtag) {
        w.gtag("set", "user_properties", { home_variant: variant });
        w.gtag("event", "home_view", { home_variant: variant });
        window.clearInterval(timer);
      } else if (tries >= 40) {
        window.clearInterval(timer);
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [pathname]);

  return null;
}
