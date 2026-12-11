import styles from "./TouchPrompt.module.css";

export function TouchPrompt({ children = "Toque para entrar na exposição" }) {
  return (
    <div className={styles.prompt}>
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
    </div>
  );
}
