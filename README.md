# Espaço Expositivo

Aplicativo de painel touch vertical 9:16 (palco fixo de 1080 × 1920 px) para exposições do Centro Cultural de Cubatão.

Stack: React 19 + **JavaScript** + Vite + CSS Modules + CSS Variables. Repositório próprio.

## Comandos (PowerShell)

```powershell
npm install
npm run dev       # http://localhost:5173
npm run lint
npm test
npm run build
npm run preview
```

## Documentação

- `docs/DESIGN_SYSTEM_ESPACO_EXPOSITIVO.md` — fonte da verdade visual e comportamental.
- `docs/referencias/` — telas de referência (Home e Detalhes).

## Conteúdo

Todo o conteúdo vem de `public/content/exhibition.json` (textos, fotos, patrocinadores, tempo de ociosidade).
Edite o arquivo e recarregue: não é preciso recompilar. Imagens ficam em `public/content/media/`.
Formato dos dados: `src/domain/types.js`. Para gerar imagens de demonstração: `npm run placeholders`.

## Estrutura

```
public/content/            conteúdo editável (JSON + mídia)
src/styles/                tokens, reset, keyframes, movimento reduzido
src/stage/                 palco 1080×1920 e escala
src/components/            componentes do Design System (um diretório cada)
src/screens/               Home e Detalhes
src/domain/                tipos e normalização (sem React)
src/data/                  repositório de dados, contexto e URLs de mídia
src/hooks/                 ociosidade, quiosque, pré-carga de imagens
src/navigation/            transições entre telas
src/offline/               registro do service worker
vite-plugins/              geração do service worker no build
docs/                      Design System, plano, homologação, preparação Firebase
```

## Modo de teste do tempo ocioso

Abra `http://localhost:5173/?idle=10` para voltar à Home após 10 s sem interação.
Folhas de conferência (somente em `npm run dev`): `/?dev=tokens` e `/?dev=componentes`.

Veja `docs/HOMOLOGACAO_ESPACO_EXPOSITIVO.md` para o roteiro de aprovação.
