// Server-only: holds service-account credentials. The build fails if a client
// component ever imports this file.
import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { initializeFirestore, type Firestore } from "firebase-admin/firestore";

// Service account credentials, from the key file's project_id, client_email and
// private_key: prepmate-prod on Netlify, prep-mate-staging in local .env.
// Without them nothing is recorded.
let db: Firestore | null | undefined;

export function adminDb(): Firestore | null {
  if (db !== undefined) return db;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  // Keys pasted into env vars usually arrive with escaped newlines
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId || !clientEmail || !privateKey) return (db = null);

  try {
    const app =
      getApps()[0] ?? initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
    // REST instead of gRPC: much faster first request on a cold serverless start
    return (db = initializeFirestore(app, { preferRest: true }));
  } catch (e) {
    console.error("firebase admin init failed:", e);
    return (db = null);
  }
}
