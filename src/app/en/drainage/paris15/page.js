import DrainageCityPage, { buildDrainageCityMetadata } from "@/components/DrainageCityPage";
import { PARIS15_RATING, PARIS15_ID, OPEN_DAYS_PARIS15_EN } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

const PARIS15_EN = {
  lang: "en",
  path: "/en/drainage/paris15",
  cityShort: "Paris 15",
  metaTitle: "Renata França Lymphatic Drainage in Paris 15 – €160 | Hilary Farid",
  metaDescription:
    "Renata França drainage in Paris 15, 28 rue Letellier (Commerce and La Motte-Picquet metro). Lighter legs, flatter tummy. €160 per session. English spoken. Book on Doctolib.",
  eyebrow: "Paris 15 • 28 rue Letellier",
  h1: "Renata França Lymphatic Drainage in Paris 15",
  intro:
    "At the rue Letellier clinic, Hilary Farid, Osteopath D.O., practises drainage using the Renata França method: a firm, precise session for lighter legs, a flatter tummy and a real feeling of lightness. English spoken.",
  addressLine: "28 rue Letellier, 75015 Paris",
  postalAddress: { streetAddress: "28 Rue Letellier", postalCode: "75015", addressLocality: "Paris", addressRegion: "Île-de-France" },
  businessId: PARIS15_ID,
  businessName: "Clinic – Paris 15",
  price: 160,
  rating: PARIS15_RATING,
  heroImage: "/drainage/drainage_ventre.webp",
  heroAlt: "Renata França drainage at the Paris 15 clinic – Hilary Farid, rue Letellier",
  methodLocal:
    "The calm, bright clinic in the 15th is a few minutes' walk from Commerce and La Motte-Picquet – Grenelle metro stations.",
  accessItems: [
    "Commerce metro (line 8): about a 3-minute walk",
    "La Motte-Picquet – Grenelle metro (lines 6, 8 and 10)",
    "Émile Zola metro (line 10)",
    `Open on ${OPEN_DAYS_PARIS15_EN}`,
  ],
  faqAccess:
    "The clinic is at 28 rue Letellier, 75015 Paris, about a 3-minute walk from Commerce metro (line 8), and close to La Motte-Picquet – Grenelle (lines 6, 8 and 10) and Émile Zola (line 10).",
  cabinetPage: "/en/paris15",
  otherCityNote: "At the Sèvres clinic, a session is €180.",
  phoneSource: "drainage_paris15_page_en",
};

export const metadata = {
  ...buildDrainageCityMetadata(PARIS15_EN),
  alternates: hreflangForEn(PARIS15_EN.path),
};

export default function DrainageParis15EnPage() {
  return <DrainageCityPage c={PARIS15_EN} />;
}
