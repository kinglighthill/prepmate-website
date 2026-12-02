"use client";

import { useState } from "react";
import styles from "./gpt.module.css";

export type Scorer = { name: string; utme: number; result: string; photo: string; focus: string };
export type ScorerYear = { year: number; scorers: readonly Scorer[] };

/** High-scorer cards with a tab per UTME year. */
export default function HighScorers({ years }: { years: readonly ScorerYear[] }) {
  const [active, setActive] = useState(0);
  const { year, scorers } = years[active];

  return (
    <div className={styles.scorerBlock}>
      {years.length > 1 && (
        <div className={styles.yearTabs} role="tablist" aria-label="UTME year">
          {years.map((y, i) => (
            <button
              key={y.year}
              type="button"
              role="tab"
              id={`scorer-tab-${y.year}`}
              aria-selected={i === active}
              aria-controls="scorer-panel"
              className={styles.yearTab}
              onClick={() => setActive(i)}
            >
              UTME {y.year}
            </button>
          ))}
        </div>
      )}
      <ul id="scorer-panel" role="tabpanel" aria-labelledby={`scorer-tab-${year}`} className={styles.scorers}>
        {scorers.map((s) => (
          <li key={s.name}>
            <figure className={`card ${styles.scorer}`}>
              <div className={styles.scorerPhoto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.photo} alt={s.name} loading="lazy" style={{ objectPosition: s.focus }} />
                <span className={styles.score}>
                  <strong>{s.utme}</strong>
                  <span>UTME {year}</span>
                </span>
              </div>
              <figcaption className={styles.scorerBody}>
                <span className={styles.scorerName}>{s.name}</span>
                {s.result && <span className={styles.scorerResult}>{s.result}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
