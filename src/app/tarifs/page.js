import Link from "next/link";
import Faq from "@/components/Faq";
import {
  BookButton, Chevron, Cta, Hero, JsonLd, P, Petit, PriceList, RatingLine, Section, TextLink, euros,
  prixOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  alternates: hreflangFor("/tarifs"),
};

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Les tarifs sont-ils identiques dans les deux cabinets ?",
    a: `Oui pour l'ostéopathie ! Les tarifs des consultations d'ostéopathie sont strictement identiques à Sèvres et Paris 15. En revanche, le tarif du drainage Renata França varie selon le cabinet : ${euros(P15.drainage)} à Paris 15 et ${euros(SEV.drainage)} à Sèvres.`,
  },
  {
    q: "Les consultations d'ostéopathie sont-elles remboursées ?",
    a: "Oui, la grande majorité des mutuelles prennent en charge tout ou partie des séances d'ostéopathie (forfait annuel ou par séance). Une facture détaillée vous sera envoyée par e-mail après chaque consultation pour faciliter vos démarches de remboursement.",
  },
  {
    q: "Le drainage Renata França est-il remboursé par la mutuelle ?",
    a: "Non, le drainage Renata França est une pratique de bien-être, différente du drainage lymphatique médical prescrit et remboursé par la Sécurité sociale. Il n'est pas pris en charge par les mutuelles santé classiques, contrairement aux séances d'ostéopathie.",
  },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/tarifs#page",
    url: "https://www.hilaryfarid-osteopathe.fr/tarifs",
    name: "Tarifs Ostéopathie & Drainage – Hilary Farid",
    description:
      "Tarifs des consultations d'ostéopathie et du drainage lymphatique Renata França dans les cabinets de Sèvres et Paris 15.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Tarifs", item: "https://www.hilaryfarid-osteopathe.fr/tarifs" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie#service",
    serviceType: "Consultation d'ostéopathie",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tarifs des consultations d'ostéopathie",
      itemListElement: [
        { "@type": "Offer", name: "Consultation ostéopathie adulte", price: String(P15.adult), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Consultation nourrisson / enfant", price: String(P15.child), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Consultation ostéopathie jours fériés / dimanche", price: String(P15.sunday), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Offre post-accouchement : Maman + Bébé", price: String(P15.postnatal), priceCurrency: "EUR" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service",
    serviceType: "Drainage lymphatique – Méthode Renata França",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tarifs drainage lymphatique Renata França",
      itemListElement: [
        { "@type": "Offer", name: "Séance drainage Renata França corps entier – Paris 15", price: String(CLINICS.paris15.prices.drainage), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Séance drainage Renata França corps entier – Sèvres", price: String(CLINICS.sevres.prices.drainage), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Cure 5 séances drainage Renata França", price: String(P15.drainageCourse), priceCurrency: "EUR" },
      ],
    },
  },
  faqPage(FAQ, { "@id": "https://www.hilaryfarid-osteopathe.fr/tarifs#faq" }),
];

export default function TarifsPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero titre="Tarifs & Prestations" intro="Des honoraires clairs et transparents. Les consultations d'ostéopathie sont prises en charge par la majorité des mutuelles.">
        <RatingLine />
        <BookButton>Prendre RDV sur Doctolib</BookButton>
      </Hero>

      <Section id="consultations" ton="bleu" split titre="Consultations d'Ostéopathie">
        <PriceList lignes={prixOsteo(["adult", "child", "sunday", "postnatal"], "fr")} />
        <Petit>Tarifs identiques à Paris 15 et à Sèvres.</Petit>
      </Section>

      <Section ton="sable" split titre="Drainage Lymphatique Renata França">
        <h3>Séance de drainage Renata França corps entier (90 min, dont 60 min de drainage)</h3>
        <PriceList
          lignes={[
            { label: "Cabinet de Paris 15", prix: P15.drainage },
            { label: "Cabinet de Sèvres", prix: SEV.drainage },
          ]}
        />
        <div className="flex flex-wrap gap-x-7">
          <TextLink href="/drainage/paris15">Drainage Renata França à Paris 15</TextLink>
          <TextLink href="/drainage/sevres">Drainage Renata França à Sèvres</TextLink>
        </div>
        <PriceList lignes={[{ label: "Cure de 5 séances (corps entier)", detail: "Recommandé pour des résultats durables et un suivi métabolique.", prix: P15.drainageCourse }]} />
        <Petit>* Cure valable 12 mois. Paiement en plusieurs fois au cabinet.</Petit>
        <Link href="/carte-cadeau" className="group flex min-h-[60px] items-center justify-between gap-4 border-y border-sable-filet py-3.5 lg:py-5">
          <span className="flex flex-col gap-0.5">
            <span className="text-[18px] font-semibold leading-[1.35] text-brun decoration-1 underline-offset-4 group-hover:underline lg:text-[20px]">Offrez une séance</span>
            <span className="text-[15px] leading-[1.45] lg:text-[16px]">Carte cadeau drainage Renata França</span>
          </span>
          <Chevron />
        </Link>
      </Section>

      <Section id="note" split titre="Informations importantes">
        <P>{"Une facture vous sera systématiquement délivrée en fin de consultation pour votre mutuelle. Le règlement s'effectue au cabinet à la fin de chaque séance."}</P>
      </Section>

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Cta id="cta" titre="Prendre rendez-vous" texte="Réservez directement votre consultation sur Doctolib à Sèvres ou Paris 15." bouton="Prendre RDV sur Doctolib" />
    </>
  );
}
