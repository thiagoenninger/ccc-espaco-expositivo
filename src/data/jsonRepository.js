/**
 * Repositório que lê o JSON editável (public/content/exhibition.json).
 * Como o arquivo é buscado em tempo de execução, trocar de exposição não exige recompilar.
 *
 * @param {{ url?: string, fetchImpl?: typeof fetch, base?: string }} [opcoes]
 * @returns {import('./ExhibitionRepository').ExhibitionRepository}
 */
export function createJsonRepository({
  url,
  fetchImpl,
  base = import.meta.env.BASE_URL,
} = {}) {
  const raiz = base.endsWith("/") ? base : `${base}/`;
  const alvo = url ?? `${raiz}content/exhibition.json`;

  async function carregar() {
    const buscar = fetchImpl ?? globalThis.fetch.bind(globalThis);
    const resposta = await buscar(alvo, { cache: "no-cache" });
    if (!resposta.ok)
      throw new Error(`Falha ao carregar ${alvo} (HTTP ${resposta.status})`);
    return resposta.json();
  }

  return {
    subscribe(onData, onError) {
      let ativo = true;
      carregar().then(
        (bruto) => ativo && onData(bruto),
        (erro) =>
          ativo &&
          onError(erro instanceof Error ? erro : new Error(String(erro))),
      );
      return () => {
        ativo = false;
      };
    },
  };
}
