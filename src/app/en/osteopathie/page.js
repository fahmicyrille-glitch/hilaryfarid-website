import Image from "next/image";
import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Chiffres, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Petit, PhotoTexte,
  RatingLine, Reviews, Section, Steps, Surtitre, TextLink, WRAP, choixAvis, euros,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";
import { nb } from "@/lib/typo";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "When should I see an osteopath?",
    a: "It is recommended to consult in case of musculoskeletal pain (back, neck, joints), digestive discomfort, stress, migraines, for pregnancy follow-up or infant discomfort. An annual preventive check-up is also an excellent way to prevent pain from developing.",
  },
  {
    q: "Is osteopathy suitable for infants?",
    a: "Absolutely. I am specifically trained (Centre YGY) to use extremely gentle, pain-free techniques. This is particularly effective for torticollis, reflux, plagiocephaly (flat head), and breastfeeding/sucking difficulties (restrictive tongue or lip ties).",
  },
  {
    q: "Does osteopathy help during pregnancy?",
    a: "Yes, this is one of the best times to consult. Osteopathy helps the body adapt to postural changes, relieves lower back pain, sciatica and pelvic tension, and improves breathing function. It can also help mechanically prepare the body for labour.",
  },
  {
    q: "How many sessions are needed?",
    a: "It depends on how long the problem has been present. In general, 1 to 2 sessions are enough for a recent (acute) issue. For chronic pain, slightly more regular follow-up may be suggested. In every case, we discuss this together from the very first session.",
  },
];

const PUBLICS = [
  { titre: "Infants", sur: "YGY Expertise", items: [
    "Suckling & breastfeeding difficulties",
    "Restrictive tongue/lip ties (pre & post frenectomy)",
    "Colic, reflux, asymmetries",
    "Plagiocephaly, torticollis",
  ], photo: "/osteopathie/nour.webp", alt: "Infant and paediatric osteopathy" },
  { titre: "Pregnant women", sur: "CFPCO Trained", items: [
    "Lower back pain & pelvic pain",
    "Breathing discomfort & mobility",
    "Preparing the body for labour",
    "Post-partum recovery",
  ], photo: "/osteopathie/FE.webp", alt: "Osteopathy for pregnant women" },
  { titre: "Children & Teenagers", items: [
    "Growth & posture follow-up",
    "Support for young athletes",
    "Headaches & school-related fatigue",
  ], photo: "/osteopathie/enfant.webp", alt: "Osteopathy for children" },
  { titre: "Adults & Seniors", items: [
    "Back, neck and shoulder pain",
    "Digestive discomfort & stress",
    "Posture & chronic fatigue",
    "Annual preventive check-up",
  ], photo: "/osteopathie/woman.webp", alt: "Osteopathy for adults" },
];

const MOTIFS = [
  { titre: "Back, neck & joints", texte: "Torticollis, shoulder, elbow or wrist pain, lower back pain, hip, knee and ankle pain.", photo: "/osteopathie/urgence.webp", alt: "Musculoskeletal pain" },
  { titre: "Jaw & migraines", texte: "Bruxism, teeth clenching, ophthalmic migraines, chronic headaches, discomfort when chewing.", photo: "/osteopathie/machoir.webp", alt: "Jaw (TMJ) pain" },
  { titre: "Sport & performance", texte: "Recovery after exercise, injury prevention, post-injury follow-up (tendinitis, sprains).", photo: "/osteopathie/sport.webp", alt: "Sports osteopathy" },
];

const ETAPES = [
  ["Full case history", "A detailed discussion about your pain, your medical history, your lifestyle and your goals for this session.", "Listening"],
  ["Observation & tests", "Active and passive mobility tests, gentle palpation and postural analysis to understand the origin of your restrictions.", "Assessment"],
  ["Personalised care", "Gentle techniques (soft-tissue, cranial, visceral or joint-based), specifically adapted to your age and comfort.", "Treatment"],
];

const RAISONS = [
  ["A gentle, reassuring approach", "A graduate of the Institut Dauphine d'Ostéopathie (IDO Paris), I am trained in structural, visceral, cranial and soft-tissue techniques. I adapt every movement to your comfort."],
  ["Highly specialised in perinatal care", "Ongoing expert training: Centre YGY (Catherine Rybus) for infants, sucking difficulties and restrictive tongue/lip ties. CFPCO for specialised care of pregnant women."],
  ["Clear & personalised follow-up", "The goal isn't just to make joints \"click\". You'll leave with a clear explanation of your body's patterns, targeted advice and a genuine care plan."],
  ["Two easily accessible clinics", "Recently renovated, welcoming clinics in Sèvres and Paris 15, both very well served by public transport. Easy stroller access."],
];

