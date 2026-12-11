import {
  DEFAULT_IDLE_SECONDS,
  DEFAULT_INSTITUTION,
  DEFAULT_SPACE,
  DEFAULT_STATUS,
} from "./defaults";

const ehObjeto = (v) =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const texto = (v, padrao = "") =>
  typeof v === "string" && v.trim() ? v.trim() : padrao;
const lista = (v) =>
  Array.isArray(v) ? v.map((x) => texto(x)).filter(Boolean) : [];

/** Aceita "arquivo.jpg" ou { src, alt }. */
function midia(v, altPadrao) {
  if (typeof v === "string")
    return texto(v) ? { src: v.trim(), alt: altPadrao } : null;
  if (ehObjeto(v) && texto(v.src))
    return { src: v.src.trim(), alt: texto(v.alt, altPadrao) };
  return null;
}

/** Aceita lista de parágrafos ou um texto com linhas em branco entre parágrafos. */
function paragrafos(v) {
  if (Array.isArray(v)) return lista(v);
  if (typeof v === "string")
    return v
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
  return [];
}

/**
 * Converte qualquer entrada (JSON do arquivo, futuro documento do Firestore) em `Exhibition`.
 * NUNCA lança: dados ruins viram padrões seguros e um aviso legível em `warnings`.
 *
 * @param {unknown} bruto
 * @returns {{ exhibition: import('./types').Exhibition, warnings: string[] }}
 */
export function normalizeExhibition(bruto) {
  const avisos = [];
  const aviso = (msg) => avisos.push(msg);
  const r = ehObjeto(bruto) ? bruto : {};
  if (!ehObjeto(bruto))
    aviso("O conteúdo da exposição está ausente ou inválido.");

  const title = texto(r.title, "Exposição");
  if (!texto(r.title)) aviso("Falta o título da exposição.");

  const homeImage = midia(r.homeImage, title);
  const heroImage = midia(r.heroImage, title);
  if (!homeImage) aviso("Falta a imagem da Home (homeImage).");
  if (!heroImage) aviso("Falta a imagem do herói (heroImage).");

  const photos = [];
  (Array.isArray(r.photos) ? r.photos : []).forEach((p, i) => {
    const n = i + 1;
    if (!ehObjeto(p) || !texto(p.src)) {
      aviso(`Foto ${n} ignorada: falta o campo src.`);
      return;
    }
    const nomeFoto = texto(p.title, `Foto ${n}`);
    if (!texto(p.title)) aviso(`Foto ${n} sem título.`);
    photos.push({
      src: p.src.trim(),
      thumb: texto(p.thumb) || undefined,
      alt: texto(p.alt, nomeFoto),
      title: nomeFoto,
      year: texto(p.year) || undefined,
      text: texto(p.text),
      credit: texto(p.credit) || undefined,
    });
  });
  if (photos.length === 0) aviso("Nenhuma foto válida na galeria.");

  const sponsors = [];
  (Array.isArray(r.sponsors) ? r.sponsors : []).forEach((g, i) => {
    if (!ehObjeto(g)) return aviso(`Grupo de apoio ${i + 1} ignorado.`);
    const label = texto(g.label);
    const logos = (Array.isArray(g.logos) ? g.logos : [])
      .filter(ehObjeto)
      .map((l) => ({
        src: texto(l.src) || undefined,
        alt: texto(l.alt, label || "Logotipo"),
      }));
    if (logos.length === 0)
      return aviso(`Grupo de apoio "${label || i + 1}" sem logos.`);
    sponsors.push({ label, logos });
  });

  const idle = Number(r.settings?.idleSeconds);

  return {
    exhibition: {
      schemaVersion: 1,
      id: texto(r.id, "exposicao"),
      demo: r.demo === true,
      institution: texto(r.institution, DEFAULT_INSTITUTION),
      space: texto(r.space, DEFAULT_SPACE),
      room: texto(r.room),
      status: texto(r.status, DEFAULT_STATUS),
      title,
      titleLinesHome: lista(r.titleLinesHome),
      titleLinesHero: lista(r.titleLinesHero),
      subtitle: texto(r.subtitle),
      period: texto(r.period),
      periodShort: texto(r.periodShort),
      curator: texto(r.curator),
      homeImage,
      heroImage,
      synopsisLead: texto(r.synopsisLead),
      synopsisBody: paragrafos(r.synopsisBody),
      photos,
      sponsors,
      settings: {
        idleSeconds:
          Number.isFinite(idle) && idle > 0 ? idle : DEFAULT_IDLE_SECONDS,
      },
    },
    warnings: avisos,
  };
}
