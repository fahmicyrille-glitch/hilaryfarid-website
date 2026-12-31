import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, Hero, Hours, InfoRows, JsonLd, P, Petit, Photos, PriceList, RatingLine,
  Reviews, Section, Steps, TextLink, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema, OPEN_DAYS_SEVRES_EN } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  title: "Osteopathy Clinic in Sèvres — English Spoken",
  description:
    "Hilary Farid's osteopathy clinic in Sèvres (92310), near Paris. Consultations for adults, infants, pregnant women, athletes and seniors. English spoken.",
  alternates: hreflangForEn("/en/sevres"),
};

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "What kind of patients does the Sèvres clinic see?",
    a: "The clinic welcomes adults, infants, pregnant women, athletes and seniors for musculoskeletal pain, functional issues or preventive follow-up.",
  },
  {
    q: "How do I get to the clinic by public transport?",
    a: "The clinic is at 104 Grande Rue, 92310 Sèvres, a 1-minute walk from the \"Square de la Forge\" stop (bus 426) and 3 minutes from the \"Place Gabriel Péri\" stop (bus 171). Sèvres Rive Gauche station (Transilien N) and Sèvres – Ville-d'Avray station (Transilien L and U) are about a 12- and 14-minute walk away. From Pont de Sèvres metro (line 9) or the T2 tram (Musée de Sèvres), take bus 426 or 171, about 7 minutes.",
  },
  {
    q: "Can I bring a stroller or my infant?",
    a: "Yes, the clinic is perfectly set up to welcome infants and parents with strollers.",
  },
  {
    q: "How much does a consultation in Sèvres cost?",
    a: `An adult consultation is ${euros(P15.adult, "en")}, infants and children up to 12 are ${euros(P15.child, "en")}, Sundays and public holidays are ${euros(P15.sunday, "en")}, and the post-natal mother + baby offer is ${euros(P15.postnatal, "en")}. An invoice is provided for your insurance.`,
  },
  {
    q: "How do I book an appointment at the Sèvres clinic?",
    a: `Appointments are booked via Doctolib or by phone. The Sèvres clinic is open on ${OPEN_DAYS_SEVRES_EN}. English spoken.`,
  },
  {
    q: "Do you offer Renata França drainage in Sèvres?",
    a: `Yes, at ${euros(SEV.drainage, "en")} per full-body session. Renata França drainage is a specific manual technique, different from medical lymphatic drainage reimbursed by French Social Security.`,
  },
];

const SOINS = [
  ["Babies and young children", "Does your baby always turn their head to the same side, struggle to feed or seem tense? The techniques are very gentle and you stay by their side. Remember to bring their health record.", [["Osteopath for babies", "/en/osteopathie/nourrisson"], ["Flat head", "/en/osteopathie/plagiocephalie"], ["Tongue-tie and lip-tie", "/en/osteopathie/freins-restrictifs"]]],
  ["Pregnancy and after birth", "Back, pelvis, breathing: the consultation is adapted to your stage of pregnancy and to the weeks after the birth. A mother + baby offer lets you come together.", [["Osteopathy and pregnancy", "/en/osteopathie/femme-enceinte"]]],
  ["Adults and seniors", "Back pain, stiff neck, sciatica, tension after a long day sitting: the assessment helps understand where the discomfort comes from before choosing the techniques.", [["All reasons to consult", "/en/osteopathie"]]],
  ["Athletes", "Running, cycling, swimming or gym: support before an event, when getting back into training, or when discomfort returns during exercise.", [["Sports osteopathy", "/en/osteopathie/sport"]]],
  ["Renata França drainage", `The Brazilian method, practised on the whole body, for a feeling of lightness. A session is ${euros(SEV.drainage, "en")} at the Grande Rue clinic. It is a wellbeing practice, separate from osteopathy.`, [["Renata França drainage in Sèvres", "/en/drainage/sevres"]]],
];

const ETAPES = [
  ["Your request", "We start by talking about what brings you in, your history and your habits. Recent test reports are useful if you have any."],
  ["The examination", "Observation, mobility tests and palpation help locate the tension and check that osteopathy is suitable for your situation."],
  ["The treatment", "Techniques are chosen with you, according to your age and comfort. Say so at any time if something feels uncomfortable."],
  ["What comes next", "You leave with advice to apply at home. Another appointment is only suggested if it is useful."],
];

const TARIFS = [
  { label: "Adult consultation", prix: SEV.adult },
  { label: "Infant and child (up to 12)", prix: SEV.child },
  { label: "Post-natal mother + baby offer", prix: SEV.postnatal },
  { label: "Sundays and public holidays", prix: SEV.sunday },
  { label: "Renata França drainage, full body", prix: SEV.drainage },
  { label: "Course of 5 Renata França drainage sessions", prix: SEV.drainageCourse },
];

