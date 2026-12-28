// src/app/en/temoignages/layout.js

import { GLOBAL_REVIEW_COUNT, GLOBAL_REVIEW_RATING } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

export const metadata = {
  title: `Patient Reviews (${GLOBAL_REVIEW_RATING}/5) – Osteopath Paris 15 & Sèvres`,
  description: `${GLOBAL_REVIEW_COUNT} Google reviews, average rating ${GLOBAL_REVIEW_RATING}/5. Read a selection of 5-star reviews of Hilary Farid, Osteopath D.O. in Paris 15 and Sèvres.`,
  alternates: hreflangForEn("/en/temoignages"),
  openGraph: {
    title: "Patient Reviews & Testimonials | Hilary Farid Osteopath D.O.",
    description:
      "A selection of 5-star Google reviews from osteopathy patients of the Paris 15 and Sèvres clinics.",
    url: "https://www.hilaryfarid-osteopathe.fr/en/temoignages",
    images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function TemoignagesEnLayout({ children }) {
  return <>{children}</>;
}
