import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PhotoCaption } from "./PhotoCaption";

describe("PhotoCaption", () => {
  it("mostra título, ano, texto e crédito", () => {
    render(
      <PhotoCaption
        title="Vista da serra"
        year="1962"
        text="Texto da foto."
        credit="Foto: Nome · Acervo"
      />,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Vista da serra" }),
    ).toBeInTheDocument();
    expect(screen.getByText("1962")).toBeInTheDocument();
    expect(screen.getByText("Texto da foto.")).toBeInTheDocument();
    expect(screen.getByText("Foto: Nome · Acervo")).toBeInTheDocument();
  });

  it("omite ano, texto e crédito ausentes", () => {
    const { container } = render(<PhotoCaption title="Só título" />);
    expect(container.querySelector(".year")).toBeNull();
    expect(container.querySelector(".text")).toBeNull();
    expect(container.querySelector(".credit")).toBeNull();
  });
});
