import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { CLINICS } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

const PARIS15 = {
  path: "/drainage/paris15",
  cityShort: "Paris 15",
  metaTitle: `Drainage lymphatique Renata França à Paris 15 – ${CLINICS.paris15.prices.drainage} € | Hilary Farid`,
  metaDescription:
    `Drainage Renata França à Paris 15, 28 rue Letellier (métro Commerce, La Motte-Picquet). Jambes légères, ventre dégonflé. ${CLINICS.paris15.prices.drainage} € la séance. RDV en ligne sur Doctolib.`,
  h1: "Drainage lymphatique Renata França à Paris 15",
  addressLine: "28 rue Letellier, 75015 Paris",
  clinic: "paris15",
  // heroImage et heroAlt : partage (Open Graph) uniquement
  heroImage: "/drainage/drainage_ventre.webp",
  heroAlt: "Drainage Renata França au cabinet de Paris 15 – Hilary Farid, rue Letellier",
  photo: "/drainage/carousel/drainage-jambes.webp",
  cadre: "h-[248px] object-[40%_40%]",
  portrait: "/cabinet-paris15/hilary-paris15.webp",
  portraitCadre: "h-[420px] object-[40%_0%]",
  cabinetPhoto: "/cabinet-paris15/cabinet-paris15-1.webp",
  avis: [["Raphaël N.", "paris15"], ["Mayer A.", "paris15"]],
  photoAlt: "Mains en train de drainer une jambe, serviette blanche à côté",
  portraitAlt: "Hilary Farid, ostéopathe D.O., en soin dans son cabinet de Paris 15",
  cabinetPhotoAlt: "Le cabinet de Paris 15 : table de soin, bureau et fauteuil en cuir",
  reperes: "28 rue Letellier, à 3 minutes du métro Commerce",
  accessTitle: "Un cabinet calme et lumineux, rue Letellier",
  accessItems: ["Commerce (ligne 8), à environ 3 min à pied", "La Motte-Picquet – Grenelle (6, 8 et 10)", "Émile Zola (ligne 10)"],
  faqAccess:
    "Le cabinet se trouve au 28 rue Letellier, 75015 Paris, à environ 3 minutes à pied du métro Commerce (ligne 8), et proche de La Motte-Picquet – Grenelle (lignes 6, 8 et 10) et d'Émile Zola (ligne 10).",
  cabinetPage: "/paris15",
  phoneSource: "drainage_paris15_page",
};

export const metadata = {
  ...buildDrainageCityMetadata(PARIS15),
  alternates: hreflangFor(PARIS15.path),
};

export default function DrainageParis15Page() {
  return <DrainageCityPage c={PARIS15} />;
}
