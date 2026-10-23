"use client";

import { useState } from "react";
import { FAQS } from "../data";
import SectionHeader from "./SectionHeader";
import styles from "./FAQ.module.css";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.intro}>
        <SectionHeader tag="FAQ" title="Frequently asked questions" align="start" />
        <p className="body-md">
          Still need help? Email <a href="mailto:info@veracone.com">info@veracone.com</a> or call{" "}
          <a href="tel:+2348107993604">+234 810 799 3604</a>.
        </p>
      </div>

      <div className={styles.list}>
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.q} className={`${styles.item} ${isOpen ? styles.open : ""}`}>
              <h3 className={styles.heading}>
                <button
                  type="button"
                  className={styles.question}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {faq.q}
                  <span className={styles.icon} aria-hidden="true">
                    <span className={styles.barH} />
                    <span className={styles.barV} />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                className={styles.answerWrap}
                inert={!isOpen}
              >
                <div className={styles.answerInner}>
                  <p className={styles.answer}>{faq.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
