import { lazy, Suspense } from "react";
import { ExhibitionProvider } from "./data/ExhibitionProvider";
import { useExhibition } from "./data/useExhibition";
import { useKioskGuards } from "./hooks/useKioskGuards";
import { ScreenController } from "./navigation/ScreenController";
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

function Palco() {
  const { status, exhibition } = useExhibition();
  return (
    <Stage>
      {status !== "loading" && <ScreenController exhibition={exhibition} />}
    </Stage>
  );
}

export default function App({ repository }) {
  useKioskGuards();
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
    <ExhibitionProvider repository={repository}>
      <Palco />
    </ExhibitionProvider>
  );
}
