// src/components/DrainageCityPage.jsx
// Page drainage Renata França dédiée à UN cabinet, en FR ou EN :
// /drainage/paris15, /drainage/sevres, /en/drainage/paris15, /en/drainage/sevres.
// Composant serveur : les boutons RDV utilisent la classe `trigger-booking-modal`
// (même modale BookingModal et même suivi que le reste du site), le téléphone
// passe par PhoneCallLink (suivi phone_call_click). Aucune durée de séance affichée,
// aucune promesse de santé.

import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, EnBref, GiftBlock, Hero, InfoRows, Itineraire, JsonLd, Mention, P, Petit,
  PhotoTexte, PriceList, Question, RatingLine, Reviews, Section, Steps, TextLink,
} from "@/components/ui";
import { SITE_URL, CLINICS, clinicSchema } from "@/config/siteConfig";

const T = {
  fr: {
    home: "Accueil",
    drainage: "Drainage Renata França",
    drainageHref: "/drainage",
    benefitsHref: "/drainage/bienfaits",
    pricesHref: "/tarifs",
    serviceDesc: (city) => `Séance de drainage Renata França au cabinet de ${city}, réalisée par Hilary Farid, ostéopathe D.O. Pratique de bien-être, différente du drainage lymphatique médical.`,
    offerName: (city) => `Séance drainage Renata França corps entier – ${city}`,
    inShortText: (c) => <>drainage Renata França par Hilary Farid, ostéopathe D.O., au {c.addressLine}. Séance corps entier : <strong>{c.price}&nbsp;€</strong>. Réservation en ligne sur Doctolib. Pratique de bien-être, différente du drainage lymphatique médical.</>,
    perSession: (price) => `${price} € la séance`,
    intro: "Des jambes légères, un ventre dégonflé, une vraie sensation de légèreté.",
    benefitsTitle: "Ce que l'on ressent après la séance",
    benefits: [
      ["Jambes légères", "Une sensation de jambes moins lourdes, appréciée en cas de station debout prolongée ou de chaleur."],
      ["Ventre dégonflé", "Beaucoup décrivent un ventre plus plat et moins tendu après la séance."],
      ["Légèreté et détente", "Une impression de corps plus léger et un vrai moment de lâcher-prise."],
    ],
    benefitsNote: "Les sensations varient d'une personne à l'autre.",
    benefitsLink: "Guide complet des bienfaits",
    trainingTitle: "Hilary Farid, formée à la méthode originale",
    training: [
      "Ostéopathe D.O., elle a suivi la formation créée par Renata França. Seules les personnes formées à cette méthode ont le droit d'en utiliser le nom.",
      "Elle pratique uniquement cette méthode. La pression et les manœuvres sont adaptées à votre morphologie et à votre sensibilité.",
    ],
    reviewsTitle: "Les avis Google du cabinet",
    stepsTitle: "Comment se déroule une séance",
    steps: [
      ["Échange", "Vous définissez ensemble vos attentes : légèreté, confort, rétention d'eau, récupération."],
      ["Drainage", "Jambes, ventre, bras et dos : des manœuvres dynamiques et précises, sur tout le corps."],
      ["Conseils", "Des conseils simples pour la suite : hydratation, marche douce, écoute de vos sensations."],
    ],
    priceTitle: (city) => `Tarifs à ${city}`,
    session: "Séance corps entier",
    cure: "Cure de 5 séances",
    cureValid: "valable 12 mois",
    priceNote: "Prestation de bien-être, non remboursée par la Sécurité sociale ni par la mutuelle.",
    allPrices: "Voir tous les tarifs",
    discover: (city) => `Découvrir le cabinet de ${city}`,
    faqTitle: "Avant de réserver",
    // Informations dépliables qui ne sont pas des questions du JSON-LD FAQPage
    infos: [
      { id: "pour-qui", q: "Pour qui ?", a: "Jambes lourdes ou rétention d'eau, grossesse (sauf 1er trimestre) et post-partum, récupération sportive, longues journées assises, préparation d'un événement ou d'un départ en vacances." },
      { id: "precautions", q: "Quelles sont les précautions ?", a: "Demandez un avis médical avant de réserver en cas de fièvre importante ou infection aiguë, phlébite, suspicion de thrombose ou risque thrombotique, douleur inhabituelle ou inflammation importante, pathologie non stabilisée, ou opération très récente (selon l'avis du chirurgien)." },
    ],
    faq: (c) => [
      { q: `Combien coûte une séance de drainage Renata França à ${c.cityShort} ?`, a: `Au cabinet de ${c.cityShort}, la séance corps entier est à ${c.price} €. Une cure de 5 séances est proposée à ${c.cure} €, valable 12 mois. Le drainage Renata França est une prestation de bien-être : il n'est remboursé ni par la Sécurité sociale ni par la mutuelle.` },
      { q: "Massage lymphatique, massage drainant ou drainage lymphatique : quelle différence ?", a: "Ces expressions désignent souvent la même recherche : des jambes plus légères et un ventre moins gonflé. Au cabinet, Hilary Farid pratique une seule méthode, le drainage Renata França : une technique manuelle, précise et rythmée, qui travaille les jambes, le ventre, les bras et le dos. C'est une pratique de bien-être, différente du drainage lymphatique médical prescrit et remboursé." },
      { q: "En combien de séances peut-on ressentir une différence ?", a: "Beaucoup de personnes décrivent une sensation de légèreté dès la première séance. Le rythme idéal dépend de votre objectif et de votre ressenti : certaines viennent ponctuellement, d'autres préfèrent une cure." },
      { q: "Est-ce douloureux ?", a: "La technique est dynamique et tonique tout en restant confortable. L'intensité est toujours adaptée à votre sensibilité." },
      { id: "grossesse", q: "Peut-on faire un drainage pendant la grossesse ?", a: "Cela peut être envisagé, sauf pendant le 1er trimestre, pour une sensation de jambes plus légères. En cas de doute, un avis médical peut être recommandé avant de réserver." },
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
    serviceDesc: (city) => `Renata França drainage session at the ${city} clinic, performed by Hilary Farid, Osteopath D.O. A wellbeing practice, different from medical lymphatic drainage.`,
    offerName: (city) => `Full-body Renata França drainage session – ${city}`,
    inShortText: (c) => <>Renata França drainage by Hilary Farid, Osteopath D.O., at {c.addressLine}. Full-body session: <strong>€{c.price}</strong>. Book online on Doctolib. A wellbeing practice, different from medical lymphatic drainage. English spoken.</>,
    perSession: (price) => `€${price} per session`,
    intro: "Lighter legs, a flatter tummy, a real feeling of lightness. English spoken.",
    benefitsTitle: "What people feel after the session",
    benefits: [
      ["Lighter legs", "A feeling of less heavy legs, appreciated after long hours standing or in hot weather."],
      ["Flatter tummy", "Many people describe a flatter, less bloated-feeling tummy after the session."],
      ["Lightness and relaxation", "A feeling of a lighter body and a real moment to let go."],
    ],
    benefitsNote: "Sensations vary from person to person.",
    benefitsLink: "Full guide to the benefits",
    trainingTitle: "Hilary Farid, trained in the original method",
    training: [
      "An Osteopath D.O., she completed the training created by Renata França. Only people trained in this method are entitled to use its name.",
      "She practises only this method. Pressure and movements are adapted to your body and your sensitivity.",
    ],
    reviewsTitle: "The clinic's Google reviews",
    stepsTitle: "How a session works",
    steps: [
      ["Discussion", "Together you define what you expect: lightness, comfort, water retention, recovery."],
      ["Drainage", "Legs, abdomen, arms and back: dynamic, precise movements over the whole body."],
      ["Advice", "Simple advice for afterwards: hydration, gentle walking, listening to how you feel."],
    ],
    priceTitle: (city) => `Prices in ${city}`,
    session: "Full-body session",
    cure: "Course of 5 sessions",
    cureValid: "valid for 12 months",
    priceNote: "A wellbeing service, not reimbursed by French Social Security or mutuelles.",
    allPrices: "See all prices",
    discover: (city) => `Discover the ${city} clinic`,
    faqTitle: "Before you book",
    infos: [
      { id: "pour-qui", q: "Who is it for?", a: "Heavy legs or water retention, pregnancy (except the first trimester) and post-partum, recovery after sport, long days sitting, getting ready for an event or a holiday." },
      { id: "precautions", q: "What are the precautions?", a: "Ask for medical advice before booking if you have a high fever or acute infection, phlebitis, suspected thrombosis or thrombotic risk, unusual pain or significant inflammation, an unstabilised condition, or very recent surgery (according to your surgeon's advice)." },
    ],
    faq: (c) => [
      { q: `How much is a Renata França drainage session in ${c.cityShort}?`, a: `At the ${c.cityShort} clinic, a full-body session is €${c.price}. A course of 5 sessions is €${c.cure}, valid for 12 months. Renata França drainage is a wellbeing service: it is not reimbursed by French Social Security or mutuelles.` },
      { q: "Lymphatic massage, draining massage or lymphatic drainage: what is the difference?", a: "People using these terms are often looking for the same thing: lighter legs and a less bloated tummy. At the clinic, Hilary Farid practises a single method, Renata França drainage: a precise, rhythmic manual technique that works on the legs, abdomen, arms and back. It is a wellbeing practice, different from medical lymphatic drainage prescribed and reimbursed in France." },
      { q: "After how many sessions can you feel a difference?", a: "Many people describe a feeling of lightness from the very first session. The ideal rhythm depends on your goal and how you feel: some come occasionally, others prefer a course." },
      { q: "Does it hurt?", a: "The technique is dynamic and firm while remaining comfortable. The intensity is always adapted to your sensitivity." },
      { id: "grossesse", q: "Can I have drainage during pregnancy?", a: "It can be considered, except during the first trimester, for a feeling of lighter legs. If in doubt, medical advice may be recommended before booking." },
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

export default function DrainageCityPage({ c: page }) {
  const clinic = CLINICS[page.clinic];
  const c = { ...page, price: clinic.prices.drainage, cure: clinic.prices.drainageCourse, rating: clinic.rating };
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
      provider: { "@type": "LocalBusiness", "@id": clinic.id },
      areaServed: c.cityShort,
      description: t.serviceDesc(c.cityShort),
      offers: { "@type": "Offer", price: String(c.price), priceCurrency: "EUR", name: t.offerName(c.cityShort) },
    },
    clinicSchema(page.clinic, {
      withRating: true,
      extra: { makesOffer: { "@type": "Service", "@id": `${pageUrl}#service` } },
    }),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  const lang = c.lang === "en" ? "en" : "fr";

  return (
    <>
      <JsonLd data={schemas} />
      <Hero
        haut={<Breadcrumb lang={lang} items={[[t.home, lang === "en" ? "/en" : "/"], [t.drainage, t.drainageHref], [c.cityShort]]} />}
        photo={c.photo}
        alt={c.photoAlt}
        cadre={c.cadre}
        titre={c.h1}
        intro={t.intro}
        pied={c.reperes}
      >
        <RatingLine rating={c.rating} prix={t.perSession(c.price)} lang={lang} />
        <BookButton lang={lang} />
      </Hero>

      <Section id="bienfaits" ton="sable" split titre={t.benefitsTitle}>
        <InfoRows lignes={t.benefits} />
        <Petit>{t.benefitsNote}</Petit>
        <TextLink href={t.benefitsHref}>{t.benefitsLink}</TextLink>
      </Section>

      <PhotoTexte id="methode" photo={c.portrait} alt={c.portraitAlt} cadre={c.portraitCadre} titre={t.trainingTitle}>
        {t.training.map((x) => <P key={x}>{x}</P>)}
      </PhotoTexte>

      <Reviews titre={t.reviewsTitle} rating={c.rating} avis={c.avis} lang={lang} drainage />

      <Section id="deroulement" titre={t.stepsTitle}>
        <Steps etapes={t.steps} />
      </Section>

      <Section id="tarif" ton="sable" split titre={t.priceTitle(c.cityShort)}>
        <PriceList
          lang={lang}
          lignes={[
            { label: t.session, prix: c.price },
            { label: t.cure, detail: t.cureValid, prix: clinic.prices.drainageCourse },
          ]}
        />
        <div><BookButton lang={lang} /></div>
        <Petit>{t.priceNote}</Petit>
        <TextLink href={t.pricesHref}>{t.allPrices}</TextLink>
      </Section>

      <PhotoTexte id="acces" inverse photo={c.cabinetPhoto} alt={c.cabinetPhotoAlt} cadre="h-[260px] object-center" titre={c.accessTitle}>
        <p>
          <strong className="text-brun">{c.addressLine}</strong>
          {c.accessItems.map((x) => <span key={x} className="block">{x}</span>)}
        </p>
        <Itineraire cabinet={page.clinic} lang={lang} />
        <TextLink href={c.cabinetPage}>{t.discover(c.cityShort)}</TextLink>
      </PhotoTexte>

      <Section id="faq" etroit colle titre={t.faqTitle}>
        <Faq items={[...faq, ...t.infos]} />
        <Question source={c.phoneSource} lang={lang} />
      </Section>

      <GiftBlock lang={lang} />
      <EnBref lang={lang}>{t.inShortText(c)}</EnBref>
      <Mention type="drainage" lang={lang} />
    </>
  );
}
