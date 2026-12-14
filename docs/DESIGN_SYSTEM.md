# Espaço Expositivo — Design System (handoff para Claude Code)

Aplicativo de painel touchscreen **vertical 9:16** do Espaço Expositivo do Centro Cultural de Cubatão. Direção visual aprovada: **"Museu contemporâneo imersivo"** — ambiente escuro, fotografia em tela cheia como protagonista, títulos condensados em escala de sinalização, nenhum card ou caixa.

> Este documento é a fonte de verdade para a implementação. Os valores são exatos — não arredonde nem troque por padrões de frameworks.

---

## 1. Escopo da aplicação

Duas telas:

1. **Home** — exposição em cartaz em tela cheia. Toque em qualquer ponto → Detalhes.
2. **Detalhes** — rolagem vertical, nesta ordem obrigatória:
   - A. Herói: foto + identificação institucional + título + curadoria/período
   - B. Sinopse ("Sobre a exposição") — sempre ANTES da galeria
   - C. Galeria: foto principal + trilho vertical de miniaturas + contador + crédito
   - D. Texto explicativo da foto selecionada (muda com a seleção)
   - E. Rodapé institucional (logos em grupos, quantidade variável)

Regras de app:
- Retorno automático à Home após **90 s** sem interação (pointerdown, wheel, touchmove reiniciam o timer).
- Ao voltar à Home, resetar scroll e galeria para o estado inicial.
- Sem hover (touch). Sem seleção de texto, sem menu de contexto, sem zoom por pinça, sem barras de rolagem visíveis.

---

## 2. Palco e escala

- Desenhar tudo num **palco fixo de 1080 × 1920 px**. Todos os valores deste documento estão nessa escala.
- Escalar o palco inteiro para a tela real mantendo proporção: `scale = min(innerWidth / 1080, innerHeight / 1920)`, centralizado, letterbox em `#000`. (Use `transform: scale()` com `transform-origin` ou CSS `zoom`.)
- Margem lateral de texto: **72 px**. Herói e galeria sangram as bordas (sem margem).

```css
html, body { margin: 0; height: 100%; background: #000; overflow: hidden;
  -webkit-user-select: none; user-select: none; touch-action: pan-y;
  -webkit-tap-highlight-color: transparent; }
*::-webkit-scrollbar { display: none; }
* { scrollbar-width: none; }
```

---

## 3. Tokens (CSS custom properties)

Copie como `tokens.css` e importe globalmente.

