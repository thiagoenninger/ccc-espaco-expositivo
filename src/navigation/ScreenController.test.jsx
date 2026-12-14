import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { vi } from "vitest";
import { exposicaoDemo } from "../test/fixtures";
import { ScreenController } from "./ScreenController";

const entrar = () =>
  fireEvent.click(screen.getByRole("button", { name: "Entrar na exposição" }));
const avancar = (ms) => act(() => vi.advanceTimersByTime(ms));
const naHome = () =>
  screen.queryByRole("button", { name: "Entrar na exposição" }) !== null;
const emDetalhes = () =>
  screen.queryByRole("heading", { name: "Sobre a exposição" }) !== null;

describe("ScreenController", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("Home → Detalhes só depois do fade-out de 400 ms", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    expect(naHome()).toBe(true);
    expect(
      screen
        .getByRole("button", { name: "Entrar na exposição" })
        .closest(".tela"),
    ).toHaveClass("saindo");
    avancar(399);
    expect(naHome()).toBe(true);
    avancar(1);
    expect(emDetalhes()).toBe(true);
    expect(
      screen.getByRole("button", { name: "Início" }).closest(".tela"),
    ).toHaveClass("entrando");
  });

  it("o botão Início volta à Home", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    avancar(400);
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    avancar(400);
    expect(naHome()).toBe(true);
  });

  it("toques repetidos durante a transição não a duplicam", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    entrar();
    avancar(400);
    expect(emDetalhes()).toBe(true);
    avancar(5000);
    expect(emDetalhes()).toBe(true);
  });

  it("volta sozinho à Home depois de 90 s sem interação", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    avancar(400);
    avancar(89_999);
    expect(emDetalhes()).toBe(true);
    avancar(1);
    avancar(400);
    expect(naHome()).toBe(true);
  });

  it("interação reinicia os 90 s", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    avancar(400);
    avancar(80_000);
    act(() => {
      window.dispatchEvent(new Event("touchmove"));
    });
    avancar(80_000);
    expect(emDetalhes()).toBe(true);
    avancar(10_000 + 400);
    expect(naHome()).toBe(true);
  });

  it("na Home não há contagem de ociosidade", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    avancar(600_000);
    expect(naHome()).toBe(true);
  });

  it("respeita o idleSeconds do conteúdo", () => {
    const rapido = { ...exposicaoDemo, settings: { idleSeconds: 10 } };
    render(<ScreenController exhibition={rapido} />);
    entrar();
    avancar(400);
    avancar(10_000 + 400);
    expect(naHome()).toBe(true);
  });

  it("ao voltar à Home, a galeria reinicia na primeira foto", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    avancar(400);
    fireEvent.click(screen.getByRole("button", { name: /Fotografia 3 de 6/ }));
    expect(screen.getByLabelText("Fotografia 3 de 6")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    avancar(400);
    entrar();
    avancar(400);
    expect(screen.getByLabelText("Fotografia 1 de 6")).toBeInTheDocument();
  });

  it("desmontar no meio da transição não gera erro", () => {
    const { unmount } = render(<ScreenController exhibition={exposicaoDemo} />);
    entrar();
    unmount();
    expect(() => avancar(1000)).not.toThrow();
  });
});
