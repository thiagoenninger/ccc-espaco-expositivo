import { useStageScale } from "./useStageScale";
import styles from "./Stage.module.css";

export function Stage({ children }) {
  const escala = useStageScale();
  return (
    <div className={styles.viewport} style={{ "--stage-scale": escala }}>
      <div className={styles.stage} data-testid="stage">
        {children}
      </div>
    </div>
  );
}
