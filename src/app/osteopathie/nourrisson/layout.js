import { hreflangFor } from "@/config/i18n";

export const metadata = {
  title: "Ostéopathe bébé et nourrisson – Paris 15 & Sèvres",
  description:
    "Ostéopathe spécialisée nourrisson à Paris 15 et Sèvres : coliques, reflux, plagiocéphalie, freins restrictifs, torticolis. Techniques ultra-douces.",
  alternates: {
    canonical: "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson",
    ...hreflangFor("/osteopathie/nourrisson"),
  },
  openGraph: {
    title: "Ostéopathie Nourrisson & Bébé – Paris 15 & Sèvres | Hilary Farid",
    description:
      "Consultations d'ostéopathie pour nourrissons : coliques, reflux, plagiocéphalie, freins restrictifs, torticolis. Spécialiste formée Centre YGY.",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson",
    type: "website",
  },
};

export default function NourrissonLayout({ children }) {
  return <>{children}</>;
}
