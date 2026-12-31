// src/components/StatsBand.jsx — bande de chiffres clés.
// Composant serveur : les vraies valeurs sont dans le HTML initial (pas de compteur parti de 0).
import { Chiffres } from "@/components/ui";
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
  return <Chiffres items={STATS[lang]} />;
}
