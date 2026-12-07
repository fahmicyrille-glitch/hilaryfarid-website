// src/components/DrainageCityPage.jsx
// Page drainage Renata França dédiée à UN cabinet (/drainage/paris15, /drainage/sevres).
// Composant serveur : les boutons RDV utilisent la classe `trigger-booking-modal`
// (même modale BookingModal et même suivi que le reste du site), le téléphone
// passe par PhoneCallLink (suivi phone_call_click). Aucune durée de séance affichée.

import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideUp } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import Faq from "@/components/Faq";
import PhoneCallLink from "@/components/PhoneCallLink";
import { IconMapPin, IconPhone, IconAlert, IconCheck } from "@/components/icons/UiIcons";
import { SITE_URL } from "@/config/siteConfig";

const CARD = "bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8";

function buildFaq(c) {
  return [
    {
      q: `Combien coûte une séance de drainage Renata França à ${c.cityShort} ?`,
      a: `Au cabinet de ${c.cityShort}, la séance corps entier est à ${c.price} €. Une cure de 5 séances est proposée à 800 €, valable 12 mois. Le drainage Renata França est une prestation de bien-être : il n'est remboursé ni par la Sécurité sociale ni par la mutuelle.`,
    },
    {
      q: "En combien de séances peut-on ressentir une différence ?",
      a: "Beaucoup de personnes décrivent une sensation de légèreté dès la première séance. Le rythme idéal dépend de votre objectif et de votre ressenti : certaines viennent ponctuellement, d'autres préfèrent une cure.",
    },
    {
      q: "Est-ce douloureux ?",
      a: "La technique est dynamique et tonique tout en restant confortable. L'intensité est toujours adaptée à votre sensibilité.",
    },
    {
      q: "Peut-on faire un drainage pendant la grossesse ?",
      a: "Selon le terme et votre situation, cela peut être envisagé pour le confort circulatoire. En cas de doute, un avis médical peut être recommandé avant de réserver.",
    },
    {
      q: "Massage brésilien, drainage brésilien, méthode Renata França : c'est la même chose ?",
      a: "Oui. « Massage brésilien » et « drainage brésilien » sont des appellations courantes de la méthode Renata França, du nom de la thérapeute brésilienne qui l'a créée.",
    },
    {
      q: `Comment venir au cabinet de ${c.cityShort} ?`,
      a: c.faqAccess,
    },
  ];
}

export function buildDrainageCityMetadata(c) {
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: `${SITE_URL}${c.path}`,
      images: [{ url: c.heroImage, width: 1200, height: 630, alt: c.heroAlt }],
      type: "website",
    },
  };
}

