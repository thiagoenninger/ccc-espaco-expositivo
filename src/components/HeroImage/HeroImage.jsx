import { useState } from "react";
import styles from "./HeroImage.module.css";

const SCRIMS = { hero: styles.scrimHero, fullscreen: styles.scrimFullscreen };

export function HeroImage({
  src,
  alt,
  height = 1920,
  scrim = "none",
  animateIn = false,
  header,
  contentGap,
  children,
}) {
  const [falhou, setFalhou] = useState(false);
  const fullscreen = scrim === "fullscreen";

  return (
    <div className={styles.hero} style={{ height }}>
      <div className={`${styles.media} ${animateIn ? styles.animate : ""}`}>
        {src && !falhou && (
          <img
            className={styles.img}
            src={src}
            alt={alt}
            decoding="async"
            draggable={false}
            onError={() => setFalhou(true)}
          />
        )}
      </div>
      {SCRIMS[scrim] && (
        <div
          className={`${styles.scrim} ${SCRIMS[scrim]}`}
          aria-hidden="true"
        />
      )}
      {header && <div className={styles.header}>{header}</div>}
      {children && (
        <div
          className={`${styles.content} ${fullscreen ? styles.contentFullscreen : ""}`}
          style={contentGap ? { gap: contentGap } : undefined}
        >
          {children}
        </div>
      )}
    </div>
  );
}
