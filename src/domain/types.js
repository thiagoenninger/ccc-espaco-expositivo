/**
 * Contrato dos dados (JSDoc). O projeto é JavaScript: estes tipos servem de documentação
 * e de dica no VS Code, e são o mesmo formato que um futuro documento do Firestore terá.
 *
 * @typedef {Object} MediaRef
 * @property {string} src   Caminho relativo a /content/ ou URL absoluta.
 * @property {string} alt   Descrição da imagem (acessibilidade).
 *
 * @typedef {Object} GalleryPhoto
 * @property {string} src        Imagem principal (recomendado ≥ 1200×1500).
 * @property {string} [thumb]    Miniatura (recomendado ≈ 400×500). Sem ela, usa `src`.
 * @property {string} alt
 * @property {string} title
 * @property {string} [year]
 * @property {string} text       Texto explicativo da foto (30–60 palavras).
 * @property {string} [credit]   "Foto: Nome · Acervo"
 *
 * @typedef {Object} SponsorLogo
 * @property {string} [src]      Sem `src`, o app mostra o placeholder "LOGO".
 * @property {string} alt
 *
 * @typedef {Object} SponsorGroup
 * @property {string} label      Ex.: "Realização"
 * @property {SponsorLogo[]} logos
 *
 * @typedef {Object} Exhibition
 * @property {1} schemaVersion
 * @property {string} id
 * @property {boolean} demo            true = conteúdo demonstrativo (não curatorial).
 * @property {string} institution      "Centro Cultural de Cubatão"
 * @property {string} space            "Espaço Expositivo"
 * @property {string} room             "Sala 01"
 * @property {string} status           "Em cartaz"
 * @property {string} title
 * @property {string[]} titleLinesHome Quebras manuais do título da Home (opcional).
 * @property {string[]} titleLinesHero Quebras manuais do título do herói (opcional).
 * @property {string} subtitle         "Fotografias 1950–2020"
 * @property {string} period           "14 mar — 28 jun 2026"
 * @property {string} periodShort      "14.03 — 28.06.2026"
 * @property {string} curator
 * @property {MediaRef} homeImage      1080×1920
 * @property {MediaRef} heroImage      1080×1400 (recomendado)
 * @property {string} synopsisLead
 * @property {string[]} synopsisBody   Parágrafos.
 * @property {GalleryPhoto[]} photos
 * @property {SponsorGroup[]} sponsors
 * @property {{ idleSeconds: number }} settings
 */
export {};
