import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Instrument_Sans, Urbanist } from "next/font/google";
import { GoogleTagManager } from '@next/third-parties/google';
import { IMG } from "./data";
import JsonLd from "./components/JsonLd";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  organizationJsonLd,
  websiteJsonLd,
} from "./seo";
import "./globals.css";

// Self-hosted at build time, so no render-blocking request to Google Fonts.
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
// Only used in secondary UI, so skip the preload to keep bandwidth for the hero.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
  preload: false,
});
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", variable: "--font-urbanist" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Prepmate - JAMB CBT, WAEC Past Questions and Exam Prep App",
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  creator: "Veracone Technologies Ltd.",
  publisher: "Veracone Technologies Ltd.",
  category: "education",
  keywords: DEFAULT_KEYWORDS,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  verification: {
    google: "9yr2m1Ps1oifLyys7eybqeuJ7HFKh9iucIKehOmmxAM",
  },
  icons: {
    icon: IMG.favicon,
    apple: IMG.favicon,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_NG",
    url: absoluteUrl("/"),
    title: "Prepmate - JAMB CBT, WAEC Past Questions and Exam Prep App",
    description: DEFAULT_DESCRIPTION,
    // OG image supplied by the app/opengraph-image.tsx file convention.
  },
  twitter: {
    card: "summary_large_image",
    title: "Prepmate - JAMB CBT, WAEC Past Questions and Exam Prep App",
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-NG"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${instrumentSans.variable} ${urbanist.variable}`}
    >
      <head>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1706161587031503&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body>
        <GoogleTagManager gtmId="GTM-NF24M56G" />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {children}

        {/* Analytics load once the page is idle so they don't compete with content. */}
        <Script id="gtag-init" strategy="lazyOnload">
          {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-WTTDPT9NLT');

function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
      'send_to': 'AW-16867886492/y1qeCO-m_6EaEJyLnus-',
      'value': 1.0,
      'currency': 'USD',
      'event_callback': callback
  });
  return false;
}
`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WTTDPT9NLT"
          strategy="lazyOnload"
        />
        <Script id="fb-pixel" strategy="lazyOnload">
          {`
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1706161587031503');
fbq('track', 'PageView');
`}
        </Script>
      </body>
    </html>
  );
}
