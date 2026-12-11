import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScreenHeader } from "./ScreenHeader";

describe("ScreenHeader", () => {
  it("mostra os dois lados", () => {
    render(<ScreenHeader left="Centro Cultural de Cubatão" right="Sala 01" />);
    expect(screen.getByText("Centro Cultural de Cubatão")).toBeInTheDocument();
    expect(screen.getByText("Sala 01")).toBeInTheDocument();
  });

  it("aceita nós React", () => {
    render(
      <ScreenHeader left={<button type="button">Início</button>} right="x" />,
    );
    expect(screen.getByRole("button", { name: "Início" })).toBeInTheDocument();
  });
});
