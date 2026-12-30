import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { CLINICS } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

const SEVRES = {
  path: "/drainage/sevres",
  cityShort: "Sèvres",
  metaTitle: `Drainage lymphatique Renata França à Sèvres – ${CLINICS.sevres.prices.drainage} € | Hilary Farid`,
  metaDescription:
    `Drainage Renata França à Sèvres, 104 Grande Rue (bus 426 et 171). Jambes légères, ventre dégonflé. ${CLINICS.sevres.prices.drainage} € la séance. RDV en ligne sur Doctolib.`,
  h1: "Drainage lymphatique Renata França à Sèvres",
  addressLine: "104 Grande Rue, 92310 Sèvres",
  clinic: "sevres",
  // heroImage et heroAlt : partage (Open Graph) uniquement
  heroImage: "/drainage/drainage_jambe.webp",
  heroAlt: "Drainage Renata França au cabinet de Sèvres – Hilary Farid, 104 Grande Rue",
  photo: "/drainage/drainage_jambe.webp",
  cadre: "h-[248px] object-center",
  portrait: "/cabinet-sevres/hilary-sevres.webp",
  portraitCadre: "h-[420px] object-[55%_30%]",
  cabinetPhoto: "/cabinet-sevres/cabinet-sevres-3.webp",
  avis: [["Fred G.", "sevres"], ["Karime C.", "sevres"]],
  photoAlt: "Mains en train de drainer une jambe",
  portraitAlt: "Hilary Farid, ostéopathe D.O., dans son cabinet de Sèvres",
  cabinetPhotoAlt: "Le cabinet de Sèvres : table de soin et bureau",
  reperes: "104 Grande Rue, à 1 minute du bus 426",
  accessTitle: "Un cabinet lumineux, en plein cœur de Sèvres",
  accessItems: ["Bus 426 (Square de la Forge), à 1 min à pied", "Bus 171 (Place Gabriel Péri), à 3 min à pied"],
  faqAccess:
    "Le cabinet se trouve au 104 Grande Rue, 92310 Sèvres, à 1 min à pied de l'arrêt « Square de la Forge » (bus 426) et à 3 min de l'arrêt « Place Gabriel Péri » (bus 171). Les gares de Sèvres Rive Gauche (Transilien N) et de Sèvres – Ville-d'Avray (Transilien L et U) sont à environ 12 et 14 min à pied. Depuis le métro Pont de Sèvres (ligne 9) ou le tramway T2 (Musée de Sèvres), comptez environ 7 min de trajet en bus 426 ou 171.",
  cabinetPage: "/sevres",
  phoneSource: "drainage_sevres_page",
};

export const metadata = {
  ...buildDrainageCityMetadata(SEVRES),
  alternates: hreflangFor(SEVRES.path),
};

export default function DrainageSevresPage() {
  return <DrainageCityPage c={SEVRES} />;
}
