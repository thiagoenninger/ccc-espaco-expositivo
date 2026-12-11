const ABSOLUTA = /^(?:[a-z][a-z0-9+.-]*:|\/)/i;

/**
 * Converte o caminho de uma mídia do JSON em URL final.
 * - URL absoluta (https:, data:, blob:, /caminho) passa direto.
 * - Caminho relativo vira `<base>content/<caminho>`.
 * Um repositório futuro (ex.: Firebase Storage) pode devolver URLs absolutas sem mudar nenhum componente.
 */
export function mediaUrl(src, base = import.meta.env.BASE_URL) {
  if (!src) return undefined;
  if (ABSOLUTA.test(src)) return src;
  const raiz = base.endsWith("/") ? base : `${base}/`;
  return `${raiz}content/${src.replace(/^\.\//, "")}`;
}
