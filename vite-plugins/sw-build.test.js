import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  hashDeArquivos,
  listarArquivos,
  montarServiceWorker,
} from "./sw-build";

const modelo = readFileSync(
  join(import.meta.dirname, "sw-template.js"),
  "utf8",
);

/**
 * Compara código sem depender da formatação: ignora espaços e quebras de linha e aceita aspas
 * simples ou duplas. Assim um formatador (ex.: Prettier ao salvar) não quebra o teste,
 * mas qualquer mudança real no código continua sendo detectada.
 */
const normalizar = (codigo) => codigo.replace(/\s+/g, "").replace(/"/g, "'");

function pastaDeTeste() {
  const dir = mkdtempSync(join(tmpdir(), "sw-"));
  mkdirSync(join(dir, "assets"));
  writeFileSync(join(dir, "index.html"), "<html>");
  writeFileSync(join(dir, "assets", "a.js"), "a");
  writeFileSync(join(dir, "sw.js"), "velho");
  return dir;
}

describe("listarArquivos", () => {
  it("lista recursivamente, em ordem, sem o sw.js", () => {
    const dir = pastaDeTeste();
    expect(listarArquivos(dir)).toEqual([
      join(dir, "assets", "a.js"),
      join(dir, "index.html"),
    ]);
  });
});

describe("hashDeArquivos", () => {
  it("é estável e muda quando o conteúdo muda", () => {
    const dir = pastaDeTeste();
    const h1 = hashDeArquivos(dir, listarArquivos(dir));
    expect(hashDeArquivos(dir, listarArquivos(dir))).toBe(h1);
    expect(h1).toMatch(/^[0-9a-f]{12}$/);
    writeFileSync(join(dir, "assets", "a.js"), "b");
    expect(hashDeArquivos(dir, listarArquivos(dir))).not.toBe(h1);
  });
});

describe("montarServiceWorker", () => {
  const urls = ["./", "./index.html", "./assets/a.js"];

  it("preenche versão e lista de arquivos", () => {
    const sw = montarServiceWorker(modelo, "abc123abc123", urls);
    expect(normalizar(sw)).toContain(
      normalizar("const CACHE = 'espaco-expositivo-abc123abc123';"),
    );
    expect(normalizar(sw)).toContain(
      normalizar(`const ARQUIVOS = ${JSON.stringify(urls)};`),
    );
  });

  it("não deixa marcadores sem substituir", () => {
    const sw = montarServiceWorker(modelo, "abc123abc123", urls);
    expect(sw).not.toMatch(/__VERSAO__|__ARQUIVOS__/);
  });

  it("gera JavaScript válido", () => {
    const sw = montarServiceWorker(modelo, "abc123abc123", urls);
    expect(() => new Function(sw)).not.toThrow();
  });

  it("só substitui a primeira ocorrência (o modelo cita os marcadores uma única vez)", () => {
    expect(modelo.match(/__VERSAO__/g)).toHaveLength(1);
    expect(modelo.match(/__ARQUIVOS__/g)).toHaveLength(1);
  });

  it('trata o conteúdo editável com "cache depois rede" e o app com "cache primeiro"', () => {
    expect(normalizar(modelo)).toContain(
      normalizar("pathname.includes('/content/')"),
    );
    expect(modelo).toContain("cacheDepoisRede");
    expect(modelo).toContain("cachePrimeiro");
  });
});
