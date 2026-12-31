// src/components/ReviewsPage.jsx — contenu de /temoignages et /en/temoignages (composant serveur)
import { BookButton, Hero, JsonLd, ListeAvis, OutlineLink, P, Section } from "@/components/ui";
import { CLINICS, clinicSchema, ratingFr } from "@/config/siteConfig";
import { GOOGLE_REVIEWS } from "@/data/googleReviews";

const T = {
  fr: {
    h1: "Témoignages de patients",
    intro: "Des avis laissés sur Google par des patients venus en ostéopathie aux cabinets de Paris 15 et de Sèvres.",
    book: "Prendre RDV sur Doctolib",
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

const LONG = 350;
// Les plus récents d'abord ; un avis très long ne passe pas dans les trois premiers.
const ranger = (avis) => {
  const debut = avis.filter((r) => r.text.length <= LONG).slice(0, 3);
  return [...debut, ...avis.filter((r) => !debut.includes(r))];
};

export default function ReviewsPage({ lang = "fr" }) {
  const t = T[lang];
  return (
    <>
      <JsonLd data={["paris15", "sevres"].map((k) => clinicSchema(k, { withRating: true }))} />
      <Hero titre={t.h1} intro={t.intro}>
        <BookButton>{t.book}</BookButton>
      </Hero>

      <Section ton="sable" titre={t.title}>
        <div className="flex flex-col gap-12 lg:gap-16">
          {["paris15", "sevres"].map((k) => (
            <div key={k} className="flex flex-col gap-5">
              <p className="text-[17px] text-brun lg:text-[19px]">
                <strong className="font-titres text-[26px] font-normal lg:text-[32px]">{CLINICS[k].label}</strong>
                {lang === "en" ? ": " : "\u00a0: "}{t.rating(CLINICS[k])}
              </p>
              <ListeAvis avis={ranger(GOOGLE_REVIEWS.filter((r) => r.cabinet === k))} lang={lang} />
            </div>
          ))}
        </div>
      </Section>

      <Section titre={t.ctaTitle}>
        <P>{t.ctaText}</P>
        <div><OutlineLink href="https://g.page/r/CdYpGglMJd2KEAE/review">{t.cta}</OutlineLink></div>
      </Section>
    </>
  );
}
