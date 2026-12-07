// src/config/i18n.js
// Correspondance des chemins FR <-> EN pour le sélecteur de langue et les hreflang.
// Phase 2 : couverture complète, toutes les pages FR ont désormais un équivalent EN.

export const FR_TO_EN = {
  "/": "/en",
  "/drainage": "/en/drainage",
  "/drainage/bienfaits": "/en/drainage/bienfaits",
  "/drainage/paris15": "/en/drainage/paris15",
  "/drainage/sevres": "/en/drainage/sevres",
  "/tarifs": "/en/tarifs",
  "/contact": "/en/contact",
  "/sevres": "/en/sevres",
  "/paris15": "/en/paris15",
  "/a-propos": "/en/a-propos",
  "/temoignages": "/en/temoignages",
  "/blog": "/en/blog",
  "/carte-cadeau": "/en/carte-cadeau",
  "/visio": "/en/visio",
  "/mentions-legales": "/en/mentions-legales",
  "/politique-confidentialite": "/en/politique-confidentialite",
  "/osteopathie": "/en/osteopathie",
  "/osteopathie/femme-enceinte": "/en/osteopathie/femme-enceinte",
  "/osteopathie/freins-restrictifs": "/en/osteopathie/freins-restrictifs",
  "/osteopathie/nourrisson": "/en/osteopathie/nourrisson",
  "/osteopathie/plagiocephalie": "/en/osteopathie/plagiocephalie",
  "/osteopathie/sport": "/en/osteopathie/sport",
  "/blog/freins-restrictifs-nourrisson": "/en/blog/freins-restrictifs-nourrisson",
  "/blog/plagiocephalie-nourrisson-osteopathe": "/en/blog/plagiocephalie-nourrisson-osteopathe",
  "/blog/drainage-renata-franca-methode": "/en/blog/drainage-renata-franca-methode",
  "/blog/coliques-nourrisson-osteopathie": "/en/blog/coliques-nourrisson-osteopathie",
  "/blog/osteopathie-femme-enceinte-grossesse": "/en/blog/osteopathie-femme-enceinte-grossesse",
};

export const EN_TO_FR = Object.fromEntries(
  Object.entries(FR_TO_EN).map(([fr, en]) => [en, fr])
);

export const SITE_URL = "https://www.hilaryfarid-osteopathe.fr";

/** Retourne l'URL absolue de la page équivalente dans l'autre langue, ou null si aucune traduction n'existe encore. */
export function getAlternatePath(pathname) {
  if (pathname.startsWith("/en")) {
    return EN_TO_FR[pathname] ?? null;
  }
  return FR_TO_EN[pathname] ?? null;
}

/** URL canonique absolue d'un chemin (l'accueil garde la forme sans slash final du layout racine). */
function canonicalUrl(pathname) {
  return pathname === "/" ? SITE_URL : `${SITE_URL}${pathname}`;
}

// Pages volontairement non reliées au reste du site (accessibles seulement par leur URL) :
// on n'y ajoute PAS de canonical, pour qu'elles restent strictement identiques à leur version d'origine.
const NO_CANONICAL = new Set(["/visio", "/en/visio"]);
const withCanonical = (pathname) =>
  NO_CANONICAL.has(pathname) ? {} : { canonical: canonicalUrl(pathname) };

/**
 * Construit l'objet `alternates` des metadata Next.js d'une page FR : canonical vers SA PROPRE URL
 * + hreflang si un équivalent EN existe.
 * Le canonical est indispensable ici : un `alternates` déclaré par une page remplace entièrement
 * celui des layouts parents (dont le canonical vers l'accueil du layout racine).
 */
export function hreflangFor(pathnameFr) {
  const en = FR_TO_EN[pathnameFr];
  if (!en) return withCanonical(pathnameFr);
  return {
    ...withCanonical(pathnameFr),
    languages: {
      "fr-FR": `${SITE_URL}${pathnameFr}`,
      "en-US": `${SITE_URL}${en}`,
      "x-default": `${SITE_URL}${pathnameFr}`,
    },
  };
}

/** Idem pour une page EN : canonical vers SA PROPRE URL EN. */
export function hreflangForEn(pathnameEn) {
  const fr = EN_TO_FR[pathnameEn];
  if (!fr) return withCanonical(pathnameEn);
  return {
    ...withCanonical(pathnameEn),
    languages: {
      "fr-FR": `${SITE_URL}${fr}`,
      "en-US": `${SITE_URL}${pathnameEn}`,
      "x-default": `${SITE_URL}${fr}`,
    },
  };
}
