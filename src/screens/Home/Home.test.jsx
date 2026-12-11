import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { exposicaoDemo } from "../../test/fixtures";
import { Home } from "./Home";

describe("Home", () => {
  it("mostra instituição, sala, status, título, subtítulo e período", () => {
    render(<Home exhibition={exposicaoDemo} onEnter={() => {}} />);
    expect(screen.getByText("Centro Cultural de Cubatão")).toBeInTheDocument();
    expect(screen.getByText("Sala 01")).toBeInTheDocument();
    expect(
      screen.getByText("Em cartaz · Espaço Expositivo"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Fotografias 1950–2020 · 14 mar — 28 jun 2026"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Toque para entrar na exposição"),
    ).toBeInTheDocument();
  });

  it("respeita as quebras manuais do título", () => {
    render(<Home exhibition={exposicaoDemo} onEnter={() => {}} />);
    const linhas = screen
      .getByRole("heading", { level: 1 })
      .querySelectorAll(".linha");
    expect(Array.from(linhas).map((l) => l.textContent)).toEqual([
      "Cubatão,",
      "entre a serra",
      "e o mar",
    ]);
  });

  it("sem quebras manuais mostra o título corrido", () => {
    render(
      <Home
        exhibition={{ ...exposicaoDemo, titleLinesHome: [] }}
        onEnter={() => {}}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Cubatão, entre a serra e o mar",
    );
  });

  it('a tela inteira é um botão "Entrar na exposição"', () => {
    const onEnter = vi.fn();
    render(<Home exhibition={exposicaoDemo} onEnter={onEnter} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Entrar na exposição" }),
    );
    expect(onEnter).toHaveBeenCalledTimes(1);
  });

  it("carrega a imagem da Home a partir do conteúdo", () => {
    render(<Home exhibition={exposicaoDemo} onEnter={() => {}} />);
    expect(
      screen
        .getByAltText("Imagem demonstrativa da exposição")
        .getAttribute("src"),
    ).toContain("content/media/home.svg");
  });

  it("funciona sem imagem (conteúdo incompleto)", () => {
    render(
      <Home
        exhibition={{ ...exposicaoDemo, homeImage: null }}
        onEnter={() => {}}
      />,
    );
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
