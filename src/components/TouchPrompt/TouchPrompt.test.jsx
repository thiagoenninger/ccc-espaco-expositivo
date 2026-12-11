import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TouchPrompt } from "./TouchPrompt";

describe("TouchPrompt", () => {
  it("mostra o convite padrão", () => {
    render(<TouchPrompt />);
    expect(
      screen.getByText("Toque para entrar na exposição"),
    ).toBeInTheDocument();
  });

  it("o ponto pulsante é decorativo", () => {
    const { container } = render(<TouchPrompt />);
    expect(container.querySelector('[aria-hidden="true"]')).toHaveClass("dot");
  });

  it("aceita outro texto", () => {
    render(<TouchPrompt>Toque para começar</TouchPrompt>);
    expect(screen.getByText("Toque para começar")).toBeInTheDocument();
  });
});
