import styles from "./SectionHeader.module.css";

export default function SectionHeader({
  tag,
  title,
  subtitle,
  align = "center",
}: {
  tag: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <div className={`${styles.wrap} ${align === "start" ? styles.start : ""}`}>
      <span className="tag">{tag}</span>
      <h2 className="h2">{title}</h2>
      {subtitle && <p className="body-lg">{subtitle}</p>}
    </div>
  );
}
