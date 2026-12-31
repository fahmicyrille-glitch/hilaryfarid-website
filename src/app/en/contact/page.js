import Image from "next/image";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import PhoneCallLink from "@/components/PhoneCallLink";
import { BookButton, Cta, Hero, JsonLd, P, Paires, Section, TextLink } from "@/components/ui";
import { CLINICS, clinicSchema } from "@/config/siteConfig";
import { EMAIL } from "@/config/contact";
import { faqPage } from "@/lib/schema";
import { nb } from "@/lib/typo";

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "How can I contact Hilary?",
    a: "You can contact Hilary by phone, email, or via the contact form on this page — in English or French.",
  },
  {
    q: "How do I book an appointment?",
    a: "Appointments are booked online via Doctolib or by phone.",
  },
  {
    q: "Where are the clinics located?",
    a: "Hilary sees patients at 104 Grande Rue in Sèvres and at 28 Rue Letellier in Paris 15.",
  },
  {
    q: "Are the clinics suitable for infants?",
    a: "Yes, both clinics are stroller-friendly and well-suited for infant consultations.",
  },
];

const CABINETS = [
  {
    nom: "Sèvres Clinic",
    photo: "/cabinet-sevres/cabinet-sevres-3.webp",
    alt: "Treatment table at the Sèvres clinic – Hilary Farid",
    adresse: "104 Grande Rue, 92310 Sèvres",
    acces: "Bus 426 (Square de la Forge, 1-min walk) • Bus 171 (Place Gabriel Péri, 3 min) • Transilien N, L and U (Sèvres stations, 12–14-min walk)",
    carte: CLINICS.sevres.mapsUrl,
  },
  {
    nom: "Paris 15 Clinic",
    photo: "/cabinet-paris15/cabinet-paris15-3.webp",
    alt: "Treatment table, Paris 15 osteopathy clinic – Hilary Farid",
    adresse: "28 Rue Letellier, 75015 Paris",
    acces: "Metro: Commerce • Émile-Zola • La Motte-Picquet – Grenelle",
    carte: CLINICS.paris15.mapsUrl,
  },
];

const LIEN = "inline-flex min-h-[44px] items-center font-semibold text-lien underline underline-offset-4 [overflow-wrap:anywhere] hover:text-brun";

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/contact#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/contact",
    inLanguage: "en",
    name: "Contact – Hilary Farid Osteopath D.O.",
    description:
      "Contact details and directions to Hilary Farid's clinics in Sèvres and Paris 15, Osteopath D.O. English spoken.",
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
          name: "Contact",
          item: "https://www.hilaryfarid-osteopathe.fr/en/contact",
        },
      ],
    },
  },
  clinicSchema("sevres"),
  clinicSchema("paris15"),
  faqPage(FAQ),
];

export default function ContactPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero titre="Contact & Appointments" intro="A question, need some information, or unsure which treatment is right for you? I'll answer with care and attention — in English or French.">
        <BookButton>Book via Doctolib</BookButton>
      </Hero>

      <Section id="coordonnees" ton="sable" split titre="Contact Details">
        <P>You can reach me by phone, email or via Doctolib to book an appointment.</P>
        <div className="text-[16px] lg:text-[17px]">
          <p>
            Phone:{" "}
            <PhoneCallLink source="page_contact" className={LIEN}>+33 06 72 01 45 39</PhoneCallLink>
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${EMAIL}`} className={LIEN}>{EMAIL}</a>
          </p>
        </div>
      </Section>

      <Section id="formulaire" split titre="Contact Form" sous={<P>{"You can send me a message directly through this form. I'll reply as soon as possible."}</P>}>
        <ContactForm />
      </Section>

      <Section id="infos" ton="sable" split titre="Practical Information">
        <Paires
          filet="sable"
          lignes={[
            ["Sèvres Clinic", "104 Grande Rue, 92310 Sèvres, France"],
            ["Paris 15 Clinic", "28 Rue Letellier, 75015 Paris, France"],
          ]}
        />
        <P>Good to know: both clinics are stroller-accessible and well-suited for infant consultations.</P>
      </Section>

      <Section id="acces" titre="Access & Location">
        <div className="grid gap-[26px] md:grid-cols-2 md:gap-10 lg:gap-16">
          {CABINETS.map(({ nom, photo, alt, adresse, acces, carte }) => (
            <div key={nom} className="flex flex-col gap-2.5">
              <div className="relative h-[210px] overflow-hidden rounded-[14px] md:h-[280px] lg:h-[340px] lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 1184px) 528px, (min-width: 768px) 46vw, 100vw" className="object-cover object-[50%_60%]" />
              </div>
              <h3 className="mt-1 !font-titres !text-[24px] !font-normal lg:!text-[30px]">{nom}</h3>
              <TextLink href={carte}>{adresse}</TextLink>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(acces)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" etroit colle titre="Contact FAQ">
        <Faq items={FAQ} />
      </Section>

      <Cta titre="Need an appointment?" texte="I welcome you in Sèvres and Paris 15, Monday to Saturday." bouton="Book via Doctolib" />
    </>
  );
}
