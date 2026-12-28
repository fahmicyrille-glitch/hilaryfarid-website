// src/config/siteConfig.js
// Source unique de vérité pour les données SEO & schémas

export const SITE_URL = "https://www.hilaryfarid-osteopathe.fr";
export const PERSON_ID = `${SITE_URL}/#hilary-farid`;
export const SEVRES_ID = `${SITE_URL}/#cabinet-sevres`;
export const PARIS15_ID = `${SITE_URL}/#cabinet-paris15`;

// ============================================================
// HORAIRES — SOURCE UNIQUE pour tout le site (FR, EN, JSON-LD)
// Repris exactement des fiches Google, vérifiés le 2026-12-07.
// Format : jour schema.org -> [ouverture, fermeture] ou null (fermé).
// Les deux cabinets peuvent se chevaucher : c'est normal.
// ============================================================
const WEEK = [
  { schema: "Monday",    fr: "Lundi",    en: "Monday" },
  { schema: "Tuesday",   fr: "Mardi",    en: "Tuesday" },
  { schema: "Wednesday", fr: "Mercredi", en: "Wednesday" },
  { schema: "Thursday",  fr: "Jeudi",    en: "Thursday" },
  { schema: "Friday",    fr: "Vendredi", en: "Friday" },
  { schema: "Saturday",  fr: "Samedi",   en: "Saturday" },
  { schema: "Sunday",    fr: "Dimanche", en: "Sunday" },
];

export const HOURS_PARIS15 = {
  Monday:    ["12:00", "20:00"],
  Tuesday:   ["12:00", "17:00"],
  Wednesday: null,
  Thursday:  ["14:45", "19:45"],
  Friday:    ["09:00", "20:00"],
  Saturday:  ["10:00", "13:00"],
  Sunday:    null,
};

export const HOURS_SEVRES = {
  Monday:    ["12:00", "20:00"],
  Tuesday:   null,
  Wednesday: ["15:00", "20:00"],
  Thursday:  ["13:45", "19:45"],
  Friday:    ["09:00", "20:00"],
  Saturday:  ["10:00", "14:00"],
  Sunday:    null,
};

/** JSON-LD openingHoursSpecification (jours ouverts uniquement). */
const toSchema = (h) =>
  WEEK.filter((d) => h[d.schema]).map((d) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: d.schema,
    opens: h[d.schema][0],
    closes: h[d.schema][1],
  }));

/** "09:00" -> "9h", "14:45" -> "14h45" */
const frTime = (t) => {
  const [hh, mm] = t.split(":");
  return `${Number(hh)}h${mm === "00" ? "" : mm}`;
};

/** Texte affichable FR, 7 jours (le footer traduit en EN). */
const toDisplay = (h) =>
  WEEK.map((d) => ({
    day: d.fr,
    hours: h[d.schema] ? `${frTime(h[d.schema][0])} – ${frTime(h[d.schema][1])}` : "Fermé",
  }));

/** Liste des jours d'ouverture : "lundi, mardi, jeudi, vendredi et samedi" / "Monday, Tuesday… and Saturday". */
const openDays = (h, lang) => {
  const days = WEEK.filter((d) => h[d.schema]).map((d) => (lang === "en" ? d.en : d.fr.toLowerCase()));
  const and = lang === "en" ? " and " : " et ";
  return days.length > 1 ? `${days.slice(0, -1).join(", ")}${and}${days[days.length - 1]}` : days.join("");
};

export const OPENING_HOURS_SEVRES = toSchema(HOURS_SEVRES);
export const OPENING_HOURS_PARIS15 = toSchema(HOURS_PARIS15);

export const HOURS_DISPLAY_SEVRES = toDisplay(HOURS_SEVRES);
export const HOURS_DISPLAY_PARIS15 = toDisplay(HOURS_PARIS15);

/** Texte affichable EN, 7 jours : "12:00 – 20:00" / "Closed". */
const toDisplayEn = (h) =>
  WEEK.map((d) => ({
    day: d.en,
    hours: h[d.schema] ? `${h[d.schema][0]} – ${h[d.schema][1]}` : "Closed",
  }));

export const HOURS_DISPLAY_SEVRES_EN = toDisplayEn(HOURS_SEVRES);
export const HOURS_DISPLAY_PARIS15_EN = toDisplayEn(HOURS_PARIS15);

export const OPEN_DAYS_SEVRES_FR = openDays(HOURS_SEVRES, "fr");
export const OPEN_DAYS_PARIS15_FR = openDays(HOURS_PARIS15, "fr");
export const OPEN_DAYS_SEVRES_EN = openDays(HOURS_SEVRES, "en");
export const OPEN_DAYS_PARIS15_EN = openDays(HOURS_PARIS15, "en");

// Alias rétrocompat (Sèvres était l'unique valeur avant)
export const OPENING_HOURS = OPENING_HOURS_SEVRES;

export const RENATA_OFFICIAL_URL = "https://renatafranca.com";

