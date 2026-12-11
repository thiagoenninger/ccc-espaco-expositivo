import { Fragment } from "react";
import styles from "./DisplayTitle.module.css";

export function DisplayTitle({ size = "xl", as: Tag = "h1", lines, children }) {
  const conteudo =
    Array.isArray(lines) && lines.length > 0
      ? lines.map((linha, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className={styles.linha}>{linha}</span>
          </Fragment>
        ))
      : children;
  return <Tag className={`${styles.title} ${styles[size]}`}>{conteudo}</Tag>;
}
