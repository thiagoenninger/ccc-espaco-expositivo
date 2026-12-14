import { useState } from "react";
import { PhotoCaption } from "../PhotoCaption/PhotoCaption";
import styles from "./Gallery.module.css";

const doisDigitos = (n) => String(n).padStart(2, "0");

export function Gallery({
  photos,
  index,
  defaultIndex = 0,
  onChange,
  height = 1173,
  railWidth = 230,
  showCaption = true,
}) {
  const [interno, setInterno] = useState(defaultIndex);
  if (photos.length === 0) return null;

  const total = photos.length;
  const bruto = index ?? interno;
  const atual = Math.min(
    Math.max(Number.isInteger(bruto) ? bruto : 0, 0),
    total - 1,
  );
  const varias = total > 1;

  function selecionar(i) {
    if (i === atual) return;
    if (index === undefined) setInterno(i);
    onChange?.(i);
  }

  const foto = photos[atual];
  return (
    <section className={styles.gallery} aria-label="Galeria de fotografias">
      <div
        className={styles.grid}
        style={{
          height,
          gridTemplateColumns: varias
            ? `minmax(0, 1fr) ${railWidth}px`
            : "minmax(0, 1fr)",
        }}
      >
        <div className={styles.stage}>
          {photos.map((p, i) => (
            <img
              key={p.src}
              className={`${styles.layer} ${i === atual ? styles.layerActive : ""}`}
              src={p.src}
              alt={p.alt}
              aria-hidden={i === atual ? undefined : true}
              decoding="async"
              draggable={false}
            />
          ))}
          {varias && (
            <>
              <div className={styles.counterScrim} aria-hidden="true" />
              <p
                className={styles.counter}
                aria-label={`Fotografia ${atual + 1} de ${total}`}
              >
                <span className={styles.numero} aria-hidden="true">
                  {doisDigitos(atual + 1)}
                </span>
                <span className={styles.total} aria-hidden="true">
                  / {doisDigitos(total)}
                </span>
              </p>
            </>
          )}
        </div>

        {varias && (
          <div className={styles.rail} role="group" aria-label="Miniaturas">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className={`${styles.thumb} ${i === atual ? styles.thumbActive : ""}`}
                aria-pressed={i === atual}
                aria-label={`Fotografia ${i + 1} de ${total}: ${p.title}`}
                onClick={() => selecionar(i)}
              >
                <img
                  className={styles.thumbImg}
                  src={p.thumb ?? p.src}
                  alt=""
                  decoding="async"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {showCaption && (
        <div className={styles.caption}>
          <PhotoCaption
            key={atual}
            title={foto.title}
            year={foto.year}
            text={foto.text}
            credit={foto.credit}
          />
        </div>
      )}
    </section>
  );
}
