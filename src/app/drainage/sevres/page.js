import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { SEVRES_RATING, SEVRES_ID, OPEN_DAYS_SEVRES_FR } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

const SEVRES = {
  path: "/drainage/sevres",
  cityShort: "Sèvres",
  metaTitle: "Drainage lymphatique Renata França à Sèvres – 180 € | Hilary Farid",
  metaDescription:
    "Drainage Renata França à Sèvres, 104 Grande Rue (bus 426 et 171). Jambes légères, ventre dégonflé. 180 € la séance. RDV en ligne sur Doctolib.",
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
    "Le cabinet de Sèvres se trouve au 104 Grande Rue, à 1 min à pied de l'arrêt de bus « Square de la Forge » (ligne 426).",
  accessItems: [
    "Bus 426 : arrêt « Square de la Forge », à 1 min à pied",
    "Bus 171 : arrêt « Place Gabriel Péri », à 3 min à pied",
    "Transilien N : gare de Sèvres Rive Gauche, à environ 12 min à pied",
    "Transilien L et U : gare de Sèvres – Ville-d'Avray, à environ 14 min à pied",
    "Depuis le métro Pont de Sèvres (ligne 9) ou le tramway T2 (Musée de Sèvres) : bus 426 ou 171, environ 7 min de trajet",
    "Accès facilité pour les poussettes",
    `Ouvert le ${OPEN_DAYS_SEVRES_FR}`,
  ],
  faqAccess:
    "Le cabinet se trouve au 104 Grande Rue, 92310 Sèvres, à 1 min à pied de l'arrêt « Square de la Forge » (bus 426) et à 3 min de l'arrêt « Place Gabriel Péri » (bus 171). Les gares de Sèvres Rive Gauche (Transilien N) et de Sèvres – Ville-d'Avray (Transilien L et U) sont à environ 12 et 14 min à pied. Depuis le métro Pont de Sèvres (ligne 9) ou le tramway T2 (Musée de Sèvres), comptez environ 7 min de trajet en bus 426 ou 171.",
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
