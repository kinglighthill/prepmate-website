import { NextResponse, userAgent } from "next/server";
import type { NextRequest } from "next/server";
import {
  HOME_V2_SHARE,
  HOME_VARIANT_COOKIE,
  HOME_VARIANT_MAX_AGE,
  isHomeVariant,
} from "./app/lib/homeExperiment";

/**
 * Home page A/B test (see app/lib/homeExperiment.ts).
 *
 * - "/": when HOME_AB_TEST=on, each visitor is randomly given v1 or v2 and
 *   keeps it via a cookie. v2 is served by rewriting to /home-v2, so the URL
 *   stays "/". Bots always get v1. Add ?home=v1 or ?home=v2 to force one.
 *   While the test is off, ?home=v2 still previews v2 without a cookie.
 * - "/home-v2": not a public page. Outside development it redirects to "/".
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname === "/home-v2") {
    if (process.env.NODE_ENV === "development") return NextResponse.next();
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (userAgent(request).isBot) return NextResponse.next();

  const saved = request.cookies.get(HOME_VARIANT_COOKIE)?.value;
  const forced = searchParams.get("home");

  if (process.env.HOME_AB_TEST !== "on") {
    // Test is off: everyone gets v1, but ?home=v2 still previews v2 (no
    // cookie, so the visit isn't counted in the test).
    const response =
      forced === "v2"
        ? NextResponse.rewrite(new URL("/home-v2", request.url))
        : NextResponse.next();
    // Clear any old assignment so analytics stop labelling visits.
    if (saved) response.cookies.delete(HOME_VARIANT_COOKIE);
    return response;
  }

  const variant = isHomeVariant(forced)
    ? forced
    : isHomeVariant(saved)
      ? saved
      : Math.random() < HOME_V2_SHARE
        ? "v2"
        : "v1";

  const response =
    variant === "v2"
      ? NextResponse.rewrite(new URL("/home-v2", request.url))
      : NextResponse.next();

  if (saved !== variant) {
    response.cookies.set({
      name: HOME_VARIANT_COOKIE,
      value: variant,
      path: "/",
      maxAge: HOME_VARIANT_MAX_AGE,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/", "/home-v2"],
};
