import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LogoSlot } from "./LogoSlot";

describe("LogoSlot", () => {
  it("sem src mostra o placeholder LOGO com o tamanho padrão", () => {
    render(<LogoSlot alt="Prefeitura" />);
    const slot = screen.getByRole("img", { name: "Prefeitura" });
    expect(slot).toHaveTextContent("LOGO");
    expect(slot).toHaveStyle({ width: "150px", height: "72px" });
  });

  it("com src mostra a imagem com altura fixa de 72 px e largura máxima de 1,6× a largura", () => {
    render(<LogoSlot src="/logo.svg" alt="Prefeitura" />);
    const img = screen.getByRole("img", { name: "Prefeitura" });
    expect(img.tagName).toBe("IMG");
    expect(img).toHaveStyle({ height: "72px", maxWidth: "240px" });
  });
});