const SPECIALITES = [
  ["Infant Osteopathy", "Colic, reflux, torticollis, sucking difficulties. Centre YGY trained.", "/en/osteopathie/nourrisson", "Learn more"],
  ["Restrictive Ties", "Tongue-tie, lip-tie: support before and after frenectomy.", "/en/osteopathie/freins-restrictifs", "Learn more"],
  ["Plagiocephaly", "Positional flat head: gentle, early osteopathic treatment before 4 months.", "/en/osteopathie/plagiocephalie", "Learn more"],
  ["Pregnancy & Post-partum", "Lower back pain, sciatica, birth preparation, post-partum recovery.", "/en/osteopathie/femme-enceinte", "Learn more"],
  ["Sports Osteopathy", "Prevention, recovery, tendinitis, sprains. For amateurs and competitors.", "/en/osteopathie/sport", "Learn more"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie",
    inLanguage: "en",
    name: "Osteopathy – Hilary Farid Osteopath D.O.",
    description:
      "Gentle, whole-body osteopathy for adults, infants, pregnant women, children and athletes. Specialised in perinatal care and infant feeding/sucking difficulties.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie#service",
    serviceType: "Osteopathy",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    description:
      "Osteopathy consultations for adults, infants, pregnant women, athletes and seniors. A gentle, personalised approach. English spoken.",
    areaServed: ["Sèvres", "Paris 15"],
    audience: ["Adult", "Infant", "PregnantWomen", "Athlete", "Child"],
  },
  faqPage(FAQ, { "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie#faq" }),
];

export default function OsteopathyPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/osteopathie/man.webp"
        alt="Neck pain relieved by osteopathy"
        cadre="h-[290px] object-[50%_40%]"
        sur="Gentle & whole-body osteopathy"
        titre="Relieving your pain, restoring mobility & comfort."
        intro="Osteopathy is a gentle, hands-on approach aimed at improving mobility, reducing pain and rebalancing the body as a whole. Suitable for all ages: infants, children, teenagers, adults, pregnant women and athletes."
      >
        <RatingLine lang="en" />
        <BookButton>Book via Doctolib</BookButton>
        <TextLink href="/en/tarifs">See pricing</TextLink>
      </Hero>

      <section className="bg-bleu py-9 lg:py-14">
        <div className={`${WRAP} flex flex-col gap-6 lg:gap-8`}>
          <Chiffres
            items={[
              [euros(P15.adult, "en"), "Adult"],
              [euros(P15.child, "en"), "Infant / Child"],
              [euros(P15.postnatal, "en"), "Mother + Baby"],
              [euros(P15.sunday, "en"), "Sunday / Bank Holiday"],
            ]}
          />
          <Petit>Reimbursement possible via French health insurance (mutuelle) · Sèvres & Paris 15</Petit>
        </div>
      </section>

      <Section id="a-qui-sadresse" titre="Who is osteopathy for?" sous={<P>{"Osteopathy adapts to every age and to each person's history. Every technique is chosen based on your comfort, your medical history and your specific needs."}</P>}>
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PUBLICS.map(({ titre, sur, items, photo, alt }) => (
            <li key={titre} className="flex flex-col gap-3">
              <span className="relative block h-[200px] overflow-hidden rounded-xl lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 1024px) 256px, (min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_35%]" />
              </span>
              <h3>{titre}</h3>
              {sur && <Surtitre className="-mt-2 !text-[14px]">{sur}</Surtitre>}
              <CheckList items={items} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="motifs" ton="bleu" titre="Common reasons to book a session">
        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          {MOTIFS.map(({ titre, texte, photo, alt }) => (
            <div key={titre} className="flex flex-col gap-2.5">
              <div className="relative h-[180px] overflow-hidden rounded-xl lg:h-[220px] lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 768px) 33vw, 92vw" className="object-cover object-[50%_35%]" />
              </div>
              <h3>{titre}</h3>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(texte)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="deroulement" titre="How does a session work?">
        <Steps etapes={ETAPES} />
        <P>A consultation includes a discussion, an assessment and then the appropriate hands-on treatment.</P>
      </Section>

      <PhotoTexte
        id="pourquoi-consulter"
        ton="sable"
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, Osteopath D.O."
        cadre="h-[340px] object-[50%_24%]"
        titre="Why consult Hilary Farid?"
      >
        <InfoRows lignes={RAISONS} />
      </PhotoTexte>

      <Reviews avis={choixAvis([["Léa I.", "paris15"], ["Laures", "sevres"]])} lang="en" />

      <Section id="specialites" titre="Specialised pages" sous={<P>Browse the pages dedicated to each specialty for detailed information and answers to your specific questions.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Section id="risques" ton="bleu" split titre="Risks & contraindications">
        <P>{"Osteopathy is a gentle, complementary, non-invasive practice. However, certain medical situations require a doctor's advice before any manipulation:"}</P>
        <CheckList neutre items={[
          "High fever or acute infection",
          "Recent trauma (accident, severe fall)",
          "Unusual chest pain",
          "Sudden loss of strength in a limb",
          "Sudden neurological symptoms",
        ]} />
        <P>{"If in doubt, don't hesitate to call me directly. I will help guide you towards the right care."}</P>
      </Section>

      <Section id="faq" etroit titre="Frequently Asked Questions (FAQ)">
        <Faq items={FAQ} />
      </Section>

      <Cta titre="Still unsure whether to consult?" texte="Not sure whether osteopathy can help with your issue, or would you like a first opinion before taking the plunge? I'm happy to answer your questions." bouton="Book an appointment" liens={[["Ask a question", "/en/contact"]]} />
    </>
  );
}
