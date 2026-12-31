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
    q: "Comment puis-je contacter Hilary ?",
    a: "Vous pouvez contacter Hilary par téléphone, par e-mail ou via le formulaire de contact disponible sur cette page.",
  },
  {
    q: "Comment prendre rendez-vous ?",
    a: "Les rendez-vous se prennent en ligne via Doctolib ou par téléphone.",
  },
  {
    q: "Où se trouvent les cabinets ?",
    a: "Hilary consulte au 104 Grande Rue à Sèvres et au 28 Rue Letellier à Paris 15.",
  },
  {
    q: "Les cabinets sont-ils adaptés aux nourrissons ?",
    a: "Oui, les deux cabinets sont adaptés aux parents avec poussette et aux consultations nourrissons.",
  },
];

const CABINETS = [
  {
    nom: "Cabinet de Sèvres",
    photo: "/cabinet-sevres/cabinet-sevres-3.webp",
    alt: "Table de soin ostéopathie au cabinet de Sèvres – Hilary Farid",
    adresse: "104 Grande Rue, 92310 Sèvres",
    acces: "Bus 426 (Square de la Forge, 1 min à pied) • Bus 171 (Place Gabriel Péri, 3 min) • Transilien N, L et U (gares de Sèvres, 12 à 14 min à pied)",
    carte: CLINICS.sevres.mapsUrl,
  },
  {
    nom: "Cabinet de Paris 15",
    photo: "/cabinet-paris15/cabinet-paris15-3.webp",
    alt: "Table de soin ostéopathie Paris 15 – cabinet Hilary Farid",
    adresse: "28 Rue Letellier, 75015 Paris",
    acces: "Métro Commerce • Émile-Zola • La Motte-Picquet – Grenelle",
    carte: CLINICS.paris15.mapsUrl,
  },
];

const LIEN = "inline-flex min-h-[44px] items-center font-semibold text-lien underline underline-offset-4 [overflow-wrap:anywhere] hover:text-brun";

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/contact#page",
    url: "https://www.hilaryfarid-osteopathe.fr/contact",
    name: "Contact – Hilary Farid Ostéopathe DO",
    description:
      "Coordonnées, informations de contact et accès aux cabinets de Sèvres et Paris 15 pour Hilary Farid, ostéopathe DO.",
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
          name: "Accueil",
          item: "https://www.hilaryfarid-osteopathe.fr",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: "https://www.hilaryfarid-osteopathe.fr/contact",
        },
      ],
    },
  },

  clinicSchema("sevres"),
  clinicSchema("paris15"),
  faqPage(FAQ),
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero titre="Contact & Rendez-vous" intro="Une question, un besoin d'information ou un doute sur votre motif ? Je vous réponds avec écoute et bienveillance.">
        <BookButton>Prendre RDV sur Doctolib</BookButton>
      </Hero>

      <Section id="coordonnees" ton="sable" split titre="Coordonnées">
        <P>Vous pouvez me contacter par téléphone, par e-mail ou via Doctolib pour prendre rendez-vous.</P>
        <div className="text-[16px] lg:text-[17px]">
          <p>
            Téléphone :{" "}
            <PhoneCallLink source="page_contact" className={LIEN}>06 72 01 45 39</PhoneCallLink>
          </p>
          <p>
            E-mail :{" "}
            <a href={`mailto:${EMAIL}`} className={LIEN}>{EMAIL}</a>
          </p>
        </div>
      </Section>

      <Section id="formulaire" split titre="Écrire à Hilary" sous={<P>{"Vous pouvez m'envoyer un message directement depuis ce formulaire. Je vous répondrai dès que possible."}</P>}>
        <ContactForm />
      </Section>

      <Section id="infos" ton="sable" split titre="Informations pratiques">
        <Paires
          filet="sable"
          lignes={[
            ["Cabinet de Sèvres", "104 Grande Rue, 92310 Sèvres"],
            ["Cabinet de Paris 15", "28 Rue Letellier, 75015 Paris"],
          ]}
        />
        <P>Bon à savoir : les cabinets sont accessibles aux poussettes et parfaitement adaptés aux consultations pour les nourrissons.</P>
      </Section>

      <Section id="acces" titre="Accès & Localisation">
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

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Cta titre="Besoin d'un rendez-vous ?" texte="Je vous accueille à Sèvres et Paris 15 du lundi au samedi." bouton="Prendre RDV sur Doctolib" />
    </>
  );
}
