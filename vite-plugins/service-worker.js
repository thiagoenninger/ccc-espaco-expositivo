import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import {
  hashDeArquivos,
  listarArquivos,
  montarServiceWorker,
} from "./sw-build.js";

export function serviceWorker() {
  return {
    name: "sw-offline",
    apply: "build",
    writeBundle(opcoes) {
      const saida = opcoes.dir;
      const arquivos = listarArquivos(saida);
      const urls = [
        "./",
        ...arquivos.map((f) => "./" + relative(saida, f).split("\\").join("/")),
      ];
      const modelo = readFileSync(
        join(process.cwd(), "vite-plugins", "sw-template.js"),
        "utf8",
      );
      this.fs.writeFile(
        join(saida, "sw.js"),
        montarServiceWorker(modelo, hashDeArquivos(saida, arquivos), urls),
      );
    },
  };
}
