import { lazy, Suspense } from "react";
import { Stage } from "./stage/Stage";

const FolhaTokens = import.meta.env.DEV
  ? lazy(() => import("./dev/FolhaTokens"))
  : null;
const FolhaComponentes = import.meta.env.DEV
  ? lazy(() => import("./dev/FolhaComponentes"))
  : null;

function folhaDeDesenvolvimento() {
  if (!import.meta.env.DEV) return null;
  return new URLSearchParams(window.location.search).get("dev");
}

export default function App() {
  const dev = folhaDeDesenvolvimento();
  if (dev === "tokens" && FolhaTokens) {
    return (
      <Suspense fallback={null}>
        <FolhaTokens />
      </Suspense>
    );
  }
  if (dev === "componentes" && FolhaComponentes) {
    return (
      <Suspense fallback={null}>
        <FolhaComponentes />
      </Suspense>
    );
  }
  return (
    <Stage>
      <main>
        <h1>Espaço Expositivo — base</h1>
      </main>
    </Stage>
  );
}
