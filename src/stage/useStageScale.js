import { useSyncExternalStore } from "react";
import { calcularEscala } from "./constants";

function assinar(aviso) {
  window.addEventListener("resize", aviso);
  window.addEventListener("orientationchange", aviso);
  return () => {
    window.removeEventListener("resize", aviso);
    window.removeEventListener("orientationchange", aviso);
  };
}

const lerEscala = () => calcularEscala(window.innerWidth, window.innerHeight);

export function useStageScale() {
  return useSyncExternalStore(assinar, lerEscala, () => 1);
}
