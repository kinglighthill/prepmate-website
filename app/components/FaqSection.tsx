import JsonLd from "./JsonLd";
import { faqJsonLd } from "../seo";
import seo from "./SeoContent.module.css";

type Faq = { q: string; a: string };

/** FAQ accordion plus its FAQPage structured data, for pages without their own. */
export default function FaqSection({
  id,
  heading,
  faqs,
}: {
  id: string;
  heading: string;
  faqs: Faq[];
}) {
  return (
    <section className={seo.faq} aria-labelledby={id}>
      <JsonLd data={faqJsonLd(faqs)} />
      <h2 id={id} className="h2">
        {heading}
      </h2>
      <div className={seo.faqList}>
        {faqs.map((faq) => (
          <details key={faq.q} className={seo.faqItem}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
