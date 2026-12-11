import { lazy, Suspense } from "react";

const FolhaTokens = import.meta.env.DEV
  ? lazy(() => import("./dev/FolhaTokens"))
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
  return (
    <main>
      <h1>Espaço Expositivo — base</h1>
    </main>
  );
}
