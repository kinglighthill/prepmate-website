"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { HOME_VARIANT_COOKIE, isHomeVariant } from "../lib/homeExperiment";

/*
 * Home page analytics for the A/B test (see app/lib/homeExperiment.ts).
 * Events go through the site's gtag, so they reach every GA4 property the
 * layout configures. Each carries `home_variant` (v1, v2, or "untested"
 * when the test is off or the visitor is unassigned).
 *
 *   home_view       once per home page view
 *   home_scroll     at 25, 50, 75 and 90% of the page  (percent_scrolled)
 *   home_cta_click  partner, schools and classes links, and app downloads
 *                   (link_type, link_url, link_text, link_location: nav | page | footer)
 *
 * Register home_variant, percent_scrolled, link_type and link_location as
 * custom dimensions in GA4 to use them in reports.
 */

type AnalyticsWindow = Window & {
  dataLayer?: object[];
  gtag?: (...args: unknown[]) => void;
};

const SCROLL_MARKS = [25, 50, 75, 90];

// Internal pages for the other audiences, by path.
const PAGE_LINKS: Record<string, string> = {
  "/partner": "partner",
  "/cbt-for-schools": "schools",
  "/online-tutorial": "classes",
};

// App downloads: store hosts and the direct Windows installer.
const DOWNLOAD_HOSTS = ["play.google.com", "apps.apple.com", "apps.microsoft.com"];

function readVariant(): string {
  const match = document.cookie.match(new RegExp(`(?:^|; )${HOME_VARIANT_COOKIE}=([^;]*)`));
  return isHomeVariant(match?.[1]) ? match[1] : "untested";
}

function linkType(url: URL): string | null {
  if (url.origin === window.location.origin) {
    return PAGE_LINKS[url.pathname.replace(/\/$/, "")] ?? null;
  }
  if (DOWNLOAD_HOSTS.includes(url.hostname) || url.pathname.endsWith(".exe")) {
    return "download";
  }
  return null;
}

function linkLocation(el: Element): "nav" | "page" | "footer" {
  // Footer first: its link columns are a <nav> too.
  if (el.closest("footer")) return "footer";
  if (el.closest("nav, header")) return "nav";
  return "page";
}

export default function HomeAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    const w = window as AnalyticsWindow;
    const variant = readVariant();

    // gtag is defined by the lazily loaded analytics script in the layout,
    // so queue events until it exists.
    const queue: Array<[string, Record<string, unknown>]> = [];
    let ready = false;
    const send = (name: string, params: Record<string, unknown>) => {
      const payload = { ...params, home_variant: variant };
      if (ready && w.gtag) w.gtag("event", name, payload);
      else queue.push([name, payload]);
    };
    let tries = 0;
    const poll = window.setInterval(() => {
      tries += 1;
      if (w.gtag) {
        ready = true;
        w.gtag("set", "user_properties", { home_variant: variant });
        for (const [name, payload] of queue.splice(0)) w.gtag("event", name, payload);
        window.clearInterval(poll);
      } else if (tries >= 60) {
        window.clearInterval(poll);
      }
    }, 500);

    // For Google Tag Manager, should a tag there ever need the variant.
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: "home_variant", home_variant: variant });

    send("home_view", {});

    // Scroll depth: each mark once per page view.
    const reached = new Set<number>();
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - window.innerHeight;
        const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 100;
        for (const mark of SCROLL_MARKS) {
          if (percent >= mark && !reached.has(mark)) {
            reached.add(mark);
            send("home_scroll", { percent_scrolled: mark });
          }
        }
      });
    };

    // Clicks: captured at the document so every section is covered.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!anchor) return;
      let url: URL;
      try {
        url = new URL((anchor as HTMLAnchorElement).href, window.location.href);
      } catch {
        return;
      }
      const type = linkType(url);
      if (!type) return;
      send("home_cta_click", {
        link_type: type,
        link_url: url.href,
        link_text: (anchor.textContent || "").trim().slice(0, 100),
        link_location: linkLocation(anchor),
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      window.clearInterval(poll);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
