import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { PARIS15_RATING, PARIS15_ID, OPEN_DAYS_PARIS15_FR } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

const PARIS15 = {
  path: "/drainage/paris15",
  cityShort: "Paris 15",
  metaTitle: "Drainage lymphatique Renata França à Paris 15 – 160 € | Hilary Farid",
  metaDescription:
    "Drainage Renata França à Paris 15, 28 rue Letellier (métro Commerce, La Motte-Picquet). Jambes légères, ventre dégonflé. 160 € la séance. RDV en ligne sur Doctolib.",
  eyebrow: "Paris 15 • 28 rue Letellier",
  h1: "Drainage lymphatique Renata França à Paris 15",
  intro:
    "Au cabinet de la rue Letellier, Hilary Farid, ostéopathe D.O., pratique le drainage selon la méthode Renata França : une séance tonique et précise pour retrouver des jambes légères, un ventre dégonflé et une vraie sensation de légèreté.",
  addressLine: "28 rue Letellier, 75015 Paris",
  postalAddress: { streetAddress: "28 Rue Letellier", postalCode: "75015", addressLocality: "Paris", addressRegion: "Île-de-France" },
  businessId: PARIS15_ID,
  businessName: "Cabinet – Paris 15",
  price: 160,
  rating: PARIS15_RATING,
  heroImage: "/drainage/drainage_ventre.webp",
  heroAlt: "Drainage Renata França au cabinet de Paris 15 – Hilary Farid, rue Letellier",
  methodLocal:
    "Le cabinet du 15e, calme et lumineux, se trouve à quelques minutes à pied des métros Commerce et La Motte-Picquet – Grenelle.",
  accessItems: [
    "Métro Commerce (ligne 8) : environ 3 minutes à pied",
    "Métro La Motte-Picquet – Grenelle (lignes 6, 8 et 10)",
    "Métro Émile Zola (ligne 10)",
    `Ouvert le ${OPEN_DAYS_PARIS15_FR}`,
  ],
  faqAccess:
    "Le cabinet se trouve au 28 rue Letellier, 75015 Paris, à environ 3 minutes à pied du métro Commerce (ligne 8), et proche de La Motte-Picquet – Grenelle (lignes 6, 8 et 10) et d'Émile Zola (ligne 10).",
  cabinetPage: "/paris15",
  otherCityNote: "Au cabinet de Sèvres, la séance est à 180 €.",
  phoneSource: "drainage_paris15_page",
};

export const metadata = {
  ...buildDrainageCityMetadata(PARIS15),
  alternates: hreflangFor(PARIS15.path),
};

export default function DrainageParis15Page() {
  return <DrainageCityPage c={PARIS15} />;
}
