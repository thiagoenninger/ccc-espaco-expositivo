import { useEffect, useState } from "react";
import { normalizeExhibition } from "../domain/normalize";
import { ExhibitionContext } from "./exhibitionContext";
import { createJsonRepository } from "./jsonRepository";

const repositorioPadrao = createJsonRepository();

export function ExhibitionProvider({
  repository = repositorioPadrao,
  children,
}) {
  const [state, setState] = useState({
    status: "loading",
    exhibition: null,
    warnings: [],
  });

  useEffect(() => {
    return repository.subscribe(
      (bruto) => {
        const { exhibition, warnings } = normalizeExhibition(bruto);
        if (warnings.length) console.warn("[conteúdo]", warnings);
        setState({ status: "ready", exhibition, warnings });
      },
      (erro) => {
        console.error("[conteúdo]", erro);
        const { exhibition } = normalizeExhibition(null);
        setState({ status: "error", exhibition, warnings: [erro.message] });
      },
    );
  }, [repository]);

  return (
    <ExhibitionContext.Provider value={state}>
      {children}
    </ExhibitionContext.Provider>
  );
}
