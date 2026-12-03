// Home page A/B test: v1 is app/page.tsx, v2 is app/home-v2/page.tsx.
// proxy.ts assigns each visitor a variant and stores it in this cookie;
// HomeAnalytics reads it to label home page events in Google Analytics.
// Turn the test on with the env var HOME_AB_TEST=on (Netlify site settings).

export const HOME_VARIANT_COOKIE = "home_variant";
export const HOME_VARIANTS = ["v1", "v2"] as const;
export type HomeVariant = (typeof HOME_VARIANTS)[number];

/** Share of new visitors who get v2. */
export const HOME_V2_SHARE = 0.5;

/** How long a visitor keeps their variant, in seconds (60 days). */
export const HOME_VARIANT_MAX_AGE = 60 * 60 * 24 * 60;

export function isHomeVariant(value: unknown): value is HomeVariant {
  return HOME_VARIANTS.includes(value as HomeVariant);
}
