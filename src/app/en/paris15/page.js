import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, EnBref, Hero, Hours, InfoRows, JsonLd, P, Petit, Photos, PriceList,
  RatingLine, Reviews, Section, Steps, TextLink, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema, OPEN_DAYS_PARIS15_EN } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  title: "Osteopath in Paris 15 – rue Letellier Clinic, English Spoken",
  description:
    "Osteopath in Paris 15, 28 rue Letellier, near Commerce and La Motte-Picquet metro. Infants, pregnancy, adults and athletes. English spoken. Book online on Doctolib.",
  alternates: hreflangForEn("/en/paris15"),
};

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Which patients are seen at the Paris 15 osteopathy clinic?",
    a: "The clinic sees adults, infants and children, pregnant women and new mothers, and athletes. Techniques are adapted to each age, each body type and the reason for the visit.",
  },
  {
    q: "What happens during an osteopathy consultation?",
    a: "A consultation includes a discussion of your reason for coming and your history, an assessment, then the appropriate hands-on treatment, with advice for your daily life.",
  },
  {
    q: "How much does a consultation cost in Paris 15? Is it reimbursed?",
    a: `An adult consultation is ${euros(P15.adult, "en")}, infants and children up to 12 are ${euros(P15.child, "en")}, Sundays and public holidays ${euros(P15.sunday, "en")}, and the post-natal mother + baby offer ${euros(P15.postnatal, "en")}. An invoice is provided after each session: many French complementary health insurers (mutuelles) cover part of osteopathy sessions, depending on your policy.`,
  },
  {
    q: "How do I get to the clinic on rue Letellier?",
    a: "The clinic is at 28 rue Letellier, 75015 Paris, about a 3-minute walk from Commerce (line 8), Émile Zola (line 10) and La Motte-Picquet – Grenelle (lines 6, 8 and 10) metro stations. Parents with strollers are easily accommodated.",
  },
  {
    q: "How do I book an appointment in Paris 15?",
    a: `Appointments are booked online on Doctolib, 24/7, or by phone on +33 6 72 01 45 39. The Paris 15 clinic is open on ${OPEN_DAYS_PARIS15_EN}. English spoken.`,
  },
  {
    q: "Do you offer Renata França drainage in Paris 15?",
    a: `Yes. Hilary Farid offers Renata França drainage at the Paris 15 clinic (${euros(P15.drainage, "en")} for a full-body session) and in Sèvres. It is a wellbeing practice, different from medical lymphatic drainage prescribed and reimbursed in France.`,
  },
];

const SOINS = [
  ["Infants and babies", "Very gentle techniques, often while baby is asleep, for common concerns in the first months: digestive discomfort, crying, a head always turned to the same side, feeding difficulties. Parents stay throughout the session.", [["Learn more", "/en/osteopathie/nourrisson"]]],
  ["Pregnancy and post-partum", "Care adapted to each trimester for the comfort of the back, pelvis and breathing, then after the birth to help the body find its bearings again. The mother + baby offer lets you come together.", [["Learn more", "/en/osteopathie/femme-enceinte"]]],
  ["Adults: back, neck, sciatica", "Back or neck tension, discomfort along the leg, stiffness from screen work, tension headaches: the session looks for the mechanical origin of the discomfort to restore mobility.", [["Learn more", "/en/osteopathie"]]],
  ["Athletes", "Preparing for a competition, recovering after exercise, recurring joint or muscle discomfort: care adapted to your sport, from Champ-de-Mars runners to racket-sport players.", [["Learn more", "/en/osteopathie/sport"]]],
];

const MOTIFS = [
  "Back pain, lower back pain, sciatica",
  "Stiff neck and shoulders, torticollis",
  "Hip, knee or ankle pain",
  "Jaw tension and tension headaches",
  "Babies: digestive discomfort, sucking difficulties, head always turned to the same side",
  "Pregnancy and after the birth: back and pelvis",
];

const ETAPES = [
  ["Discussion", "We talk about why you are coming, your history, your activity and your daily life, to understand what brings you in."],
  ["Assessment", "Mobility tests, posture observation and gentle palpation help identify areas of tension and how they relate to each other."],
  ["Treatment", "Gentle hands-on techniques (soft-tissue, cranial, visceral or joint), chosen according to your age, your comfort and how you feel."],
  ["Advice", "You leave with simple advice for daily life (posture, movement, carrying for babies) and, if needed, a follow-up suggestion."],
];

const TARIFS = [
  { label: "Adult consultation", prix: P15.adult },
  { label: "Infant and child (up to 12)", prix: P15.child },
  { label: "Post-natal mother + baby offer", prix: P15.postnatal },
  { label: "Sundays and public holidays", prix: P15.sunday },
  { label: "Renata França drainage, full body (Paris 15)", prix: P15.drainage },
];

const SCHEMAS = [
  clinicSchema("paris15", {
    withRating: true,
    extra: {
      description:
        "Hilary Farid's osteopathy clinic in Paris 15. Consultations for adults, infants, pregnant women and athletes. English spoken.",
    },
  }),
  faqPage(FAQ),
];

