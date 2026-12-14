import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useKioskGuards } from "./useKioskGuards";

function disparar(alvo, tipo, init = {}) {
  const evento = new Event(tipo, { bubbles: true, cancelable: true });
  Object.assign(evento, init);
  alvo.dispatchEvent(evento);
  return evento.defaultPrevented;
}

describe("useKioskGuards", () => {
  it.each(["contextmenu", "selectstart", "dragstart", "gesturestart"])(
    "bloqueia %s",
    (tipo) => {
      renderHook(() => useKioskGuards());
      expect(disparar(document.body, tipo)).toBe(true);
    },
  );

  it("bloqueia Ctrl+roda, mas não a rolagem normal", () => {
    renderHook(() => useKioskGuards());
    expect(disparar(window, "wheel", { ctrlKey: true })).toBe(true);
    expect(disparar(window, "wheel", { ctrlKey: false })).toBe(false);
  });

  it("bloqueia pinça (2 dedos), mas não o toque de 1 dedo", () => {
    renderHook(() => useKioskGuards());
    expect(disparar(window, "touchmove", { touches: [{}, {}] })).toBe(true);
    expect(disparar(window, "touchmove", { touches: [{}] })).toBe(false);
  });

  it("bloqueia Ctrl +/-/0, mas não outras teclas", () => {
    renderHook(() => useKioskGuards());
    expect(disparar(window, "keydown", { ctrlKey: true, key: "+" })).toBe(true);
    expect(disparar(window, "keydown", { ctrlKey: true, key: "0" })).toBe(true);
    expect(disparar(window, "keydown", { ctrlKey: true, key: "a" })).toBe(
      false,
    );
    expect(disparar(window, "keydown", { key: "+" })).toBe(false);
  });

  it("remove os bloqueios ao desmontar", () => {
    const { unmount } = renderHook(() => useKioskGuards());
    unmount();
    expect(disparar(document.body, "contextmenu")).toBe(false);
  });
});