```css
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500&family=Archivo+Narrow:wght@500;600&display=swap');

:root {
  /* ---------- cor: base ---------- */
  --ink-950: #0f0f0e;
  --ink-900: #1b1b19;
  --ink-850: #1f1e1c;
  --ink-800: #2b2a27;
  --stone-500: #8f8b82;
  --stone-300: #bdb9b0;
  --stone-200: #d6d3cb;
  --paper-100: #f1efe8;
  --terracotta-400: oklch(0.72 0.14 50);

  /* ---------- cor: semântica ---------- */
  --surface-base: var(--ink-950);     /* fundo de todas as telas */
  --surface-media: var(--ink-900);    /* fundo enquanto a foto carrega */
  --surface-slot: var(--ink-850);     /* placeholder de logo */
  --text-primary: var(--paper-100);   /* títulos, lead */
  --text-secondary: var(--stone-200); /* texto da foto, meta sobre foto */
  --text-tertiary: var(--stone-300);  /* corpo da sinopse, meta */
  --text-muted: var(--stone-500);     /* rótulos de seção, créditos */
  --text-accent: var(--terracotta-400);
  --indicator-active: var(--terracotta-400);
  --border-hairline: var(--ink-800);
  --border-on-media: rgba(241, 239, 232, 0.3);

  /* degradês de proteção — SOMENTE para legibilidade sobre foto */
  --scrim-hero: linear-gradient(180deg, rgba(15,15,14,.5) 0%, rgba(15,15,14,0) 20%, rgba(15,15,14,0) 50%, #0f0f0e 100%);
  --scrim-fullscreen: linear-gradient(180deg, rgba(10,10,9,.55) 0%, rgba(10,10,9,0) 18%, rgba(10,10,9,0) 45%, rgba(10,10,9,.88) 82%);
  --shadow-on-media: 0 1px 12px rgba(0,0,0,.35); /* só text-shadow do contador */
  --opacity-inactive: 0.3;

  /* ---------- tipografia ---------- */
  --font-display: 'Archivo Narrow', 'Arial Narrow', sans-serif;
  --font-text: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
  --size-display-xl: 128px;  /* título Home */
  --size-display-l: 112px;   /* título herói Detalhes */
  --size-counter: 160px;     /* numeral "03" da galeria */
  --size-heading: 50px;      /* título da foto */
  --size-lead: 54px;         /* frase de abertura da sinopse */
  --size-meta: 32px;         /* período na Home, CTA */
  --size-body: 28px;         /* texto corrido, meta Detalhes */
  --size-body-l: 29px;       /* texto da foto */
  --size-label: 24px;        /* rótulos maiúsculos */
  --size-caption: 22px;      /* créditos */
  --size-label-s: 20px;      /* rótulos de grupo no rodapé */
  --leading-display: 0.9;
  --leading-heading: 1;
  --leading-lead: 1.2;
  --leading-body: 1.6;
  --leading-caption: 1.4;
  --tracking-label: 0.14em;
  --tracking-display: -0.01em;
  --tracking-lead: -0.015em;
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-display: 600;

  /* ---------- espaço ---------- */
  --stage-width: 1080px;
  --stage-height: 1920px;
  --margin-screen: 72px;
  --space-6: 6px;     /* gutter da galeria */
  --space-12: 12px;
  --space-16: 16px;
  --space-24: 24px;
  --space-28: 28px;
  --space-40: 40px;
  --space-56: 56px;
  --space-72: 72px;
  --space-96: 96px;
  --space-150: 150px; /* entre seções */
  --space-170: 170px; /* antes da galeria */
  --touch-min: 88px;
  --radius: 0;
  --hairline: 1px;

  /* ---------- movimento ---------- */
  --ease-out: cubic-bezier(.2,.7,.2,1);
  --ease-in-out: cubic-bezier(.4,0,.2,1);
  --dur-press: 180ms;
  --dur-indicator: 300ms;
  --dur-text: 400ms;
  --dur-thumb: 500ms;
  --dur-enter: 700ms;
  --dur-photo: 900ms;
  --dur-photo-scale: 1400ms;
  --dur-hero: 1600ms;
  --stagger: 200ms;
  --idle-timeout: 90s;
}

@keyframes ee-pulse  { 0%,100% { transform: scale(1); opacity: 1 } 50% { transform: scale(1.35); opacity: .55 } }
@keyframes ee-settle { from { transform: scale(1.08) } to { transform: scale(1) } }
@keyframes ee-rise   { from { opacity: 0; transform: translateY(32px) } to { opacity: 1; transform: none } }
@keyframes ee-fade   { from { opacity: 0 } to { opacity: 1 } }

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}
```

---

## 4. Fundamentos visuais

**Cor**
- Fundo escuro contínuo em todas as telas. Nada de fundos coloridos para separar conteúdo.
- Terracota (`--text-accent`) apenas para estado: rótulo "Em cartaz", ano da foto, barra da miniatura ativa. Nunca em fundos ou grandes áreas.

**Tipografia**
- Títulos: Archivo Narrow 600, MAIÚSCULAS via `text-transform` (o conteúdo fica em caixa normal), entrelinha 0,9, `text-wrap: balance`.
- Texto: Archivo 400. Lead da sinopse grande (54 px); corpo em 28 px, cor terciária.
- Rótulos: 24 px, maiúsculas, tracking 0,14em, cor `--text-muted` (ou accent para status).
- Quebras manuais nos títulos só quando cada linha cabe em 936 px (1080 − 2×72).

**Fotografia**
- Protagonista. Sangra as bordas laterais, sem moldura, sem raio, sem filtro.
- `object-fit: cover`. Fundo `--surface-media` enquanto carrega.

