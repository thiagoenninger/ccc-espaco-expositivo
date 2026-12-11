import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";
import { repositorioDemo } from "./test/fixtures";

describe("App", () => {
  it("carrega o conteúdo e mostra a Home", async () => {
    render(<App repository={repositorioDemo()} />);
    expect(
      await screen.findByRole("button", { name: "Entrar na exposição" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Cubatão, entre a serra e o mar",
    );
  });
});
