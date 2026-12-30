import Image from "next/image";
import { EMAIL, PHONE } from "@/config/contact";
import { clinicSchema } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";
import ContactForm from "@/components/ContactForm";
import PhoneCallLink from "@/components/PhoneCallLink";
import Faq from "@/components/Faq";
import {
  BookButton, BOUTON_CONTOUR, Breadcrumb, Hero, JsonLd, Petit, Section, TextLink,
} from "@/components/ui";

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
    nom: "Paris 15",
    photo: "/cabinet-paris15/cabinet-paris15-1.webp",
    alt: "Le cabinet de Paris 15",
    cadrage: "object-[50%_60%]",
    adresse: "28 rue Letellier, 75015 Paris",
    acces: "Métros Commerce, Émile Zola et La Motte-Picquet – Grenelle",
    href: "/paris15",
  },
  {
    nom: "Sèvres",
    photo: "/cabinet-sevres/cabinet-sevres-2.webp",
    alt: "Le cabinet de Sèvres",
    cadrage: "object-[50%_60%]",
    adresse: "104 Grande Rue, 92310 Sèvres",
    acces: "Bus 426 et 171, gares de Sèvres à 12 et 14 min à pied",
    href: "/sevres",
  },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/contact#page",
    url: "https://www.hilaryfarid-osteopathe.fr/contact",
    name: "Contact – Hilary Farid Ostéopathe DO",
    description: "Coordonnées, informations de contact et accès aux cabinets de Sèvres et Paris 15 pour Hilary Farid, ostéopathe DO.",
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
      <Hero
        id="coordonnees"
        haut={<Breadcrumb items={[["Accueil", "/"], ["Contact"]]} />}
        titre="Contact & Rendez-vous"
        intro="Une question, un besoin d'information ou un doute sur votre motif ? Je vous réponds avec écoute et bienveillance."
      >
        <div className="flex flex-col gap-4 md:flex-row">
          <BookButton />
          <PhoneCallLink source="page_contact" className={BOUTON_CONTOUR}>Appeler le {PHONE}</PhoneCallLink>
        </div>
      </Hero>

      <Section id="formulaire" ton="sable" split titre="Écrire à Hilary">
        <ContactForm />
        <p className="text-[16px]">
          Ou par e-mail :{" "}
          <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[44px] items-center font-semibold text-lien underline underline-offset-4 [overflow-wrap:anywhere] hover:text-brun">
            {EMAIL}
          </a>
        </p>
      </Section>

      <Section id="acces" titre="Où me trouver">
        <div className="grid gap-[26px] md:grid-cols-2 md:gap-10 lg:gap-16">
          {CABINETS.map(({ nom, photo, alt, cadrage, adresse, acces, href }) => (
            <div key={nom} className="flex flex-col gap-2.5">
              <div className="relative h-[210px] overflow-hidden rounded-[14px] md:h-[280px] lg:h-[340px] lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 1184px) 528px, (min-width: 768px) 46vw, 100vw" className={`object-cover ${cadrage}`} />
              </div>
              <h3 className="mt-1 !font-titres !text-[24px] !font-normal lg:!text-[30px]">{nom}</h3>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">
                <strong className="block text-brun">{adresse}</strong>
                {acces}
              </p>
              <TextLink href={href}>Voir le cabinet et l&apos;itinéraire</TextLink>
            </div>
          ))}
        </div>
        <div id="infos">
          <Petit>Les cabinets sont accessibles aux poussettes et adaptés aux consultations pour les nourrissons.</Petit>
        </div>
      </Section>

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>
    </>
  );
}
