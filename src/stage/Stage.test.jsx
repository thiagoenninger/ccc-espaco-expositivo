import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { calcularEscala } from "./constants";
import { Stage } from "./Stage";

describe("calcularEscala", () => {
  it.each([
    [1080, 1920, 1],
    [540, 960, 0.5],
    [1920, 1080, 1080 / 1920],
    [1000, 3000, 1000 / 1080],
    [2160, 3840, 2],
  ])("janela %i×%i → %d", (w, h, esperado) => {
    expect(calcularEscala(w, h)).toBeCloseTo(esperado, 6);
  });

  it("usa 1 quando a janela ainda não tem tamanho", () => {
    expect(calcularEscala(0, 0)).toBe(1);
  });
});

describe("Stage", () => {
  const original = { w: window.innerWidth, h: window.innerHeight };
  afterEach(() => {
    window.innerWidth = original.w;
    window.innerHeight = original.h;
  });

  it("renderiza o conteúdo dentro do palco", () => {
    render(
      <Stage>
        <p>conteúdo</p>
      </Stage>,
    );
    expect(screen.getByTestId("stage")).toContainElement(
      screen.getByText("conteúdo"),
    );
  });

  it("atualiza a escala quando a janela muda de tamanho", () => {
    window.innerWidth = 540;
    window.innerHeight = 960;
    const { container } = render(<Stage />);
    expect(container.firstChild.style.getPropertyValue("--stage-scale")).toBe(
      "0.5",
    );

    act(() => {
      window.innerWidth = 1080;
      window.innerHeight = 3000;
      window.dispatchEvent(new Event("resize"));
    });
    expect(container.firstChild.style.getPropertyValue("--stage-scale")).toBe(
      "1",
    );
  });
});
