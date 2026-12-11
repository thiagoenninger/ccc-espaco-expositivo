import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MetaLine } from "./MetaLine";

describe("MetaLine", () => {
  it('junta os itens com " · " e ignora vazios', () => {
    render(
      <MetaLine
        items={["Fotografias 1950–2020", "", undefined, "14 mar — 28 jun 2026"]}
      />,
    );
    expect(
      screen.getByText("Fotografias 1950–2020 · 14 mar — 28 jun 2026"),
    ).toBeInTheDocument();
  });

  it("aceita texto direto e tamanho l", () => {
    render(
      <MetaLine size="l" tone="secondary">
        Período
      </MetaLine>,
    );
    expect(screen.getByText("Período")).toHaveClass("l", "secondary");
  });
});
