// src/components/DrainageCityPage.jsx
// Page drainage Renata França dédiée à UN cabinet, en FR ou EN :
// /drainage/paris15, /drainage/sevres, /en/drainage/paris15, /en/drainage/sevres.
// Composant serveur : les boutons RDV utilisent la classe `trigger-booking-modal`
// (même modale BookingModal et même suivi que le reste du site), le téléphone
// passe par PhoneCallLink (suivi phone_call_click). Aucune durée de séance affichée,
// aucune promesse de santé.

import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, EnBref, GiftBlock, Hero, InfoRows, JsonLd, P, Petit, PhotoTexte, PriceList,
  Reviews, Section, Steps, Tel, TextLink, choixAvis,
} from "@/components/ui";
import { SITE_URL, CLINICS, clinicSchema, ratingFr } from "@/config/siteConfig";

// Photos et avis de chaque cabinet
const VISUELS = {
  paris15: {
    haut: ["/drainage/carousel/drainage-jambes.webp", "h-[248px] object-[40%_40%]"],
    portrait: ["/cabinet-paris15/hilary-paris15.webp", "h-[420px] object-[40%_0%]"],
    cabinet: "/cabinet-paris15/cabinet-paris15-1.webp",
    avis: [["Raphaël N.", "paris15"], ["Mayer A.", "paris15"]],
  },
  sevres: {
    haut: ["/drainage/drainage_jambe.webp", "h-[248px] object-center"],
    portrait: ["/cabinet-sevres/hilary-sevres.webp", "h-[420px] object-[55%_30%]"],
    cabinet: "/cabinet-sevres/cabinet-sevres-3.webp",
    avis: [["Fred G.", "sevres"], ["Karime C.", "sevres"]],
  },
};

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
    inShortText: (c) => `drainage Renata França par Hilary Farid, ostéopathe D.O., au ${c.addressLine}. Séance corps entier : ${c.price} €. Réservation en ligne sur Doctolib. Pratique de bien-être, différente du drainage lymphatique médical.`,
    keyFacts: (c) => [`${c.price} € la séance`, `${ratingFr(c.rating.ratingValue)}/5 sur Google (${c.rating.reviewCount} avis)`, c.streetLine],
    bookDoctolib: "Prendre RDV sur Doctolib",
    methodTitle: (city) => `La méthode Renata França à ${city}`,
    method1: `Le drainage Renata França est une technique manuelle brésilienne, précise et rythmée, qui travaille l'ensemble du corps : jambes, ventre, bras et dos. Son objectif est une sensation de légèreté et de confort. On l'appelle aussi massage lymphatique ou massage drainant.`,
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
    benefitsLink: "Guide complet des bienfaits",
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
    bookOnline: "Prendre RDV sur Doctolib",
    allPrices: "Voir tous les tarifs",
    accessTitle: "Adresse, accès et avis",
    discover: (city) => `Découvrir le cabinet de ${city}`,
    onGoogle: "sur Google",
    reviewsOn: (c) => `${c.rating.reviewCount} avis sur le cabinet de ${c.cityShort}`,
    readReviews: "Lire plus d'avis",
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
    inShortText: (c) => `Renata França drainage by Hilary Farid, Osteopath D.O., at ${c.addressLine}. Full-body session: €${c.price}. Book online on Doctolib. A wellbeing practice, different from medical lymphatic drainage. English spoken.`,
    keyFacts: (c) => [`€${c.price} per session`, `${c.rating.ratingValue}/5 on Google (${c.rating.reviewCount} reviews)`, c.streetLine],
    bookDoctolib: "Book on Doctolib",
    methodTitle: (city) => `The Renata França method in ${city}`,
    method1: `Renata França drainage is a precise, rhythmic Brazilian manual technique that works on the whole body: legs, abdomen, arms and back. Its aim is a feeling of lightness and comfort. It is also called lymphatic massage or draining massage.`,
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
    benefitsLink: "Full guide to the benefits",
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
    allPrices: "See all prices",
    accessTitle: "Address, access and reviews",
    discover: (city) => `Discover the ${city} clinic`,
    onGoogle: "on Google",
    reviewsOn: (c) => `${c.rating.reviewCount} reviews for the ${c.cityShort} clinic`,
    readReviews: "Read the reviews",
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

