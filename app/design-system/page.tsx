import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "./design-system.module.css";

// Internal style guide for the tokens and primitives in globals.css.
// Only served by `next dev`; production builds return 404.
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: "brand-50", token: "--brand-50" },
  { name: "brand-100", token: "--brand-100" },
  { name: "brand-200", token: "--brand-200" },
  { name: "brand-300", token: "--brand-300" },
  { name: "brand-400", token: "--brand-400" },
  { name: "brand-500", token: "--brand-500" },
  { name: "brand-600 · accent", token: "--brand-600" },
  { name: "brand-700", token: "--brand-700" },
  { name: "brand-800 · hover", token: "--brand-800" },
  { name: "brand-900", token: "--brand-900" },
];

const NEUTRALS = [
  { name: "ink-strong", token: "--ink-strong" },
  { name: "ink", token: "--ink" },
  { name: "ink-muted", token: "--ink-muted" },
  { name: "ink-subtle", token: "--ink-subtle" },
  { name: "line-strong", token: "--line-strong" },
  { name: "line", token: "--line" },
  { name: "surface", token: "--surface" },
  { name: "surface-tint", token: "--surface-tint" },
  { name: "bg", token: "--bg" },
];

const RADII = ["sm", "md", "lg", "xl", "2xl", "3xl"];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function Download() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="container section">
      <div className="section-head">
        <span className="tag">Internal</span>
        <h1 className="h1">Prepmate design system</h1>
        <p className="body-lg">Tokens and primitives from globals.css.</p>
      </div>

      <section className={styles.block}>
        <h2 className={styles.label}>Brand</h2>
        <div className={styles.swatches}>
          {COLORS.map((c) => (
            <div key={c.token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${c.token})` }} />
              <code>{c.name}</code>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.label}>Neutrals</h2>
        <div className={styles.swatches}>
          {NEUTRALS.map((c) => (
            <div key={c.token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${c.token})` }} />
              <code>{c.name}</code>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.label}>Type</h2>
        <div className={styles.stack}>
          <p className="h1" style={{ textAlign: "left" }}>Display · Plus Jakarta Sans 800</p>
          <p className="h2" style={{ textAlign: "left" }}>Section heading · 800</p>
          <p className="h3">Card heading · 700</p>
          <p className="body-lg" style={{ textAlign: "left" }}>
            Lead text, Inter 400. Join thousands of people using Prepmate for learning and exam preparation.
          </p>
          <p className="body-md">
            Body text, Inter 400. Download the app, select your exams, choose your learning mode and start practising.
          </p>
          <p className="text-sm">Small text for captions and metadata.</p>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.label}>Buttons</h2>
        <div className={styles.row}>
          <a className="btn btn-primary btn-lg" href="#">
            <Download /> Download for macOS
          </a>
          <a className="btn btn-primary" href="#">Download Prepmate</a>
          <a className="btn btn-secondary" href="#">Other platforms</a>
          <a className="btn btn-dark" href="#">
            Visit Venlearn CBT <Arrow />
          </a>
          <a className="btn btn-primary btn-sm" href="#">Download app</a>
          <a className="btn btn-ghost" href="#">
            See all exams <Arrow />
          </a>
          <button className="btn btn-icon" type="button" aria-label="Next">
            <Arrow />
          </button>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.label}>Tags</h2>
        <div className={styles.row}>
          <span className="tag">How to use</span>
          <span className="tag tag-neutral">JAMB · WAEC · NECO</span>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.label}>Cards</h2>
        <div className={styles.grid}>
          <div className="card">
            <h3 className="h3">card</h3>
            <p className="body-md">White, hairline border, 24px radius.</p>
          </div>
          <div className="card card-muted">
            <h3 className="h3">card card-muted</h3>
            <p className="body-md">Stat and proof cards.</p>
          </div>
          <div className="card card-tint card-lg">
            <h3 className="h3">card card-tint card-lg</h3>
            <p className="body-md">Image panels and highlights.</p>
          </div>
          <div className="card card-raised">
            <div className={styles.inline}>
              <span className="icon-tile">
                <Download />
              </span>
              <span className="avatar">AJ</span>
            </div>
            <p className="body-md">card-raised with icon-tile and avatar.</p>
          </div>
        </div>
        <div className={`panel-brand ${styles.panel}`}>
          <h3 className="h2" style={{ color: "inherit" }}>panel-brand</h3>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.label}>Radius</h2>
        <div className={styles.row}>
          {RADII.map((r) => (
            <div key={r} className={styles.swatch}>
              <span className={styles.radius} style={{ borderRadius: `var(--radius-${r})` }} />
              <code>radius-{r}</code>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
