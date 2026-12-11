import styles from "./DisplayTitle.module.css";

export function DisplayTitle({ size = "xl", as: Tag = "h1", lines, children }) {
  const conteudo =
    Array.isArray(lines) && lines.length > 0
      ? lines.map((linha, i) => (
          <span key={i} className={styles.linha}>
            {linha}
          </span>
        ))
      : children;

  return <Tag className={` ${styles.title} ${styles[size]}`}>{conteudo}</Tag>;
}
