import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveIdleSeconds, useIdleReset } from "./useIdleReset";

describe("useIdleReset", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("dispara depois do tempo sem interação", () => {
    const onTimeout = vi.fn();
    renderHook(() => useIdleReset({ enabled: true, seconds: 90, onTimeout }));
    act(() => vi.advanceTimersByTime(89_999));
    expect(onTimeout).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onTimeout).toHaveBeenCalledTimes(1);
  });

  it.each(["pointerdown", "wheel", "touchmove"])(
    "%s reinicia a contagem",
    (evento) => {
      const onTimeout = vi.fn();
      renderHook(() => useIdleReset({ enabled: true, seconds: 90, onTimeout }));
      act(() => vi.advanceTimersByTime(80_000));
      act(() => {
        window.dispatchEvent(new Event(evento));
      });
      act(() => vi.advanceTimersByTime(80_000));
      expect(onTimeout).not.toHaveBeenCalled();
      act(() => vi.advanceTimersByTime(10_000));
      expect(onTimeout).toHaveBeenCalledTimes(1);
    },
  );

  it("desligado, não dispara; ao desmontar, limpa timer e ouvintes", () => {
    const onTimeout = vi.fn();
    const { unmount, rerender } = renderHook(
      ({ enabled }) => useIdleReset({ enabled, seconds: 10, onTimeout }),
      {
        initialProps: { enabled: false },
      },
    );
    act(() => vi.advanceTimersByTime(60_000));
    expect(onTimeout).not.toHaveBeenCalled();
    rerender({ enabled: true });
    unmount();
    act(() => vi.advanceTimersByTime(60_000));
    expect(onTimeout).not.toHaveBeenCalled();
  });

  it("usa sempre a versão mais recente do callback", () => {
    const a = vi.fn();
    const b = vi.fn();
    const { rerender } = renderHook(
      ({ cb }) => useIdleReset({ enabled: true, seconds: 5, onTimeout: cb }),
      { initialProps: { cb: a } },
    );
    rerender({ cb: b });
    act(() => vi.advanceTimersByTime(5000));
    expect(a).not.toHaveBeenCalled();
    expect(b).toHaveBeenCalled();
  });
});

describe("resolveIdleSeconds", () => {
  it("usa o valor do conteúdo, a menos que a URL traga ?idle=", () => {
    expect(resolveIdleSeconds(90, "")).toBe(90);
    expect(resolveIdleSeconds(90, "?idle=15")).toBe(15);
    expect(resolveIdleSeconds(90, "?idle=abc")).toBe(90);
    expect(resolveIdleSeconds(90, "?idle=-3")).toBe(90);
    expect(resolveIdleSeconds(90, "?idle=0")).toBe(90);
  });
});
