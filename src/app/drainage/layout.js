// src/app/drainage/layout.js

import { CLINICS } from "@/config/siteConfig";

export const metadata = {
  title: { absolute: "Drainage lymphatique brésilien Renata França – Paris 15 & Sèvres" },
  description:
    `Drainage lymphatique brésilien, méthode Renata França, par Hilary Farid, ostéopathe D.O. ${CLINICS.paris15.prices.drainage} € à Paris 15, ${CLINICS.sevres.prices.drainage} € à Sèvres. RDV sur Doctolib.`,
  alternates: {
    canonical: "https://www.hilaryfarid-osteopathe.fr/drainage",
  },
  openGraph: {
    title: "Drainage lymphatique brésilien Renata França – Paris 15 & Sèvres",
    description:
      "Drainage lymphatique brésilien, méthode Renata França, par Hilary Farid, ostéopathe D.O., à Paris 15 et à Sèvres.",
    url: "https://www.hilaryfarid-osteopathe.fr/drainage",
    type: "website",
  },
};

export default function DrainageLayout({ children }) {
  return <>{children}</>;
}