**Proibido**
- Cards, caixas delimitando conteúdo, bordas decorativas, sombras em superfícies, glassmorphism/blur, gradientes decorativos, ícones decorativos, emoji, raio de borda (exceto o ponto circular do TouchPrompt), aparência de dashboard.
- Separação entre seções é feita **por espaço** (150–170 px). Únicos fios: hairline `--border-hairline` acima do rodapé e `--border-on-media` acima do TouchPrompt.

**Iconografia**
- Sem biblioteca de ícones. Setas tipográficas Unicode (← →) no próprio texto. Indicação de interação = ponto pulsante.

**Toque**
- Alvo mínimo 88 px de altura.
- Feedback ao pressionar: imagens/miniaturas `scale(.96)`; botões de texto `opacity: .5`; 180 ms. Usar pointer events (sem hover).

---

## 5. Movimento

| Evento | Especificação |
|---|---|
| Home → Detalhes | Home faz fade-out 400 ms `--ease-in-out`; Detalhes faz fade-in 500 ms. Foto do herói assenta 108% → 100% em 1600 ms `--ease-out` (`ee-settle`). |
| Entrada dos textos | `ee-rise` (sobe 32 px + fade), 700 ms `--ease-out`. Bloco do título com delay 250 ms; sinopse com delay 450 ms. |
| Troca de foto na galeria | Crossfade: todas as fotos empilhadas; a ativa vai a opacity 1, as demais a 0, 900 ms `--ease-in-out`. Ao mesmo tempo, a ativa vai de scale(1.05) → scale(1) em 1400 ms `--ease-out`. |
| Seleção de miniatura | Opacidade 0.3 → 1 em 500 ms; barra terracota de 6 px na borda esquerda, opacity 0 → 1 em 300 ms. |
| Texto da foto | Remontar o bloco ao trocar (key = índice) com `ee-fade` 400 ms. Contador atualiza junto. |
| Feedback de toque | Scale .96 ou opacity .5, 180 ms. |
| Home ociosa | Ponto do TouchPrompt pulsa em loop (`ee-pulse` 2 s ease-in-out infinite). |

Animar apenas `opacity` e `transform`. Pré-carregar todas as fotos da galeria ao entrar em Detalhes.

---

## 6. Componentes

Todos os estilos vêm dos tokens. Sem bibliotecas de UI.

### Eyebrow
Rótulo maiúsculo para seções, localização e status.
- Props: `children`, `tone: 'accent' | 'muted' | 'primary'` (padrão `muted`), `size: 'm' | 's'` (24 / 20 px).
- Estilo: `--font-text`, `--size-label`, tracking `--tracking-label`, uppercase, line-height 1.2.

### KioskButton
Botão só texto, sem caixa ("← Início").
- Props: `children`, `onClick`, `direction: 'back' | 'forward' | 'none'`.
- min-height 88 px, flex com gap 14 entre seta e texto, tipografia do Eyebrow em `--text-primary`. Pressionado: opacity .5.

### TouchPrompt
Indicação de interação na Home.
- Ponto de 22 px circular `--text-primary` com `ee-pulse` + label "Toque para entrar na exposição" (32 px, weight 500).
- gap 28; acima, `border-top: 1px solid var(--border-on-media)` e padding-top 40.
- Decorativo: a tela inteira da Home é o alvo de toque.

### ScreenHeader
Linha superior. `left` / `right` (texto ou nó). `display:flex; justify-content:space-between; align-items:center; min-height:88px; padding:0 72px`, tipografia do Eyebrow em `--text-primary`.

### HeroImage
Foto em tela cheia com degradê de proteção.
- Props: `src`, `alt`, `height` (1920 Home / 1180 Detalhes), `scrim: 'hero' | 'fullscreen' | 'none'`, `animateIn` (aplica `ee-settle`), `header`, `children`.
- `position:relative; overflow:hidden`. Img absoluta `inset:0` cover. Scrim absoluto por cima.
- `header` absoluto em top 40 px. `children` absolutos em left/right 72, bottom 96 (fullscreen) ou 24 (hero), coluna com gap 28.

