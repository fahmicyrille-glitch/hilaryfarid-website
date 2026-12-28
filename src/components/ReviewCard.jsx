// src/components/ReviewCard.jsx
// Carte d'un avis Google (données : src/data/googleReviews.js). Le texte est affiché
// en entier et tel quel, en français aussi sur les pages EN.
import { IconExternalLink, IconMapPin } from "@/components/icons/UiIcons";
import { CLINICS } from "@/config/siteConfig";
import { reviewDateEn } from "@/data/googleReviews";

export default function ReviewCard({ review, lang = "fr", className = "" }) {
  const isEn = lang === "en";
  const clinic = CLINICS[review.cabinet];
  return (
    <article
      data-review={review.id}
      className={`p-6 rounded-2xl bg-white border border-light/70 shadow-sm flex flex-col text-left ${className}`}
    >
      <div className="text-amber-400 text-sm" role="img" aria-label={isEn ? "5 out of 5 stars" : "5 étoiles sur 5"}>★★★★★</div>
      <p lang="fr" data-review-text className="mt-3 text-graywarm text-sm md:text-base leading-relaxed flex-grow">{review.text}</p>
      {isEn && <p className="mt-3 text-[13px] text-graywarm italic">Original review in French</p>}
      <div className="mt-4 pt-3 border-t border-light/60 text-sm">
        <p className="font-semibold text-primary">
          <span data-review-author>{review.author}</span>
          <span className="font-normal text-graywarm"> · <span data-review-date>{isEn ? reviewDateEn(review.date) : review.date}</span></span>
        </p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1 text-graywarm">
            <IconMapPin className="w-3.5 h-3.5" /> {clinic.label}
          </span>
          <a
            href={clinic.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] md:min-h-0 text-doctolib font-semibold hover:underline underline-offset-2"
          >
            {isEn ? "See on Google" : "Voir sur Google"} <IconExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
