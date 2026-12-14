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

  it("mostra a galeria depois da sinopse, com a primeira foto selecionada", () => {
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    const sinopse = screen.getByRole("heading", { name: "Sobre a exposição" });
    const galeria = screen.getByRole("region", {
      name: "Galeria de fotografias",
    });
    expect(
      sinopse.compareDocumentPosition(galeria) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Fotografia demonstrativa 01",
      }),
    ).toBeInTheDocument();
  });

  it("trocar a miniatura muda o texto da foto", () => {
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Fotografia 4 de 6/ }));
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Fotografia demonstrativa 04",
      }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Fotografia 4 de 6")).toBeInTheDocument();
  });

  it("sem fotos omite a galeria", () => {
    render(
      <Details
        exhibition={{ ...exposicaoDemo, photos: [] }}
        onBack={() => {}}
      />,
    );
    expect(
      screen.queryByRole("region", { name: "Galeria de fotografias" }),
    ).toBeNull();
  });

  it("pré-carrega o herói e todas as fotos e miniaturas ao entrar", () => {
    const criadas = [];
    const Original = globalThis.Image;
    globalThis.Image = class {
      constructor() {
        this.decode = () => Promise.resolve();
        criadas.push(this);
      }
    };
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    globalThis.Image = Original;
    // herói + 6 fotos + 6 miniaturas
    expect(criadas).toHaveLength(13); // logos de demonstração não têm arquivo
  });

  it("mostra o rodapé de patrocinadores por último", () => {
    render(<Details exhibition={exposicaoDemo} onBack={() => {}} />);
    const galeria = screen.getByRole("region", {
      name: "Galeria de fotografias",
    });
    const rodape = screen.getByRole("contentinfo");
    expect(
      galeria.compareDocumentPosition(rodape) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getByText("Patrocínio")).toBeInTheDocument();
  });

  it("sem patrocinadores omite o rodapé", () => {
    render(
      <Details
        exhibition={{ ...exposicaoDemo, sponsors: [] }}
        onBack={() => {}}
      />,
    );
    expect(screen.queryByRole("contentinfo")).toBeNull();
  });
});
