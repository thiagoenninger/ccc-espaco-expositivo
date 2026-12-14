/*
 * Gera imagens SVG demonstrativas em public/content/media (sem rede, sem fotos reais).
 * Uso: npm run placeholders
 * Troque por fotos reais (WebP/AVIF) editando public/content/exhibition.json.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SAIDA = join(import.meta.dirname, "..", "public", "content", "media");
mkdirSync(SAIDA, { recursive: true });

// [tom escuro, tom claro] — variam por imagem para que a troca na galeria seja visível.
const TONS = [
  ["#2b2a27", "#8f8b82"],
  ["#1f1e1c", "#bdb9b0"],
  ["#3a2f27", "#c98a5e"],
  ["#262826", "#9aa09a"],
  ["#33302b", "#d6d3cb"],
  ["#1b1b19", "#8f8b82"],
  ["#3a3530", "#a8a196"],
  ["#242321", "#bdb9b0"],
];

/** Gerador pseudoaleatório determinístico (as imagens saem sempre iguais). */
function sorteio(semente) {
  let s = semente * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function svg({ largura, altura, tom, semente, rotulo, numero }) {
  const [escuro, claro] = tom;
  const r = sorteio(semente);
  const cristas = [0.58, 0.68, 0.78].map((base, camada) => {
    const pontos = [`0,${altura}`];
    const passos = 9;
    for (let i = 0; i <= passos; i++) {
      const x = Math.round((largura * i) / passos);
      const y = Math.round(altura * (base + (r() - 0.5) * 0.14));
      pontos.push(`${x},${y}`);
    }
    pontos.push(`${largura},${altura}`);
    return `<polygon points="${pontos.join(" ")}" fill="${claro}" opacity="${0.18 + camada * 0.16}"/>`;
  });
  const tamanho = Math.round(largura * 0.2);
  const cx = Math.round(largura / 2);
  const cy = Math.round(altura * 0.46);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="fundo" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="${claro}" stop-opacity="0.35"/>
      <stop offset="0.55" stop-color="${escuro}"/>
      <stop offset="1" stop-color="#0f0f0e"/>
    </linearGradient>
  </defs>
  <rect width="${largura}" height="${altura}" fill="url(#fundo)"/>
  ${cristas.join("\n  ")}
  <text x="${cx}" y="${cy}" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="${tamanho}" fill="#f1efe8" fill-opacity="0.9">${numero}</text>
  <text x="${cx}" y="${cy + Math.round(largura * 0.07)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(largura * 0.03)}" letter-spacing="${Math.round(largura * 0.004)}" fill="#f1efe8" fill-opacity="0.75">${rotulo}</text>
</svg>
`;
}

function gravar(nome, dados) {
  writeFileSync(join(SAIDA, nome), svg(dados));
  console.log("gerado", nome);
}

gravar("home.svg", {
  largura: 1080,
  altura: 1920,
  tom: TONS[0],
  semente: 1,
  numero: "HOME",
  rotulo: "IMAGEM DEMONSTRATIVA 1080×1920",
});
gravar("heroi.svg", {
  largura: 1080,
  altura: 1400,
  tom: TONS[2],
  semente: 2,
  numero: "HERÓI",
  rotulo: "IMAGEM DEMONSTRATIVA 1080×1400",
});

for (let i = 1; i <= 6; i++) {
  const n = String(i).padStart(2, "0");
  const tom = TONS[(i + 1) % TONS.length];
  gravar(`foto-${n}.svg`, {
    largura: 1200,
    altura: 1500,
    tom,
    semente: 10 + i,
    numero: n,
    rotulo: "FOTOGRAFIA DEMONSTRATIVA",
  });
  gravar(`foto-${n}-mini.svg`, {
    largura: 400,
    altura: 500,
    tom,
    semente: 10 + i,
    numero: n,
    rotulo: "DEMO",
  });
}
