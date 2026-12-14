import { describe, expect, it, vi } from "vitest";
import { aplicarAtualizacaoPendente, registrarOffline } from "./registerSW";

describe("registerSW", () => {
  it("fora de produção não registra nada", () => {
    const register = vi.fn();
    Object.defineProperty(navigator, "serviceWorker", {
      value: { register },
      configurable: true,
    });
    registrarOffline();
    window.dispatchEvent(new Event("load"));
    expect(register).not.toHaveBeenCalled();
    delete navigator.serviceWorker;
  });

  it("aplicar atualização sem service worker em espera não faz nada", () => {
    expect(() => aplicarAtualizacaoPendente()).not.toThrow();
  });
});
