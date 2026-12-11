import { Eyebrow } from "../Eyebrow/Eyebrow";
import styles from "./KioskButton.module.css";

const SETA = { back: "←", forward: "→" };

export function KioskButton({ children, onClick, direction = "none" }) {
  const seta = SETA[direction];

  return (
    <button type="button" className={styles.button} onClick={onClick}>
      {direction === "back" && (
        <span aria-hidden="true" className={styles.seta}>
          {seta}
        </span>
      )}
      <Eyebrow tone="primary">{children}</Eyebrow>
      {direction === "forward" && (
        <span aria-hidden="true" className={styles.seta}>
          {seta}
        </span>
      )}
    </button>
  );
}
