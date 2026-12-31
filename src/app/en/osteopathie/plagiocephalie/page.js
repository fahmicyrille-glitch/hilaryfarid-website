import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Paires, RatingLine,
  Reviews, Section, TextLink, choixAvis, euros,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Can plagiocephaly correct itself on its own?",
    a: "Mild forms can improve spontaneously as your baby's positions become more varied. For moderate to severe forms, active management (osteopathy + repositioning) is needed to prevent a persistent deformation.",
  },
  {
    q: "Do I have to choose between osteopathy and physiotherapy?",
    a: "These two approaches are complementary. Physiotherapy is indicated when there is a genuine muscular torticollis (tightening of the SCM muscle). Osteopathy treats overall cranial, joint and myofascial tension. Both can be carried out at the same time.",
  },
  {
    q: "My baby is 6 months old and I have only just noticed plagiocephaly — is it too late?",
    a: "No. Even after 4 months, osteopathy remains useful for improving cervical and cranial mobility. Correction is slower but still possible. A specialist assessment can be helpful if the deformation is pronounced.",
  },
  {
    q: "How many sessions are needed for plagiocephaly?",
    a: "On average, 3 to 5 sessions for cases managed before 4 months. A follow-up check at 3 months is often recommended. For later cases, the protocol is adapted individually.",
  },
  {
    q: "How can I tell positional plagiocephaly apart from craniosynostosis?",
    a: "Craniosynostosis presents specific signs (a bony ridge along the suture, a very particular head shape) and requires a medical diagnosis. If in doubt, your paediatrician can refer you to a paediatric neurosurgeon. Osteopathy is NOT indicated in cases of craniosynostosis without prior medical advice.",
  },
];

const SIGNES = [
  ["Preferential head rotation", "Baby always turns their head to the same side — even during sleep. This is often the first sign of functional torticollis or asymmetric neck tension."],
  ["Visible skull flattening", "A flattened area at the back or side of the skull. The ear on the flattened side may appear pushed forward compared to the other one."],
  ["Facial asymmetry", "A slight forehead bulge on the same side as the flattened area at the back of the head. The forehead can appear slightly more rounded on one side."],
  ["Neck muscle tension", "Resistance when turning the head to one side, with the sternocleidomastoid (SCM) muscle feeling tight or thickened on one side."],
];

const SEANCES = [
  ["Before 4 months", "3 to 5 sessions spaced 3–4 weeks apart. Visible improvement in head rotation from the first session. Cranial correction takes place over several weeks."],
  ["Between 4 and 8 months", "4 to 6 sessions. Results are still satisfactory, but progress is slower. Closer follow-up is needed."],
  ["Beyond 8 months", "A specialist opinion is recommended for severe cases. A remodelling helmet may be considered. Osteopathy remains a complementary approach."],
];

const SPECIALITES = [
  ["Restrictive Frenula (Tongue-Tie)", "Tongue-tie, lip-tie: support before and after a frenectomy.", "/en/osteopathie/freins-restrictifs", "Learn more"],
  ["Infant Osteopathy", "Colic, reflux, torticollis, feeding difficulties. Trained at Centre YGY.", "/en/osteopathie/nourrisson", "Learn more"],
  ["Pregnancy & Post-partum", "Perinatal care, sciatica, preparation for childbirth.", "/en/osteopathie/femme-enceinte", "Learn more"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
      { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Infant", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/nourrisson" },
      { "@type": "ListItem", position: 4, name: "Plagiocephaly", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/plagiocephalie" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/plagiocephalie#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/plagiocephalie",
    inLanguage: "en",
    name: "Positional Plagiocephaly (Flat Head Syndrome) — Infant Osteopathy",
    description: "Positional flat head syndrome in infants: gentle osteopathic treatment, with the best results before 4 months. Paris 15 and Sèvres.",
    about: { "@type": "MedicalCondition", name: "Positional plagiocephaly" },
  },
  faqPage(FAQ),
];

export default function PlagiocephalyPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb lang="en" items={[["Home", "/en"], ["Osteopathy", "/en/osteopathie"], ["Infant", "/en/osteopathie/nourrisson"], ["Plagiocephaly"]]} />}
        photo="/osteopathie/baby_1.webp"
        alt="Osteopathy for infant plagiocephaly – Hilary Farid"
        cadre="h-[300px] object-[70%_45%]"
        sur="Paediatric Osteopathy · Positional Flat Head Syndrome"
        titre="Plagiocephaly: Act Early — It Matters"
        intro="Positional plagiocephaly is the flattening of your baby's skull caused by a recurring position. Before 4 months, osteopathy can achieve remarkable results thanks to the natural plasticity of the cranial bones."
        pied="Clinics in Paris 15 (75015) and Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.child, "en")} lang="en" />
        <BookButton>Book an Appointment for My Baby</BookButton>
        <TextLink href="/en/tarifs">See pricing</TextLink>
      </Hero>

      <Section ton="sombre" split titre="Timing is crucial: before 4 months">
        <P>{"Between 0 and 4 months, cranial plasticity is at its highest. This is the ideal window for osteopathy. After 6 months, the bones become more rigid and correction takes longer. Don't wait — seeking help early often avoids the need for a remodelling helmet."}</P>
      </Section>

      <Section ton="bleu" titre="Signs to watch for" sous={<P>These signs often appear in the first few weeks. The earlier the diagnosis, the better the results.</P>}>
        <InfoRows lignes={SIGNES} filet="bleu" colonnes />
      </Section>

      <Section split titre="What the osteopath does">
        <P>The session takes place entirely on the table, using extremely gentle techniques. Your baby can be asleep or awake. No abrupt manipulation is ever used.</P>
        <CheckList items={[
          "Assessment of cranial mobility (occipital, temporal and parietal sutures)",
          "Release of cervical muscle tension (SCM muscle, sub-occipital muscles)",
          "Work on sacral mobility and the cranio-sacral connection",
          "Positioning and babywearing advice to vary your baby's everyday support points",
          "Overall assessment: rotation, tension, muscle tone",
        ]} />
      </Section>

      <Section ton="sable" split titre="Results and number of sessions">
        <Paires lignes={SEANCES} filet="sable" />
      </Section>

      <Reviews avis={choixAvis([["Lucie C.", "paris15"]])} lang="en" />

      <Section etroit titre="Frequently Asked Questions">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Does your baby have a flat head?" texte="The earlier we start, the faster the results. Don't wait. Clinics in Paris 15 (75015) and Sèvres (92310)." bouton="Book an Appointment" liens={[["Infant Osteopathy", "/en/osteopathie/nourrisson"]]} />

      <Section titre="Specialised Pages" sous={<P>Explore the dedicated pages for each specialty for more detailed information.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>
    </>
  );
}
