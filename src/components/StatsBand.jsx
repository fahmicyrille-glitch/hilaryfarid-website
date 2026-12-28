// src/components/StatsBand.jsx — bande de chiffres clés.
// Composant serveur : les vraies valeurs sont dans le HTML initial (pas de compteur parti de 0).
import { GLOBAL_REVIEW_COUNT, GLOBAL_REVIEW_RATING, ratingFr } from "@/config/siteConfig";

const STATS = {
  fr: [
    [`${ratingFr(GLOBAL_REVIEW_RATING)}/5`, "Note moyenne Google"],
    [GLOBAL_REVIEW_COUNT, "Avis Google"],
    ["2", "Cabinets — Sèvres & Paris 15"],
    ["+2000", "Patients accompagnés"],
  ],
  en: [
    [`${GLOBAL_REVIEW_RATING}/5`, "Average Google rating"],
    [GLOBAL_REVIEW_COUNT, "Google reviews"],
    ["2", "Locations — Sèvres & Paris 15"],
    ["+2000", "Patients treated"],
  ],
};

export default function StatsBand({ lang = "fr" }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
      {STATS[lang].map(([value, label]) => (
        <div key={label} className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary tabular-nums">{value}</p>
          <p className="mt-2 text-sm text-graywarm font-medium">{label}</p>
        </div>
      ))}
    </div>
  );
}
