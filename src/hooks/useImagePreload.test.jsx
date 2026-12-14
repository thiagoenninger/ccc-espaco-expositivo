import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useImagePreload } from "./useImagePreload";

describe("useImagePreload", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("cria uma imagem por URL, decodifica e ignora vazios", () => {
    const criadas = [];
    class FakeImage {
      constructor() {
        this.decode = vi.fn(() => Promise.resolve());
        criadas.push(this);
      }
    }
    vi.stubGlobal("Image", FakeImage);
    renderHook(() => useImagePreload(["a.jpg", undefined, "b.jpg", ""]));
    expect(criadas.map((i) => i.src)).toEqual(["a.jpg", "b.jpg"]);
    expect(criadas.every((i) => i.decode.mock.calls.length === 1)).toBe(true);
  });

  it("não recria as imagens quando a lista tem o mesmo conteúdo", () => {
    let total = 0;
    class FakeImage {
      constructor() {
        total += 1;
        this.decode = () => Promise.resolve();
      }
    }
    vi.stubGlobal("Image", FakeImage);
    const { rerender } = renderHook(({ urls }) => useImagePreload(urls), {
      initialProps: { urls: ["a.jpg", "b.jpg"] },
    });
    rerender({ urls: ["a.jpg", "b.jpg"] });
    expect(total).toBe(2);
  });

  it("não quebra quando decode falha ou não existe", () => {
    class FakeImage {
      constructor() {
        this.decode = () => Promise.reject(new Error("x"));
      }
    }
    vi.stubGlobal("Image", FakeImage);
    expect(() => renderHook(() => useImagePreload(["a.jpg"]))).not.toThrow();
  });
});
