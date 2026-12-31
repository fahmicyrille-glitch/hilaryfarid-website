import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, PriceList, RatingLine,
  Reviews, Section, Steps, TextLink, choixAvis, euros, prixOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "At what age can I bring my baby to an osteopath?",
    a: "From birth. Many parents come in during the first few weeks, particularly for colic, reflux, feeding difficulties or torticollis. There is no minimum age.",
  },
  {
    q: "Is infant osteopathy painful?",
    a: "No. The techniques used are extremely gentle — light pressure, gentle cranial touches — entirely adapted to your baby's fragility. Sessions often take place while baby is asleep or calmly awake.",
  },
  {
    q: "Does osteopathy help with colic?",
    a: "Yes, many parents notice an improvement after 1 to 2 sessions. The osteopath releases diaphragmatic, visceral and cranial tension that may disrupt digestion and comfort.",
  },
  {
    q: "Can osteopathy correct plagiocephaly?",
    a: "Osteopathy helps release cranial tension and improve neck mobility to encourage more varied head positioning. The earlier treatment starts, the better the results tend to be. It is often combined with repositioning exercises.",
  },
  {
    q: "What is a restrictive frenulum (tongue-tie) and how does the osteopath help?",
    a: "A restrictive frenulum (tongue, lip or cheek) can interfere with sucking and breastfeeding. Hilary provides support before and after the frenectomy, working on neck, cranial and oral tension to help optimise functional recovery.",
  },
  {
    q: "How many sessions will my baby need?",
    a: "1 to 2 sessions are often enough for a recent issue. For more established tension, ongoing follow-up may be suggested. Your treatment plan is set out during the first consultation.",
  },
];

const MOTIFS = [
  ["Colic & digestive issues", "Inconsolable crying in the evening, a tense tummy, legs drawn up. Osteopathy releases diaphragmatic and visceral tension that can disrupt the baby's digestion."],
  ["Gastro-oesophageal reflux (GORD)", "Frequent regurgitation, discomfort after feeds, irritability. Working on the diaphragm and the structures around the stomach can help improve digestive comfort."],
  ["Plagiocephaly (flat head syndrome)", "Flattening of the skull linked to a postural preference. Osteopathy releases neck and cranial tension to encourage more varied head positioning and support correction."],
  ["Congenital torticollis", "Baby always turns their head to the same side. Osteopathy releases muscular and joint tension in the neck to help restore full range of motion."],
  ["Sucking & breastfeeding difficulties", "Difficulty feeding, painful breastfeeding, poor latch. Hilary assesses oral, neck and cranial mechanics to help optimise sucking."],
  ["Tongue-tie & lip-tie (pre- & post-frenectomy)", "A tongue, lip or cheek frenulum limiting oral mobility. Hilary provides support before and after the frenectomy to help optimise functional recovery."],
];

const ETAPES = [
  ["Full case history", "Discussion about the pregnancy, birth, feeding and symptoms. Parents are fully involved throughout the session."],
  ["Osteopathic assessment", "Observation of posture, neck and cranial mobility. Gentle palpation, respectful of the infant's fragility."],
  ["Gentle treatment", "Extremely gentle techniques, often carried out while baby sleeps."],
  ["Advice & follow-up", "Personalised advice for parents to help maintain the benefits at home (babywearing, positioning, feeding)."],
];

const SPECIALITES = [
  ["Tongue-Tie & Lip-Tie", "Tongue-tie, lip-tie: osteopathic support before and after frenectomy.", "/en/osteopathie/freins-restrictifs", "Learn more"],
  ["Plagiocephaly", "Positional flat head syndrome: gentle, early treatment, ideally before 4 months.", "/en/osteopathie/plagiocephalie", "Learn more"],
  ["Pregnancy & Post-partum", "Lower back pain, sciatica, birth preparation, post-partum recovery.", "/en/osteopathie/femme-enceinte", "Learn more"],
  ["Renata França Drainage", "A gentle manual technique for lighter legs, detox and deep wellbeing.", "/en/drainage", "Learn more"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
      { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Infant & Baby", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/nourrisson" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/nourrisson#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/nourrisson",
    inLanguage: "en",
    name: "Infant & Baby Osteopathy – Hilary Farid D.O.",
    description: "Osteopath specialising in infants in Paris 15 and Sèvres. Colic, reflux, plagiocephaly, restrictive oral ties, congenital torticollis. Trained at Centre YGY.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
        { "@type": "ListItem", position: 3, name: "Infant", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/nourrisson" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson#service",
    serviceType: "Paediatric infant osteopathy",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description: "Ultra-gentle osteopathy sessions for infants. Colic, reflux, plagiocephaly, torticollis, sucking difficulties, restrictive oral ties.",
  },
  faqPage(FAQ),
];

export default function InfantPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb lang="en" items={[["Home", "/en"], ["Osteopathy", "/en/osteopathie"], ["Infant & Baby"]]} />}
        photo="/osteopathie/baby_1.webp"
        alt="Infant osteopathy session with Hilary Farid, osteopath in Paris 15 and Sèvres"
        cadre="h-[285px] object-[60%_42%]"
        sur="Paediatric Osteopathy · Trained at Centre YGY"
        titre="Infant Osteopathy in Paris 15 & Sèvres"
        intro="Colic, reflux, torticollis, plagiocephaly, tongue-tie… Common symptoms that often respond very well to gentle osteopathy. Hilary Farid trained at Centre YGY (Catherine Rybus), a leading national centre for infant osteopathic care."
        pied="Clinics in Paris 15 (75015) and Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.child, "en")} lang="en" />
        <BookButton>Book an appointment for my baby</BookButton>
        <TextLink href="/en/tarifs">See pricing</TextLink>
      </Hero>

      <Section ton="bleu" titre="When should you consult for your baby?" sous={<P>Many infant symptoms are linked to mechanical tension that developed during pregnancy or birth.</P>}>
        <InfoRows lignes={MOTIFS} filet="bleu" colonnes />
        <P>{"Also commonly seen: fussiness, sleep difficulties, postural asymmetries, follow-up after a difficult birth (forceps, ventouse, caesarean), or a baby who can't seem to find a comfortable position."}</P>
      </Section>

      <Section split titre="Recognised expertise in paediatric osteopathy">
        <P>Hilary Farid has completed advanced training at Centre YGY with Catherine Rybus, a leading national centre for infant osteopathic care, particularly for sucking difficulties, restrictive oral ties and cranial asymmetries.</P>
        <CheckList items={[
          "Exclusively gentle techniques, adapted to the fragility of infants",
          "A whole-body approach: cranial, visceral, cervical, oral",
          "Working with parents: advice on babywearing, positioning, feeding",
          "A multidisciplinary network: speech and language therapists, podiatrists, midwives",
        ]} />
        <BookButton>Book an appointment</BookButton>
      </Section>

      <Section ton="sable" titre="What happens during a session">
        <Steps etapes={ETAPES} />
      </Section>

      <Reviews avis={choixAvis([["Lucie C.", "paris15"]])} lang="en" />

      <Section ton="bleu" split titre="Osteopathy Consultations">
        <PriceList lignes={prixOsteo(["child", "postnatal"], "en")} lang="en" />
      </Section>

      <Section etroit titre="Frequently Asked Questions">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="Related pages" sous={<P>Explore our dedicated pages for detailed information and answers to your specific questions.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Cta ton="bleu" titre="Does your baby need a consultation?" texte="Clinics in Paris 15 (75015) and Sèvres (92310). Book online via Doctolib." bouton="Book via Doctolib" liens={[["Back to Osteopathy", "/en/osteopathie"]]} />
    </>
  );
}
