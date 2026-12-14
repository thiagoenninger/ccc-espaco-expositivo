/*
 * Testes de homologação: estresse de conteúdo e regras do Design System
 * que valem para o projeto inteiro.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { normalizeExhibition } from "./domain/normalize";
import { Details } from "./screens/Details/Details";
import { Home } from "./screens/Home/Home";
import { demoBruto } from "./test/fixtures";

const comFotos = (n) => ({
  ...demoBruto,
  photos: Array.from({ length: n }, (_, i) => ({
    src: `media/foto-0${(i % 6) + 1}.svg`,
    title: `Foto ${i + 1}`,
    text: `Texto da foto ${i + 1}`,
  })),
});
const exposicao = (bruto) => normalizeExhibition(bruto).exhibition;

describe("estresse de conteúdo", () => {
  it("1 foto: galeria sem trilho e sem contador", () => {
    render(<Details exhibition={exposicao(comFotos(1))} onBack={() => {}} />);
    expect(screen.queryByRole("group", { name: "Miniaturas" })).toBeNull();
    expect(
      screen.getByRole("heading", { level: 3, name: "Foto 1" }),
    ).toBeInTheDocument();
  });

  it("20 fotos: 20 miniaturas e troca funcionando até a última", () => {
    render(<Details exhibition={exposicao(comFotos(20))} onBack={() => {}} />);
    const botoes = screen.getAllByRole("button", {
      name: /Fotografia \d+ de 20/,
    });
    expect(botoes).toHaveLength(20);
    fireEvent.click(botoes[19]);
    expect(screen.getByLabelText("Fotografia 20 de 20")).toHaveTextContent(
      "20/ 20",
    );
  });

  it("textos muito longos não quebram a renderização", () => {
    const longo = "palavra ".repeat(400);
    const bruto = {
      ...comFotos(3),
      title: longo,
      titleLinesHome: [],
      titleLinesHero: [],
      synopsisLead: longo,
      synopsisBody: [longo, longo],
    };
    bruto.photos[0].text = longo;
    bruto.photos[0].title = longo;
    expect(() =>
      render(<Details exhibition={exposicao(bruto)} onBack={() => {}} />),
    ).not.toThrow();
  });

  it("muitos patrocinadores (10 grupos × 6 logos)", () => {
    const sponsors = Array.from({ length: 10 }, (_, g) => ({
      label: `Grupo ${g}`,
      logos: Array.from({ length: 6 }, (_, l) => ({ alt: `Logo ${g}-${l}` })),
    }));
    render(
      <Details
        exhibition={exposicao({ ...demoBruto, sponsors })}
        onBack={() => {}}
      />,
    );
    expect(screen.getAllByRole("img", { name: /^Logo \d-\d$/ })).toHaveLength(
      60,
    );
  });

  it.each([
    [undefined],
    [null],
    [{}],
    [{ title: "Só o título" }],
    ["lixo"],
    [[]],
  ])("conteúdo %j: Home e Detalhes renderizam sem erro", (bruto) => {
    const ex = exposicao(bruto);
    const home = render(<Home exhibition={ex} onEnter={() => {}} />);
    expect(
      screen.getByRole("button", { name: "Entrar na exposição" }),
    ).toBeInTheDocument();
    home.unmount();
    render(<Details exhibition={ex} onBack={() => {}} />);
    expect(screen.getByRole("button", { name: "Início" })).toBeInTheDocument();
  });
});

/** Todos os .module.css de src. */
function modulos(dir = join(import.meta.dirname)) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) return modulos(caminho);
    return caminho.endsWith(".module.css") ? [caminho] : [];
  });
}
const css = (arquivo) => readFileSync(arquivo, "utf8");

describe("regras do Design System em todos os CSS Modules", () => {
  it("não usam cores soltas: tudo vem dos tokens (exceção: letterbox #000 e o degradê do contador)", () => {
    for (const arquivo of modulos()) {
      const semComentarios = css(arquivo).replace(/\/\*[\s\S]*?\*\//g, "");
      const cores =
        semComentarios.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) ?? [];
      const permitidas = arquivo.endsWith("Stage.module.css")
        ? ["#000"]
        : arquivo.endsWith("Gallery.module.css")
          ? ["rgba(15, 15, 14, 0.55)", "rgba(15, 15, 14, 0)"]
          : [];
      expect(
        cores.filter((c) => !permitidas.includes(c)),
        arquivo,
      ).toEqual([]);
    }
  });

  it("não têm sombras, desfoque nem filtros (proibidos); text-shadow só no contador da galeria", () => {
    for (const arquivo of modulos()) {
      const texto = css(arquivo).replace(/\/\*[\s\S]*?\*\//g, "");
      expect(texto, arquivo).not.toMatch(
        /box-shadow|backdrop-filter|filter:|blur\(/,
      );
      if (!arquivo.endsWith("Gallery.module.css"))
        expect(texto, arquivo).not.toMatch(/text-shadow/);
    }
  });

  it("as únicas bordas são o fio do rodapé e o fio do TouchPrompt", () => {
    for (const arquivo of modulos()) {
      const texto = css(arquivo).replace(/\/\*[\s\S]*?\*\//g, "");
      const permitido =
        arquivo.endsWith("SponsorFooter.module.css") ||
        arquivo.endsWith("TouchPrompt.module.css");
      if (!permitido)
        expect(texto, arquivo).not.toMatch(
          /border(-top|-bottom|-left|-right)?\s*:/,
        );
    }
  });

  it("só animam opacity e transform", () => {
    for (const arquivo of modulos()) {
      const texto = css(arquivo).replace(/\/\*[\s\S]*?\*\//g, "");
      for (const [, valor] of texto.matchAll(
        /transition(?:-property)?:\s*([^;]+);/g,
      )) {
        const propriedades = valor
          .split(",")
          .map((p) => p.trim().split(/\s+/)[0]);
        for (const p of propriedades)
          expect(["opacity", "transform"], `${arquivo}: ${p}`).toContain(p);
      }
    }
  });

  it("botões de toque respeitam o alvo mínimo de 88 px", () => {
    expect(
      css(
        join(
          import.meta.dirname,
          "components/KioskButton/KioskButton.module.css",
        ),
      ),
    ).toContain("min-height: var(--touch-min)");
    expect(
      css(
        join(
          import.meta.dirname,
          "components/ScreenHeader/ScreenHeader.module.css",
        ),
      ),
    ).toContain("min-height: var(--touch-min)");
  });
});

describe("conteúdo demonstrativo", () => {
  it("está marcado como demonstrativo e não contém texto curatorial definitivo", () => {
    const ex = exposicao(demoBruto);
    expect(ex.demo).toBe(true);
    expect(ex.photos.every((p) => /demonstrativ/i.test(p.title))).toBe(true);
  });
});
