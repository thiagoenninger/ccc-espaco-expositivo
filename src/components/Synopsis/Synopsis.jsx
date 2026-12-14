import { Eyebrow } from "../Eyebrow/Eyebrow";
import styles from "./Synopsis.module.css";

export function Synopsis({
  label = "Sobre a exposição",
  lead,
  body = [],
  columns = 2,
}) {
  const paragrafos = Array.isArray(body) ? body : [body];
  return (
    <section className={styles.synopsis} aria-label={label}>
      <Eyebrow as="h2">{label}</Eyebrow>
      {lead && <p className={styles.lead}>{lead}</p>}
      {paragrafos.length > 0 && (
        <div className={styles.body} style={{ columnCount: columns }}>
          {paragrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </section>
  );
}
