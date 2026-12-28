// src/components/DrainageCityPage.jsx
// Page drainage Renata França dédiée à UN cabinet, en FR ou EN :
// /drainage/paris15, /drainage/sevres, /en/drainage/paris15, /en/drainage/sevres.
// Composant serveur : les boutons RDV utilisent la classe `trigger-booking-modal`
// (même modale BookingModal et même suivi que le reste du site), le téléphone
// passe par PhoneCallLink (suivi phone_call_click). Aucune durée de séance affichée,
// aucune promesse de santé.

import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideUp } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import Faq from "@/components/Faq";
import PhoneCallLink from "@/components/PhoneCallLink";
import GiftDrainageBlock from "@/components/GiftDrainageBlock";
import { IconMapPin, IconPhone, IconAlert, IconCheck } from "@/components/icons/UiIcons";
import { SITE_URL } from "@/config/siteConfig";

const CARD = "bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8";

const T = {
  fr: {
    home: "Accueil",
    drainage: "Drainage Renata França",
    drainageHref: "/drainage",
    benefitsHref: "/drainage/bienfaits",
    pricesHref: "/tarifs",
    reviewsHref: "/temoignages",
    eur: (n) => `${n} €`,
    serviceDesc: (city) => `Séance de drainage Renata França au cabinet de ${city}, réalisée par Hilary Farid, ostéopathe D.O. Pratique de bien-être, différente du drainage lymphatique médical.`,
    offerName: (city) => `Séance drainage Renata França corps entier – ${city}`,
    inShort: "En bref :",
    inShortText: (c) => <>drainage Renata França par Hilary Farid, ostéopathe D.O., au {c.addressLine}. Séance corps entier : <strong>{c.price}&nbsp;€</strong>. Réservation en ligne sur Doctolib. Pratique de bien-être, différente du drainage lymphatique médical.</>,
    ratingLine: (c) => `${c.rating.ratingValue}/5 sur Google (${c.rating.reviewCount} avis, cabinet de ${c.cityShort})`,
    bookDoctolib: "Prendre RDV sur Doctolib",
    fullBody: "(corps entier)",
    methodTitle: (city) => `La méthode Renata França à ${city}`,
    method1: <>Le drainage <strong>Renata França</strong> est une technique manuelle brésilienne, précise et rythmée, qui travaille l'ensemble du corps : <strong>jambes, ventre, bras et dos</strong>. Son objectif est une sensation de légèreté et de confort. On l'appelle aussi massage lymphatique ou massage drainant.</>,
    trainingTitle: "Hilary Farid, formée à la méthode originale",
    trainingText: "Hilary Farid a suivi la formation créée par Renata França, thérapeute brésilienne, pour pouvoir proposer ce drainage. Seules les personnes ayant suivi cette formation originale ont le droit d'utiliser le nom Renata França : cette certification atteste d'une formation à la méthode d'origine, ce que ne garantit pas un massage dit simplement « brésilien ».",
    method2: "Hilary Farid pratique uniquement cette méthode, avec son regard d'ostéopathe D.O. : la pression et les manœuvres sont adaptées à votre morphologie et à votre sensibilité.",
    benefitsTitle: "Les bienfaits les plus souvent ressentis",
    benefitsNote: "Les sensations varient d'une personne à l'autre.",
    benefits: [
      ["Jambes légères", "Une sensation de jambes moins lourdes, appréciée en cas de station debout prolongée ou de chaleur."],
      ["Ventre dégonflé", "Beaucoup décrivent un ventre plus plat et moins tendu après la séance."],
      ["Légèreté et détente", "Une impression de corps plus léger et un vrai moment de lâcher-prise."],
    ],
    benefitsLink: "Guide complet des bienfaits →",
    stepsTitle: "Comment se déroule une séance ?",
    steps: [
      ["Échange", "Nous définissons ensemble vos attentes : légèreté, confort, rétention d'eau, récupération."],
      ["Drainage", "Manœuvres dynamiques et précises de la méthode Renata França, adaptées à votre sensibilité."],
      ["Conseils", "Des conseils simples pour la suite : hydratation, marche douce, écoute de vos sensations."],
    ],
    forWhoTitle: "Pour qui ?",
    forWho: [
      "Sensation de jambes lourdes, rétention d'eau",
      "Grossesse (sauf 1er trimestre) et post-partum",
      "Sportifs, en récupération après l'effort",
      "Position statique (travail de bureau), sédentarité, télétravail, longues journées assises",
      "Envie d'un moment de bien-être et de légèreté",
      "Après une période d'excès alimentaires",
      "Préparation d'un événement ou d'un départ en vacances",
    ],
    pregnancyTitle: "Drainage et femme enceinte",
    pregnancyText: "Vous êtes enceinte ou vous venez d'accoucher ? Le drainage Renata França peut être envisagé à partir du 2e trimestre, pour une sensation de jambes plus légères. Les manœuvres sont adaptées à votre morphologie et à votre sensibilité. En cas de doute, demandez un avis médical avant de réserver.",
    priceTitle: (city) => `Tarif au cabinet de ${city}`,
    session: "Séance corps entier",
    cure: "Cure de 5 séances",
    cureValid: "valable 12 mois",
    priceNote: "Le drainage Renata França est une prestation de bien-être, non remboursée par la Sécurité sociale ni par la mutuelle.",
    bookOnline: "Réserver en ligne",
    allPrices: "Voir tous les tarifs →",
    accessTitle: "Adresse, accès et avis",
    discover: (city) => `Découvrir le cabinet de ${city} →`,
    onGoogle: "sur Google",
    reviewsOn: (c) => `${c.rating.reviewCount} avis sur le cabinet de ${c.cityShort}`,
    readReviews: "Lire les avis →",
    precautionsTitle: "Précautions",
    precautionsIntro: "Le drainage est généralement bien toléré, mais certaines situations demandent un avis médical préalable. En cas de doute, contactez-moi avant de réserver.",
    precautions: [
      "Fièvre importante, infection aiguë",
      "Phlébite, suspicion de thrombose ou risque thrombotique",
      "Douleur inhabituelle, inflammation importante",
      "Pathologie non stabilisée : avis médical recommandé",
      "Chirurgie très récente : selon l'avis du chirurgien",
    ],
    question: "Une question ?",
    phone: "06 72 01 45 39",
    faqTitle: (city) => `Questions fréquentes – drainage à ${city}`,
    ctaTitle: (city) => `Réserver un drainage à ${city}`,
    ctaLine: (c) => `${c.addressLine} · ${c.price} € la séance corps entier · réservation en ligne sur Doctolib.`,
    disclaimer: "Le drainage Renata França est une pratique de bien-être. Les sensations varient selon les personnes. Ce contenu ne remplace pas un avis médical.",
    backToMain: "Tout savoir sur le drainage Renata França (Paris 15 et Sèvres)",
    faq: (c) => [
      { q: `Combien coûte une séance de drainage Renata França à ${c.cityShort} ?`, a: `Au cabinet de ${c.cityShort}, la séance corps entier est à ${c.price} €. Une cure de 5 séances est proposée à 800 €, valable 12 mois. Le drainage Renata França est une prestation de bien-être : il n'est remboursé ni par la Sécurité sociale ni par la mutuelle.` },
      { q: "Massage lymphatique, massage drainant ou drainage lymphatique : quelle différence ?", a: "Ces expressions désignent souvent la même recherche : des jambes plus légères et un ventre moins gonflé. Au cabinet, Hilary Farid pratique une seule méthode, le drainage Renata França : une technique manuelle, précise et rythmée, qui travaille les jambes, le ventre, les bras et le dos. C'est une pratique de bien-être, différente du drainage lymphatique médical prescrit et remboursé." },
      { q: "En combien de séances peut-on ressentir une différence ?", a: "Beaucoup de personnes décrivent une sensation de légèreté dès la première séance. Le rythme idéal dépend de votre objectif et de votre ressenti : certaines viennent ponctuellement, d'autres préfèrent une cure." },
      { q: "Est-ce douloureux ?", a: "La technique est dynamique et tonique tout en restant confortable. L'intensité est toujours adaptée à votre sensibilité." },
      { q: "Peut-on faire un drainage pendant la grossesse ?", a: "Cela peut être envisagé, sauf pendant le 1er trimestre, pour une sensation de jambes plus légères. En cas de doute, un avis médical peut être recommandé avant de réserver." },
      { q: "Massage brésilien, drainage brésilien, méthode Renata França : c'est la même chose ?", a: "Oui. « Massage brésilien » et « drainage brésilien » sont des appellations courantes de la méthode Renata França, du nom de la thérapeute brésilienne qui l'a créée. Seules les personnes ayant suivi la formation originale peuvent utiliser le nom Renata França : cette certification atteste d'une formation à la méthode d'origine, ce que ne garantit pas un massage dit simplement « brésilien »." },
      { q: `Comment venir au cabinet de ${c.cityShort} ?`, a: c.faqAccess },
    ],
  },
  en: {
    home: "Home",
    drainage: "Renata França Drainage",
    drainageHref: "/en/drainage",
    benefitsHref: "/en/drainage/bienfaits",
    pricesHref: "/en/tarifs",
    reviewsHref: "/en/temoignages",
    eur: (n) => `€${n}`,
    serviceDesc: (city) => `Renata França drainage session at the ${city} clinic, performed by Hilary Farid, Osteopath D.O. A wellbeing practice, different from medical lymphatic drainage.`,
    offerName: (city) => `Full-body Renata França drainage session – ${city}`,
    inShort: "In short:",
    inShortText: (c) => <>Renata França drainage by Hilary Farid, Osteopath D.O., at {c.addressLine}. Full-body session: <strong>€{c.price}</strong>. Book online on Doctolib. A wellbeing practice, different from medical lymphatic drainage. English spoken.</>,
    ratingLine: (c) => `${c.rating.ratingValue}/5 on Google (${c.rating.reviewCount} reviews, ${c.cityShort} clinic)`,
    bookDoctolib: "Book on Doctolib",
    fullBody: "(full body)",
    methodTitle: (city) => `The Renata França method in ${city}`,
    method1: <><strong>Renata França</strong> drainage is a precise, rhythmic Brazilian manual technique that works on the whole body: <strong>legs, abdomen, arms and back</strong>. Its aim is a feeling of lightness and comfort. It is also called lymphatic massage or draining massage.</>,
    trainingTitle: "Hilary Farid, trained in the original method",
    trainingText: "Hilary Farid completed the training created by Renata França, a Brazilian therapist, in order to offer this drainage. Only people who have completed this original training are entitled to use the Renata França name: this certification attests to training in the original method, which a massage simply called \"Brazilian\" does not guarantee.",
    method2: "Hilary Farid practises only this method, with an Osteopath D.O.'s eye: pressure and movements are adapted to your body and your sensitivity.",
    benefitsTitle: "The benefits most often felt",
    benefitsNote: "Sensations vary from person to person.",
    benefits: [
      ["Lighter legs", "A feeling of less heavy legs, appreciated after long hours standing or in hot weather."],
      ["Flatter tummy", "Many people describe a flatter, less bloated-feeling tummy after the session."],
      ["Lightness and relaxation", "A feeling of a lighter body and a real moment to let go."],
    ],
    benefitsLink: "Full guide to the benefits →",
    stepsTitle: "How does a session work?",
    steps: [
      ["Discussion", "Together we define what you expect: lightness, comfort, water retention, recovery."],
      ["Drainage", "Dynamic, precise movements of the Renata França method, adapted to your sensitivity."],
      ["Advice", "Simple advice for afterwards: hydration, gentle walking, listening to how you feel."],
    ],
    forWhoTitle: "Who is it for?",
    forWho: [
      "Heavy-feeling legs, water retention",
      "Pregnancy (except the first trimester) and post-partum",
      "Athletes, recovering after exercise",
      "Static posture (desk work), sedentary lifestyle, remote work, long days sitting",
      "Wanting a moment of wellbeing and lightness",
      "After a period of overindulging in food",
      "Getting ready for an event or a holiday",
    ],
    pregnancyTitle: "Drainage during pregnancy",
    pregnancyText: "Are you pregnant, or have you just given birth? Renata França drainage can be considered from the second trimester, for a feeling of lighter legs. The movements are adapted to your body and your sensitivity. If in doubt, ask for medical advice before booking.",
    priceTitle: (city) => `Price at the ${city} clinic`,
    session: "Full-body session",
    cure: "Course of 5 sessions",
    cureValid: "valid for 12 months",
    priceNote: "Renata França drainage is a wellbeing service and is not reimbursed by French Social Security or mutuelles.",
    bookOnline: "Book online",
    allPrices: "See all prices →",
    accessTitle: "Address, access and reviews",
    discover: (city) => `Discover the ${city} clinic →`,
    onGoogle: "on Google",
    reviewsOn: (c) => `${c.rating.reviewCount} reviews for the ${c.cityShort} clinic`,
    readReviews: "Read the reviews →",
    precautionsTitle: "Precautions",
    precautionsIntro: "Drainage is generally well tolerated, but some situations require medical advice first. If in doubt, contact me before booking.",
    precautions: [
      "High fever, acute infection",
      "Phlebitis, suspected thrombosis or thrombotic risk",
      "Unusual pain, significant inflammation",
      "Unstabilised condition: medical advice recommended",
      "Very recent surgery: according to your surgeon's advice",
    ],
    question: "Any questions?",
    phone: "+33 6 72 01 45 39",
    faqTitle: (city) => `Frequently asked questions – drainage in ${city}`,
    ctaTitle: (city) => `Book a drainage session in ${city}`,
    ctaLine: (c) => `${c.addressLine} · €${c.price} per full-body session · book online on Doctolib.`,
    disclaimer: "Renata França drainage is a wellbeing practice. Sensations vary from person to person. This content does not replace medical advice.",
    backToMain: "All about Renata França drainage (Paris 15 and Sèvres)",
    faq: (c) => [
      { q: `How much is a Renata França drainage session in ${c.cityShort}?`, a: `At the ${c.cityShort} clinic, a full-body session is €${c.price}. A course of 5 sessions is €800, valid for 12 months. Renata França drainage is a wellbeing service: it is not reimbursed by French Social Security or mutuelles.` },
      { q: "Lymphatic massage, draining massage or lymphatic drainage: what is the difference?", a: "People using these terms are often looking for the same thing: lighter legs and a less bloated tummy. At the clinic, Hilary Farid practises a single method, Renata França drainage: a precise, rhythmic manual technique that works on the legs, abdomen, arms and back. It is a wellbeing practice, different from medical lymphatic drainage prescribed and reimbursed in France." },
      { q: "After how many sessions can you feel a difference?", a: "Many people describe a feeling of lightness from the very first session. The ideal rhythm depends on your goal and how you feel: some come occasionally, others prefer a course." },
      { q: "Does it hurt?", a: "The technique is dynamic and firm while remaining comfortable. The intensity is always adapted to your sensitivity." },
      { q: "Can I have drainage during pregnancy?", a: "It can be considered, except during the first trimester, for a feeling of lighter legs. If in doubt, medical advice may be recommended before booking." },
      { q: "Brazilian massage, Brazilian drainage, Renata França method: are they the same?", a: "Yes. \"Brazilian massage\" and \"Brazilian drainage\" are common names for the Renata França method, named after the Brazilian therapist who created it. Only people who have completed the original training may use the Renata França name: this certification attests to training in the original method, which a massage simply called \"Brazilian\" does not guarantee." },
      { q: `How do I get to the ${c.cityShort} clinic?`, a: c.faqAccess },
    ],
  },
};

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
      locale: c.lang === "en" ? "en_US" : "fr_FR",
    },
  };
}

