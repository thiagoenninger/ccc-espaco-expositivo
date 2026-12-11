import styles from "./Eyebrow.module.css";

export function Eyebrow({
  children,
  tone = "muted",
  size = "m",
  as: Tag = "span",
}) {
  return (
    <Tag className={`${styles.eyebrow} ${styles[tone]} ${styles[size]}`}>
      {children}
    </Tag>
  );
}
