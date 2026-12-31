import Image from "next/image";
import GiftRequestForm from "@/components/GiftRequestForm";
import GiftCardLink from "@/components/GiftCardLink";
import GiftPhoneLink from "@/components/GiftPhoneLink";
import {
  BOUTON_BRUN, CheckList, Hero, JsonLd, P, Petit, Section, Steps, TextLink, euros,
} from "@/components/ui";
import { CLINICS, SEVRES_RATING, PARIS15_RATING } from "@/config/siteConfig";
import { PHONE } from "@/config/contact";
import { nb } from "@/lib/typo";

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

const PAGE_URL = "https://www.hilaryfarid-osteopathe.fr/en/carte-cadeau";

const FORMULES = [
  { titre: "A drainage session", texte: "A 90-minute session (including 60 minutes of full-body Renata França drainage), an immediate feeling of lightness. Very popular for post-partum, a birthday, or ahead of a big event.", prix: `${euros(P15.drainage, "en")} in Paris 15 · ${euros(SEV.drainage, "en")} in Sèvres`, bouton: "Give a drainage session", appel: "By phone", href: "#demande-seance" },
  { titre: "A course of 5 sessions", texte: "The exceptional gift: lasting results for water retention, silhouette and energy. A true wellness programme spread over several weeks.", prix: `${euros(P15.drainageCourse, "en")} · valid for 12 months`, bouton: "Give a drainage session", appel: "By phone", href: "#demande-cure" },
];

const ETAPES = [
  ["Fill in the request", "Option, clinic, the person's first name."],
  ["Pay", "By bank transfer, or in cash when you drop by the practice."],
  ["Hilary sends the card", "By email, to you so you can give it yourself, or directly to the person."],
  ["The person books", "On Doctolib or by phone, in Sèvres or Paris 15, within 12 months."],
];

const Carte = () => (
  <div className="bg-sable px-7 py-8 md:order-2 md:rounded-2xl md:px-10 md:py-16 lg:px-14 lg:py-24">
    <div aria-hidden="true" className="mx-auto max-w-[440px] rounded-2xl bg-brun p-2.5">
      <div className="flex flex-col items-center gap-3 rounded-[9px] border border-[#A9845C] px-5 pb-5 pt-[22px] text-center lg:py-10">
        <Image src="/hilary-logo.png" alt="" width={76} height={76} priority className="h-[76px] w-[76px] object-contain invert" />
        <span className="font-titres text-[26px] leading-[1.15] text-offwhite lg:text-[34px]">Gift card</span>
        <span className="text-[15px] text-dore">Renata França Drainage</span>
      </div>
    </div>
  </div>
);

const TEL = "inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold text-lien underline underline-offset-4 hover:text-brun";

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    inLanguage: "en",
    name: "Give a Renata França drainage session – Gift card",
    description:
      "Give a single session or a course of 5 Renata França drainage sessions, in Sèvres or Paris 15, all year round.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Give a drainage session", item: PAGE_URL },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/carte-cadeau#service",
    name: "Give a Renata França drainage session",
    serviceType: "Renata França Drainage Gift Card",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    description:
      "Gift card for a single session or a course of 5 Renata França drainage sessions, valid for 12 months at the Sèvres and Paris 15 clinics.",
  },
];

export default function GiftCardPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero visuel={<Carte />} titre="Give a Renata França drainage session" intro="The wellness gift that truly delights: a single session or a course of Renata França drainage, to give in Sèvres or Paris 15, all year round.">
        <p className="text-[15px] text-brun lg:text-[17px]">
          {`Rated ${PARIS15_RATING.ratingValue}/5 on Google · ${PARIS15_RATING.reviewCount} reviews (Paris 15) | ${SEVRES_RATING.ratingValue}/5 · ${SEVRES_RATING.reviewCount} reviews (Sèvres)`}
        </p>
        <GiftCardLink href="#demande" placement="bouton_formulaire" className={BOUTON_BRUN}>Give a drainage session</GiftCardLink>
        <p><GiftPhoneLink className={TEL}>{PHONE}</GiftPhoneLink></p>
      </Hero>

      <Section id="drainage-renata-franca" ton="sable" split titre="What is Renata França drainage?">
        <p className="font-semibold text-brun lg:text-[18px]">{["Whole body", "90 minutes", "Tailored to you"].join(" · ")}</p>
        <P>Renata França drainage is a precise, rhythmic Brazilian manual technique that works on the whole body: legs, abdomen, arms and back. Its aim is a feeling of lightness and comfort.</P>
        <P>{"In practice: a session lasts 90 minutes, including 60 minutes of whole-body drainage. Hilary Farid practises only this method, with an Osteopath D.O.'s eye: pressure and movements are adapted to your body and your sensitivity."}</P>
        <P>Hilary completed the original training created by Renata França, a Brazilian therapist. Only people who have completed this training are entitled to use the Renata França name: it attests to training in the original method.</P>
        <Petit>Renata França drainage is a wellbeing service and is not reimbursed by French Social Security or mutuelles.</Petit>
        <TextLink href="/en/drainage">Learn more about drainage</TextLink>
      </Section>

      <Section id="formules" titre="Two options to choose from">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {FORMULES.map((f) => (
            <div key={f.titre} className="flex flex-col gap-2.5 rounded-2xl bg-sable px-5 py-[22px] lg:gap-4 lg:p-10">
              <h3>{f.titre}</h3>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(f.texte)}</p>
              <p className="mt-auto font-titres text-[24px] leading-[1.25] text-brun lg:text-[28px]">{nb(f.prix)}</p>
              <GiftCardLink href={f.href} placement="bouton_formulaire" className={BOUTON_BRUN}>{f.bouton}</GiftCardLink>
              <p><GiftPhoneLink className={TEL}>{f.appel}</GiftPhoneLink></p>
            </div>
          ))}
        </div>
        <TextLink href="/en/tarifs">See all pricing</TextLink>
      </Section>

      <Section id="demande" ton="sable" split titre="Request my gift card" sous={<P>Fill in this form: Hilary gets back to you about payment, then prepares the gift card.</P>} className="relative">
        {/* Ancres de présélection de la formule (lues par GiftRequestForm) */}
        <span id="demande-seance" className="absolute top-0" aria-hidden="true" />
        <span id="demande-cure" className="absolute top-0" aria-hidden="true" />
        <GiftRequestForm isEn />
      </Section>

      <Section titre="How does it work?">
        <Steps etapes={ETAPES} />
        <div className="flex flex-col gap-4 border-t border-sable-filet pt-8">
          <h3>For which occasions?</h3>
          <CheckList colonnes items={[
            "Birthday or celebration",
            "Birth & post-partum",
            "A thank-you or thoughtful gesture",
            "Preparing for an event (wedding, photoshoot…)",
            "Sports recovery",
            "Simply to feel good",
          ]} />
        </div>
      </Section>

      <Section ton="sable" titre="Ready to give the gift of wellness?">
        <P>Just a message or a call: Hilary prepares the gift card and sends it to you by email.</P>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <GiftCardLink href="#demande" placement="bouton_formulaire" className={BOUTON_BRUN}>Give a drainage session</GiftCardLink>
          <GiftPhoneLink className={TEL}>{PHONE}</GiftPhoneLink>
        </div>
      </Section>
    </>
  );
}
