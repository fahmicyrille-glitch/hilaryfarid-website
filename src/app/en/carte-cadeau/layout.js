// src/app/en/carte-cadeau/layout.js

import { hreflangForEn } from "@/config/i18n";

export const metadata = {
  title: { absolute: "Give a Renata França drainage session – Gift card | Hilary Farid" },
  description:
    "Give a session (€160 in Paris 15, €180 in Sèvres) or a course of 5 sessions (€800) of Renata França drainage. Gift card sent by email, valid for 12 months. English spoken.",
  alternates: hreflangForEn("/en/carte-cadeau"),
  openGraph: {
    title: "Give a Renata França drainage session – Gift card | Hilary Farid",
    description:
      "The wellness gift that truly delights: a single session or a course of Renata França drainage, to give in Sèvres or Paris 15, all year round.",
    url: "https://www.hilaryfarid-osteopathe.fr/en/carte-cadeau",
  },
};

export default function CarteCadeauEnLayout({ children }) {
  return children;
}