### DisplayTitle
- Props: `size: 'xl' | 'l' | 'm'` → 128 / 112 / 50 px; `as` (h1/h2/h3).
- Archivo Narrow 600, uppercase, tracking -0.01em, line-height 0.9 (xl), 0.92 (l), 1 (m), `text-wrap: balance`, margin 0.

### MetaLine
Linha de curadoria/período. `size: 'm' | 'l'` → 28 / 32 px, line-height 1.4, `--text-tertiary`. Itens separados por " · ".

### Synopsis
- Props: `label` ("Sobre a exposição"), `lead`, `body`, `columns: 1 | 2`.
- Seção com padding 0 72, coluna gap 56: Eyebrow → lead (54 px / 1.2, tracking -0.015em, `--text-primary`, `text-wrap: pretty`) → body (28 px / 1.6, `--text-tertiary`, `column-count: 2`, `column-gap: 56px`).
- Nunca em caixa/card.

### Gallery
Galeria com borda a borda.
- Props: `photos: GalleryPhoto[]`, `index` (controlado), `defaultIndex`, `onChange`, `height` (padrão 1173), `railWidth` (padrão 230), `showCaption` (padrão true).
- Layout: `display:grid; grid-template-columns: minmax(0,1fr) 230px; grid-template-rows: minmax(0,1fr); gap: 6px; height: 1173px; overflow:hidden`. Foto principal = 844 × 1173 (proporção ≈ 0,72).
- **Palco**: todas as imagens empilhadas (absolute, inset 0, cover) com o crossfade descrito em §5.
- **Contador** sobre a foto: absoluto left 56, bottom 40; "03" em Archivo Narrow 600 160 px line-height .85 + "/ 06" 40 px `--text-secondary`; `text-shadow: var(--shadow-on-media)`.
- **Trilho**: `display:flex; flex-direction:column; gap:6px; min-height:0; overflow:hidden`. Cada miniatura `flex: 1 1 0; min-height: 0` (aceita qualquer quantidade; 4–8 recomendado). Inativa opacity .3; ativa 1 + barra terracota 6 px à esquerda. `aria-pressed` na ativa.
- Abaixo (gap 72): `PhotoCaption` da foto ativa.

```ts
interface GalleryPhoto {
  src: string;      // imagem principal (≥ 1200×1500)
  thumb?: string;   // miniatura (≈ 400×500)
  title: string;
  year?: string;
  text: string;     // texto explicativo da foto, 30–60 palavras
  credit?: string;  // "Foto: Nome · Acervo"
}
```

### PhotoCaption
- Grid `minmax(0,1fr) minmax(0,1.5fr)`, gap 56, padding 0 72, animação `ee-fade` 400 ms.
- Esquerda (gap 16): DisplayTitle `m` + ano (24 px, `--text-accent`).
- Direita (gap 24): texto (29 px / 1.55, `--text-secondary`, `text-wrap: pretty`) + crédito (22 px, `--text-muted`).

### LogoSlot
- Props: `src`, `alt`, `width` (padrão 150), `height` (padrão 72).
- Com `src`: `<img>` com altura fixa 72, largura automática, `max-width: width × 1.6`, `object-fit: contain`. Usar versões monocromáticas claras.
- Sem `src`: placeholder `width × height`, fundo `--surface-slot`, texto "LOGO" 16 px `--text-muted`.

### SponsorFooter
- Props: `groups: { label: string; logos: LogoSlotProps[] }[]`.
- `margin: 0 72px; border-top: 1px solid var(--border-hairline); padding-top: 44px; display:flex; flex-wrap:wrap; gap: 40px 72px`.
- Cada grupo: coluna gap 18 → Eyebrow `size="s"` + linha de logos (`flex-wrap: wrap; gap: 24px; align-items:center`).
- Funciona com qualquer quantidade de grupos/logos.

---

## 7. Composição das telas

### Home (1080 × 1920, sem rolagem; a tela inteira é tocável)
```
HeroImage  src=foto principal  height=1920  scrim="fullscreen"
  header: ScreenHeader (margin-top 24)  left="Centro Cultural de Cubatão"  right="Sala 01"
  children (coluna, gap 40):
    Eyebrow tone=accent  "Em cartaz · Espaço Expositivo"
    DisplayTitle size=xl  "Cubatão,<br>entre a serra<br>e o mar"
    MetaLine size=l  color --text-secondary  "Fotografias 1950–2020 · 14 mar — 28 jun 2026"
    TouchPrompt  (margin-top 40)
```

