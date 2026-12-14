# Homologação — Espaço Expositivo

Roteiro para aprovar a versão 1.0. Execute no computador do quiosque (ou numa janela com proporção 9:16).

## 1. Verificações automáticas (PowerShell)

```powershell
npm run lint
npm test
npm run build
npm run preview      # http://localhost:4173
```

Todos devem terminar sem erro. Os testes incluem: tokens idênticos ao Design System, contraste, escala do palco,
conteúdo (normalização), telas, galeria, ociosidade de 90 s, proteções de quiosque, plugin do service worker
e regras globais (sem cores soltas, sem sombras/blur, só `opacity`/`transform` animados).

## 2. Checklist manual

| #   | Verificação                                                                                          | OK  |
| --- | ---------------------------------------------------------------------------------------------------- | --- |
| 1   | Home em tela cheia; tocar em **qualquer ponto** abre Detalhes                                        | ☐   |
| 2   | Transição: Home some (400 ms), Detalhes entra (500 ms), foto do herói assenta                        | ☐   |
| 3   | Detalhes rola com o dedo/roda; **nenhuma barra de rolagem** aparece                                  | ☐   |
| 4   | Ordem: herói → sinopse → galeria → texto da foto → rodapé                                            | ☐   |
| 5   | Tocar nas miniaturas: crossfade da foto, contador e texto mudam; barra terracota na ativa            | ☐   |
| 6   | Feedback de toque: miniaturas encolhem (.96); "← Início" fica a 50%                                  | ☐   |
| 7   | "← Início" volta à Home; ao reentrar, galeria na foto 01 e rolagem no topo                           | ☐   |
| 8   | Sem tocar em Detalhes por 90 s (ou `?idle=10` para testar) → volta sozinho à Home                    | ☐   |
| 9   | Tocar/rolar reinicia os 90 s                                                                         | ☐   |
| 10  | Sem menu de contexto, sem seleção de texto, sem zoom por pinça / Ctrl+roda                           | ☐   |
| 11  | Desligar a rede (DevTools → Network → Offline) e recarregar: tudo continua funcionando               | ☐   |
| 12  | Editar `public/content/exhibition.json` (título, fotos) e recarregar: o conteúdo muda sem recompilar | ☐   |
| 13  | Quebrar o JSON de propósito: o app abre com conteúdo mínimo, sem tela branca                         | ☐   |
| 14  | Janela larga/estreita: palco centralizado, letterbox preto, proporção mantida                        | ☐   |
| 15  | Sistema com "reduzir movimento": animações quase instantâneas e o ponto da Home **não** pisca        | ☐   |

## 3. Instalação no quiosque (Chrome)

```powershell
# depois de "npm run build", sirva a pasta dist (ex.: npm run preview) e abra:
chrome.exe --kiosk --noerrdialogs --disable-pinch --overscroll-history-navigation=0 http://localhost:4173/
```

O service worker só funciona em `http://localhost` ou HTTPS. Na primeira abertura é preciso ter rede para
guardar o app; depois funciona offline. Atualizações são aplicadas sozinhas na Home.

## 4. Diferenças conhecidas entre as telas de referência e o Design System

Medidas feitas por análise de pixels das duas telas de referência (1080 × 1920 e 1080 × 4058) contra o
app rodando com o mesmo palco. **O app segue os valores do Design System.** Se preferir reproduzir a
imagem, cada ajuste abaixo é de uma linha.

| ID   | Elemento                                     | Design System (app)                                                       | Tela de referência (medido)                                                                                                                                                                                | Como alinhar à referência                                                                                                        |
| ---- | -------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| D-07 | Título da Home                               | 128 px; 3 linhas                                                          | altura de maiúscula ≈ 116–117 px e passo de linha ≈ 153,5 px ⇒ ≈ 171 px (171 × 0,9); quebra em **4 linhas** (`Cubatão, / entre a / serra / e o mar`) porque "entre a serra" (≈ 1140 px) não cabe em 936 px | `src/styles/tokens.css`: `--size-display-xl: 171px;` e, no JSON, `"titleLinesHome": ["Cubatão,", "entre a", "serra", "e o mar"]` |
| D-18 | Cabeçalho da Home                            | topo do texto em y ≈ 96 (top 40 + margin-top 24 + centralização em 88 px) | topo do texto em y ≈ 65 (31 px mais alto; igual ao de Detalhes menos ≈ 7 px)                                                                                                                               | `src/screens/Home/Home.module.css`: `.header { margin-top: -7px; }`                                                              |
| D-19 | Título do herói em Detalhes                  | 112 px (`--size-display-l`)                                               | altura de maiúscula ≈ 87 px ⇒ ≈ 128 px (corresponde a `--size-display-xl`)                                                                                                                                 | `src/screens/Details/Details.jsx`: `<DisplayTitle size="xl" …>` (e ajustar `titleLinesHero` se a quebra mudar)                   |
| D-08 | Espaço entre rótulo, lead e corpo da sinopse | 56 px (`gap`)                                                             | ≈ 0 px entre as caixas (rótulo, lead e corpo praticamente encostados)                                                                                                                                      | `src/components/Synopsis/Synopsis.module.css`: `.synopsis { gap: var(--space-12); }`                                             |
| —    | Posições que **coincidem**                   | —                                                                         | início da sinopse em y = 1330; passo de linha do lead 65 px e do corpo 45 px; foto principal 1173 px; hairline do rodapé; meta e "Toque para…" da Home em y ≈ 1645 e 1807; cabeçalho de Detalhes em y ≈ 72 | —                                                                                                                                |

Observação sobre o contador "03 / 06": o Design System só prevê `text-shadow`. Por decisão do projeto foi
adicionado um degradê local discreto sob o contador (`.counterScrim` em `Gallery.module.css`) para manter
a leitura sobre fotos claras. Para removê-lo, apague o elemento `counterScrim` em `Gallery.jsx`.

## 5. Pendências do Design System (não são do código)

- Logotipo institucional não fornecido: o nome aparece só em texto.
- Logos de realização/apoio/patrocínio: usar `LogoSlot` com `src` assim que forem recebidos.
- Fotos e textos atuais são **demonstrativos** (`"demo": true`): substituir por conteúdo curatorial real.
- Imagens finais devem ser WebP/AVIF (as de demonstração são SVG gerados por `npm run placeholders`).

Verificação: aplicando D-07 (171 px) e D-18 no app, o cabeçalho da Home fica em y = 65 (igual à referência) e o passo das linhas do título em 153–154 px.
