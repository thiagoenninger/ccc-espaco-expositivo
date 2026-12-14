import { Eyebrow } from "../Eyebrow/Eyebrow";
import { LogoSlot } from "../LogoSlot/LogoSlot";
import styles from "./SponsorFooter.module.css";

export function SponsorFooter({ groups }) {
  if (!groups || groups.length === 0) return null;

  return (
    <footer className={styles.footer} aria-label="Realização e apoio">
      {groups.map((grupo, i) => (
        <div key={`${grupo.label}-${i}`} className={styles.group}>
          {grupo.label && <Eyebrow size="s">{grupo.label}</Eyebrow>}
          <div className={styles.logos}>
            {grupo.logos.map((logo, j) => (
              <LogoSlot key={`${logo.alt}-${j}`} {...logo} />
            ))}
          </div>
        </div>
      ))}
    </footer>
  );
}
