import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Paires, PriceList,
  RatingLine, Reviews, Section, TextLink, choixAvis, euros, prixOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Is osteopathy safe during pregnancy?",
    a: "Yes. The techniques used are adapted to each trimester: a gentle tissue and visceral approach, without high-velocity cervical manipulation. Hilary is trained (CFPCO) to adapt every movement.",
  },
  {
    q: "In which trimester can I book a session while pregnant?",
    a: "In any trimester. The first trimester requires a little more caution, but remains possible. The 2nd and 3rd trimesters are when most patients come in.",
  },
  {
    q: "Does osteopathy help prepare for labour?",
    a: "Yes. By working on the mobility of the pelvis, sacrum and diaphragm, osteopathy helps mechanically prepare the body for labour and may improve the baby's descent.",
  },
  {
    q: "When should I book a post-partum session?",
    a: "Ideally within 4 to 8 weeks after giving birth (with medical clearance). This helps rebalance the pelvis, treat residual pain, and support a caesarean or episiotomy scar.",
  },
  {
    q: "Does osteopathy relieve pregnancy-related sciatica?",
    a: "Yes, this is one of the most common reasons patients come in. Pregnancy-related sciatica is often linked to sacroiliac or piriformis tension. Osteopathy safely releases these structures.",
  },
];

const MOTIFS = [
  ["Lower back pain & pregnancy-related sciatica", "Lower back pain, sciatica, crural neuralgia… linked to sacroiliac tension and the shift in your centre of gravity. Osteopathy safely releases these structures."],
  ["Pelvic & pubic pain", "Painful pubic symphysis, symphysis diastasis, pelvic instability. Targeted work on the ligaments and pelvic balance."],
  ["Nausea & digestive discomfort", "In the 1st trimester, diaphragmatic and visceral tension can worsen nausea. Gentle visceral osteopathy may significantly improve comfort."],
  ["Breathing discomfort", "In the 3rd trimester, the uterus compresses the diaphragm. Diaphragmatic release techniques improve breathing capacity and comfort."],
  ["Preparing for labour", "Optimising the mobility of the pelvis, sacrum and diaphragm to help the baby descend and ease labour. Ideally towards the end of the 3rd trimester."],
  ["Heavy legs & swelling", "Pregnancy slows circulation. Osteopathy improves mobility in the lower limbs and may contribute to circulatory comfort."],
];

const PROGRAMME = [
  ["1st trimester", "Nausea, fatigue, neck tension. Very gentle techniques, mainly a visceral approach."],
  ["2nd trimester", "Lower back pain, pelvis, early sciatica. An ideal period for 1 or 2 supportive sessions."],
  ["3rd trimester", "Birth preparation, pelvic pain, breathing discomfort, heavy legs."],
  ["Post-partum", "Rebalancing the pelvis, residual pain, scar support, body recovery."],
];

const SPECIALITES = [
  ["Infant Osteopathy", "Colic, reflux, plagiocephaly, restrictive ties. Centre YGY trained.", "/en/osteopathie/nourrisson", "Learn more"],
  ["Sports Osteopathy", "Prevention, recovery, tendinitis, sprains. For amateurs and competitors.", "/en/osteopathie/sport", "Learn more"],
  ["Renata França Drainage", "Relieve heavy legs and pregnancy swelling. Detox and wellbeing.", "/en/drainage", "Learn more"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
      { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Pregnancy & Post-partum", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/femme-enceinte" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/femme-enceinte#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/femme-enceinte",
    inLanguage: "en",
    name: "Osteopathy for Pregnancy & Post-partum – Hilary Farid D.O.",
    description: "Osteopath specialised in pregnancy in Paris 15 and Sèvres. Lower back pain, sciatica, pelvic pain, birth preparation, post-partum follow-up. CFPCO trained.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
        { "@type": "ListItem", position: 3, name: "Pregnancy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/femme-enceinte" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/femme-enceinte#service",
    serviceType: "Osteopathy for pregnancy and post-partum",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description: "Osteopathy consultations for pregnant women and post-partum. Lower back pain, sciatica, pelvis, birth preparation, post-natal recovery.",
  },
  faqPage(FAQ),
];

export default function PregnancyPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb lang="en" items={[["Home", "/en"], ["Osteopathy", "/en/osteopathie"], ["Pregnancy & Post-partum"]]} />}
        photo="/osteopathie/pregment.webp"
        alt="Osteopathy session for a pregnant woman by Hilary Farid in Paris 15 and Sèvres"
        cadre="h-[320px] object-[50%_45%]"
        sur="Perinatal care · CFPCO trained"
        titre="Osteopathy for Pregnancy & Post-partum in Paris 15 & Sèvres"
        intro="Lower back pain, sciatica, pelvic pain, nausea, birth preparation… Pregnancy transforms the body in profound ways. Hilary Farid, trained at the CFPCO, adapts every session to your trimester and to each mother-to-be's specific needs."
        pied="Clinics in Paris 15 (75015) and Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.adult, "en")} lang="en" />
        <BookButton>Book an appointment</BookButton>
        <TextLink href="/en/tarifs">See pricing</TextLink>
      </Hero>

      <Section ton="bleu" titre="What osteopathy can relieve during pregnancy">
        <InfoRows lignes={MOTIFS} filet="bleu" colonnes />
      </Section>

      <Section split titre="Post-partum: a gentle recovery">
        <P>After giving birth, the body needs to recover from the mechanical strain of pregnancy and labour. One or two post-partum osteopathy sessions can make a real difference to your recovery.</P>
        <CheckList items={[
          "Rebalancing the pelvis after birth (vaginal delivery or caesarean)",
          "Treating residual pain: coccyx, perineum, lower back",
          "Supporting a caesarean or episiotomy scar",
          "Addressing post-partum fatigue and emotional wellbeing",
          "Optimising posture for breastfeeding and babywearing",
        ]} />
        <P>Ideally 4 to 8 weeks after giving birth, with medical clearance.</P>
        <BookButton>Book an appointment</BookButton>
      </Section>

      <Section ton="sable" split titre="Typical programme">
        <Paires lignes={PROGRAMME} filet="sable" />
      </Section>

      <Reviews avis={choixAvis([["Taraina F.", "sevres"], ["Justine F.", "sevres"]])} lang="en" />

      <Section ton="bleu" split titre="Osteopathy Consultations">
        <PriceList lignes={prixOsteo(["adult", "postnatal"], "en")} lang="en" />
      </Section>

      <Section etroit titre="Frequently asked questions">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="Specialised pages" sous={<P>Browse the pages dedicated to each specialty for detailed information and answers to your specific questions.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Cta ton="bleu" titre="Are you pregnant, or have you just given birth?" texte="Take care of yourself and your baby right now. Clinics in Paris 15 (75015) and Sèvres (92310)." bouton="Book via Doctolib" liens={[["Back to Osteopathy", "/en/osteopathie"]]} />
    </>
  );
}