const SCHEMAS = [
  clinicSchema("sevres", {
    withRating: true,
    extra: {
      description:
        "Hilary Farid's osteopathy clinic in Sèvres. Consultations for adults, infants, pregnant women, athletes and seniors. English spoken.",
    },
  }),
  faqPage(FAQ),
];

export default function SevresPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/cabinet-sevres/hilary-sevres.webp"
        alt="Osteopathy clinic in Sèvres – Hilary Farid, 104 Grande Rue"
        cadre="h-[330px] object-[55%_30%]"
        titre="Osteopath in Sèvres (92310) – 104 Grande Rue"
        intro="A modern, calm and bright space designed for your wellbeing. English spoken."
      >
        <RatingLine rating={CLINICS.sevres.rating} lang="en" />
        <BookButton>Book via Doctolib</BookButton>
      </Hero>

      <Section id="specialites" ton="bleu" titre="Who is the Sèvres clinic for?" sous={<P>In the middle of the Grande Rue, the clinic sees people from Sèvres and neighbouring towns such as Meudon, Chaville and Boulogne-Billancourt.</P>}>
        <InfoRows lignes={SOINS} filet="bleu" colonnes />
      </Section>

      <Section id="cabinet" titre="A soothing setting for quality care" sous={<P>The Sèvres osteopathy clinic was designed to offer a bright, warm space conducive to relaxation. Every detail has been thought through to welcome you in the best conditions.</P>}>
        <Photos
          photos={[
            ["/cabinet-sevres/cabinet-sevres-1.webp", "Consultation room at the Sèvres osteopathy clinic – Hilary Farid"],
            ["/cabinet-sevres/cabinet-sevres-2.webp", "Treatment table at the Sèvres clinic – Hilary Farid"],
            ["/cabinet-sevres/cabinet-sevres-3.webp", "Waiting room at the Sèvres osteopathy clinic – 104 Grande Rue"],
          ]}
        />
      </Section>

      <Section id="osteopathe" colle split titre="Your Osteopath – Hilary Farid">
        <P>A qualified Osteopath D.O., I welcome you at the Sèvres clinic with a comprehensive, gentle and personalised approach — in English or French. My goal is to understand the root cause of your pain to provide lasting relief, while respecting your history and your body.</P>
        <P>Trained in structural, visceral, cranial and fascial techniques, I also support pregnant women, infants and athletes in their physical recovery.</P>
      </Section>

      <Section id="consultation" ton="sable" titre="How your consultation in Sèvres works">
        <Steps etapes={ETAPES} />
        <Petit>Osteopathy does not replace medical advice. If you have a fever, an unusual symptom or intense pain, see your doctor first.</Petit>
      </Section>

      <Reviews id="avis" cabinet="sevres" lang="en" />

      <Section id="tarifs" ton="bleu" split titre="Prices at the Sèvres clinic">
        <PriceList lignes={TARIFS} lang="en" />
        <Petit>An invoice is provided after each osteopathy consultation: depending on your policy, your insurance may cover part of it. Renata França drainage is not reimbursed.</Petit>
        <BookButton>Book online</BookButton>
        <TextLink href="/en/tarifs">See all prices</TextLink>
      </Section>

      <Section id="pourquoi" split titre="Why choose the Sèvres clinic?">
        <CheckList items={[
          "Bright, modern and calming clinic",
          "Care adapted to adults, infants & pregnant women",
          "Located right in the heart of Sèvres' Grande Rue",
          "Professional equipment and a premium treatment room",
          "Warm welcome, attentive listening, English spoken",
        ]} />
      </Section>

      <Section id="acces" ton="sable" split titre="Address, access and hours">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col gap-3">
            <TextLink href={CLINICS.sevres.mapsUrl}>104 Grande Rue, 92310 Sèvres, France</TextLink>
            <P>A 1-minute walk from bus 426 (Square de la Forge) and 3 minutes from bus 171 (Place Gabriel Péri).</P>
          </div>
          <div className="flex flex-col gap-3">
            <h3>Clinic hours</h3>
            <Hours cabinet="sevres" lang="en" />
          </div>
        </div>
      </Section>

      <Section id="faq" etroit titre="FAQ – Sèvres Osteopathy Clinic">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Book an Appointment in Sèvres" texte={`Consultations on ${OPEN_DAYS_SEVRES_EN}.`} bouton="Book via Doctolib" />
    </>
  );
}
