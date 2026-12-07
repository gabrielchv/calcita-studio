// Registry of every visual asset used by the site.
// `src` points at the highest-resolution original kept in .research/originals.
// `tier` decides encoder quality and responsive widths:
//   art     -> flat-colour illustration, posters, type lockups. Needs crisp edges.
//   photo   -> photography / scenography.
//   texture -> large background surfaces that are always heavily cropped.
//   logo    -> transparent brand marks.
export const assets = [
  // ---- Brand -------------------------------------------------------------
  { id: "logo-full", src: "Logo-Principal-original.png", tier: "logo" },
  { id: "logo-horizontal", src: "Logo-Horizontal-original.png", tier: "logo" },
  { id: "star", src: "elementos-58.png", tier: "logo" },
  // The three process-card decorations, one distinct icon per card.
  { id: "star-imersao", src: "star-imersao.png", tier: "logo" },
  { id: "star-criacao", src: "star-criacao.png", tier: "logo" },
  { id: "star-refinamento", src: "star-refinamento.png", tier: "logo" },

  // ---- Textures ----------------------------------------------------------
  { id: "sky", src: "pexels-anastasia-prideina-3093791-7744252.jpg", tier: "texture" },
  { id: "paper", src: "Cases-site-final-31.jpg", tier: "texture" },
  { id: "pattern", src: "Cases-site-final-37-1.jpg", tier: "texture" },
  { id: "clouds", src: "clouds-home.png", tier: "texture" },
  { id: "sand", src: "Fundo-Sobre-nos.jpg", tier: "texture" },

  // ---- Editorial photography --------------------------------------------
  { id: "duo-room", src: "202620227_Ensaio_Calcita00445.jpg", tier: "photo" },
  { id: "duo-window", src: "202620227_Ensaio_Calcita00448.jpg", tier: "photo" },
  { id: "beach-flowers", src: "FOTO-02-1.jpg", tier: "photo" },
  { id: "studio-table", src: "img17.jpg", tier: "photo" },
  { id: "team-scan-01", src: "Scan39814.jpg", tier: "photo" },
  { id: "team-scan-02", src: "Scan39819.jpg", tier: "photo" },
  { id: "team-scan-03", src: "Scan39826.jpg", tier: "photo" },
  { id: "team-scan-04", src: "Scan46583.jpg", tier: "photo" },
  { id: "d-art", src: "fxn-2025-07-26-132839.117-2-1.jpg", tier: "photo" },
  { id: "d-brand", src: "Comunicacao-branding.jpg", tier: "photo" },
  { id: "d-camp", src: "Direcao-criativa-campanhas.jpg", tier: "photo" },

  // ---- She Wolf ----------------------------------------------------------
  { id: "sw-21", src: "Cases-site-she-wolf-21-1.jpg", tier: "art" },
  { id: "sw-22", src: "Cases-site-she-wolf-22-1.jpg", tier: "art" },
  { id: "sw-23", src: "Cases-site-she-wolf-23-1.jpg", tier: "art" },
  { id: "sw-24", src: "Cases-site-she-wolf-24-1.jpg", tier: "art" },
  { id: "sw-25", src: "Cases-site-she-wolf-25-1.jpg", tier: "art" },
  { id: "sw-26", src: "Cases-site-she-wolf-26-1.jpg", tier: "art" },
  { id: "sw-27", src: "Cases-site-she-wolf-27-1.jpg", tier: "art" },

  // ---- Cali Cultural (stickers) -----------------------------------------
  { id: "cc-01", src: "Cases-site-final-47.jpg", tier: "art" },
  { id: "cc-02", src: "Cases.jpg", tier: "art" },
  { id: "cc-03", src: "Cases-site-final-55.jpg", tier: "art" },

  // ---- Cali Break --------------------------------------------------------
  { id: "cb-36", src: "FOTO-08-1.jpg", tier: "art" },
  { id: "cb-38", src: "Cases-site-final-38.jpg", tier: "art" },
  { id: "cb-39", src: "Cases-site-final-39.jpg", tier: "art" },
  { id: "cb-45", src: "Cases-site-final-45.jpg", tier: "art" },
  { id: "cb-46", src: "Cases-site-final-46.jpg", tier: "art" },
  { id: "cb-40", src: "Cases-site-final-40-1.jpg", tier: "art" },
  { id: "cb-41", src: "Cases-site-final-41-1.jpg", tier: "art" },

  // ---- Cari Kulture ------------------------------------------------------
  { id: "ck-53", src: "FOTO-07-1.jpg", tier: "art" },
  { id: "ck-54", src: "Cases-site-final-54.jpg", tier: "art" },
  { id: "ck-48", src: "Cases-site-final-48.jpg", tier: "art" },
  { id: "ck-49", src: "Cases-site-final-49.jpg", tier: "art" },
  { id: "ck-51", src: "Cases-site-final-51.jpg", tier: "art" },
  { id: "ck-52", src: "Cases-site-final-52.jpg", tier: "art" },

  // ---- Tercer Mundo ------------------------------------------------------
  { id: "tm-10", src: "FOTO-05-1.jpg", tier: "art" },
  { id: "tm-11", src: "Cases-site-Tercer-mundo-mo-11.jpg", tier: "art" },
  { id: "tm-12", src: "Cases-site-Tercer-mundo-mo-12.jpg", tier: "art" },
  { id: "tm-13", src: "Cases-site-Tercer-mundo-mo-13.jpg", tier: "art" },
  { id: "tm-14", src: "Cases-site-Tercer-mundo-mo-14.jpg", tier: "art" },
  { id: "tm-15", src: "Cases-site-Tercer-mundo-mo-15.jpg", tier: "art" },
  { id: "tm-16", src: "Cases-site-Tercer-mundo-mo-16.jpg", tier: "art" },
  { id: "tm-17", src: "Cases-site-Tercer-mundo-mo-17.jpg", tier: "art" },
  { id: "tm-18", src: "Cases-site-Tercer-mundo-mo-18.jpg", tier: "art" },

  // ---- Nova Era ----------------------------------------------------------
  { id: "ne-40", src: "Cases-site-final-40-1.jpg", tier: "art" },
  { id: "ne-41", src: "Cases-site-final-41-1.jpg", tier: "art" },
  { id: "ne-42", src: "Cases-site-final-42-1.jpg", tier: "art" },
  { id: "ne-43", src: "Cases-site-final-43-1.jpg", tier: "art" },
  { id: "ne-44", src: "Cases-site-final-44-1.jpg", tier: "art" },

  // ---- Feira Garimpa -----------------------------------------------------
  { id: "fg-1", src: "1.jpg", tier: "art" },
  { id: "fg-2", src: "2.jpg", tier: "art" },
  { id: "fg-3", src: "3.jpg", tier: "art" },
  { id: "fg-4", src: "4.jpg", tier: "art" },
  { id: "fg-5", src: "5.jpg", tier: "art" },
  { id: "fg-6", src: "6.png", tier: "art" },
  { id: "fg-7", src: "7.jpg", tier: "art" },
  { id: "fg-8", src: "8.jpg", tier: "art" },
  { id: "fg-9", src: "9.jpg", tier: "art" },

  // ---- Extra editorial ---------------------------------------------------
  { id: "garimpa-hands", src: "FOTO-04-1.jpg", tier: "photo" },
  { id: "garimpa-stickers", src: "FOTO-09-1.jpg", tier: "photo" },
  { id: "calcita-poster", src: "Cases-site-final-33.jpg", tier: "photo" },
  { id: "ed-01", src: "FOTO-1-1.jpg", tier: "art" },
  { id: "ed-06", src: "FOTO-06-1.jpg", tier: "art" },

  // ---- Home thumbnail strip (same ten pieces the live site cycles) --------
  { id: "st-09", src: "Cases-site-final-09.jpg", tier: "photo" },
  { id: "st-06", src: "FOTO-06-2.jpg", tier: "photo" },
  { id: "st-04", src: "FOTO-04-2.jpg", tier: "photo" },
  { id: "st-53", src: "Cases-site-final-53.jpg", tier: "photo" },
  { id: "st-37", src: "Cases-site-final-37.jpg", tier: "photo" },
  { id: "st-08", src: "FOTO-08-2.jpg", tier: "photo" },
  { id: "st-09b", src: "FOTO-09-2.jpg", tier: "photo" },
];

