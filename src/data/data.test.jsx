import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExhibitionProvider } from "./ExhibitionProvider";
import { createJsonRepository } from "./jsonRepository";
import { mediaUrl } from "./mediaUrl";
import { useExhibition } from "./useExhibition";

describe("mediaUrl", () => {
  it("resolve caminho relativo a partir da base", () => {
    expect(mediaUrl("media/foto-01.svg", "./")).toBe(
      "./content/media/foto-01.svg",
    );
    expect(mediaUrl("./media/foto-01.svg", "/espaco/")).toBe(
      "/espaco/content/media/foto-01.svg",
    );
    expect(mediaUrl("media/a.svg", "/espaco")).toBe(
      "/espaco/content/media/a.svg",
    );
  });
  it("deixa URLs absolutas como estão", () => {
    for (const url of [
      "https://cdn.exemplo.com/a.jpg",
      "data:image/png;base64,AAA",
      "/fora/a.jpg",
      "blob:x",
    ]) {
      expect(mediaUrl(url, "./")).toBe(url);
    }
  });
  it("devolve undefined sem src", () => {
    expect(mediaUrl("", "./")).toBeUndefined();
    expect(mediaUrl(undefined, "./")).toBeUndefined();
  });
});

describe("createJsonRepository", () => {
  const resposta = (corpo, ok = true, status = 200) => ({
    ok,
    status,
    json: () => Promise.resolve(corpo),
  });

  it("entrega o JSON bruto e permite cancelar", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(resposta({ title: "X" }));
    const repo = createJsonRepository({ fetchImpl, base: "./" });
    const onData = vi.fn();
    repo.subscribe(onData, vi.fn());
    await waitFor(() => expect(onData).toHaveBeenCalledWith({ title: "X" }));
    expect(fetchImpl).toHaveBeenCalledWith("./content/exhibition.json", {
      cache: "no-cache",
    });

    const onData2 = vi.fn();
    repo.subscribe(onData2, vi.fn())();
    await new Promise((r) => setTimeout(r, 10));
    expect(onData2).not.toHaveBeenCalled();
  });

  it("informa erro HTTP e erro de rede", async () => {
    const onError = vi.fn();
    createJsonRepository({
      fetchImpl: () => Promise.resolve(resposta({}, false, 404)),
      base: "./",
    }).subscribe(vi.fn(), onError);
    await waitFor(() => expect(onError).toHaveBeenCalled());
    expect(onError.mock.calls[0][0].message).toMatch(/404/);

    const onError2 = vi.fn();
    createJsonRepository({
      fetchImpl: () => Promise.reject(new Error("offline")),
      base: "./",
    }).subscribe(vi.fn(), onError2);
    await waitFor(() => expect(onError2).toHaveBeenCalled());
  });

  it("informa JSON inválido como erro", async () => {
    const onError = vi.fn();
    const fetchImpl = () =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.reject(new SyntaxError("JSON")),
      });
    createJsonRepository({ fetchImpl, base: "./" }).subscribe(vi.fn(), onError);
    await waitFor(() => expect(onError).toHaveBeenCalled());
  });
});

function Sonda() {
  const { status, exhibition, warnings } = useExhibition();
  return <p>{`${status}|${exhibition?.title ?? "-"}|${warnings.length}`}</p>;
}

describe("ExhibitionProvider", () => {
  it("começa em loading e passa a ready com o conteúdo normalizado", async () => {
    const repository = {
      subscribe: (ok) => {
        queueMicrotask(() =>
          ok({
            title: "Minha exposição",
            homeImage: "a",
            heroImage: "b",
            photos: [{ src: "x", title: "X" }],
          }),
        );
        return () => {};
      },
    };
    render(
      <ExhibitionProvider repository={repository}>
        <Sonda />
      </ExhibitionProvider>,
    );
    expect(screen.getByText("loading|-|0")).toBeInTheDocument();
    expect(
      await screen.findByText("ready|Minha exposição|0"),
    ).toBeInTheDocument();
  });

  it("em erro entrega conteúdo mínimo seguro (nunca fica sem conteúdo)", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const repository = {
      subscribe: (_ok, falha) => {
        queueMicrotask(() => falha(new Error("sem rede")));
        return () => {};
      },
    };
    render(
      <ExhibitionProvider repository={repository}>
        <Sonda />
      </ExhibitionProvider>,
    );
    expect(await screen.findByText("error|Exposição|1")).toBeInTheDocument();
  });

  it("cancela a assinatura ao desmontar", () => {
    const cancelar = vi.fn();
    const repository = { subscribe: () => cancelar };
    const { unmount } = render(
      <ExhibitionProvider repository={repository}>
        <Sonda />
      </ExhibitionProvider>,
    );
    unmount();
    expect(cancelar).toHaveBeenCalled();
  });

  it("useExhibition fora do provider avisa com mensagem clara", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Sonda />)).toThrow(/ExhibitionProvider/);
  });
});