export default function DrainageCityPage({ c: page }) {
  const clinic = CLINICS[page.clinic];
  const c = { ...page, price: clinic.prices.drainage, rating: clinic.rating, streetLine: clinic.streetLine };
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
  const v = VISUELS[page.clinic];

  return (
    <>
      <JsonLd data={schemas} />
      <Hero photo={v.haut[0]} alt={c.heroAlt} cadre={v.haut[1]} sur={c.eyebrow} titre={c.h1}>
        <p className="font-semibold text-brun lg:text-[18px]">{t.keyFacts(c).join(" · ")}</p>
        <BookButton>{t.bookDoctolib}</BookButton>
        <P>{c.intro}</P>
        <EnBref>{`${t.inShort} ${t.inShortText(c)}`}</EnBref>
      </Hero>

      <Section id="methode" ton="sable" split titre={t.methodTitle(c.cityShort)}>
        <P>{t.method1}</P>
        <P>{`${t.method2} ${c.methodLocal}`}</P>
      </Section>

      <PhotoTexte photo={v.portrait[0]} alt="" cadre={v.portrait[1]}>
        <h3 className="!font-titres !text-[27px] !font-normal !leading-[1.18] lg:!text-[34px]">{t.trainingTitle}</h3>
        <P>{t.trainingText}</P>
      </PhotoTexte>

      <Section id="bienfaits" ton="sable" split titre={t.benefitsTitle} sous={<P>{t.benefitsNote}</P>}>
        <InfoRows lignes={t.benefits} />
        <TextLink href={t.benefitsHref}>{t.benefitsLink}</TextLink>
      </Section>

      <Section id="deroulement" titre={t.stepsTitle}>
        <Steps etapes={t.steps} />
      </Section>

      <Section id="pour-qui" ton="sable" split titre={t.forWhoTitle}>
        <CheckList items={t.forWho} />
      </Section>

      <Section id="grossesse" split titre={t.pregnancyTitle}>
        <P>{t.pregnancyText}</P>
      </Section>

      <Reviews cabinet={page.clinic} avis={choixAvis(v.avis)} drainage lang={lang} />

      <Section id="tarif" ton="sable" split titre={t.priceTitle(c.cityShort)}>
        <PriceList
          lang={lang}
          lignes={[
            { label: t.session, prix: c.price },
            { label: t.cure, detail: t.cureValid, prix: clinic.prices.drainageCourse },
          ]}
        />
        <Petit>{t.priceNote}</Petit>
        <BookButton>{t.bookOnline}</BookButton>
        <TextLink href={t.pricesHref}>{t.allPrices}</TextLink>
      </Section>

      <GiftBlock cabinet={page.clinic} lang={lang} />

      <PhotoTexte id="acces" ton="sable" inverse photo={v.cabinet} alt="" cadre="h-[260px] object-center" titre={t.accessTitle}>
        <TextLink href={clinic.mapsUrl}>{c.addressLine}</TextLink>
        <CheckList neutre items={c.accessItems} />
        <TextLink href={c.cabinetPage}>{t.discover(c.cityShort)}</TextLink>
        <div className="flex flex-col gap-1 border-t border-sable-filet pt-5">
          <p className="font-titres text-[26px] leading-tight text-brun lg:text-[30px]">
            {lang === "en" ? c.rating.ratingValue : ratingFr(c.rating.ratingValue)}/5 {t.onGoogle}
          </p>
          <p className="text-[16px]">{t.reviewsOn(c)}</p>
          <TextLink href={t.reviewsHref}>{t.readReviews}</TextLink>
        </div>
      </PhotoTexte>

      <Section id="precautions" split titre={t.precautionsTitle}>
        <P>{t.precautionsIntro}</P>
        <CheckList neutre items={t.precautions} />
        <p className="text-[16px] lg:text-[17px]">{t.question} <Tel source={c.phoneSource}>{t.phone}</Tel></p>
      </Section>

      <Section id="faq" ton="sable" etroit titre={t.faqTitle(c.cityShort)}>
        <Faq items={faq} />
      </Section>

      <Cta ton="clair" titre={t.ctaTitle(c.cityShort)} texte={t.ctaLine(c)} bouton={t.bookDoctolib}>
        <Petit>{t.disclaimer}</Petit>
        <TextLink href={t.drainageHref}>{t.backToMain}</TextLink>
      </Cta>
    </>
  );
}
