import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Gallery } from "./Gallery";

const fotos = (n) =>
  Array.from({ length: n }, (_, i) => ({
    src: `/f${i + 1}.jpg`,
    thumb: `/m${i + 1}.jpg`,
    alt: `Alt ${i + 1}`,
    title: `Título ${i + 1}`,
    year: `19${50 + i}`,
    text: `Texto ${i + 1}`,
    credit: `Crédito ${i + 1}`,
  }));

describe("Gallery", () => {
  it("começa na primeira foto com contador, legenda e miniatura ativa", () => {
    render(<Gallery photos={fotos(6)} />);
    expect(screen.getByLabelText("Fotografia 1 de 6")).toHaveTextContent(
      "01/ 06",
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Título 1" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Fotografia 1 de 6/ }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: /Fotografia 2 de 6/ }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("empilha todas as fotos e marca só a ativa como visível", () => {
    const { container } = render(<Gallery photos={fotos(4)} />);
    const camadas = container.querySelectorAll('img[class*="layer"]');
    expect(camadas).toHaveLength(4);
    expect(camadas[0]).toHaveClass("layerActive");
    expect(camadas[1]).not.toHaveClass("layerActive");
    expect(camadas[1]).toHaveAttribute("aria-hidden", "true");
  });

  it("trocar a miniatura atualiza foto, contador, legenda e aria-pressed", () => {
    const { container } = render(<Gallery photos={fotos(6)} />);
    fireEvent.click(screen.getByRole("button", { name: /Fotografia 3 de 6/ }));
    expect(screen.getByLabelText("Fotografia 3 de 6")).toHaveTextContent(
      "03/ 06",
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Título 3" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Texto 3")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Fotografia 3 de 6/ }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: /Fotografia 1 de 6/ }),
    ).toHaveAttribute("aria-pressed", "false");
    expect(container.querySelectorAll('img[class*="layer"]')[2]).toHaveClass(
      "layerActive",
    );
  });

  it("a legenda é remontada a cada troca (reinicia o ee-fade)", () => {
    const { container } = render(<Gallery photos={fotos(3)} />);
    const antes = container.querySelector(".caption > div");
    fireEvent.click(screen.getByRole("button", { name: /Fotografia 2 de 3/ }));
    expect(container.querySelector(".caption > div")).not.toBe(antes);
  });

  it("miniaturas usam thumb e, sem ela, a foto principal", () => {
    const lista = fotos(2);
    delete lista[1].thumb;
    const { container } = render(<Gallery photos={lista} />);
    const thumbs = container.querySelectorAll(".thumbImg");
    expect(thumbs[0]).toHaveAttribute("src", "/m1.jpg");
    expect(thumbs[1]).toHaveAttribute("src", "/f2.jpg");
  });

  it("modo controlado: o pai decide o índice e recebe onChange", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Gallery photos={fotos(4)} index={1} onChange={onChange} />,
    );
    expect(screen.getByLabelText("Fotografia 2 de 4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Fotografia 4 de 4/ }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(screen.getByLabelText("Fotografia 2 de 4")).toBeInTheDocument();
    rerender(<Gallery photos={fotos(4)} index={3} onChange={onChange} />);
    expect(screen.getByLabelText("Fotografia 4 de 4")).toBeInTheDocument();
  });

  it("tocar na foto já ativa não dispara onChange", () => {
    const onChange = vi.fn();
    render(<Gallery photos={fotos(3)} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Fotografia 1 de 3/ }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("corrige índices inválidos", () => {
    const { rerender } = render(<Gallery photos={fotos(3)} index={99} />);
    expect(screen.getByLabelText("Fotografia 3 de 3")).toBeInTheDocument();
    rerender(<Gallery photos={fotos(3)} index={-4} />);
    expect(screen.getByLabelText("Fotografia 1 de 3")).toBeInTheDocument();
    rerender(<Gallery photos={fotos(3)} index={Number.NaN} />);
    expect(screen.getByLabelText("Fotografia 1 de 3")).toBeInTheDocument();
  });

  it("com uma só foto não mostra trilho nem contador", () => {
    const { container } = render(<Gallery photos={fotos(1)} />);
    expect(screen.queryByRole("group", { name: "Miniaturas" })).toBeNull();
    expect(container.querySelector(".counter")).toBeNull();
    expect(
      screen.getByRole("heading", { level: 3, name: "Título 1" }),
    ).toBeInTheDocument();
  });

  it("sem fotos não renderiza nada", () => {
    const { container } = render(<Gallery photos={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("aceita qualquer quantidade de fotos (20) e zeros à esquerda no contador", () => {
    render(<Gallery photos={fotos(20)} defaultIndex={8} />);
    expect(screen.getByLabelText("Fotografia 9 de 20")).toHaveTextContent(
      "09/ 20",
    );
    expect(screen.getAllByRole("button")).toHaveLength(20);
  });

  it("showCaption={false} esconde a legenda", () => {
    render(<Gallery photos={fotos(2)} showCaption={false} />);
    expect(screen.queryByRole("heading", { level: 3 })).toBeNull();
  });

  it("usa a altura e a largura do trilho recebidas", () => {
    const { container } = render(
      <Gallery photos={fotos(2)} height={900} railWidth={200} />,
    );
    expect(container.querySelector(".grid")).toHaveStyle({
      height: "900px",
      gridTemplateColumns: "minmax(0, 1fr) 200px",
    });
  });
});
