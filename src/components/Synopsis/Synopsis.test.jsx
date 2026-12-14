import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Synopsis } from "./Synopsis";

describe("Synopsis", () => {
  it("mostra rótulo, lead e parágrafos", () => {
    render(
      <Synopsis lead="Frase de abertura." body={["Primeiro.", "Segundo."]} />,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Sobre a exposição" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Frase de abertura.")).toBeInTheDocument();
    expect(screen.getByText("Primeiro.")).toBeInTheDocument();
    expect(screen.getByText("Segundo.")).toBeInTheDocument();
  });

  it("usa duas colunas por padrão e aceita uma", () => {
    const { container, rerender } = render(<Synopsis lead="a" body={["b"]} />);
    expect(container.querySelector(".body")).toHaveStyle({ columnCount: "2" });
    rerender(<Synopsis lead="a" body={["b"]} columns={1} />);
    expect(container.querySelector(".body")).toHaveStyle({ columnCount: "1" });
  });

  it("aceita o corpo como texto simples e omite partes ausentes", () => {
    const { container } = render(<Synopsis body="Só texto." />);
    expect(screen.getByText("Só texto.")).toBeInTheDocument();
    expect(container.querySelector(".lead")).toBeNull();
  });

  it("permite trocar o rótulo", () => {
    render(<Synopsis label="Sobre a mostra" lead="x" />);
    expect(
      screen.getByRole("heading", { name: "Sobre a mostra" }),
    ).toBeInTheDocument();
  });
});
