import type { Webinar } from "../../lib/crm";
import { SHARE_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from "../../seo";
import { webinarPath } from "./content";

export const WEBINAR_DESCRIPTION =
  "Join a free live Prepmate Partner webinar. Learn to set up the partner app, fund your wallet and earn selling activation PINs for UTME, WASSCE, NECO, BECE and Post UTME, with live Q&A.";

/** schema.org Event for one session, pointing at its own page. */
export function eventJsonLd(w: Webinar) {
  const start = new Date(w.starts_at);
  const end = new Date(start.getTime() + w.duration_minutes * 60_000);
  const full = w.spots_left !== null && w.spots_left <= 0;
  const url = absoluteUrl(webinarPath(w.id));
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: w.title,
    description: w.description || WEBINAR_DESCRIPTION,
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url },
    image: [absoluteUrl(SHARE_IMAGE)],
    isAccessibleForFree: true,
    inLanguage: "en-NG",
    organizer: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    ...(w.host && { performer: { "@type": "Person", name: w.host } }),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NGN",
      url,
      availability: full ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    },
  };
}
