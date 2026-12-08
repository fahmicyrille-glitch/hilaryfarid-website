// src/app/carte-cadeau/layout.js
import { hreflangFor } from "@/config/i18n";

export const metadata = {
  title: { absolute: "Offrir un drainage Renata França – Carte cadeau | Hilary Farid" },
  description:
    "Offrez une séance (160 € à Paris 15, 180 € à Sèvres) ou une cure de 5 séances (800 €) de drainage Renata França. Carte cadeau envoyée par e-mail, valable 12 mois.",
  alternates: {
    canonical: "https://www.hilaryfarid-osteopathe.fr/carte-cadeau",
    ...hreflangFor("/carte-cadeau"),
  },
  openGraph: {
    title: "Offrir un drainage Renata França – Carte cadeau | Hilary Farid",
    description:
      "Le cadeau bien-être qui fait vraiment plaisir : une séance ou une cure de drainage Renata França, à offrir à Sèvres ou à Paris 15, toute l'année.",
    url: "https://www.hilaryfarid-osteopathe.fr/carte-cadeau",
  },
};

export default function CarteCadeauLayout({ children }) {
  return children;
}