### Detalhes (1080 × 1920, scroll vertical, fundo --surface-base)
```
HeroImage  src=foto do herói  height=1180  scrim="hero"  animateIn
  header: ScreenHeader  left=<KioskButton>Início</KioskButton>  right="Centro Cultural de Cubatão"
  children (coluna gap 28, ee-rise delay 250ms):
    Eyebrow tone=accent  "Em cartaz · Sala 01"
    DisplayTitle size=l  "Cubatão, entre<br>a serra e o mar"
    MetaLine  "Curadoria Helena Prado · 14.03 — 28.06.2026"
Synopsis   padding-top 150, ee-rise delay 450ms
Gallery    margin-top 170, full-bleed  (inclui PhotoCaption)
SponsorFooter  margin-top 150, margin-bottom 72
```

---

## 8. Conteúdo e redação

- Português do Brasil. Tom institucional, claro e sereno. Sem exclamações, sem gírias, sem emoji.
- Interação no imperativo curto: "Toque para entrar na exposição", "Início".
- Texto curatorial em terceira pessoa.
- Sinopse: 1 frase de abertura (~25 palavras) como `lead` + 60–120 palavras como `body`.
- Texto da foto: 30–60 palavras; contexto histórico + o que está retratado. Diferente da sinopse.
- Datas: "14 mar — 28 jun 2026" (Home) / "14.03 — 28.06.2026" (meta). Separador " · ", intervalo " — ".
- Crédito: "Foto: Nome · Acervo".

### Modelo de dados sugerido
```ts
interface Exhibition {
  institution: string;          // "Centro Cultural de Cubatão"
  room: string;                 // "Sala 01"
  title: string;
  titleLinesHome?: string[];    // quebras manuais opcionais
  titleLinesHero?: string[];
  subtitle: string;             // "Fotografias 1950–2020"
  period: string;               // "14 mar — 28 jun 2026"
  periodShort: string;          // "14.03 — 28.06.2026"
  curator?: string;
  homeImage: string;            // 1080×1920
  heroImage: string;            // 1080×1400
  synopsisLead: string;
  synopsisBody: string;
  photos: GalleryPhoto[];
  sponsors: { label: string; logos: { src?: string; alt: string }[] }[];
}
```
Conteúdo deve vir de um JSON editável (troca de exposição sem alterar código).

---

## 9. Acessibilidade e operação

- Contraste: texto primário/secundário sobre `--surface-base` > 10:1; `--text-muted` usado apenas em rótulos ≥ 20 px.
- `alt` em todas as fotos (título da foto). `aria-pressed` na miniatura ativa. `aria-label` na Home ("Entrar na exposição").
- Respeitar `prefers-reduced-motion`.
- Imagens otimizadas (WebP/AVIF), pré-carregadas; animar só `transform`/`opacity`.
- Modo quiosque: bloquear menu de contexto, seleção, gestos de navegação do navegador.

---

## 10. Pendências (substituir antes da entrega)

- **Logotipo institucional**: não fornecido. Hoje o nome aparece em texto. Não criar marca provisória.
- **Logos de realizadores/apoiadores/patrocinadores**: usar `LogoSlot` até receber (preferir versões claras monocromáticas).
- **Fontes**: Archivo / Archivo Narrow (Google Fonts) são escolhas desta proposta; substituir se houver fonte institucional e reavaliar os tamanhos de título.
- **Fotos e textos**: os do protótipo são demonstrativos (picsum.photos + textos fictícios).

---

## 11. Referência no projeto de design

- `tokens/*.css` — tokens originais
- `components/**` — implementação de referência em React (JSX + `.d.ts` com as props)
- `ui_kits/espaco-expositivo/` — protótipo clicável (Home → Detalhes, timeout 90 s)
- `Espaco Expositivo - Direcoes.dc.html` — exploração das três direções (aprovada: 1b)
