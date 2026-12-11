import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroImage } from "./HeroImage";

describe("HeroImage", () => {
  it("mostra a foto com alt e altura pedida", () => {
    const { container } = render(
      <HeroImage src="/foto.jpg" alt="Vista da serra" height={1180} />,
    );
    expect(screen.getByAltText("Vista da serra")).toHaveAttribute(
      "src",
      "/foto.jpg",
    );
    expect(container.firstChild).toHaveStyle({ height: "1180px" });
  });

  it("aplica o degradê correspondente e o esconde das tecnologias assistivas", () => {
    const { container } = render(
      <HeroImage src="/a.jpg" alt="a" scrim="hero" />,
    );
    const scrim = container.querySelector('[aria-hidden="true"]');
    expect(scrim).toHaveClass("scrimHero");
  });

  it("sem scrim não cria a camada", () => {
    const { container } = render(<HeroImage src="/a.jpg" alt="a" />);
    expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it("animateIn aplica o assentamento da foto", () => {
    const { container } = render(<HeroImage src="/a.jpg" alt="a" animateIn />);
    expect(container.querySelector(".media")).toHaveClass("animate");
  });

  it("renderiza cabeçalho e conteúdo sobrepostos", () => {
    render(
      <HeroImage
        src="/a.jpg"
        alt="a"
        scrim="fullscreen"
        header={<span>cabeçalho</span>}
      >
        <span>conteúdo</span>
      </HeroImage>,
    );
    expect(screen.getByText("cabeçalho")).toBeInTheDocument();
    expect(screen.getByText("conteúdo").parentElement).toHaveClass(
      "contentFullscreen",
    );
  });

  it("se a foto falhar, remove a imagem e mantém o fundo (nunca quebra o layout)", () => {
    render(<HeroImage src="/quebrada.jpg" alt="Quebrada" />);
    fireEvent.error(screen.getByAltText("Quebrada"));
    expect(screen.queryByAltText("Quebrada")).toBeNull();
  });
});
