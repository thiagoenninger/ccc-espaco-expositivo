import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SponsorFooter } from "./SponsorFooter";

const grupos = [
  { label: "Realização", logos: [{ alt: "Prefeitura" }] },
  {
    label: "Apoio",
    logos: [{ alt: "Apoio 1" }, { src: "/apoio2.svg", alt: "Apoio 2" }],
  },
];

describe("SponsorFooter", () => {
  it("mostra rótulos e logos de cada grupo", () => {
    render(<SponsorFooter groups={grupos} />);
    expect(screen.getByText("Realização")).toBeInTheDocument();
    expect(screen.getByText("Apoio")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Prefeitura" })).toHaveTextContent(
      "LOGO",
    );
    expect(screen.getByRole("img", { name: "Apoio 2" }).tagName).toBe("IMG");
  });

  it("aceita qualquer quantidade de grupos e logos", () => {
    const muitos = Array.from({ length: 7 }, (_, i) => ({
      label: `Grupo ${i}`,
      logos: Array.from({ length: 5 }, (_, j) => ({ alt: `Logo ${i}-${j}` })),
    }));
    render(<SponsorFooter groups={muitos} />);
    expect(screen.getAllByRole("img")).toHaveLength(35);
  });

  it("grupo sem rótulo não cria rótulo vazio", () => {
    const { container } = render(
      <SponsorFooter groups={[{ label: "", logos: [{ alt: "x" }] }]} />,
    );
    expect(container.querySelector(".eyebrow")).toBeNull();
  });

  it("sem grupos não renderiza nada", () => {
    const { container } = render(<SponsorFooter groups={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
