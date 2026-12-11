import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Eyebrow } from "./Eyebrow";

describe("Eyebrow", () => {
  it("usa tom muted e tamanho m por padrão", () => {
    render(<Eyebrow>Sobre a exposição</Eyebrow>);
    const el = screen.getByText("Sobre a exposição");
    expect(el).toHaveClass("muted", "m");
  });

  it("aceita tom e tamanho", () => {
    render(
      <Eyebrow tone="accent" size="s">
        Em cartaz
      </Eyebrow>,
    );
    expect(screen.getByText("Em cartaz")).toHaveClass("accent", "s");
  });

  it("permite trocar o elemento", () => {
    render(<Eyebrow as="h2">Título</Eyebrow>);
    expect(
      screen.getByRole("heading", { level: 2, name: "Título" }),
    ).toBeInTheDocument();
  });
});
