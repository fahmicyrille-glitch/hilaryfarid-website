import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { CLINICS } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

const PARIS15_EN = {
  lang: "en",
  path: "/en/drainage/paris15",
  cityShort: "Paris 15",
  metaTitle: `Renata França Lymphatic Drainage in Paris 15 – €${CLINICS.paris15.prices.drainage} | Hilary Farid`,
  metaDescription:
    `Renata França drainage in Paris 15, 28 rue Letellier (Commerce and La Motte-Picquet metro). Lighter legs, flatter tummy. €${CLINICS.paris15.prices.drainage} per session. English spoken. Book on Doctolib.`,
  h1: "Renata França Lymphatic Drainage in Paris 15",
  addressLine: "28 rue Letellier, 75015 Paris",
  clinic: "paris15",
  // heroImage et heroAlt : partage (Open Graph) uniquement
  heroImage: "/drainage/drainage_ventre.webp",
  heroAlt: "Renata França drainage at the Paris 15 clinic – Hilary Farid, rue Letellier",
  photo: "/drainage/carousel/drainage-jambes.webp",
  cadre: "h-[248px] object-[40%_40%]",
  portrait: "/cabinet-paris15/hilary-paris15.webp",
  portraitCadre: "h-[420px] object-[40%_0%]",
  cabinetPhoto: "/cabinet-paris15/cabinet-paris15-1.webp",
  avis: [["Raphaël N.", "paris15"], ["Mayer A.", "paris15"]],
  photoAlt: "Hands draining a leg, with a white towel beside it",
  portraitAlt: "Hilary Farid, Osteopath D.O., treating a patient at her Paris 15 clinic",
  cabinetPhotoAlt: "The Paris 15 clinic: treatment table, desk and leather armchair",
  reperes: "28 rue Letellier, 3 minutes from Commerce metro",
  accessTitle: "A calm, bright clinic on rue Letellier",
  accessItems: ["Commerce (line 8), about a 3-minute walk", "La Motte-Picquet – Grenelle (6, 8 and 10)", "Émile Zola (line 10)"],
  faqAccess:
    "The clinic is at 28 rue Letellier, 75015 Paris, about a 3-minute walk from Commerce metro (line 8), and close to La Motte-Picquet – Grenelle (lines 6, 8 and 10) and Émile Zola (line 10).",
  cabinetPage: "/en/paris15",
  phoneSource: "drainage_paris15_page_en",
};

export const metadata = {
  ...buildDrainageCityMetadata(PARIS15_EN),
  alternates: hreflangForEn(PARIS15_EN.path),
};

export default function DrainageParis15EnPage() {
  return <DrainageCityPage c={PARIS15_EN} />;
}
