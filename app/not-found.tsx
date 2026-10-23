import Link from "next/link";
import Navbar from "./components/Navbar";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.panel}>
          <p className={styles.code} aria-hidden="true">404</p>

          <h1 className={`h2 ${styles.title}`}>Oops page not found</h1>

          <p className={`body-lg ${styles.text}`}>
            We regret to inform you that the page you&apos;re searching for seems
            to be beyond our grasp. We apologize for any inconvenience this may
            cause.
          </p>

          <div className={styles.actions}>
            <Link href="/" className="btn btn-primary btn-lg">
              Back to Home
            </Link>
            <Link href="/exams" className="btn btn-secondary btn-lg">
              Browse exams
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
