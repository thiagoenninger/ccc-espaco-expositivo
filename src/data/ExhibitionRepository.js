/**
 * Fronteira de dados. Qualquer origem (arquivo JSON hoje, Firebase no futuro) implementa:
 *
 * @typedef {Object} ExhibitionRepository
 * @property {(onData: (bruto: unknown) => void, onError: (erro: Error) => void) => (() => void)} subscribe
 *   Entrega o conteúdo bruto (a normalização é feita pelo app) e devolve a função que cancela.
 *   A forma é a mesma do `onSnapshot` do Firestore: uma implementação Firebase
 *   poderá chamar `onData` a cada alteração publicada pelo painel administrativo.
 *
 * Nenhum componente conhece a origem dos dados; só o `ExhibitionProvider` usa o repositório.
 */
export {};
