import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { SEVRES_RATING, SEVRES_ID, OPEN_DAYS_SEVRES_EN } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

const SEVRES_EN = {
  lang: "en",
  path: "/en/drainage/sevres",
  cityShort: "Sèvres",
  metaTitle: "Renata França Lymphatic Drainage in Sèvres – €180 | Hilary Farid",
  metaDescription:
    "Renata França drainage in Sèvres, 104 Grande Rue (bus 426 and 171). Lighter legs, flatter tummy. €180 per session. English spoken. Book on Doctolib.",
  eyebrow: "Sèvres • 104 Grande Rue",
  h1: "Renata França Lymphatic Drainage in Sèvres",
  intro:
    "At the Grande Rue clinic, Hilary Farid, Osteopath D.O., practises drainage using the Renata França method: a firm, precise session for lighter legs, a flatter tummy and a real feeling of lightness. English spoken.",
  addressLine: "104 Grande Rue, 92310 Sèvres",
  postalAddress: { streetAddress: "104 Grande Rue", postalCode: "92310", addressLocality: "Sèvres", addressRegion: "Île-de-France" },
  businessId: SEVRES_ID,
  businessName: "Clinic – Sèvres",
  price: 180,
  rating: SEVRES_RATING,
  heroImage: "/drainage/drainage_jambe.webp",
  heroAlt: "Renata França drainage at the Sèvres clinic – Hilary Farid, 104 Grande Rue",
  methodLocal:
    "The Sèvres clinic is at 104 Grande Rue, a 1-minute walk from the \"Square de la Forge\" bus stop (line 426).",
  accessItems: [
    "Bus 426: \"Square de la Forge\" stop, a 1-minute walk",
    "Bus 171: \"Place Gabriel Péri\" stop, a 3-minute walk",
    "Transilien N: Sèvres Rive Gauche station, about a 12-minute walk",
    "Transilien L and U: Sèvres – Ville-d'Avray station, about a 14-minute walk",
    "From Pont de Sèvres metro (line 9) or the T2 tram (Musée de Sèvres): bus 426 or 171, about 7 minutes",
    "Stroller-friendly access",
    `Open on ${OPEN_DAYS_SEVRES_EN}`,
  ],
  faqAccess:
    "The clinic is at 104 Grande Rue, 92310 Sèvres, a 1-minute walk from the \"Square de la Forge\" stop (bus 426) and 3 minutes from the \"Place Gabriel Péri\" stop (bus 171). Sèvres Rive Gauche station (Transilien N) and Sèvres – Ville-d'Avray station (Transilien L and U) are about a 12- and 14-minute walk away. From Pont de Sèvres metro (line 9) or the T2 tram (Musée de Sèvres), take bus 426 or 171, about 7 minutes.",
  cabinetPage: "/en/sevres",
  otherCityNote: "At the Paris 15 clinic, a session is €160.",
  phoneSource: "drainage_sevres_page_en",
};

export const metadata = {
  ...buildDrainageCityMetadata(SEVRES_EN),
  alternates: hreflangForEn(SEVRES_EN.path),
};

export default function DrainageSevresEnPage() {
  return <DrainageCityPage c={SEVRES_EN} />;
}
