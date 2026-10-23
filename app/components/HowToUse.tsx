import { HOW_TO_USE } from "../data";
import DownloadButton from "./DownloadButton";
import PhoneCard from "./PhoneCard";
import SectionHeader from "./SectionHeader";
import styles from "./HowToUse.module.css";

export default function HowToUse() {
  return (
    <section id="how-to-use" className={styles.section}>
      <SectionHeader
        tag="How to use"
        title="Getting started with Prepmate"
        subtitle="Follow these simple steps to set up your account and start learning today."
      />

      <ol className={styles.grid}>
        {HOW_TO_USE.map((step, i) => (
          <li key={step.title}>
            <PhoneCard eyebrow={`Step ${i + 1}`} title={step.title} screen={step.image} />
          </li>
        ))}
      </ol>

      <DownloadButton />
    </section>
  );
}
