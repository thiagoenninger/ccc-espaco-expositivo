# Preparação para Firebase (somente arquitetura — nada foi implementado)

Este documento descreve **como** o app passará a ler o conteúdo do Firebase quando o painel
administrativo (Dashboard) existir. Hoje o conteúdo vem de `public/content/exhibition.json`.

## O que já está pronto

| Peça                | Arquivo                            | Papel                                                                                  |
| ------------------- | ---------------------------------- | -------------------------------------------------------------------------------------- |
| Contrato de dados   | `src/domain/types.js`              | Formato da exposição (JSDoc). É o formato do futuro documento.                         |
| Normalização        | `src/domain/normalize.js`          | Aceita qualquer entrada e entrega `Exhibition` válido; nunca lança.                    |
| Fronteira de dados  | `src/data/ExhibitionRepository.js` | Interface `subscribe(onData, onError) → cancelar` (mesma forma do `onSnapshot`).       |
| Implementação atual | `src/data/jsonRepository.js`       | Lê o JSON em tempo de execução.                                                        |
| Resolução de mídia  | `src/data/mediaUrl.js`             | Caminho relativo → URL local; URL absoluta passa direto (serve para Firebase Storage). |
| Offline             | `vite-plugins/*`, `src/offline/*`  | Service worker com _cache depois rede_ para `/content/`.                               |

Nenhum componente conhece a origem dos dados. Só o `ExhibitionProvider` usa o repositório.

## O que será feito no futuro (não agora)

1. Instalar o SDK (`npm install firebase`) **somente** nesse momento.
2. Criar `src/data/firebaseRepository.js` com a mesma interface:

   ```js
   // esboço — NÃO está no projeto
   export function createFirebaseRepository({ db, exhibitionId }) {
     return {
       subscribe(onData, onError) {
         return onSnapshot(
           doc(db, "exhibitions", exhibitionId),
           (snap) => onData(snap.data()),
           onError,
         );
       },
     };
   }
   ```

3. Em `ExhibitionProvider`, trocar o repositório padrão (ou passar `repository` por prop em `App`).
4. Mídia: o documento guarda URLs do Firebase Storage em `src`, `thumb` e `logos[].src`.
   `mediaUrl()` já devolve URLs absolutas sem alteração.
5. Regras de segurança: leitura pública apenas da exposição publicada; escrita só pelo Dashboard autenticado.
6. Offline: manter o `onSnapshot` com persistência local (IndexedDB do Firestore) **e** o service worker
   para o app e as mídias. O app deve continuar mostrando o último conteúdo recebido sem rede.

## Mapeamento Firestore sugerido

```
exhibitions/{id}
  schemaVersion: 1
  published: boolean
  ...campos de Exhibition (types.js)
```

## Regras que não mudam

- O app **não** terá telas administrativas.
- Credenciais do Firebase não ficam no código-fonte do repositório público (usar variáveis `VITE_*`
  e arquivo `.env.local`, que já é ignorado pelo Git).
