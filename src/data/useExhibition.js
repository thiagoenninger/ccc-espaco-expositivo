import { useContext } from "react";
import { ExhibitionContext } from "./exhibitionContext";

export function useExhibition() {
  const valor = useContext(ExhibitionContext);
  if (!valor)
    throw new Error(
      "useExhibition precisa estar dentro de <ExhibitionProvider>.",
    );
  return valor;
}
