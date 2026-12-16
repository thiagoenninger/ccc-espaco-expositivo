import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const raiz = join(import.meta.dirname, "..", "..");
const pacote = JSON.parse(readFileSync(join(raiz, "package.json"), "utf8"));

describe("contrato exposto para o Dashboard", () => {
  it("expõe só o domínio (normalize e defaults), sem os tokens visuais", () => {
    expect(Object.keys(pacote.exports).sort()).toEqual([
      "./domain/defaults",
      "./domain/normalize",
    ]);
  });

  it("cada entrada aponta para um arquivo existente", () => {
    for (const destino of Object.values(pacote.exports))
      expect(existsSync(join(raiz, destino))).toBe(true);
  });

  it("normalizeExhibition, pelo caminho exposto, aceita o conteúdo demonstrativo sem avisos", async () => {
    const { normalizeExhibition } = await import(
      join(raiz, pacote.exports["./domain/normalize"])
    );
    const json = JSON.parse(
      readFileSync(join(raiz, "public", "content", "exhibition.json"), "utf8"),
    );
    expect(normalizeExhibition(json).warnings).toEqual([]);
  });

  it("defaults expõe os valores usados pelo Dashboard", async () => {
    const defaults = await import(
      join(raiz, pacote.exports["./domain/defaults"])
    );
    expect(defaults.DEFAULT_IDLE_SECONDS).toBe(90);
    expect(defaults.DEFAULT_INSTITUTION).toBe("Centro Cultural de Cubatão");
  });
});