export default function DrainageCityPage({ c }) {
  const faq = buildFaq(c);
  const pageUrl = `${SITE_URL}${c.path}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: c.h1,
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Drainage Renata França", item: `${SITE_URL}/drainage` },
          { "@type": "ListItem", position: 3, name: c.cityShort, item: pageUrl },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      serviceType: "Drainage Renata França (méthode Renata França)",
      provider: { "@type": "LocalBusiness", "@id": c.businessId },
      areaServed: c.cityShort,
      description: `Séance de drainage Renata França au cabinet de ${c.cityShort}, réalisée par Hilary Farid, ostéopathe D.O. Pratique de bien-être, différente du drainage lymphatique médical.`,
      offers: { "@type": "Offer", price: String(c.price), priceCurrency: "EUR", name: `Séance drainage Renata França corps entier – ${c.cityShort}` },
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": c.businessId,
      name: c.businessName,
      telephone: "+33672014539",
      image: `${SITE_URL}${c.heroImage}`,
      address: { "@type": "PostalAddress", ...c.postalAddress, addressCountry: "FR" },
      aggregateRating: { "@type": "AggregateRating", ratingValue: c.rating.ratingValue, reviewCount: c.rating.reviewCount },
      makesOffer: { "@type": "Service", "@id": `${pageUrl}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />

      {/* ========= HERO ========= */}
      <FadeIn>
        <section className="bg-offwhite py-16 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[0.25em] text-sm text-secondary mb-3">
                {c.eyebrow}
              </p>
              <h1 className="text-4xl md:text-5xl font-semibold text-primary leading-tight">{c.h1}</h1>
              <p className="mt-6 text-lg text-graywarm leading-relaxed">{c.intro}</p>

              <p className="mt-4 text-sm text-graywarm bg-white border border-light/60 rounded-xl px-4 py-3 shadow-sm">
                <strong className="text-primary">En bref :</strong> drainage Renata França par Hilary Farid,
                ostéopathe D.O., au {c.addressLine}. Séance corps entier : <strong>{c.price}&nbsp;€</strong>.
                Réservation en ligne sur Doctolib. Pratique de bien-être, différente du drainage lymphatique médical.
              </p>

              <div className="mt-6 flex items-center gap-2">
                <div className="flex text-amber-400 text-lg drop-shadow-sm">★★★★★</div>
                <span className="text-graywarm text-sm font-medium">
                  {c.rating.ratingValue}/5 sur Google ({c.rating.reviewCount} avis, cabinet de {c.cityShort})
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="trigger-booking-modal bg-doctolib text-white px-7 py-3 rounded-lg font-semibold shadow-md hover:bg-doctolib-dark transition"
                >
                  Prendre RDV sur Doctolib
                </button>
                <div className="flex items-center gap-2 bg-white border border-light/60 rounded-xl px-4 py-2.5 shadow-sm">
                  <span className="text-xl font-bold text-primary">{c.price} €</span>
                  <span className="text-xs text-graywarm leading-tight">{c.cityShort}<br />(corps entier)</span>
                </div>
              </div>
            </div>

            <div className="relative w-full h-80 md:h-[28rem] rounded-2xl overflow-hidden shadow-lg">
              <Image src={c.heroImage} alt={c.heroAlt} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>
      </FadeIn>

      <div className="bg-offwhite pb-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* ========= MÉTHODE ========= */}
          <SlideUp>
            <section id="methode" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">La méthode Renata França à {c.cityShort}</h2>
              <p className="mt-4 text-base md:text-lg text-graywarm leading-relaxed">
                Le drainage <strong>Renata França</strong> est une technique manuelle brésilienne, précise et rythmée,
                qui travaille l'ensemble du corps : <strong>jambes, ventre, bras et dos</strong>. Son objectif est une
                sensation de légèreté et de confort, sans promesse médicale.
              </p>
              <p className="mt-4 text-base md:text-lg text-graywarm leading-relaxed">
                Hilary Farid pratique uniquement cette méthode, avec son regard d'ostéopathe D.O. : la pression et
                les manœuvres sont adaptées à votre morphologie et à votre sensibilité. {c.methodLocal}
              </p>
            </section>
          </SlideUp>

          {/* ========= BIENFAITS RESSENTIS ========= */}
          <SlideUp>
            <section id="bienfaits" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">Les bienfaits les plus souvent ressentis</h2>
              <p className="mt-3 text-graywarm">Les sensations varient d'une personne à l'autre.</p>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  ["Jambes légères", "Une sensation de jambes moins lourdes, appréciée en cas de station debout prolongée ou de chaleur."],
                  ["Ventre dégonflé", "Beaucoup décrivent un ventre plus plat et moins tendu après la séance."],
                  ["Légèreté et détente", "Une impression de corps plus léger et un vrai moment de lâcher-prise."],
                ].map(([t, d]) => (
                  <article key={t} className="rounded-xl bg-offwhite/60 border border-light/80 p-6">
                    <h3 className="text-xl font-semibold text-primary">{t}</h3>
                    <p className="mt-3 text-sm md:text-base text-graywarm leading-relaxed">{d}</p>
                  </article>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/drainage/bienfaits" className="text-sm font-semibold text-secondary underline underline-offset-4 hover:text-primary">
                  Guide complet des bienfaits →
                </Link>
              </div>
            </section>
          </SlideUp>

          {/* ========= DÉROULÉ ========= */}
          <SlideUp>
            <section id="deroulement" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">Comment se déroule une séance ?</h2>
              <ol className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  ["Échange", "Nous définissons ensemble vos attentes : légèreté, confort, rétention d'eau, récupération."],
                  ["Drainage", "Manœuvres dynamiques et précises de la méthode Renata França, adaptées à votre sensibilité."],
                  ["Conseils", "Des conseils simples pour la suite : hydratation, marche douce, écoute de vos sensations."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4 rounded-xl bg-offwhite/60 border border-light/80 p-5">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-primary">{t}</p>
                      <p className="text-sm md:text-base text-graywarm mt-1 leading-relaxed">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </SlideUp>

          {/* ========= POUR QUI ========= */}
          <SlideUp>
            <section id="pour-qui" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">Pour qui ?</h2>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-graywarm text-base md:text-lg">
                {[
                  "Sensation de jambes lourdes, rétention d'eau",
                  "Grossesse (selon le terme) et post-partum",
                  "Sportifs, en récupération après l'effort",
                  "Sédentarité, télétravail, longues journées assises",
                  "Envie d'un moment de bien-être et de légèreté",
                  "Préparation d'un événement ou d'un départ en vacances",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          </SlideUp>

          {/* ========= TARIF ========= */}
          <SlideUp>
            <section id="tarif" className={`${CARD} text-center`}>
              <h2 className="text-3xl font-semibold text-primary">Tarif au cabinet de {c.cityShort}</h2>
              <div className="mt-6 inline-flex flex-col sm:flex-row gap-4">
                <div className="rounded-xl border border-light/80 bg-offwhite/60 px-8 py-5">
                  <p className="text-sm text-graywarm">Séance corps entier</p>
                  <p className="text-3xl font-bold text-primary mt-1">{c.price} €</p>
                </div>
                <div className="rounded-xl border border-light/80 bg-offwhite/60 px-8 py-5">
                  <p className="text-sm text-graywarm">Cure de 5 séances</p>
                  <p className="text-3xl font-bold text-primary mt-1">800 €</p>
                  <p className="text-xs text-graywarm mt-1">valable 12 mois</p>
                </div>
              </div>
              <p className="mt-5 text-sm text-graywarm max-w-2xl mx-auto">
                Le drainage Renata França est une prestation de bien-être, non remboursée par la Sécurité sociale ni par
                la mutuelle. {c.otherCityNote}
              </p>
              <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
                <button
                  type="button"
                  className="trigger-booking-modal bg-doctolib text-white px-7 py-3 rounded-full font-semibold shadow-md hover:bg-doctolib-dark transition"
                >
                  Réserver en ligne
                </button>
                <Link href="/tarifs" className="text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                  Voir tous les tarifs →
                </Link>
              </div>
            </section>
          </SlideUp>

          {/* ========= ACCÈS & AVIS ========= */}
          <SlideUp>
            <section id="acces" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">Adresse, accès et avis</h2>
              <div className="mt-6 grid md:grid-cols-2 gap-8 text-graywarm">
                <div>
                  <p className="text-base md:text-lg">
                    <IconMapPin className="w-5 h-5 text-primary inline-block align-text-bottom mr-1" />
                    <strong>{c.addressLine}</strong>
                  </p>
                  <ul className="mt-4 space-y-2 text-sm md:text-base">
                    {c.accessItems.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm md:text-base">
                    <Link href={c.cabinetPage} className="text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                      Découvrir le cabinet de {c.cityShort} →
                    </Link>
                  </p>
                </div>
                <div className="rounded-xl bg-offwhite/60 border border-light/80 p-6 text-center">
                  <div className="flex justify-center text-amber-400 text-2xl">★★★★★</div>
                  <p className="mt-2 text-primary font-semibold text-lg">{c.rating.ratingValue}/5 sur Google</p>
                  <p className="text-sm">{c.rating.reviewCount} avis sur le cabinet de {c.cityShort}</p>
                  <Link href="/temoignages" className="inline-block mt-4 text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                    Lire les avis →
                  </Link>
                </div>
              </div>
            </section>
          </SlideUp>

          {/* ========= PRÉCAUTIONS ========= */}
          <SlideUp>
            <section id="precautions" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">Précautions</h2>
              <p className="mt-4 text-graywarm">
                Le drainage est généralement bien toléré, mais certaines situations demandent un avis médical
                préalable. En cas de doute, contactez-moi avant de réserver.
              </p>
              <ul className="mt-4 space-y-1 text-graywarm list-disc list-inside">
                <li>Fièvre importante, infection aiguë</li>
                <li>Phlébite, suspicion de thrombose ou risque thrombotique</li>
                <li>Douleur inhabituelle, inflammation importante</li>
                <li>Pathologie non stabilisée : avis médical recommandé</li>
                <li>Chirurgie très récente : selon l'avis du chirurgien</li>
              </ul>
              <p className="mt-5 text-graywarm flex items-center gap-2">
                <IconPhone className="w-5 h-5 text-primary" />
                Une question ?{" "}
                <PhoneCallLink source={c.phoneSource} className="text-primary font-semibold underline underline-offset-4">
                  06 72 01 45 39
                </PhoneCallLink>
              </p>
            </section>
          </SlideUp>

          {/* ========= FAQ ========= */}
          <SlideUp>
            <section id="faq">
              <h2 className="text-3xl font-semibold text-primary text-center mb-8">
                Questions fréquentes – drainage à {c.cityShort}
              </h2>
              <Faq items={faq} />
            </section>
          </SlideUp>

          {/* ========= CTA FINAL ========= */}
          <FadeIn>
            <section className="bg-white border border-light rounded-2xl shadow-sm p-8 md:p-10 text-center">
              <h2 className="text-3xl font-semibold text-primary">Réserver un drainage à {c.cityShort}</h2>
              <p className="mt-3 text-graywarm">
                {c.addressLine} · {c.price} € la séance corps entier · réservation en ligne sur Doctolib.
              </p>
              <button
                type="button"
                className="trigger-booking-modal mt-6 inline-block bg-doctolib text-white font-bold px-10 py-4 rounded-full hover:bg-doctolib-dark transition shadow-md"
              >
                Prendre RDV sur Doctolib
              </button>
              <p className="mt-6 text-xs text-graywarm flex items-start justify-center gap-2 max-w-2xl mx-auto">
                <IconAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Le drainage Renata França est une pratique de bien-être. Les sensations varient selon les personnes.
                  Ce contenu ne remplace pas un avis médical.
                </span>
              </p>
              <p className="mt-4 text-sm">
                <Link href="/drainage" className="text-secondary underline underline-offset-4 hover:text-primary">
                  Tout savoir sur le drainage Renata França (Paris 15 et Sèvres)
                </Link>
              </p>
            </section>
          </FadeIn>
        </div>
      </div>

      <BackToTop />
    </main>
  );
}
