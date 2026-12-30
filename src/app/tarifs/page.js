import { hreflangFor } from "@/config/i18n";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";
import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, GiftBlock, Hero, JsonLd, LinkRows, P, Petit,
  PriceList, prixOsteo, RatingLine, Section,
} from "@/components/ui";

export const metadata = {
  alternates: hreflangFor("/tarifs"),
};

// Tarifs identiques dans les deux cabinets, sauf la séance de drainage
const P15 = CLINICS.paris15.prices;

const FAQ = [
  {
    q: "Les tarifs sont-ils identiques dans les deux cabinets ?",
    a: "Oui pour l'ostéopathie ! Les tarifs des consultations d'ostéopathie sont strictement identiques à Sèvres et Paris 15. En revanche, le tarif du drainage Renata França varie selon le cabinet : 160 € à Paris 15 et 180 € à Sèvres.",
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
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Tarifs"]]} />}
        titre="Tarifs & Prestations"
        intro="Des honoraires clairs et transparents. Les consultations d'ostéopathie sont prises en charge par la majorité des mutuelles."
      >
        <RatingLine />
        <BookButton />
      </Hero>

      <Section id="consultations" ton="bleu" split titre="Ostéopathie">
        <PriceList lignes={prixOsteo()} />
        <Petit>Tarifs identiques à Paris 15 et à Sèvres. Une facture vous est remise pour votre mutuelle.</Petit>
      </Section>

      <Section
        ton="sable"
        split
        titre="Drainage Renata França"
        sous={<p>Séance corps entier de 90 minutes, dont 60 minutes de drainage.</p>}
      >
        <PriceList
          lignes={[
            { label: "Cabinet de Paris 15", detail: "la séance", prix: P15.drainage },
            { label: "Cabinet de Sèvres", detail: "la séance", prix: CLINICS.sevres.prices.drainage },
            { label: "Cure de 5 séances", detail: "valable 12 mois", prix: P15.drainageCourse },
          ]}
        />
        <Petit>Paiement de la cure en plusieurs fois au cabinet. Prestation de bien-être, non remboursée.</Petit>
        <LinkRows
          liens={[
            ["Le drainage à Paris 15", null, "/drainage/paris15"],
            ["Le drainage à Sèvres", null, "/drainage/sevres"],
          ]}
        />
      </Section>

      <Section id="note" split titre="Bon à savoir">
        <P>
          Une facture vous est systématiquement délivrée en fin de consultation. Le règlement s&apos;effectue au cabinet, à
          la fin de chaque séance.
        </P>
      </Section>

      <GiftBlock />

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section id="cta" ton="sable" titre="Prendre rendez-vous">
        <P>Réservez directement votre consultation sur Doctolib, à Sèvres ou à Paris 15.</P>
        <BookButton />
      </Section>
    </>
  );
}
