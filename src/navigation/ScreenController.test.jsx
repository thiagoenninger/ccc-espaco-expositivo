import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { exposicaoDemo } from "../test/fixtures";
import { ScreenController } from "./ScreenController";

describe("ScreenController", () => {
  it("Home → Detalhes → Home", () => {
    render(<ScreenController exhibition={exposicaoDemo} />);
    expect(
      screen.getByRole("button", { name: "Entrar na exposição" }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Entrar na exposição" }),
    );
    expect(
      screen.getByRole("heading", { name: "Sobre a exposição" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Entrar na exposição" }),
    ).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    expect(
      screen.getByRole("button", { name: "Entrar na exposição" }),
    ).toBeInTheDocument();
  });
});
