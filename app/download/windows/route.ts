import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { DOWNLOAD_LINKS } from "../../data";
import { adminDb } from "../../lib/firebaseAdmin";

export const dynamic = "force-dynamic";


const PLACEMENTS = ["hero", "inline_cta", "windows_block", "install_steps"];

const BOT_RE =
  /bot|crawl|spider|slurp|preview|whatsapp|facebookexternalhit|facebookcatalog|meta-externalagent|embedly|vkshare|curl|wget|python|httpclient|okhttp|go-http|java\/|axios|node-fetch|headlesschrome/i;

const isBot = (ua: string) => !ua || BOT_RE.test(ua);

// Day key in Nigerian time so a day's count matches the local calendar
const dayKey = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date());

async function record(placement: string) {
  const db = adminDb();
  if (!db) return;

  const counts = {
    total: FieldValue.increment(1),
    placement: { [placement]: FieldValue.increment(1) },
    updated_at: FieldValue.serverTimestamp(),
  };

  // All-time totals on the file's document, daily counts underneath; one
  // atomic batch so they never drift apart.
  const file = db.doc("website_downloads/windows_exe");
  await db
    .batch()
    .set(file, counts, { merge: true })
    .set(file.collection("days").doc(dayKey()), counts, { merge: true })
    .commit();
}

/**
 * Counts a Windows .exe download in Firestore, then redirects to the file.
 * The redirect never waits more than ~1.5s on Firestore, and a failed write
 * still sends the user to the download.
 */
export async function GET(req: NextRequest) {
  const from = req.nextUrl.searchParams.get("from") ?? "";
  const placement = PLACEMENTS.includes(from) ? from : "direct";

  if (!isBot(req.headers.get("user-agent") ?? "")) {
    await Promise.race([
      record(placement).catch((e) => console.error("download count failed:", e)),
      new Promise((r) => setTimeout(r, 1500)),
    ]);
  }

  const res = NextResponse.redirect(DOWNLOAD_LINKS.windowsInstaller, 302);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
