// src/app/temoignages/layout.js

import { GLOBAL_REVIEW_COUNT, GLOBAL_REVIEW_RATING, ratingFr } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

export const metadata = {
  title: `Avis patients (${ratingFr(GLOBAL_REVIEW_RATING)}/5) – Ostéopathe Paris 15 & Sèvres`,
  description: `${GLOBAL_REVIEW_COUNT} avis Google, note moyenne ${ratingFr(GLOBAL_REVIEW_RATING)}/5. Lisez une sélection d'avis 5 étoiles sur Hilary Farid, ostéopathe D.O. à Paris 15 et Sèvres.`,
  alternates: {
    canonical: "https://www.hilaryfarid-osteopathe.fr/temoignages",
    ...hreflangFor("/temoignages"),
  },
  openGraph: {
    title: "Avis & Témoignages patients | Hilary Farid Ostéopathe DO",
    description:
      "Sélection d'avis Google 5 étoiles de patients venus en ostéopathie aux cabinets de Paris 15 et de Sèvres.",
    url: "https://www.hilaryfarid-osteopathe.fr/temoignages",
    images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function TemoignagesLayout({ children }) {
  return <>{children}</>;
}
