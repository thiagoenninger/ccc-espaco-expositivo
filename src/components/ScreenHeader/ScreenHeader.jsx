import styles from "./ScreenHeader.module.css";

export function ScreenHeader({ left, right }) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>{left}</div>
      <div className={styles.right}>{right}</div>
    </header>
  );
}