// Chiffres d'avis — valeurs de SECOURS, relevées sur les fiches Google le 2026-12-28.
// Affichées partout sauf sur l'accueil quand l'API Google Places répond (voir src/lib/googleReviews.js).
// À rafraîchir à la main : les pages cabinet n'utilisent QUE ces valeurs.
export const SEVRES_RATING  = { ratingValue: "4.9", reviewCount: "64" };
export const PARIS15_RATING = { ratingValue: "5", reviewCount: "24" };
export const GLOBAL_REVIEW_COUNT = "88"; // total des deux cabinets (64 + 24)
export const GLOBAL_REVIEW_RATING = "4.9"; // moyenne pondérée : (4,9 × 64 + 5 × 24) / 88 = 4,93

/** "4.9" -> "4,9" pour l'affichage en français. */
export const ratingFr = (v) => String(v).replace(".", ",");

// ============================================================
// FICHE DE CHAQUE CABINET — SOURCE UNIQUE (nom, prix, GPS, SIRET, liens)
// Nom repris exactement de la fiche Google. Toute donnée d'un cabinet se
// change ICI, et nulle part ailleurs.
// ============================================================
export const CLINICS = {
  paris15: {
    id: PARIS15_ID,
    label: "Paris 15",
    name: "Hilary Farid – Ostéopathe DO et Drainage Lymphatique Renata França (Paris 15)",
    url: `${SITE_URL}/paris15`,
    siret: "90179515300021",
    geo: { latitude: 48.847817, longitude: 2.296096 },
    postalAddress: {
      streetAddress: "28 Rue Letellier",
      addressLocality: "Paris",
      postalCode: "75015",
      addressRegion: "Île-de-France",
      addressCountry: "FR",
    },
    streetLine: "28 rue Letellier",
    priceRange: "50 € – 160 €",
    prices: { adult: 70, child: 50, postnatal: 100, sunday: 90, drainage: 160, drainageCourse: 800 },
    openingHours: OPENING_HOURS_PARIS15,
    rating: PARIS15_RATING,
    image: `${SITE_URL}/cabinet-paris15/cabinet-paris15-1.webp`,
    doctolibUrl: "https://www.doctolib.fr/osteopathe/paris/hilary-farid",
    mapsUrl: "https://share.google/fQuSNhyJKa5uEN5gK",
    googleReviewsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJG6_tHYtx5kcR1ikaCUwl3Yo",
  },
  sevres: {
    id: SEVRES_ID,
    label: "Sèvres",
    name: "Hilary Farid – Ostéopathe DO et Drainage Lymphatique Renata França (Sèvres)",
    url: `${SITE_URL}/sevres`,
    siret: "90179515300013",
    geo: { latitude: 48.823426, longitude: 2.208109 },
    postalAddress: {
      streetAddress: "104 Grande Rue",
      addressLocality: "Sèvres",
      postalCode: "92310",
      addressRegion: "Île-de-France",
      addressCountry: "FR",
    },
    streetLine: "104 Grande Rue",
    priceRange: "50 € – 180 €",
    prices: { adult: 70, child: 50, postnatal: 100, sunday: 90, drainage: 180, drainageCourse: 800 },
    openingHours: OPENING_HOURS_SEVRES,
    rating: SEVRES_RATING,
    image: `${SITE_URL}/cabinet-sevres/cabinet-sevres-1.webp`,
    doctolibUrl: "https://www.doctolib.fr/osteopathe/sevres/hilary-farid",
    mapsUrl: "https://share.google/vyqDUNKOo1q0HmayO",
    googleReviewsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJybi5K0d75kcRHNp60esW2FU",
  },
};

/**
 * Schéma LocalBusiness d'un cabinet, identique sur toutes les pages.
 * @param key "paris15" | "sevres"
 * @param options.withRating ajoute la note et le nombre d'avis de la fiche Google
 * @param options.extra champs propres à une page (description, makesOffer…)
 */
export function clinicSchema(key, { withRating = false, extra = {} } = {}) {
  const c = CLINICS[key];
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "@id": c.id,
    name: c.name,
    url: c.url,
    telephone: "+33672014539",
    email: "hilaryfarid.osteopathe@gmail.com",
    image: c.image,
    logo: `${SITE_URL}/hilary-logo.svg`,
    address: { "@type": "PostalAddress", ...c.postalAddress },
    geo: { "@type": "GeoCoordinates", ...c.geo },
    openingHoursSpecification: c.openingHours,
    priceRange: c.priceRange,
    identifier: { "@type": "PropertyValue", name: "SIRET", value: c.siret },
    hasMap: c.mapsUrl,
    sameAs: [c.doctolibUrl, c.mapsUrl],
    ...(withRating && { aggregateRating: { "@type": "AggregateRating", ...c.rating } }),
    ...extra,
  };
}

/** "90179515300021" -> "901 795 153 00021" */
export const formatSiret = (siret) => siret.replace(/^(\d{3})(\d{3})(\d{3})(\d{5})$/, "$1 $2 $3 $4");
