import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { SEVRES_RATING, SEVRES_ID } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

const SEVRES = {
  path: "/drainage/sevres",
  cityShort: "Sèvres",
  metaTitle: "Drainage lymphatique Renata França à Sèvres – 180 € | Hilary Farid",
  metaDescription:
    "Drainage Renata França à Sèvres, 104 Grande Rue (gare, tramway T2). Jambes légères, ventre dégonflé. 180 € la séance. RDV en ligne sur Doctolib.",
  eyebrow: "Sèvres • 104 Grande Rue",
  h1: "Drainage lymphatique Renata França à Sèvres",
  intro:
    "Au cabinet de la Grande Rue, Hilary Farid, ostéopathe D.O., pratique le drainage selon la méthode Renata França : une séance tonique et précise pour retrouver des jambes légères, un ventre dégonflé et une vraie sensation de légèreté.",
  addressLine: "104 Grande Rue, 92310 Sèvres",
  postalAddress: { streetAddress: "104 Grande Rue", postalCode: "92310", addressLocality: "Sèvres", addressRegion: "Île-de-France" },
  businessId: SEVRES_ID,
  businessName: "Cabinet – Sèvres",
  price: 180,
  rating: SEVRES_RATING,
  heroImage: "/drainage/drainage_jambe.webp",
  heroAlt: "Drainage Renata França au cabinet de Sèvres – Hilary Farid, 104 Grande Rue",
  methodLocal:
    "Le cabinet de Sèvres se trouve sur la Grande Rue, à proximité de la gare, du tramway T2 et de plusieurs lignes de bus.",
  accessItems: [
    "À proximité de la gare de Sèvres",
    "Tramway T2 et plusieurs lignes de bus",
    "Accès facilité pour les poussettes",
    "Ouvert le lundi, mercredi, vendredi et samedi matin",
  ],
  faqAccess:
    "Le cabinet se trouve au 104 Grande Rue, 92310 Sèvres, à proximité de la gare de Sèvres, du tramway T2 et de plusieurs lignes de bus.",
  cabinetPage: "/sevres",
  otherCityNote: "Au cabinet de Paris 15, la séance est à 160 €.",
  phoneSource: "drainage_sevres_page",
};

export const metadata = {
  ...buildDrainageCityMetadata(SEVRES),
  alternates: hreflangFor(SEVRES.path),
};

export default function DrainageSevresPage() {
  return <DrainageCityPage c={SEVRES} />;
}
