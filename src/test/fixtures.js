import demo from "../../public/content/exhibition.json";
import { normalizeExhibition } from "../domain/normalize";

/** Conteúdo bruto do JSON demonstrativo. */
export const demoBruto = demo;

/** Conteúdo demonstrativo já normalizado (o que as telas recebem). */
export const exposicaoDemo = normalizeExhibition(demo).exhibition;

/** Repositório de teste: entrega o conteúdo demonstrativo logo após a montagem. */
export function repositorioDemo(bruto = demo) {
  return {
    subscribe(onData) {
      queueMicrotask(() => onData(bruto));
      return () => {};
    },
  };
}
