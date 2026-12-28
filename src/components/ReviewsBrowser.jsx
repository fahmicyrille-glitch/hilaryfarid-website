"use client";
// src/components/ReviewsBrowser.jsx — grille des avis Google avec filtre par cabinet (/temoignages, FR et EN)

import { useState } from "react";
import ReviewCard from "@/components/ReviewCard";
import { GOOGLE_REVIEWS } from "@/data/googleReviews";

export default function ReviewsBrowser({ lang = "fr" }) {
  const isEn = lang === "en";
  const [active, setActive] = useState("all");
  const filters = [
    { id: "all", label: isEn ? "All" : "Tous" },
    { id: "paris15", label: "Paris 15" },
    { id: "sevres", label: "Sèvres" },
  ];

  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label={isEn ? "Filter by clinic" : "Filtrer par cabinet"}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className={`px-5 min-h-[44px] rounded-full text-sm border font-medium transition-all ${
              active === f.id
                ? "bg-primary text-offwhite border-primary shadow-sm"
                : "bg-white text-graywarm border-light hover:border-primary hover:text-primary"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {GOOGLE_REVIEWS.filter((r) => active === "all" || r.cabinet === active).map((r) => (
          <ReviewCard key={r.id} review={r} lang={lang} />
        ))}
      </div>
    </>
  );
}
