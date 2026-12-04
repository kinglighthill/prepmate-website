import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import SectionHeader from "../components/SectionHeader";
import { IMG } from "../data";
import { breadcrumbJsonLd, faqJsonLd, makeMetadata, webPageJsonLd } from "../seo";
import EarningsCalculator from "./EarningsCalculator";
import {
  EXAMS,
  FAQS,
  FEATURES,
  PARTNER_APP_LINKS,
  REWARD_LEVELS,
  SCREENSHOTS,
  STEPS,
  TIPS,
  VIDEOS,
} from "./content";
import styles from "./partner.module.css";

const description =
  "Join the Prepmate Partner program and earn up to 50% profit reselling activation PINs for UTME, WASSCE, NECO, BECE and Post UTME. Free partner app on Android and iOS.";

export const metadata: Metadata = makeMetadata({
  title: "Prepmate Partner Program: Earn Selling Activation PINs",
  description,
  path: "/partner",
  keywords: [
    "Prepmate partner",
    "sell JAMB activation pin",
    "resell exam activation pins",
    "earn money selling pins Nigeria",
    "Prepmate partner app",
  ],
});

const STORE_BUTTONS = [
  { key: "googlePlay", icon: IMG.storeGooglePlay, small: "Get it on", big: "Google Play" },
  { key: "appStore", icon: IMG.storeAppStore, small: "Download on the", big: "App Store" },
] as const;

/** Partner app store buttons; a missing link renders as "Coming soon". */
function PartnerAppButtons({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className={`${styles.storeButtons} ${tone === "dark" ? styles.onBrand : ""}`}>
      {STORE_BUTTONS.map((store) => {
        const href = PARTNER_APP_LINKS[store.key];
        const inner = (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={store.icon} alt="" width={26} height={26} />
            <span className={styles.storeText}>
              <span className={styles.storeSmall}>{href ? store.small : "Coming soon to"}</span>
              <span className={styles.storeBig}>{store.big}</span>
            </span>
          </>
        );
        return href ? (
          <a key={store.key} className={styles.store} href={href} target="_blank" rel="noopener">
            {inner}
          </a>
        ) : (
          <span key={store.key} className={`${styles.store} ${styles.storeSoon}`} aria-disabled="true">
            {inner}
          </span>
        );
      })}
    </div>
  );
}

type IconName = (typeof FEATURES)[number]["icon"] | (typeof TIPS)[number]["icon"];

