import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, JsonLd, LinkRows, P, Paires, PriceList, RatingLine,
  Reviews, Section, Surtitre, TextLink, choixAvis, euros, prixOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "When should an athlete see an osteopath?",
    a: "Before a competition (preventive assessment), after an injury, in case of chronic pain limiting training, or for recovery. An annual check-up is recommended for anyone who exercises regularly.",
  },
  {
    q: "Can osteopathy treat tendinitis?",
    a: "Osteopathy addresses the mechanical imbalances that cause or maintain tendinitis. By releasing tension upstream and downstream of the affected area, it can help speed up recovery and reduce the risk of recurrence.",
  },
  {
    q: "Can osteopathy improve sports performance?",
    a: "Yes. Better overall mobility, more efficient breathing, optimised neuromuscular recovery. Many elite athletes include osteopathy as part of their physical preparation.",
  },
  {
    q: "How long before a competition should I see an osteopath?",
    a: "Ideally 7 to 10 days before an important event, to give the body time to adapt to the adjustments. In the week leading up to the competition, the session is adapted so as not to disrupt your preparation.",
  },
  {
    q: "Does osteopathy help with faster recovery after exercise?",
    a: "Yes. By improving circulation, releasing muscle tension and optimising joint mobility, osteopathy supports faster recovery after intense exertion.",
  },
];

const MOMENTS = [
  { sur: "Before", titre: "Preventive Assessment", items: [
    "Before a competition or a return to activity",
    "Annual mobility and balance check-up",
    "Detection of silent compensation patterns",
    "Optimisation of the postural chain",
  ] },
  { sur: "During", titre: "Injury Treatment", items: [
    "Tendinitis (Achilles, patellar, shoulder)",
    "Sprains and after-effects of injuries",
    "Lower back and neck pain in athletes",
    "Groin pain (pubalgia), shin splints, iliotibial band syndrome",
  ] },
  { sur: "After", titre: "Recovery", items: [
    "Post-competition recovery",
    "Relief of residual muscle tension",
    "Improved sleep quality and recovery",
    "Reduced time before returning to training",
  ] },
];

const SPORTS = [
  ["Running", "Iliotibial band syndrome, shin splints, runner's knee pain"],
  ["Swimming", "Swimmer's shoulder, neck pain, rib cage restrictions"],
  ["Cycling", "Cyclist's neck pain, knee issues, saddle-related back pain, wrist pain"],
  ["Football / Rugby", "Ankle sprains, groin pain, lower back pain, post-match aches (concussion requires medical assessment)"],
  ["Tennis / Padel", "Tennis elbow (epicondylitis), shoulder pain, mid-back restrictions"],
  ["CrossFit / Weight Training", "Shoulder pain, lower back pain, hip and knee issues"],
  ["Dance / Martial Arts", "Joint mobility, sprains, chronic tension in the posterior chains"],
  ["Any Competitive Sport", "Six-monthly preventive check-up, integrative physical preparation"],
];

const SPECIALITES = [
  ["Infant Osteopathy", "Colic, reflux, plagiocephaly, restrictive oral ties. Trained at Centre YGY.", "/en/osteopathie/nourrisson", "Learn more"],
  ["Pregnancy & Post-partum", "Lower back pain, sciatica, preparation for childbirth, postpartum recovery. Trained at CFPCO.", "/en/osteopathie/femme-enceinte", "Learn more"],
  ["Renata França Drainage", "Muscle recovery, a feeling of lighter legs and deep wellbeing.", "/en/drainage", "Learn more"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
      { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Sports Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/sport" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/sport#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/sport",
    inLanguage: "en",
    name: "Sports Osteopathy – Hilary Farid D.O.",
    description: "Sports osteopath in Paris 15 and Sèvres. Recovery, injury prevention, tendinitis, sprains. For amateur and competitive athletes.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Osteopathy", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie" },
        { "@type": "ListItem", position: 3, name: "Sport", item: "https://www.hilaryfarid-osteopathe.fr/en/osteopathie/sport" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/sport#service",
    serviceType: "Sports osteopathy",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description: "Osteopathy consultations for amateur and competitive athletes. Recovery, injury prevention, post-traumatic treatment.",
  },
  faqPage(FAQ),
];

export default function SportsPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb lang="en" items={[["Home", "/en"], ["Osteopathy", "/en/osteopathie"], ["Sports Osteopathy"]]} />}
        photo="/osteopathie/man.webp"
        alt="Sports osteopathy by Hilary Farid in Paris 15 and Sèvres"
        cadre="h-[300px] object-[50%_40%]"
        sur="Sports Osteopathy · Prevention & Performance"
        titre="Sports Osteopathy in Paris 15 & Sèvres"
        intro="Whether you're a weekend runner, a competitive swimmer or a regular gym-goer, osteopathy helps you perform pain-free, recover faster and prevent the injuries that hold back your progress."
        pied="Clinics in Paris 15 (75015) and Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.adult, "en")} lang="en" />
        <BookButton>Book an Appointment</BookButton>
        <TextLink href="/en/tarifs">See pricing</TextLink>
      </Hero>

      <Section ton="bleu" titre="When should you see a sports osteopath?">
        <div className="grid gap-[30px] md:grid-cols-3 md:gap-8 lg:gap-12">
          {MOMENTS.map(({ sur, titre, items }) => (
            <div key={titre} className="flex flex-col gap-3">
              <div>
                <Surtitre>{sur}</Surtitre>
                <h3>{titre}</h3>
              </div>
              <CheckList items={items} />
            </div>
          ))}
        </div>
      </Section>

      <Section split titre="Sports and Conditions Commonly Treated">
        <Paires lignes={SPORTS} filet="sable" />
      </Section>

      <Reviews avis={choixAvis([["Majda F.", "paris15"], ["Raphaël N.", "paris15"]])} lang="en" />

      <Section ton="bleu" split titre="Osteopathy Consultations">
        <PriceList lignes={prixOsteo(["adult"], "en")} lang="en" />
      </Section>

      <Section etroit titre="Frequently Asked Questions">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="Specialised Pages" sous={<P>Explore the dedicated pages for each specialty for detailed information and answers to your specific questions.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Cta ton="bleu" titre="Ready to perform pain-free?" texte="Clinics in Paris 15 (75015) and Sèvres (92310). Book online via Doctolib." bouton="Book via Doctolib" liens={[["Back to Osteopathy", "/en/osteopathie"]]} />
    </>
  );
}
