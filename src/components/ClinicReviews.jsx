// src/components/ClinicReviews.jsx
// Avis Google d'UN cabinet (pages /paris15 et /sevres, FR et EN) : 4 avis visibles,
// les autres dans un <details>, donc présents dans le HTML et sans JavaScript.
import Link from "next/link";
import ReviewCard from "@/components/ReviewCard";
import { CLINICS, ratingFr } from "@/config/siteConfig";
import { GOOGLE_REVIEWS } from "@/data/googleReviews";

const VISIBLE = 4;

export default function ClinicReviews({ cabinet, lang = "fr" }) {
  const isEn = lang === "en";
  const { rating, label } = CLINICS[cabinet];
  const reviews = GOOGLE_REVIEWS.filter((r) => r.cabinet === cabinet);
  const more = reviews.slice(VISIBLE);

  return (
    <>
      <h2 className="text-3xl font-semibold text-primary text-center">
        {isEn ? "A selection of 5-star Google reviews" : "Sélection d'avis Google 5 étoiles"}
      </h2>
      <p className="mt-3 text-graywarm text-center">
        {isEn ? (
          <>{label} clinic: <strong>{rating.ratingValue}/5</strong> on Google, {rating.reviewCount} reviews.</>
        ) : (
          <>Cabinet de {label} : <strong>{ratingFr(rating.ratingValue)}/5</strong> sur Google, {rating.reviewCount} avis.</>
        )}
      </p>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {reviews.slice(0, VISIBLE).map((r) => <ReviewCard key={r.id} review={r} lang={lang} />)}
      </div>
      <details className="mt-6 group">
        <summary className="cursor-pointer text-center font-semibold text-secondary underline underline-offset-4 hover:text-primary py-3 list-none">
          <span className="group-open:hidden">{isEn ? `Show ${more.length} more reviews` : `Voir ${more.length} autres avis`}</span>
          <span className="hidden group-open:inline">{isEn ? "Show fewer reviews" : "Réduire les avis"}</span>
        </summary>
        <div className="mt-4 grid md:grid-cols-2 gap-6">
          {more.map((r) => <ReviewCard key={r.id} review={r} lang={lang} />)}
        </div>
      </details>
      <div className="mt-6 text-center">
        <Link
          href={isEn ? "/en/temoignages" : "/temoignages"}
          className="inline-flex items-center min-h-[44px] text-secondary font-medium underline underline-offset-4 hover:text-primary transition"
        >
          {isEn ? "All selected reviews" : "Tous les avis sélectionnés"}
        </Link>
      </div>
    </>
  );
}
