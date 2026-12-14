import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

/** Lista recursiva (ordenada) dos arquivos de uma pasta, sem o próprio sw.js. */
export function listarArquivos(dir) {
  const todos = readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    return statSync(caminho).isDirectory()
      ? listarArquivos(caminho)
      : [caminho];
  });
  return todos.filter((f) => !f.endsWith("sw.js")).sort();
}

/** Versão do cache = hash do conteúdo: qualquer mudança cria um cache novo. */
export function hashDeArquivos(base, arquivos) {
  const hash = createHash("sha256");
  for (const f of arquivos)
    hash
      .update(relative(base, f).split("\\").join("/"))
      .update(readFileSync(f));
  return hash.digest("hex").slice(0, 12);
}

/** Preenche o modelo. Só a primeira ocorrência de cada marcador é substituída. */
export function montarServiceWorker(modelo, versao, urls) {
  return modelo
    .replace("__VERSAO__", versao)
    .replace("__ARQUIVOS__", JSON.stringify(urls));
}
