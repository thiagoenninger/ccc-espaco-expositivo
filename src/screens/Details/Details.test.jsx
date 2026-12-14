import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { exposicaoDemo } from "../../test/fixtures";
import { Details } from "./Details";

describe("Details", () => {
  it("mostra o herói com identificação, título e curadoria/período", () => {
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    expect(screen.getByText("Em cartaz · Sala 01")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Cubatão, entre a serra e o mar",
    );
    expect(
      screen.getByText("Curadoria Equipe de demonstração · 14.03 — 28.06.2026"),
    ).toBeInTheDocument();
    expect(screen.getByText("Centro Cultural de Cubatão")).toBeInTheDocument();
  });

  it("respeita as quebras do título do herói", () => {
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    const linhas = screen
      .getByRole("heading", { level: 1 })
      .querySelectorAll(".linha");
    expect(Array.from(linhas).map((l) => l.textContent)).toEqual([
      "Cubatão, entre",
      "a serra e o mar",
    ]);
  });

  it("mostra a sinopse depois do herói", () => {
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    const sinopse = screen.getByRole("heading", { name: "Sobre a exposição" });
    const titulo = screen.getByRole("heading", { level: 1 });
    expect(
      titulo.compareDocumentPosition(sinopse) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      screen.getByText(/Conteúdo demonstrativo: uma frase de abertura/),
    ).toBeInTheDocument();
  });

  it('o botão "Início" chama onBack', () => {
    const onBack = vi.fn();
    render(<Details exhibition={exposicaoDemo} onBack={onBack} />);
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it("sem curador mostra só o período; sem sinopse omite a seção", () => {
    render(
      <Details
        exhibition={{
          ...exposicaoDemo,
          curator: "",
          synopsisLead: "",
          synopsisBody: [],
        }}
        onBack={() => {}}
      />,
    );
    expect(screen.getByText("14.03 — 28.06.2026")).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Sobre a exposição" }),
    ).toBeNull();
  });
});
