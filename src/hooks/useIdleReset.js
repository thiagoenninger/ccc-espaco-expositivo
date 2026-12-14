import { useEffect, useRef } from "react";

const EVENTOS = ["pointerdown", "wheel", "touchmove"];

export function useIdleReset({ enabled, seconds, onTimeout }) {
  const ultimo = useRef(onTimeout);

  useEffect(() => {
    ultimo.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    if (!enabled) return undefined;
    let timer;
    const reiniciar = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ultimo.current(), seconds * 1000);
    };
    reiniciar();
    EVENTOS.forEach((nome) =>
      window.addEventListener(nome, reiniciar, {
        capture: true,
        passive: true,
      }),
    );
    return () => {
      window.clearTimeout(timer);
      EVENTOS.forEach((nome) =>
        window.removeEventListener(nome, reiniciar, { capture: true }),
      );
    };
  }, [enabled, seconds]);
}

export function resolveIdleSeconds(
  configurado,
  search = window.location.search,
) {
  const url = Number(new URLSearchParams(search).get("idle"));
  return Number.isFinite(url) && url > 0 ? url : configurado;
}
