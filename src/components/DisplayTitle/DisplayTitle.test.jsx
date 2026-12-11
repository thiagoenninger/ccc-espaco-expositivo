import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DisplayTitle } from "./DisplayTitle";

describe("DisplayTitle", () => {
  it("é h1 e tamanho xl por padrão", () => {
    render(<DisplayTitle>Cubatão</DisplayTitle>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("xl");
  });

  it("mantém o conteúdo em caixa normal (maiúsculas vêm do CSS)", () => {
    render(<DisplayTitle>Cubatão</DisplayTitle>);
    expect(screen.getByRole("heading").textContent).toBe("Cubatão");
  });

  it("respeita as quebras manuais", () => {
    render(<DisplayTitle lines={["Cubatão,", "entre a serra", "e o mar"]} />);
    const linhas = screen.getByRole("heading").querySelectorAll(".linha");
    expect(Array.from(linhas).map((l) => l.textContent)).toEqual([
      "Cubatão,",
      "entre a serra",
      "e o mar",
    ]);
  });

  it("o texto lido pelas tecnologias assistivas mantém espaços entre as linhas", () => {
    render(<DisplayTitle lines={["Cubatão,", "entre a serra", "e o mar"]} />);
    expect(screen.getByRole("heading").textContent).toBe(
      "Cubatão, entre a serra e o mar",
    );
  });

  it("aceita outros níveis e tamanhos", () => {
    render(
      <DisplayTitle as="h3" size="m">
        Foto
      </DisplayTitle>,
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveClass("m");
  });
});