export default function Paris15PageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, Osteopath D.O. at the Paris 15 clinic"
        cadre="h-[360px] object-[40%_0%]"
        titre="Osteopath in Paris 15 – rue Letellier Clinic"
        intro="Infants, pregnancy, adults and athletes, 3 minutes from Commerce and La Motte-Picquet metro. English spoken."
      >
        <RatingLine rating={CLINICS.paris15.rating} lang="en" />
        <BookButton>Book via Doctolib</BookButton>
      </Hero>

      <Section id="specialites" ton="bleu" titre="Osteopath in Paris 15: babies, pregnancy, adults and athletes">
        <InfoRows lignes={SOINS} filet="bleu" colonnes />
        <div className="flex flex-col gap-5 pt-2">
          <h3 className="!text-[20px] lg:!text-[22px]">Common reasons for a visit</h3>
          <CheckList items={MOTIFS} colonnes />
        </div>
        <BookButton>Book via Doctolib</BookButton>
      </Section>

      <Section id="osteopathe" split titre="Your Osteopath – Hilary Farid">
        <P>A qualified Osteopath D.O., I care for patients in the 15th arrondissement with a personalised, caring approach that pays attention to where discomfort comes from.</P>
        <P>Consultations are for adults, infants, pregnant women, children and athletes, with techniques adapted to every age and body type. English spoken.</P>
      </Section>

      <Section id="consultation" ton="sable" titre="What happens during a consultation in Paris 15?" sous={<P>{"A consultation includes a discussion, an assessment and then the appropriate hands-on treatment. For a first visit, wear comfortable clothing and bring any recent test reports (X-ray, MRI) or your child's health record."}</P>}>
        <Steps etapes={ETAPES} />
        <Petit>Osteopathy does not replace medical advice. If you have an unusual symptom, a fever or intense pain, see your doctor first.</Petit>
      </Section>

      <Section id="cabinet" titre="An osteopathy clinic in the heart of the 15th arrondissement">
        <div className="flex flex-col gap-5">
          <P>The Paris 15 osteopathy clinic welcomes you in a calm, bright and soothing space, designed to help you relax and to allow precise osteopathic work in the best conditions.</P>
          <EnBref>{`In short: Hilary Farid, Osteopath D.O., sees patients at 28 rue Letellier (Paris 15): adults, infants, pregnant women and athletes. Consultations from ${euros(P15.child, "en")} (child) and ${euros(P15.adult, "en")} (adult). Book online on Doctolib. English spoken.`}</EnBref>
        </div>
        <Photos
          photos={[
            ["/cabinet-paris15/cabinet-paris15-1.webp", "Consultation room at the Paris 15 clinic – Hilary Farid osteopath"],
            ["/cabinet-paris15/cabinet-paris15-2.webp", "Treatment table, Paris 15 osteopathy clinic – Hilary Farid"],
            ["/cabinet-paris15/cabinet-paris15-3.webp", "Waiting room of the Paris 15 osteopathy clinic, rue Letellier"],
          ]}
        />
      </Section>

      <Reviews id="avis" cabinet="paris15" lang="en" />

      <Section id="tarifs" ton="bleu" split titre="Prices at the Paris 15 clinic">
        <PriceList lignes={TARIFS} lang="en" />
        <Petit>An invoice is provided after each osteopathy consultation: many French mutuelles reimburse part of it, depending on your policy. Renata França drainage is a wellbeing service and is not reimbursed.</Petit>
        <BookButton>Book online</BookButton>
        <div className="flex flex-wrap gap-x-7">
          <TextLink href="/en/tarifs">See all prices</TextLink>
          <TextLink href="/en/drainage/paris15">Renata França drainage in Paris 15</TextLink>
        </div>
      </Section>

      <Section id="pourquoi" split titre="Why choose the Paris 15 clinic?">
        <CheckList items={[
          "Modern, bright and recently renovated clinic",
          "Adults, infants, pregnant women & athletes",
          "Located in a lively, accessible and safe neighbourhood",
          "Calm atmosphere conducive to relaxation",
          "Personalised care centred on your history, English spoken",
        ]} />
      </Section>

      <Section id="acces" ton="sable" split titre="Address, access and opening hours">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col gap-3">
            <TextLink href={CLINICS.paris15.mapsUrl}>28 Rue Letellier, 75015 Paris</TextLink>
            <CheckList neutre items={[
              "Commerce metro (line 8): about a 3-minute walk",
              "La Motte-Picquet – Grenelle metro (lines 6, 8 and 10)",
              "Émile Zola metro (line 10)",
              "Stroller-friendly access",
            ]} />
          </div>
          <div className="flex flex-col gap-3">
            <h3>Clinic opening hours</h3>
            <Hours cabinet="paris15" lang="en" />
          </div>
        </div>
      </Section>

      <Section id="faq" etroit titre="Frequently asked questions – Osteopath in Paris 15">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Book an Appointment in Paris 15" texte={`Book online on Doctolib, 24/7. Consultations on ${OPEN_DAYS_PARIS15_EN}.`} bouton="Book on Doctolib" />
    </>
  );
}
