// src/components/ReviewsPage.jsx — contenu de /temoignages et /en/temoignages (composant serveur)
import { BookButton, Breadcrumb, Hero, JsonLd, OutlineLink, RatingLine, Section, note } from "@/components/ui";
import { CLINICS, clinicSchema } from "@/config/siteConfig";
import { GOOGLE_REVIEWS, reviewDateEn } from "@/data/googleReviews";
import { nb } from "@/lib/typo";

const T = {
  fr: {
    home: ["Accueil", "/"],
    crumb: "Témoignages",
    h1: "Témoignages de patients",
    intro: "Des avis laissés sur Google par des patients venus en ostéopathie aux cabinets de Paris 15 et de Sèvres.",
    count: (n) => `${n} avis Google`,
    more: (n) => `Voir ${n} autres avis`,
    google: "Voir sur Google",
    ctaTitle: "Vous souhaitez partager votre expérience ?",
    ctaText: "Votre avis aide d'autres patients à faire leur choix.",
    cta: "Laisser un avis Google",
  },
  en: {
    home: ["Home", "/en"],
    crumb: "Testimonials",
    h1: "Patient Testimonials",
    intro: "Reviews left on Google by osteopathy patients of the Paris 15 and Sèvres clinics.",
    count: (n) => `${n} Google reviews`,
    more: (n) => `See ${n} more reviews`,
    google: "See on Google",
    ctaTitle: "Would you like to share your experience?",
    ctaText: "Your review helps other patients make their choice.",
    cta: "Leave a Google review",
  },
};

// Avis visibles avant « Voir N autres avis » : les plus récents, hors textes très longs
const VISIBLES = { paris15: 5, sevres: 4 };
const LONG = 350;

function Avis({ review, lang, t }) {
  return (
    <figure data-review={review.id} className="flex flex-col gap-1.5 border-b border-sable-filet py-5 lg:py-7">
      <blockquote lang="fr" data-review-text className="max-w-[65ch] text-[17px] leading-normal text-brun">
        «{"\u00a0"}{nb(review.text)}{"\u00a0"}»
      </blockquote>
      <figcaption className="flex flex-wrap items-center gap-x-4 text-[14px] text-discret">
        <span>
          <span data-review-author>{review.author}</span>, <span data-review-date>{lang === "en" ? reviewDateEn(review.date) : review.date}</span>
          {lang === "en" && <span className="italic"> – Original review in French</span>}
        </span>
        <a
          href={CLINICS[review.cabinet].googleReviewsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center text-lien underline underline-offset-4 hover:text-brun"
        >
          {t.google}
        </a>
      </figcaption>
    </figure>
  );
}

const GRILLE = "lg:grid lg:grid-cols-2 lg:gap-x-16";

export default function ReviewsPage({ lang = "fr" }) {
  const t = T[lang];
  return (
    <>
      <JsonLd data={["paris15", "sevres"].map((k) => clinicSchema(k, { withRating: true }))} />
      <Hero haut={<Breadcrumb lang={lang} items={[t.home, [t.crumb]]} />} titre={t.h1} intro={t.intro}>
        <RatingLine lang={lang} />
        <BookButton lang={lang} />
      </Hero>

      {["paris15", "sevres"].map((k) => {
        const { label, rating } = CLINICS[k];
        const avis = GOOGLE_REVIEWS.filter((r) => r.cabinet === k);
        const debut = avis.filter((r) => r.text.length <= LONG).slice(0, VISIBLES[k]);
        const suite = avis.filter((r) => !debut.includes(r));
        return (
          <Section key={k} ton={k === "paris15" ? "sable" : "clair"} className="[&_.flex]:lg:gap-y-4">
            <div className="flex items-end justify-between gap-4">
              <h2>{label}</h2>
              <p className="text-right">
                <span className="block font-titres text-[38px] leading-none text-[#8A5A30] lg:text-[56px]">{note(rating.ratingValue, lang)}/5</span>
                <span className="text-[14px] text-discret">{t.count(rating.reviewCount)}</span>
              </p>
            </div>
            <div>
              <div className={GRILLE}>
                {debut.map((r) => <Avis key={r.id} review={r} lang={lang} t={t} />)}
              </div>
              <details className="group">
                <summary className="flex min-h-[56px] items-center text-[16px] font-semibold text-lien underline underline-offset-4 hover:text-brun group-open:hidden">
                  {t.more(suite.length)}
                </summary>
                <div className={GRILLE}>
                  {suite.map((r) => <Avis key={r.id} review={r} lang={lang} t={t} />)}
                </div>
              </details>
            </div>
          </Section>
        );
      })}

      <Section ton="sable" titre={t.ctaTitle}>
        <p className="max-w-[65ch]">{t.ctaText}</p>
        <OutlineLink href="https://g.page/r/CdYpGglMJd2KEAE/review">{t.cta}</OutlineLink>
      </Section>
    </>
  );
}
