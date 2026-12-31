import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, RatingLine, Reviews,
  Section, TextLink, choixAvis, euros,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "My baby has a tongue-tie — should I see a surgeon or an osteopath first?",
    a: "The two approaches are complementary. Ideally, see the osteopath as soon as possible to work on any tension present, then arrange the surgical assessment. Both can be organised in parallel.",
  },
  {
    q: "How many sessions are needed for restrictive oral ties?",
    a: "Generally 2 to 4 sessions: one or two before the frenectomy to prepare the tissues, and one or two afterwards to support recovery. The protocol is adapted according to severity and progress.",
  },
  {
    q: "Can osteopathy replace a frenectomy?",
    a: "No. Osteopathy does not lengthen a frenulum. It optimises the body's mechanics around the frenulum and improves recovery after it is released. Surgical or laser treatment remains necessary if the frenulum is functionally restrictive.",
  },
  {
    q: "My baby is 3 months old — is it too late to act?",
    a: "No. Osteopathy and frenectomy remain effective up to 6–12 months and beyond. Priorities shift over time (breastfeeding, introducing solids, speech development), but treatment remains relevant.",
  },
  {
    q: "Can this help if I bottle-feed?",
    a: "Yes. Difficulties linked to restrictive oral ties also affect bottle-feeding (fatigue, swallowing air, reflux). The approach is the same.",
  },
];

const SIGNES = [
  ["Breastfeeding difficulties", "Baby loses the latch, slips off the breast, has to restart. Feeds take a long time and baby seems exhausted without being satisfied."],
  ["Clicking sounds while feeding", "Abnormal sucking sounds (clicks, smacking) signalling a poor oral seal and excessive air intake."],
  ["Gas and bloating", "Air swallowed due to a poor lip seal distends the bowel and causes colic, gas and digestive discomfort."],
  ["Exhausting feeds", "Baby tires before being full, falls asleep at the breast but wants to feed again very soon after. Insufficient weight gain is possible."],
  ["Maternal pain", "Cracked nipples, pain when latching that persists beyond the first few days — a sign of poor sucking mechanics."],
  ["Associated reflux", "Inefficient sucking creates negative pressure that promotes gastric reflux. A restrictive frenulum can worsen existing reflux (GORD)."],
];

const SPECIALITES = [
  ["Plagiocephaly", "Positional flat head syndrome: gentle, early osteopathic treatment.", "/en/osteopathie/plagiocephalie", "Learn more"],
  ["Infant Osteopathy", "Colic, reflux, torticollis, sucking difficulties. Trained at Centre YGY.", "/en/osteopathie/nourrisson", "Learn more"],
  ["Pregnancy & Post-partum", "Perinatal care, sciatica, birth preparation.", "/en/osteopathie/femme-enceinte", "Learn more"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
      { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Infant", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/nourrisson" },
      { "@type": "ListItem", position: 4, name: "Tongue-Tie & Lip-Tie", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/freins-restrictifs" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/freins-restrictifs#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/freins-restrictifs",
    inLanguage: "en",
    name: "Tongue-Tie & Lip-Tie in Infants — Osteopathy",
    description: "Tongue-tie, lip-tie: osteopathic support before and after frenectomy in Paris 15 and Sèvres.",
    about: { "@type": "MedicalCondition", name: "Ankyloglossia (restrictive frenulum)" },
  },
  faqPage(FAQ),
];

export default function TongueTiePageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb lang="en" items={[["Home", "/en"], ["Osteopathy", "/en/osteopathie"], ["Infant", "/en/osteopathie/nourrisson"], ["Tongue-Tie & Lip-Tie"]]} />}
        photo="/osteopathie/nour.webp"
        alt="Infant osteopathy for tongue-tie and lip-tie – Hilary Farid"
        cadre="h-[290px] object-[50%_40%]"
        sur="Paediatric Osteopathy · Trained at Centre YGY"
        titre="Tongue-Tie & Lip-Tie in Infants"
        intro="Tongue-tie, lip-tie, cheek-tie — these overly tight oral frenula can disrupt breastfeeding, sucking and your baby's comfort. Hilary Farid supports you before and after the frenectomy to help optimise recovery."
        pied="Clinics in Paris 15 (75015) and Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.child, "en")} lang="en" />
        <BookButton>Book an appointment for my baby</BookButton>
        <TextLink href="/en/tarifs">See pricing</TextLink>
      </Hero>

      <Section ton="bleu" titre="Signs to watch for" sous={<P>Restrictive frenula can show up in many different ways. These signs, whether on their own or combined, are worth having assessed.</P>}>
        <InfoRows lignes={SIGNES} filet="bleu" colonnes />
      </Section>

      <Section titre="The role of osteopathy" sous={<P>{"Osteopathy does not treat the frenulum itself — that is the surgeon's role. It prepares and supports your baby to help achieve the best possible outcome."}</P>}>
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="flex flex-col gap-3">
            <h3>Before the frenectomy</h3>
            <CheckList items={[
              "Releasing neck and cranial tension related to birth",
              "Improving mobility of the hyoid bone and skull base",
              "Reducing postural compensations (torticollis, preferred head rotation)",
              "Preparing for faster recovery after the procedure",
            ]} />
          </div>
          <div className="flex flex-col gap-3">
            <h3>After the frenectomy</h3>
            <CheckList items={[
              "Supporting healing to help reduce the risk of the wound site reattaching",
              "Releasing muscular and fascial tension in the oral region",
              "Helping the neurological integration of the tongue's new range of motion",
              "Working alongside the mobilisation exercises prescribed",
            ]} />
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-sable-filet pt-7">
          <h3>A collaborative, multidisciplinary approach</h3>
          <P>Optimal care for restrictive oral ties is multidisciplinary: osteopath, lactation consultant (IBCLC), the practitioner performing the frenectomy, and sometimes a speech and language therapist. Hilary works closely with these professionals and can refer you if needed.</P>
        </div>
      </Section>

      <Section ton="sable" split titre="Specialist training">
        <P>Hilary Farid has completed specialist training at Centre YGY (Catherine Rybus, Paris) — a leading national centre for perinatal and paediatric osteopathic care. This training specifically covers the assessment and treatment of dysfunctions related to restrictive oral ties, sucking difficulties and infant oral mechanics.</P>
        <p className="text-[16px] font-semibold leading-[1.6] text-brun">Centre YGY – Catherine Rybus · CFPCO · IDO Paris · SPA Renata França</p>
      </Section>

      <Reviews avis={choixAvis([["Lucie C.", "paris15"]])} lang="en" />

      <Section etroit titre="Frequently Asked Questions">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Is your baby struggling to feed?" texte="An osteopathic assessment helps identify any tension present and points you towards the right professionals. Clinics in Paris 15 (75015) and Sèvres (92310)." bouton="Book an appointment" liens={[["Infant Osteopathy", "/en/osteopathie/nourrisson"]]} />

      <Section titre="Related pages" sous={<P>Explore our dedicated pages for detailed information on each specialty.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>
    </>
  );
}
