import { useEffect } from "react";

const CANCELAR = [
  "contextmenu",
  "selectstart",
  "dragstart",
  "gesturestart",
  "gesturechange",
];
const TECLAS_DE_ZOOM = new Set(["+", "-", "=", "0"]);

export function useKioskGuards() {
  useEffect(() => {
    const cancelar = (e) => e.preventDefault();
    const roda = (e) => {
      if (e.ctrlKey) e.preventDefault();
    };
    const toque = (e) => {
      if (e.touches && e.touches.length > 1) e.preventDefault();
    };
    const tecla = (e) => {
      if ((e.ctrlKey || e.metaKey) && TECLAS_DE_ZOOM.has(e.key))
        e.preventDefault();
    };

    CANCELAR.forEach((nome) => document.addEventListener(nome, cancelar));
    window.addEventListener("wheel", roda, { passive: false });
    window.addEventListener("touchmove", toque, { passive: false });
    window.addEventListener("keydown", tecla);
    return () => {
      CANCELAR.forEach((nome) => document.removeEventListener(nome, cancelar));
      window.removeEventListener("wheel", roda);
      window.removeEventListener("touchmove", toque);
      window.removeEventListener("keydown", tecla);
    };
  }, []);
}
