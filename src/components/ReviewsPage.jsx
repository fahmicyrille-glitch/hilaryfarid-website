// src/components/ReviewsPage.jsx — contenu de /temoignages et /en/temoignages (composant serveur)
import { FadeIn, HeroMotion } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import ReviewsBrowser from "@/components/ReviewsBrowser";
import { CLINICS, clinicSchema, ratingFr } from "@/config/siteConfig";

const T = {
  fr: {
    h1: "Témoignages de patients",
    intro: "Des avis laissés sur Google par des patients venus en ostéopathie aux cabinets de Paris 15 et de Sèvres.",
    book: "Prendre RDV Doctolib",
    title: "Sélection d'avis Google 5 étoiles",
    rating: (c) => `${ratingFr(c.rating.ratingValue)}/5, ${c.rating.reviewCount} avis Google`,
    ctaTitle: "Vous souhaitez partager votre expérience ?",
    ctaText: "Votre avis aide d'autres patients à faire leur choix.",
    cta: "Laisser un avis Google",
  },
  en: {
    h1: "Patient Testimonials",
    intro: "Reviews left on Google by osteopathy patients of the Paris 15 and Sèvres clinics.",
    book: "Book via Doctolib",
    title: "A selection of 5-star Google reviews",
    rating: (c) => `${c.rating.ratingValue}/5, ${c.rating.reviewCount} Google reviews`,
    ctaTitle: "Would you like to share your experience?",
    ctaText: "Your review helps other patients make their choice.",
    cta: "Leave a Google review",
  },
};

export default function ReviewsPage({ lang = "fr" }) {
  const t = T[lang];
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(["paris15", "sevres"].map((k) => clinicSchema(k, { withRating: true }))),
        }}
      />

      <section className="bg-primary text-offwhite relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.14] pointer-events-none bg-[radial-gradient(circle_at_top,_#ffffff_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
          <HeroMotion>
            <h1 className="text-4xl md:text-5xl font-semibold">{t.h1}</h1>
            <p className="mt-4 text-light text-lg max-w-2xl mx-auto">{t.intro}</p>
            <div className="mt-8">
              <button
                type="button"
                className="trigger-booking-modal inline-flex items-center gap-2 bg-doctolib text-white px-8 py-4 rounded-full font-semibold text-sm md:text-base shadow-xl hover:bg-doctolib-dark transition-all transform hover:-translate-y-1"
              >
                {t.book}
              </button>
            </div>
          </HeroMotion>
        </div>
      </section>

      <section className="py-14 md:py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-primary text-center">{t.title}</h2>
        <ul className="mt-4 flex flex-col sm:flex-row justify-center gap-x-8 gap-y-1 text-center text-graywarm">
          {["paris15", "sevres"].map((k) => (
            <li key={k}><strong className="text-primary">{CLINICS[k].label}</strong>{lang === "en" ? ": " : " : "}{t.rating(CLINICS[k])}</li>
          ))}
        </ul>
        <ReviewsBrowser lang={lang} />
      </section>

      <FadeIn>
        <section className="py-20 text-center px-6 bg-light">
          <h2 className="text-3xl font-semibold text-primary">{t.ctaTitle}</h2>
          <p className="mt-3 text-graywarm max-w-xl mx-auto">{t.ctaText}</p>
          <a
            href="https://g.page/r/CdYpGglMJd2KEAE/review"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block bg-primary text-offwhite font-semibold px-10 py-4 rounded-lg hover:bg-secondary transition"
          >
            {t.cta}
          </a>
        </section>
      </FadeIn>

      <BackToTop />
    </main>
  );
}
