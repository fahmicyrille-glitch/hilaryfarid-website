import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { CLINICS } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

const SEVRES_EN = {
  lang: "en",
  path: "/en/drainage/sevres",
  cityShort: "Sèvres",
  metaTitle: `Renata França Lymphatic Drainage in Sèvres – €${CLINICS.sevres.prices.drainage} | Hilary Farid`,
  metaDescription:
    `Renata França drainage in Sèvres, 104 Grande Rue (bus 426 and 171). Lighter legs, flatter tummy. €${CLINICS.sevres.prices.drainage} per session. English spoken. Book on Doctolib.`,
  h1: "Renata França Lymphatic Drainage in Sèvres",
  addressLine: "104 Grande Rue, 92310 Sèvres",
  clinic: "sevres",
  // heroImage et heroAlt : partage (Open Graph) uniquement
  heroImage: "/drainage/drainage_jambe.webp",
  heroAlt: "Renata França drainage at the Sèvres clinic – Hilary Farid, 104 Grande Rue",
  photo: "/drainage/drainage_jambe.webp",
  cadre: "h-[248px] object-center",
  portrait: "/cabinet-sevres/hilary-sevres.webp",
  portraitCadre: "h-[420px] object-[55%_30%]",
  cabinetPhoto: "/cabinet-sevres/cabinet-sevres-3.webp",
  avis: [["Fred G.", "sevres"], ["Karime C.", "sevres"]],
  photoAlt: "Hands draining a leg",
  portraitAlt: "Hilary Farid, Osteopath D.O., at her Sèvres clinic",
  cabinetPhotoAlt: "The Sèvres clinic: treatment table and desk",
  reperes: "104 Grande Rue, 1 minute from bus 426",
  accessTitle: "A bright clinic in the heart of Sèvres",
  accessItems: ["Bus 426 (Square de la Forge), a 1-minute walk", "Bus 171 (Place Gabriel Péri), a 3-minute walk"],
  faqAccess:
    "The clinic is at 104 Grande Rue, 92310 Sèvres, a 1-minute walk from the \"Square de la Forge\" stop (bus 426) and 3 minutes from the \"Place Gabriel Péri\" stop (bus 171). Sèvres Rive Gauche station (Transilien N) and Sèvres – Ville-d'Avray station (Transilien L and U) are about a 12- and 14-minute walk away. From Pont de Sèvres metro (line 9) or the T2 tram (Musée de Sèvres), take bus 426 or 171, about 7 minutes.",
  cabinetPage: "/en/sevres",
  phoneSource: "drainage_sevres_page_en",
};

export const metadata = {
  ...buildDrainageCityMetadata(SEVRES_EN),
  alternates: hreflangForEn(SEVRES_EN.path),
};

export default function DrainageSevresEnPage() {
  return <DrainageCityPage c={SEVRES_EN} />;
}
