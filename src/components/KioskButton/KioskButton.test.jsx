import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { KioskButton } from "./KioskButton";

describe("KioskButton", () => {
  it("dispara onClick", () => {
    const onClick = vi.fn();
    render(<KioskButton onClick={onClick}>Início</KioskButton>);
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('mostra a seta tipográfica antes do texto em "back"', () => {
    render(<KioskButton direction="back">Início</KioskButton>);
    expect(screen.getByRole("button").textContent).toBe("←Início");
  });

  it('mostra a seta depois do texto em "forward" e nenhuma em "none"', () => {
    const { rerender } = render(
      <KioskButton direction="forward">Avançar</KioskButton>,
    );
    expect(screen.getByRole("button").textContent).toBe("Avançar→");
    rerender(<KioskButton>Avançar</KioskButton>);
    expect(screen.getByRole("button").textContent).toBe("Avançar");
  });

  it("a seta é decorativa (não entra no nome acessível)", () => {
    render(<KioskButton direction="back">Início</KioskButton>);
    expect(screen.getByRole("button", { name: "Início" })).toBeInTheDocument();
  });
});
