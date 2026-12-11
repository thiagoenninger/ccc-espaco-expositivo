import styles from "./LogoSlot.module.css";

export function LogoSlot({ src, alt, width = 150, height = 72 }) {
  if (!src) {
    return (
      <div
        className={styles.placeholder}
        style={{ width, height }}
        role="img"
        aria-label={alt}
      >
        LOGO
      </div>
    );
  }

  return (
    <img
      className={styles.logo}
      src={src}
      alt={alt}
      style={{ height: 72, maxWidth: width * 1.6 }}
      draggable={false}
    />
  );
}
