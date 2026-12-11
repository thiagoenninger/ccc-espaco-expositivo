import styles from "./MetaLine.module.css";

export function MetaLine({ size = "m", tone = "tertiary", items, children }) {
  const texto = Array.isArray(items)
    ? items.filter(Boolean).join(" · ")
    : children;

  return (
    <p className={`${styles.meta} ${styles[size]} ${styles[tone]}`}>{texto}</p>
  );
}
