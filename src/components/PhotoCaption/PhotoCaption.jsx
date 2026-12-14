import { DisplayTitle } from "../DisplayTitle/DisplayTitle";
import styles from "./PhotoCaption.module.css";

export function PhotoCaption({ title, year, text, credit }) {
  return (
    <div className={styles.caption} aria-live="polite">
      <div className={styles.left}>
        <DisplayTitle size="m" as="h3">
          {title}
        </DisplayTitle>
        {year && <p className={styles.year}>{year}</p>}
      </div>
      <div className={styles.right}>
        {text && <p className={styles.text}>{text}</p>}
        {credit && <p className={styles.credit}>{credit}</p>}
      </div>
    </div>
  );
}