const ICONS: Record<IconName, React.ReactNode> = {
  wallet: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M5 7V6a2 2 0 0 1 2-2h10" /><path d="M16 13.5h2" /></>,
  pin: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 10h.01M11 10h.01M15 10h.01" /><path d="M7 14h10" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></>,
  bank: <><path d="M3 10 12 4l9 6" /><path d="M5 10v8M9 10v8M15 10v8M19 10v8" /><path d="M3 20h18" /></>,
  book: <><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2" /><path d="M8 7h7M8 11h7" /></>,
  gift: <><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M5 12v9h14v-9" /><path d="M12 8c-1.5-3-5-3-5-1s3 1 5 1zM12 8c1.5-3 5-3 5-1s-3 1-5 1z" /></>,
  shield: <><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  school: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" /></>,
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6" /></>,
  coins: <><ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-6c0-1.7-2.7-3-6-3" /></>,
  download: <><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M12 7v7" /><path d="m9 11 3 3 3-3" /><path d="M11 18.5h2" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" /><path d="M18 14.4a6.5 6.5 0 0 1 3.5 5.6" /></>,
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export default function PartnerPage() {
  return (
    <main className={styles.main}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Partner program", path: "/partner" },
          ]),
          webPageJsonLd({ name: "Prepmate Partner Program", description, path: "/partner" }),
          faqJsonLd(FAQS),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className={`container ${styles.hero}`}>
          <span className="tag">Prepmate Partner Program</span>
          <h1 className="h1">Earn up to 50% profit reselling Prepmate activation PINs</h1>
          <p className="body-lg">
            Buy activation PINs for exams like UTME, WASSCE and NECO at a discount in the Prepmate
            Partner app, sell them to students at the normal price, and earn profit.
          </p>
          <PartnerAppButtons />
          <a href="/partner/webinar" className="btn btn-secondary btn-sm">
            Join our free onboarding webinar
          </a>
          <ul className={styles.heroFacts}>
            <li>Free to join</li>
            <li>Android &amp; iOS</li>
            <li>Payments secured by Paystack</li>
          </ul>
        </div>
      </section>

      {/* How it works */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="How it works"
            title="Buy low, sell at the normal price"
            subtitle="Your discount on every PIN is your profit. Here's a ₦4,000 PIN at a 50% discount."
          />
          <ol className={styles.flow}>
            <li className="card card-muted">
              <span className={styles.flowStep}>1</span>
              <h3 className="h3">Buy at a discount</h3>
              <p className={styles.flowValue}>₦2,000</p>
              <p className="body-md">You pay half price with your 50% PPD.</p>
            </li>
            <li className="card card-muted">
              <span className={styles.flowStep}>2</span>
              <h3 className="h3">Sell at the normal price</h3>
              <p className={styles.flowValue}>₦4,000</p>
              <p className="body-md">Your customer pays the standard PIN price.</p>
            </li>
            <li className={`card ${styles.flowProfit}`}>
              <span className={styles.flowStep}>3</span>
              <h3 className="h3">Keep the difference</h3>
              <p className={styles.flowValue}>₦2,000 profit</p>
              <p className="body-md">Paid to you on every sale.</p>
            </li>
          </ol>
          <p className={styles.note}>
            <strong>PPD</strong> (Pin Purchase Discount) is your discount on each PIN. The more you
            top up your credits wallet, the higher it goes, from 20% up to 50%.
          </p>
        </div>
      </div>

      {/* Calculator */}
      <div className="section section-muted">
        <div className="container">
          <SectionHeader
            tag="Earnings"
            title="See how much you could earn"
            subtitle="Move the sliders to see your daily and monthly profit. Example uses a ₦4,000 PIN."
          />
          <EarningsCalculator />
        </div>
      </div>

      {/* Steps */}
      <div className="section">
        <div className="container">
          <SectionHeader tag="Get started" title="Start earning in 8 simple steps" />
          <ol className={styles.steps}>
            {STEPS.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className="text-sm">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Exams */}
      <div className={`section section-muted ${styles.examsBand}`}>
        <div className={`container ${styles.exams}`}>
          <SectionHeader
            tag="What you sell"
            title="Activation PINs for popular exams"
            subtitle="Each PIN unlocks notes, past questions, novels and the syllabus for one exam on one platform (Android, iOS or PC) in the Prepmate app."
          />
          <ul className={styles.examChips}>
            {EXAMS.map((exam) => (
              <li key={exam}>{exam}</li>
            ))}
            <li className={styles.examMore}>and more</li>
          </ul>
        </div>
      </div>

      {/* Features */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="The Partner app"
            title="Everything you need to run your business"
          />
          <ul className={styles.features}>
            {FEATURES.map((f) => (
              <li key={f.title} className="card">
                <span className="icon-tile">
                  <Icon name={f.icon} />
                </span>
                <h3 className="h3">{f.title}</h3>
                <p className="body-md">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* More ways to earn */}
      <div className="section section-muted">
        <div className="container">
          <SectionHeader
            tag="Earn more"
            title="More ways to grow your income"
          />
          <div className={styles.more}>
            <div className="card">
              <h3 className="h3">Refer students</h3>
              <p className={styles.bigNumber}>20%</p>
              <p className="body-md">
                Earn 20% when a student who signed up with your link or code activates the app, and
                again every time they renew.
              </p>
            </div>
            <div className="card">
              <h3 className="h3">Refer partners</h3>
              <p className={styles.bigNumber}>10%</p>
              <p className="body-md">
                Earn 10% of the PIN price on every sale made by partners you refer. They also get a
                ₦3,000 bonus when they sign up with your code.
              </p>
            </div>
            <div className={`card ${styles.levels}`}>
              <h3 className="h3">Unlock rewards as you sell</h3>
              <ol>
                {REWARD_LEVELS.map((r) => (
                  <li key={r.level}>
                    <span className={styles.levelBadge}>{r.level}</span>
                    <span className={styles.levelSales}>{r.sales}</span>
                    <span className={styles.levelReward}>{r.reward}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Sales tips */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="Sales tips"
            title="How to make more sales"
            subtitle="Simple ways to find customers and grow your earnings."
          />
          <ol className={styles.tips}>
            {TIPS.map((tip, i) => (
              <li key={tip.title} className={`card ${styles.tip}`}>
                <div className={styles.tipHead}>
                  <span className="icon-tile">
                    <Icon name={tip.icon} />
                  </span>
                  <span className={styles.tipNumber}>Tip {i + 1}</span>
                </div>
                <h3 className="h3">{tip.title}</h3>
                <p className="body-md">{tip.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Screenshots */}
      <div className="section section-muted">
        <div className="container">
          <SectionHeader tag="Screenshots" title="A look inside the app" />
          <ul className={styles.shots}>
            {SCREENSHOTS.map((shot) => (
              <li key={shot.title}>
                <figure className={styles.shot}>
                  {shot.src ? (
                    // The screenshot carries its own phone frame.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className={styles.framedShot}
                      src={shot.src}
                      alt={`Prepmate Partners app: ${shot.title}`}
                      width={480}
                      height={991}
                      loading="lazy"
                    />
                  ) : (
                    <div className={styles.phone}>
                      <div className={`${styles.phoneScreen} ${styles.placeholder}`}>
                        <span>Screenshot coming soon</span>
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className={styles.phoneFrame} src={IMG.phoneFrame} alt="" loading="lazy" />
                    </div>
                  )}
                  <figcaption>{shot.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Short videos */}
      <div className="section">
        <div className="container">
          <SectionHeader
            tag="Videos"
            title="Watch how partners earn"
            subtitle="Short videos on getting started and making your first sale."
          />
          <ul className={styles.videos}>
            {VIDEOS.map((video) => (
              <li key={video.title}>
                <figure className={styles.video}>
                  {video.src ? (
                    <video
                      className={styles.videoMedia}
                      src={video.src}
                      poster={video.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={video.title}
                    />
                  ) : (
                    <div className={`${styles.videoMedia} ${styles.videoPlaceholder}`}>
                      <span className={styles.play} aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                        </svg>
                      </span>
                      <span className={styles.soon}>Video coming soon</span>
                    </div>
                  )}
                  <figcaption>{video.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* FAQ */}
      <div className="section section-muted">
        <div className="container">
          <section className={styles.faq} aria-labelledby="partner-faq">
            <h2 id="partner-faq" className="h2">
              Questions partners ask
            </h2>
            <div className={styles.faqList}>
              {FAQS.map((faq) => (
                <details key={faq.q} className={styles.faqItem}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Download + contact */}
      <div className={styles.ctaBand}>
        <div className="container">
          <section id="download" className={`panel-brand ${styles.cta}`} aria-labelledby="partner-cta">
            <h2 id="partner-cta" className={`h2 ${styles.ctaTitle}`}>
              Start earning with Prepmate Partner
            </h2>
            <p className={styles.ctaText}>Download the free app, top up and make your first sale today.</p>
            <PartnerAppButtons tone="dark" />
            <div className={styles.contact}>
              <span>Questions about the partner program?</span>
              <a href="mailto:info@veracone.com">info@veracone.com</a>
              <a href="tel:+2348107993604">+234 810 799 3604</a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
