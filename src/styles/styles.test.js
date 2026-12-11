import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(import.meta.dirname, "..");
const lerTokens = () =>
  readFileSync(join(import.meta.dirname, "tokens.css"), "utf8");

/**
 * Compara valores sem depender da formatação: ignora espaços e quebras de linha, aceita aspas
 * simples ou duplas e ".5" ou "0.5". Assim um formatador (ex.: Prettier ao salvar) não quebra o teste,
 * mas qualquer mudança real de valor continua sendo detectada.
 */
const normalizar = (v) =>
  v
    .replace(/\s+/g, "")
    .replace(/"/g, "'")
    .replace(/(^|[^\d])\.(\d)/g, "$10.$2")
    .toLowerCase();

/** Valores exatos do Design System (DESIGN_SYSTEM.md §3). */
const ESPERADO = {
  "--ink-950": "#0f0f0e",
  "--ink-900": "#1b1b19",
  "--ink-850": "#1f1e1c",
  "--ink-800": "#2b2a27",
  "--stone-500": "#8f8b82",
  "--stone-300": "#bdb9b0",
  "--stone-200": "#d6d3cb",
  "--paper-100": "#f1efe8",
  "--surface-base": "var(--ink-950)",
  "--surface-media": "var(--ink-900)",
  "--surface-slot": "var(--ink-850)",
  "--text-primary": "var(--paper-100)",
  "--text-secondary": "var(--stone-200)",
  "--text-tertiary": "var(--stone-300)",
  "--text-muted": "var(--stone-500)",
  "--text-accent": "var(--terracotta-400)",
  "--indicator-active": "var(--terracotta-400)",
  "--border-hairline": "var(--ink-800)",
  "--border-on-media": "rgba(241, 239, 232, 0.3)",
  "--shadow-on-media": "0 1px 12px rgba(0,0,0,.35)",
  "--opacity-inactive": "0.3",
  "--font-display": "'Archivo Narrow', 'Arial Narrow', sans-serif",
  "--font-text": "'Archivo', 'Helvetica Neue', Arial, sans-serif",
  "--size-display-xl": "128px",
  "--size-display-l": "112px",
  "--size-counter": "160px",
  "--size-heading": "50px",
  "--size-lead": "54px",
  "--size-meta": "32px",
  "--size-body": "28px",
  "--size-body-l": "29px",
  "--size-label": "24px",
  "--size-caption": "22px",
  "--size-label-s": "20px",
  "--leading-display": "0.9",
  "--leading-heading": "1",
  "--leading-lead": "1.2",
  "--leading-body": "1.6",
  "--leading-caption": "1.4",
  "--tracking-label": "0.14em",
  "--tracking-display": "-0.01em",
  "--tracking-lead": "-0.015em",
  "--weight-regular": "400",
  "--weight-medium": "500",
  "--weight-display": "600",
  "--stage-width": "1080px",
  "--stage-height": "1920px",
  "--margin-screen": "72px",
  "--space-6": "6px",
  "--space-12": "12px",
  "--space-16": "16px",
  "--space-24": "24px",
  "--space-28": "28px",
  "--space-40": "40px",
  "--space-56": "56px",
  "--space-72": "72px",
  "--space-96": "96px",
  "--space-150": "150px",
  "--space-170": "170px",
  "--touch-min": "88px",
  "--radius": "0",
  "--hairline": "1px",
  "--ease-out": "cubic-bezier(.2,.7,.2,1)",
  "--ease-in-out": "cubic-bezier(.4,0,.2,1)",
  "--dur-press": "180ms",
  "--dur-indicator": "300ms",
  "--dur-text": "400ms",
  "--dur-thumb": "500ms",
  "--dur-enter": "700ms",
  "--dur-photo": "900ms",
  "--dur-photo-scale": "1400ms",
  "--dur-hero": "1600ms",
  "--stagger": "200ms",
  "--idle-timeout": "90s",
};

describe("tokens.css", () => {
  it.each(Object.entries(ESPERADO))(
    "%s tem o valor exato do Design System",
    (nome, valor) => {
      const css = lerTokens();
      const linha = css
        .split("\n")
        .find((l) => l.trim().startsWith(`${nome}:`));
      expect(linha, `${nome} ausente`).toBeDefined();
      expect(
        normalizar(linha.split(":").slice(1).join(":").split(";")[0]),
      ).toBe(normalizar(valor));
    },
  );

  it("mantém os degradês de proteção exatos", () => {
    const css = normalizar(lerTokens());
    expect(css).toContain(
      normalizar(
        "--scrim-hero: linear-gradient(180deg, rgba(15,15,14,.5) 0%, rgba(15,15,14,0) 20%, rgba(15,15,14,0) 50%, #0f0f0e 100%);",
      ),
    );
    expect(css).toContain(
      normalizar(
        "--scrim-fullscreen: linear-gradient(180deg, rgba(10,10,9,.55) 0%, rgba(10,10,9,0) 18%, rgba(10,10,9,0) 45%, rgba(10,10,9,.88) 82%);",
      ),
    );
  });

  it("usa o valor oklch exato da terracota quando o navegador suporta", () => {
    expect(lerTokens()).toMatch(
      /@supports \(color: oklch\(0 0 0\)\)[\s\S]*--terracotta-400: oklch\(0\.72 0\.14 50\);/,
    );
  });

  it("não importa fontes de servidores externos (precisa funcionar offline)", () => {
    expect(lerTokens()).not.toMatch(/googleapis|@import url/);
  });
});

describe("keyframes globais", () => {
  it("definem as quatro animações do Design System", () => {
    const css = readFileSync(
      join(import.meta.dirname, "keyframes.css"),
      "utf8",
    );
    for (const nome of ["ee-pulse", "ee-settle", "ee-rise", "ee-fade"])
      expect(css).toContain(`@keyframes ${nome}`);
  });
});

/** Lista todos os .module.css de src. */
function modulos(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) return modulos(caminho);
    return caminho.endsWith(".module.css") ? [caminho] : [];
  });
}

describe("CSS Modules", () => {
  // Sem global(), a compilação renomeia a animação e ela deixa de existir, sem erro algum.
  it("referenciam os keyframes com global()", () => {
    for (const arquivo of modulos(SRC)) {
      for (const [declaracao] of readFileSync(arquivo, "utf8").matchAll(
        /animation(-name)?:[^;}]*/g,
      )) {
        expect(`${arquivo} ${declaracao}`).toMatch(/global\(|:\s*none/);
      }
    }
  });

  it("não usam cantos arredondados (exceto o ponto circular do TouchPrompt)", () => {
    for (const arquivo of modulos(SRC)) {
      if (arquivo.includes("TouchPrompt")) continue;
      expect(readFileSync(arquivo, "utf8"), arquivo).not.toMatch(
        /border-radius/,
      );
    }
  });
});
