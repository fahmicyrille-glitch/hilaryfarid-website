import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, Hero, JsonLd, P, PhotoTexte, RatingLine, Section,
} from "@/components/ui";
import { faqPage } from "@/lib/schema";
import { nb } from "@/lib/typo";

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Is Hilary experienced with infants?",
    a: "Yes, she is trained in feeding and latching difficulties, breastfeeding, jaw tension and tongue-ties.",
  },
  {
    q: "What type of approach does Hilary use?",
    a: "A gentle, comprehensive and personalised osteopathic approach, adapted to every age and body type.",
  },
  {
    q: "Is she trained in Renata França drainage?",
    a: "Yes, she is officially trained in the Renata França method, combining the effectiveness of the treatment with the safety of anatomical expertise.",
  },
];

const FORMATIONS = [
  { titre: "Osteopathy (D.O.)", lieu: "Institut Dauphine d'Ostéopathie – Paris (IDO Paris) – 2021", items: [
    "Full-time five-year training programme",
    "Osteopathy diploma accredited RNCP Level 7 (France)",
    "In-depth studies in anatomy, physiology and biomechanics",
    "Supervised clinical practice with real patients",
    "Structural, visceral, cranial & fascial techniques",
    "Care for infants, pregnant women, athletes & adults",
  ] },
  { titre: "Infants – Paediatrics", lieu: "Centre YGY – Catherine Rybus — 2023", items: [
    "Infant care (0 to 1 year)",
    "Tension, asymmetries, reflux, colic",
  ] },
  { titre: "Feeding & Latching Disorders", lieu: "Centre YGY – Catherine Rybus — 2024", items: [
    "Breastfeeding and jaw tension",
    "Tongue and lip ties (pre & post frenectomy)",
  ] },
  { titre: "Pregnancy & Post-partum", lieu: "CFPCO — 2025", items: [
    "Pelvic & lower back pain",
    "Breathing & mobility (from discomfort to wellbeing)",
  ] },
  { titre: "Lymphatic Drainage", lieu: "SPA Renata França — 2023", texte: "Official training in the Renata França drainage method." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/a-propos#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/a-propos",
    inLanguage: "en",
    name: "About – Hilary Farid, Osteopath D.O.",
    description:
      "Introducing Hilary Farid, Osteopath D.O. practising in Sèvres and Paris 15. Training, therapeutic approach, and expertise in infants, pregnant women, adults and athletes.",
    image: "https://www.hilaryfarid-osteopathe.fr/hilary.webp",
    about: {
      "@type": "Person",
      "@id": "https://www.hilaryfarid-osteopathe.fr#hilary-farid",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.hilaryfarid-osteopathe.fr/en",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://www.hilaryfarid-osteopathe.fr/en/a-propos",
        },
      ],
    },
  },
  faqPage(FAQ),
];

export default function AboutPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        id="intro"
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, Osteopath D.O."
        cadre="h-[380px] object-[50%_24%]"
        titre="Get to know me"
        intro="A qualified Osteopath D.O., I support you with gentleness and attentive listening, through a practice adapted to infants, pregnant women, adults and athletes."
      >
        <RatingLine suite=", Sèvres & Paris 15" lang="en" />
        <BookButton>Book via Doctolib</BookButton>
      </Hero>

      <Section id="qui" ton="sable" split titre="Who am I?">
        <P>{"I'm Hilary Farid, Osteopath D.O. practising in Sèvres and Paris 15."}</P>
        <P>{"Passionate about people, movement and comprehensive care, I'm committed to offering a practice that is gentle, precise and safe."}</P>
        <P>{"My approach adapts to every stage of life: whether you're an adult dealing with back pain, an athlete in recovery, a pregnant woman seeking comfort, or a parent wanting a check-up for your infant."}</P>
      </Section>

      <Section id="formations" split titre="Training & Expertise">
        <div>
          {FORMATIONS.map(({ titre, lieu, items, texte }) => (
            <div key={titre} className="flex flex-col gap-3 border-b border-sable-filet py-6 first:pt-0 last:border-0 last:pb-0">
              <div className="flex flex-col gap-1">
                <h3>{titre}</h3>
                <p className="text-[15px] font-semibold text-[#8A5A30] lg:text-[16px]">{nb(lieu)}</p>
              </div>
              {items && <CheckList items={items} />}
              {texte && <P>{texte}</P>}
            </div>
          ))}
        </div>
      </Section>

      <PhotoTexte
        id="approche"
        ton="sable"
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, Osteopath D.O. at the Paris 15 clinic"
        cadre="h-[400px] object-[40%_0]"
        titre="My approach"
      >
        <P>Every patient is unique. I take the time to listen to your story, understand your pain and analyse your posture, so I can offer a precise treatment that targets the root of the problem rather than just the symptom.</P>
        <P>My techniques (structural, visceral, cranial and fascial) are always applied with respect and gentleness, fully tailored to your needs at the time.</P>
        <P>The ultimate goal? To give you lasting relief, restore the mobility of your tissues, and help you regain optimal bodily balance.</P>
      </PhotoTexte>

      <Section id="faq" etroit titre="FAQ – About">
        <Faq items={FAQ} />
      </Section>

      <Cta id="cta" titre="Need an appointment?" texte="I welcome you in my clinics in Sèvres and Paris 15." bouton="Book a session" />
    </>
  );
}
