// src/app/drainage/layout.js

export const metadata = {
  title: { absolute: "Drainage Renata França Sèvres & Paris 15 ⭐ Jambes Légères" },
  description:
    "Drainage Renata França par Hilary Farid, ostéopathe certifiée. Jambes légères, ventre dégonflé, rétention d'eau. RDV à Sèvres & Paris 15.",
  alternates: {
    canonical: "https://www.hilaryfarid-osteopathe.fr/drainage",
  },
  openGraph: {
    title: "Drainage Lymphatique Renata França | Hilary Farid Ostéopathe",
    description:
      "L'expertise du drainage Renata França combinée à une approche ostéopathique. Sensation de légèreté dès la première séance, à Sèvres & Paris 15.",
    url: "https://www.hilaryfarid-osteopathe.fr/drainage",
    type: "website",
  },
};

export default function DrainageLayout({ children }) {
  return <>{children}</>;
}
