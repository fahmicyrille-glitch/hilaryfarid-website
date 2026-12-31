import Link from "next/link";
import Faq from "@/components/Faq";
import {
  BookButton, Chevron, Cta, Hero, JsonLd, P, Petit, PriceList, RatingLine, Section, TextLink, euros,
  prixOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  title: "Pricing — Osteopathy & Renata França Drainage",
  description:
    "Pricing for osteopathy consultations and Renata França lymphatic drainage in Sèvres and Paris 15. Clear, transparent fees. English spoken.",
  alternates: hreflangForEn("/en/tarifs"),
};

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Is pricing the same at both clinics?",
    a: `Yes for osteopathy! Osteopathy consultation fees are exactly the same in Sèvres and Paris 15. However, Renata França drainage pricing varies by location: ${euros(P15.drainage, "en")} in Paris 15 and ${euros(SEV.drainage, "en")} in Sèvres.`,
  },
  {
    q: "Are osteopathy consultations reimbursed?",
    a: "If you hold French health insurance (mutuelle), most plans cover all or part of osteopathy sessions (annual allowance or per-session). A detailed invoice is sent by email after each consultation. If you're a tourist or expat without French insurance, please check with your own health or travel insurance provider — French Social Security reimbursement only applies to French residents.",
  },
  {
    q: "Is Renata França drainage reimbursed by insurance?",
    a: "No, Renata França drainage is a wellness treatment, different from medical lymphatic drainage prescribed by a doctor and reimbursed by French Social Security. It is not covered by any health insurance, French or foreign — unlike osteopathy consultations.",
  },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/tarifs#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/tarifs",
    inLanguage: "en",
    name: "Pricing — Osteopathy & Drainage – Hilary Farid",
    description:
      "Pricing for osteopathy consultations and Renata França lymphatic drainage in the Sèvres and Paris 15 clinics.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://www.hilaryfarid-osteopathe.fr/en/tarifs" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie#service",
    serviceType: "Osteopathy Consultation",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Osteopathy Consultation Pricing",
      itemListElement: [
        { "@type": "Offer", name: "Adult osteopathy consultation", price: String(P15.adult), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Infant / child consultation", price: String(P15.child), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Public holiday / Sunday osteopathy consultation", price: String(P15.sunday), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Post-birth package: Mother + Baby", price: String(P15.postnatal), priceCurrency: "EUR" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service",
    serviceType: "Renata França Lymphatic Drainage",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Renata França Lymphatic Drainage Pricing",
      itemListElement: [
        { "@type": "Offer", name: "Full-body Renata França drainage session – Paris 15", price: String(CLINICS.paris15.prices.drainage), priceCurrency: "EUR" },
        { "@type": "Offer", name: "Full-body Renata França drainage session – Sèvres", price: String(CLINICS.sevres.prices.drainage), priceCurrency: "EUR" },
        { "@type": "Offer", name: "5-session Renata França drainage course", price: String(P15.drainageCourse), priceCurrency: "EUR" },
      ],
    },
  },
  faqPage(FAQ, { "@id": "https://www.hilaryfarid-osteopathe.fr/en/tarifs#faq" }),
];

export default function PricingPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero titre="Pricing & Services" intro="Clear, transparent fees. English spoken throughout your visit.">
        <RatingLine lang="en" />
        <BookButton>Book via Doctolib</BookButton>
      </Hero>

      <Section id="consultations" ton="bleu" split titre="Osteopathy Consultations">
        <PriceList lignes={prixOsteo(["adult", "child", "sunday", "postnatal"], "en")} lang="en" />
      </Section>

      <Section ton="sable" split titre="Renata França Lymphatic Drainage">
        <h3>Full-body Renata França drainage session (90 min, incl. 60 min of drainage)</h3>
        <PriceList
          lang="en"
          lignes={[
            { label: "Paris 15 Clinic", prix: P15.drainage },
            { label: "Sèvres Clinic", prix: SEV.drainage },
          ]}
        />
        <div className="flex flex-wrap gap-x-7">
          <TextLink href="/en/drainage/paris15">Renata França drainage in Paris 15</TextLink>
          <TextLink href="/en/drainage/sevres">Renata França drainage in Sèvres</TextLink>
        </div>
        <PriceList lang="en" lignes={[{ label: "5-Session Course (full body)", detail: "Recommended for lasting results over consecutive sessions.", prix: P15.drainageCourse }]} />
        <Petit>* Course valid for 12 months. Instalment payment available at the clinic.</Petit>
        <Link href="/en/carte-cadeau" className="group flex min-h-[60px] items-center justify-between gap-4 border-y border-sable-filet py-3.5 lg:py-5">
          <span className="flex flex-col gap-0.5">
            <span className="text-[18px] font-semibold leading-[1.35] text-brun decoration-1 underline-offset-4 group-hover:underline lg:text-[20px]">Gift a Session</span>
            <span className="text-[15px] leading-[1.45] lg:text-[16px]">Renata França drainage gift card</span>
          </span>
          <Chevron />
        </Link>
      </Section>

      <Section id="note" split titre="Important Information">
        <P>An invoice is always provided at the end of your consultation for your insurance. Payment is made at the clinic at the end of each session (card or cash).</P>
      </Section>

      <Section id="faq" etroit colle titre="FAQ – Pricing & Insurance">
        <Faq items={FAQ} />
      </Section>

      <Cta id="cta" titre="Book an Appointment" texte="Book your consultation directly on Doctolib in Sèvres or Paris 15." bouton="Book via Doctolib" />
    </>
  );
}
