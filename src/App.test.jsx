import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";
import { repositorioDemo } from "./test/fixtures";

describe("App", () => {
  it("carrega o conteúdo e mostra a Home", async () => {
    render(<App repository={repositorioDemo()} />);
    expect(
      await screen.findByRole("button", { name: "Entrar na exposição" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Cubatão, entre a serra e o mar",
    );
  });

  it("navega da Home para Detalhes e volta", async () => {
    render(<App repository={repositorioDemo()} />);
    fireEvent.click(
      await screen.findByRole("button", { name: "Entrar na exposição" }),
    );
    expect(
      await screen.findByRole("heading", { name: "Sobre a exposição" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    expect(
      await screen.findByRole("button", { name: "Entrar na exposição" }),
    ).toBeInTheDocument();
  });
});