export default function DrainageCityPage({ c }) {
  const t = T[c.lang === "en" ? "en" : "fr"];
  const faq = t.faq(c);
  const pageUrl = `${SITE_URL}${c.path}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: c.h1,
      inLanguage: c.lang === "en" ? "en" : "fr",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: c.lang === "en" ? `${SITE_URL}/en` : SITE_URL },
          { "@type": "ListItem", position: 2, name: t.drainage, item: `${SITE_URL}${t.drainageHref}` },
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
      description: t.serviceDesc(c.cityShort),
      offers: { "@type": "Offer", price: String(c.price), priceCurrency: "EUR", name: t.offerName(c.cityShort) },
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

      {/* ========= HERO =========
          Volontairement SANS FadeIn/.reveal : le H1, la photo et le CTA doivent être
          visibles dès le premier rendu (sinon opacity 0 jusqu'à l'IntersectionObserver → LCP dégradé). */}
        <section className="bg-offwhite py-16 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[0.25em] text-sm text-secondary mb-3">{c.eyebrow}</p>
              <h1 className="text-4xl md:text-5xl font-semibold text-primary leading-tight">{c.h1}</h1>
              <p className="mt-6 text-lg text-graywarm leading-relaxed">{c.intro}</p>

              <p className="mt-4 text-sm text-graywarm bg-white border border-light/60 rounded-xl px-4 py-3 shadow-sm">
                <strong className="text-primary">{t.inShort}</strong> {t.inShortText(c)}
              </p>

              <div className="mt-6 flex items-center gap-2">
                <div className="flex text-amber-400 text-lg drop-shadow-sm">★★★★★</div>
                <span className="text-graywarm text-sm font-medium">{t.ratingLine(c)}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  className="trigger-booking-modal bg-doctolib text-white px-7 py-3 rounded-lg font-semibold shadow-md hover:bg-doctolib-dark transition"
                >
                  {t.bookDoctolib}
                </button>
                <div className="flex items-center gap-2 bg-white border border-light/60 rounded-xl px-4 py-2.5 shadow-sm">
                  <span className="text-xl font-bold text-primary">{t.eur(c.price)}</span>
                  <span className="text-xs text-graywarm leading-tight">{c.cityShort}<br />{t.fullBody}</span>
                </div>
              </div>
            </div>

            <div className="relative w-full h-80 md:h-[28rem] rounded-2xl overflow-hidden shadow-lg">
              <Image src={c.heroImage} alt={c.heroAlt} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>

      <div className="bg-offwhite pb-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* ========= MÉTHODE ========= */}
          <SlideUp>
            <section id="methode" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">{t.methodTitle(c.cityShort)}</h2>
              <p className="mt-4 text-base md:text-lg text-graywarm leading-relaxed">{t.method1}</p>
              <p className="mt-4 text-base md:text-lg text-graywarm leading-relaxed">{t.method2} {c.methodLocal}</p>
              <div className="mt-6 flex items-start gap-4 rounded-xl border border-secondary/30 bg-offwhite/60 p-5 md:p-6">
                <IconCheck className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-primary">{t.trainingTitle}</h3>
                  <p className="mt-2 text-sm md:text-base text-graywarm leading-relaxed">{t.trainingText}</p>
                </div>
              </div>
            </section>
          </SlideUp>

          {/* ========= BIENFAITS RESSENTIS ========= */}
          <SlideUp>
            <section id="bienfaits" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">{t.benefitsTitle}</h2>
              <p className="mt-3 text-graywarm">{t.benefitsNote}</p>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {t.benefits.map(([title, d]) => (
                  <article key={title} className="rounded-xl bg-offwhite/60 border border-light/80 p-6">
                    <h3 className="text-xl font-semibold text-primary">{title}</h3>
                    <p className="mt-3 text-sm md:text-base text-graywarm leading-relaxed">{d}</p>
                  </article>
                ))}
              </div>
              <div className="mt-6">
                <Link href={t.benefitsHref} className="text-sm font-semibold text-secondary underline underline-offset-4 hover:text-primary">
                  {t.benefitsLink}
                </Link>
              </div>
            </section>
          </SlideUp>

          {/* ========= DÉROULÉ ========= */}
          <SlideUp>
            <section id="deroulement" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">{t.stepsTitle}</h2>
              <ol className="mt-8 grid md:grid-cols-3 gap-6">
                {t.steps.map(([title, d], i) => (
                  <li key={title} className="flex gap-4 rounded-xl bg-offwhite/60 border border-light/80 p-5">
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-primary">{title}</p>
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
              <h2 className="text-3xl font-semibold text-primary">{t.forWhoTitle}</h2>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-graywarm text-base md:text-lg">
                {t.forWho.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </SlideUp>

          {/* ========= GROSSESSE ========= */}
          <SlideUp>
            <section id="grossesse" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">{t.pregnancyTitle}</h2>
              <p className="mt-4 text-base md:text-lg text-graywarm leading-relaxed">{t.pregnancyText}</p>
            </section>
          </SlideUp>

          {/* ========= TARIF ========= */}
          <SlideUp>
            <section id="tarif" className={`${CARD} text-center`}>
              <h2 className="text-3xl font-semibold text-primary">{t.priceTitle(c.cityShort)}</h2>
              <div className="mt-6 inline-flex flex-col sm:flex-row gap-4">
                <div className="rounded-xl border border-light/80 bg-offwhite/60 px-8 py-5">
                  <p className="text-sm text-graywarm">{t.session}</p>
                  <p className="text-3xl font-bold text-primary mt-1">{t.eur(c.price)}</p>
                </div>
                <div className="rounded-xl border border-light/80 bg-offwhite/60 px-8 py-5">
                  <p className="text-sm text-graywarm">{t.cure}</p>
                  <p className="text-3xl font-bold text-primary mt-1">{t.eur(800)}</p>
                  <p className="text-xs text-graywarm mt-1">{t.cureValid}</p>
                </div>
              </div>
              <p className="mt-5 text-sm text-graywarm max-w-2xl mx-auto">
                {t.priceNote}
              </p>
              <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
                <button
                  type="button"
                  className="trigger-booking-modal bg-doctolib text-white px-7 py-3 rounded-full font-semibold shadow-md hover:bg-doctolib-dark transition"
                >
                  {t.bookOnline}
                </button>
                <Link href={t.pricesHref} className="text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                  {t.allPrices}
                </Link>
              </div>
              <GiftDrainageBlock isEn={c.lang === "en"} sessionPrices={[{ price: c.price }]} className="mt-8" />
            </section>
          </SlideUp>

          {/* ========= ACCÈS & AVIS ========= */}
          <SlideUp>
            <section id="acces" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">{t.accessTitle}</h2>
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
                      {t.discover(c.cityShort)}
                    </Link>
                  </p>
                </div>
                <div className="rounded-xl bg-offwhite/60 border border-light/80 p-6 text-center">
                  <div className="flex justify-center text-amber-400 text-2xl">★★★★★</div>
                  <p className="mt-2 text-primary font-semibold text-lg">{c.rating.ratingValue}/5 {t.onGoogle}</p>
                  <p className="text-sm">{t.reviewsOn(c)}</p>
                  <Link href={t.reviewsHref} className="inline-block mt-4 text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                    {t.readReviews}
                  </Link>
                </div>
              </div>
            </section>
          </SlideUp>

          {/* ========= PRÉCAUTIONS ========= */}
          <SlideUp>
            <section id="precautions" className={CARD}>
              <h2 className="text-3xl font-semibold text-primary">{t.precautionsTitle}</h2>
              <p className="mt-4 text-graywarm">{t.precautionsIntro}</p>
              <ul className="mt-4 space-y-1 text-graywarm list-disc list-inside">
                {t.precautions.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-5 text-graywarm flex items-center gap-2">
                <IconPhone className="w-5 h-5 text-primary" />
                {t.question}{" "}
                <PhoneCallLink source={c.phoneSource} className="text-primary font-semibold underline underline-offset-4">
                  {t.phone}
                </PhoneCallLink>
              </p>
            </section>
          </SlideUp>

          {/* ========= FAQ ========= */}
          <SlideUp>
            <section id="faq">
              <h2 className="text-3xl font-semibold text-primary text-center mb-8">{t.faqTitle(c.cityShort)}</h2>
              <Faq items={faq} />
            </section>
          </SlideUp>

          {/* ========= CTA FINAL ========= */}
          <FadeIn>
            <section className="bg-white border border-light rounded-2xl shadow-sm p-8 md:p-10 text-center">
              <h2 className="text-3xl font-semibold text-primary">{t.ctaTitle(c.cityShort)}</h2>
              <p className="mt-3 text-graywarm">{t.ctaLine(c)}</p>
              <button
                type="button"
                className="trigger-booking-modal mt-6 inline-block bg-doctolib text-white font-bold px-10 py-4 rounded-full hover:bg-doctolib-dark transition shadow-md"
              >
                {t.bookDoctolib}
              </button>
              <p className="mt-6 text-xs text-graywarm flex items-start justify-center gap-2 max-w-2xl mx-auto">
                <IconAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t.disclaimer}</span>
              </p>
              <p className="mt-4 text-sm">
                <Link href={t.drainageHref} className="text-secondary underline underline-offset-4 hover:text-primary">
                  {t.backToMain}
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
