import { createContext } from "react";

/** Valor: { status: 'loading' | 'ready' | 'error', exhibition, warnings } */
export const ExhibitionContext = createContext(null);
