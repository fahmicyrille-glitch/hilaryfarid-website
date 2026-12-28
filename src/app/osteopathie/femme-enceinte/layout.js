import { hreflangFor } from "@/config/i18n";

export const metadata = {
  title: "Ostéopathe femme enceinte – Paris 15 & Sèvres",
  description:
    "Ostéopathe spécialisée grossesse à Paris 15 et Sèvres : lombalgies, sciatique, bassin, préparation à l'accouchement et post-partum. Formation CFPCO.",
  alternates: {
    canonical:
      "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte",
    ...hreflangFor("/osteopathie/femme-enceinte"),
  },
  openGraph: {
    title: "Ostéopathie Grossesse & Post-partum – Paris 15 & Sèvres | Hilary Farid",
    description:
      "Accompagnement ostéopathique pendant la grossesse et après l'accouchement. Douleurs du bassin, sciatique, préparation à l'accouchement. Formation CFPCO.",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte",
    type: "website",
  },
};

export default function FemmeEnceinteLay({ children }) {
  return <>{children}</>;
}
