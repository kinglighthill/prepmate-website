"use client";

import { useId, useState } from "react";
import {
  DAYS_PER_MONTH,
  PIN_PRICE,
  PINS_PER_DAY_DEFAULT,
  PINS_PER_DAY_MAX,
  PPD_MAX,
  PPD_MIN,
} from "./content";
import styles from "./partner.module.css";

const naira = (n: number) => `₦${Math.round(n).toLocaleString("en-NG")}`;

// How many extra PINs a day the "sell more" hint suggests
const EXTRA_PINS = 5;

/** Two sliders (PPD and PINs sold per day) and the daily and monthly profit. */
export default function EarningsCalculator() {
  const [ppd, setPpd] = useState(PPD_MAX);
  const [pins, setPins] = useState(PINS_PER_DAY_DEFAULT);
  const ppdId = useId();
  const pinsId = useId();

  const cost = PIN_PRICE * (1 - ppd / 100);
  const profitPerPin = PIN_PRICE - cost;
  const daily = profitPerPin * pins;
  const monthly = daily * DAYS_PER_MONTH;
  const extraMonthly = profitPerPin * EXTRA_PINS * DAYS_PER_MONTH;

  return (
    <div className={`card card-raised ${styles.calc}`}>
      <div className={styles.calcInputs}>
        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <label htmlFor={ppdId}>Your discount (PPD)</label>
            <output htmlFor={ppdId}>{ppd}%</output>
          </div>
          <input
            id={ppdId}
            type="range"
            min={PPD_MIN}
            max={PPD_MAX}
            step={1}
            value={ppd}
            onChange={(e) => setPpd(Number(e.target.value))}
            style={{ "--fill": `${((ppd - PPD_MIN) / (PPD_MAX - PPD_MIN)) * 100}%` } as React.CSSProperties}
          />
          <div className={styles.fieldScale} aria-hidden="true">
            <span>{PPD_MIN}%</span>
            <span>{PPD_MAX}%</span>
          </div>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <label htmlFor={pinsId}>PINs you sell a day</label>
            <output htmlFor={pinsId}>{pins}</output>
          </div>
          <input
            id={pinsId}
            type="range"
            min={1}
            max={PINS_PER_DAY_MAX}
            step={1}
            value={pins}
            onChange={(e) => setPins(Number(e.target.value))}
            style={{ "--fill": `${((pins - 1) / (PINS_PER_DAY_MAX - 1)) * 100}%` } as React.CSSProperties}
          />
          <div className={styles.fieldScale} aria-hidden="true">
            <span>1</span>
            <span>{PINS_PER_DAY_MAX}</span>
          </div>
        </div>
      </div>

      <dl className={styles.calcResults} aria-live="polite">
        <div>
          <dt>You pay per PIN</dt>
          <dd>{naira(cost)}</dd>
        </div>
        <div>
          <dt>You sell it for</dt>
          <dd>{naira(PIN_PRICE)}</dd>
        </div>
        <div>
          <dt>Profit per PIN</dt>
          <dd className={styles.accentValue}>{naira(profitPerPin)}</dd>
        </div>
        <div>
          <dt>Your daily profit</dt>
          <dd className={styles.accentValue}>{naira(daily)}</dd>
        </div>
        <div className={styles.total}>
          <dt>
            Your monthly income
            <span className={styles.totalNote}>{DAYS_PER_MONTH} days of sales</span>
          </dt>
          <dd>{naira(monthly)}</dd>
        </div>
      </dl>

      <p className={styles.calcHint}>
        The more PINs you sell each day, the more you earn. Selling just {EXTRA_PINS} more a day
        adds <strong>{naira(extraMonthly)}</strong> to your monthly income.
      </p>
    </div>
  );
}
