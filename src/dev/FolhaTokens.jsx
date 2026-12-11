/* Folha de conferência dos tokens. Só existe em desenvolvimento: abra /?dev=tokens */
const CORES = [
  "ink-950",
  "ink-900",
  "ink-850",
  "ink-800",
  "stone-500",
  "stone-300",
  "stone-200",
  "paper-100",
  "terracotta-400",
];

const ESCALA = [
  ["display-xl", "Cubatão", "display"],
  ["display-l", "Entre a serra", "display"],
  ["heading", "Título da foto", "display"],
  ["lead", "Frase de abertura da sinopse", "text"],
  ["meta", "Fotografias 1950–2020 · 14 mar — 28 jun 2026", "text"],
  [
    "body-l",
    "Texto da foto, com acentuação: ação, coração, órgão, não, à.",
    "text",
  ],
  ["body", "Texto corrido da sinopse em Archivo Regular.", "text"],
  ["label", "Em cartaz · Espaço Expositivo", "text"],
  ["caption", "Foto: Nome · Acervo", "text"],
  ["label-s", "Realização", "text"],
];

export default function FolhaTokens() {
  return (
    <div
      style={{
        background: "var(--surface-base)",
        color: "var(--text-primary)",
        minHeight: "100vh",
        padding: 40,
        overflow: "auto",
        height: "100vh",
      }}
    >
      <h1
        style={{
          font: "var(--weight-display) 48px/1 var(--font-display)",
          textTransform: "uppercase",
          margin: "0 0 24px",
        }}
      >
        Folha de tokens
      </h1>
      <div
        style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 40 }}
      >
        {CORES.map((c) => (
          <div key={c} style={{ width: 150 }}>
            <div
              style={{
                height: 80,
                background: `var(--${c})`,
                outline: "1px solid var(--ink-800)",
              }}
            />
            <code style={{ fontSize: 14, color: "var(--text-muted)" }}>
              --{c}
            </code>
          </div>
        ))}
      </div>
      {ESCALA.map(([nome, texto, familia]) => (
        <div key={nome} style={{ marginBottom: 20 }}>
          <code style={{ fontSize: 14, color: "var(--text-muted)" }}>
            --size-{nome}
          </code>
          <div
            style={{
              fontFamily:
                familia === "display"
                  ? "var(--font-display)"
                  : "var(--font-text)",
              fontWeight:
                familia === "display"
                  ? "var(--weight-display)"
                  : "var(--weight-regular)",
              fontSize: `var(--size-${nome})`,
              lineHeight: 1.1,
              textTransform:
                familia === "display" || nome === "label" || nome === "label-s"
                  ? "uppercase"
                  : "none",
              letterSpacing:
                nome === "label" || nome === "label-s"
                  ? "var(--tracking-label)"
                  : undefined,
            }}
          >
            {texto}
          </div>
        </div>
      ))}
      <p style={{ color: "var(--text-accent)", fontSize: "var(--size-label)" }}>
        Terracota: apenas estado e acento.
      </p>
    </div>
  );
}