export const widthsFor = (tier) =>
  ({
    art: [400, 640, 900, 1280, 1800],
    photo: [480, 800, 1200, 1600, 2200],
    texture: [800, 1400, 2000],
    logo: [240, 480, 640, 800],
  })[tier];

// Flat-colour artwork keeps 4:4:4 chroma so type edges stay clean, but the
// quantiser is allowed to be aggressive — at q=55 a dense sticker sheet is
// half the size of the same file at q=68 with no visible loss at 1x/2x.
export const qualityFor = (tier) =>
  ({
    art: { avif: 58, webp: 88, boost: 10 },
    photo: { avif: 52, webp: 80, boost: 10 },
    texture: { avif: 52, webp: 76, boost: 6 },
    logo: { avif: 72, webp: 92, boost: 4 },
  })[tier];

/**
 * Quality rises at small widths (cheap, and displayed closest to 1:1) and
 * leans out at large widths, where the browser downscales far more than the
 * encoder removes. `boost` is the extra quality points at the narrowest width.
 */
export const qualityAt = (tier, width, maxWidth) => {
  const q = qualityFor(tier);
  const t = maxWidth > width ? 1 - width / maxWidth : 0;
  const lift = Math.round((q.boost ?? 0) * t);
  return { avif: Math.min(80, q.avif + lift), webp: Math.min(95, q.webp + lift) };
};
