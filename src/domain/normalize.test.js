import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { normalizeExhibition } from "./normalize";

const minima = {
  title: "Título",
  homeImage: "a.jpg",
  heroImage: "b.jpg",
  photos: [{ src: "f.jpg", title: "F" }],
};

describe("normalizeExhibition", () => {
  it.each([[undefined], [null], [42], ["texto"], [[]]])(
    "nunca lança com %j",
    (entrada) => {
      const { exhibition, warnings } = normalizeExhibition(entrada);
      expect(exhibition.title).toBe("Exposição");
      expect(exhibition.photos).toEqual([]);
      expect(warnings.length).toBeGreaterThan(0);
    },
  );

  it("aplica os padrões institucionais e 90 s de ociosidade", () => {
    const { exhibition } = normalizeExhibition(minima);
    expect(exhibition.institution).toBe("Centro Cultural de Cubatão");
    expect(exhibition.space).toBe("Espaço Expositivo");
    expect(exhibition.status).toBe("Em cartaz");
    expect(exhibition.settings.idleSeconds).toBe(90);
  });

  it("aceita idleSeconds válido e ignora inválido", () => {
    expect(
      normalizeExhibition({ ...minima, settings: { idleSeconds: 30 } })
        .exhibition.settings.idleSeconds,
    ).toBe(30);
    expect(
      normalizeExhibition({ ...minima, settings: { idleSeconds: -5 } })
        .exhibition.settings.idleSeconds,
    ).toBe(90);
    expect(
      normalizeExhibition({ ...minima, settings: { idleSeconds: "x" } })
        .exhibition.settings.idleSeconds,
    ).toBe(90);
  });

  it("converte imagem em texto para { src, alt } usando o título como alt", () => {
    const { exhibition } = normalizeExhibition(minima);
    expect(exhibition.homeImage).toEqual({ src: "a.jpg", alt: "Título" });
    expect(exhibition.heroImage).toEqual({ src: "b.jpg", alt: "Título" });
  });

  it("mantém imagem em objeto e avisa quando falta", () => {
    const ok = normalizeExhibition({
      ...minima,
      homeImage: { src: "h.jpg", alt: "Vista" },
    });
    expect(ok.exhibition.homeImage).toEqual({ src: "h.jpg", alt: "Vista" });
    const falta = normalizeExhibition({ title: "T" });
    expect(falta.exhibition.homeImage).toBeNull();
    expect(falta.warnings.join(" ")).toMatch(/homeImage/);
  });

  it("aceita parágrafos em lista ou em texto com linha em branco", () => {
    expect(
      normalizeExhibition({ ...minima, synopsisBody: ["a", " ", "b"] })
        .exhibition.synopsisBody,
    ).toEqual(["a", "b"]);
    expect(
      normalizeExhibition({ ...minima, synopsisBody: "a\n\nb\n\n\nc" })
        .exhibition.synopsisBody,
    ).toEqual(["a", "b", "c"]);
    expect(
      normalizeExhibition({ ...minima, synopsisBody: 7 }).exhibition
        .synopsisBody,
    ).toEqual([]);
  });

  it("ignora fotos sem src e avisa com o número da foto", () => {
    const { exhibition, warnings } = normalizeExhibition({
      ...minima,
      photos: [{ src: "a.jpg", title: "A" }, { title: "sem src" }, null],
    });
    expect(exhibition.photos).toHaveLength(1);
    expect(warnings).toContain("Foto 2 ignorada: falta o campo src.");
    expect(warnings).toContain("Foto 3 ignorada: falta o campo src.");
  });

  it("usa o título da foto como alt e cria título padrão", () => {
    const { exhibition, warnings } = normalizeExhibition({
      ...minima,
      photos: [
        { src: "a.jpg" },
        { src: "b.jpg", title: "B", alt: "Descrição" },
      ],
    });
    expect(exhibition.photos[0].title).toBe("Foto 1");
    expect(exhibition.photos[0].alt).toBe("Foto 1");
    expect(exhibition.photos[1].alt).toBe("Descrição");
    expect(warnings).toContain("Foto 1 sem título.");
  });

  it("não limita a quantidade de fotos", () => {
    const photos = Array.from({ length: 20 }, (_, i) => ({
      src: `f${i}.jpg`,
      title: `F${i}`,
    }));
    expect(
      normalizeExhibition({ ...minima, photos }).exhibition.photos,
    ).toHaveLength(20);
  });

  it("normaliza patrocinadores, descartando grupos sem logos", () => {
    const { exhibition, warnings } = normalizeExhibition({
      ...minima,
      sponsors: [
        {
          label: "Realização",
          logos: [{ alt: "Prefeitura" }, { src: "l.svg" }],
        },
        { label: "Vazio", logos: [] },
        "inválido",
      ],
    });
    expect(exhibition.sponsors).toEqual([
      {
        label: "Realização",
        logos: [
          { src: undefined, alt: "Prefeitura" },
          { src: "l.svg", alt: "Realização" },
        ],
      },
    ]);
    expect(warnings.some((w) => w.includes("Vazio"))).toBe(true);
  });

  it("o conteúdo demonstrativo do projeto é válido e sem avisos", () => {
    const json = JSON.parse(
      readFileSync(
        join(import.meta.dirname, "../../public/content/exhibition.json"),
        "utf8",
      ),
    );
    const { exhibition, warnings } = normalizeExhibition(json);
    expect(warnings).toEqual([]);
    expect(exhibition.demo).toBe(true);
    expect(exhibition.photos.length).toBeGreaterThanOrEqual(4);
  });
});
