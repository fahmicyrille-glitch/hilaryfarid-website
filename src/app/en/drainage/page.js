import Image from "next/image";
import Faq from "@/components/Faq";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import {
  BookButton, CartesPrix, CheckList, Cta, GiftBlock, Hero, InfoRows, JsonLd, LinkRows, P, Petit,
  PhotoTexte, RatingLine, Reviews, Section, Steps, Tel, TextLink, WRAP, choixAvis, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  title: { absolute: "Brazilian Lymphatic Drainage Renata França – Paris 15 & Sèvres" },
  description:
    `Brazilian lymphatic drainage, Renata França method, by Hilary Farid, Osteopath D.O. €${CLINICS.paris15.prices.drainage} in Paris 15, €${CLINICS.sevres.prices.drainage} in Sèvres. Book on Doctolib.`,
  alternates: hreflangForEn("/en/drainage"),
};

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "How many sessions before I feel a difference?",
    a: "Many patients describe a feeling of lightness from the very first session. Frequency depends on your goal and how you respond.",
  },
  {
    q: "Is it painful?",
    a: "The technique is dynamic and firm while remaining comfortable. I always adapt the intensity to your sensitivity.",
  },
  {
    q: "Can I have drainage during pregnancy?",
    a: "It can be considered, except during the first trimester, for a feeling of lighter legs. If in doubt, medical advice may be recommended.",
  },
  {
    q: "How is it different from a regular massage?",
    a: "Renata França drainage follows a circulatory logic (specific movements) and mainly targets a feeling of lightness and comfort, beyond simple relaxation.",
  },
  {
    q: "What should I do after the session?",
    a: "Stay hydrated, take a gentle walk if possible, and listen to your body. I'll give you advice tailored to your situation.",
  },
  {
    q: "Brazilian massage, Brazilian drainage, Renata França method: are they the same?",
    a: "Yes. \"Brazilian massage\" and \"Brazilian drainage\" are common names for the Renata França method, named after the Brazilian therapist who created it. This is exactly the technique I practise in Sèvres and Paris 15. Only people who have completed the original training may use the Renata França name: this certification attests to training in the original method, which a massage simply called \"Brazilian\" does not guarantee.",
  },
];

const BIENFAITS = [
  ["Heavy Legs", "Helps reduce the feeling of heaviness and water retention."],
  ["Skin", "A feeling of smoother, more toned skin."],
  ["Feeling of Lightness", "A body that feels lighter after the session."],
  ["Stress & Fatigue", "A relaxing effect: relief, recovery, a feeling of letting go."],
  ["Tummy", "A feeling of a flatter, more comfortable tummy."],
  ["Pregnancy", "Except the first trimester, a feeling of lighter legs (medical advice if in doubt)."],
];

const IMAGES = [
  ["/drainage/carousel/drainage-jambes.webp", "Drainage lymphatique des jambes"],
  ["/drainage/carousel/drainage-mollet.webp", "Drainage lymphatique des mollets"],
  ["/drainage/carousel/drainage-ventre.webp", "Drainage lymphatique du ventre"],
  ["/drainage/carousel/drainage-bras.webp", "Drainage lymphatique des bras"],
  ["/drainage/carousel/drainage-mains.webp", "Drainage lymphatique des mains"],
];

const ETAPES = [
  ["Assessment & goals", "Together we define your expectations: comfort, lightness, water retention, recovery…", "Discussion"],
  ["Renata França Technique", "Dynamic, precise movements, adapted to your sensitivity.", "Drainage"],
  ["After the session", "Simple tips to optimise your comfort and prolong the feeling of lightness and fluidity.", "Advice"],
];

const RAISONS = [
  ["The safety of an Osteopath D.O.", "Unlike a standard spa or beauty salon, my knowledge of anatomy lets me adapt pressure and movements to your body."],
  ["The Renata França Method", "A structured, dynamic and recognised technique, aiming for lightness and wellbeing."],
  ["Clear Explanations", "You'll leave with simple advice (hydration, pace, expected sensations) to optimise your comfort. Explanations available in English."],
  ["Two Convenient Locations", "Sessions in Paris 15 and Sèvres, near public transport. Quick booking via Doctolib."],
];

const AVANT_APRES = [
  { avant: "/drainage/ba_jambe_avant.png", apres: "/drainage/ba_jambe_apres.png", alt: "Renata França leg drainage – results by Hilary Farid", ratio: 432 / 1060, texte: "Visual example – a feeling of lighter legs." },
  { avant: "/drainage/ba_ventre_avant.png", apres: "/drainage/ba_ventre_apres.png", alt: "Renata França stomach drainage – results by Hilary Farid", ratio: 432 / 648, texte: "Visual example – a feeling of a flatter tummy." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/drainage#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/drainage",
    inLanguage: "en",
    name: "Renata França Lymphatic Drainage – Hilary Farid Osteopath D.O.",
    description:
      "Renata França lymphatic drainage: wellness, a feeling of lightness, possible improvement of water retention. Sessions in Paris 15 and Sèvres. A manual technique different from medically reimbursed lymphatic drainage.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Renata França Drainage", item: "https://www.hilaryfarid-osteopathe.fr/en/drainage" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service",
    serviceType: "Renata França Drainage (Renata França method)",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description:
      "A Renata França drainage session performed by Hilary Farid, Osteopath D.O. A specific manual technique, different from medical lymphatic drainage. Goals: a feeling of lightness, relaxation.",
  },
  clinicSchema("sevres", { withRating: true, extra: { makesOffer: { "@type": "Service", "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service" } } }),
  clinicSchema("paris15", { withRating: true, extra: { makesOffer: { "@type": "Service", "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service" } } }),
  faqPage(FAQ),
];

export default function DrainagePageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/drainage/carousel/drainage-mollet.webp"
        alt="Renata França drainage by Hilary Farid, osteopath in Sèvres and Paris 15"
        cadre="h-[260px] object-center"
        sur="Lightness, comfort & a feeling of a lighter body."
        titre="Renata França Lymphatic Drainage in Sèvres & Paris 15"
        intro="Combining the Renata França method with the anatomical expertise of an Osteopath D.O. A precise, tailored method for a feeling of lighter legs, a flatter tummy and wellbeing. English spoken throughout."
      >
        <RatingLine suite=", Sèvres & Paris 15" lang="en" />
        <BookButton>Book via Doctolib</BookButton>
        <TextLink href="#bienfaits">Discover the benefits</TextLink>
      </Hero>

      <section className="bg-sable py-10 lg:py-14">
        <div className={`${WRAP} flex flex-col gap-8 lg:gap-10`}>
          <CartesPrix
            lang="en"
            cartes={[
              [P15.drainage, "Paris 15 (full body)", "/en/drainage/paris15"],
              [SEV.drainage, "Sèvres (full body)", "/en/drainage/sevres"],
            ]}
          />
          <TextLink href="/en/tarifs">See all pricing</TextLink>
          <dl className="grid gap-4 border-t border-sable-filet pt-7 md:grid-cols-3 md:gap-8">
            {[["A feeling of lightness", "from session 1"], ["A dynamic method", "adapted to you"], ["Two locations", "Paris 15 & Sèvres"]].map(([titre, texte]) => (
              <div key={titre}>
                <dt className="font-semibold text-brun lg:text-[18px]">{titre}</dt>
                <dd className="text-[16px]">{texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <GiftBlock lang="en" />

      <Section id="presentation" colle split titre="What is lymph, exactly?">
        <P>{"The lymphatic system is a network essential to the body's balance. Among other things, it plays a role in fluid drainage."}</P>
        <div className="flex flex-col gap-3">
          <p className="font-semibold text-brun lg:text-[18px]">When lymph flow slows down</p>
          <CheckList neutre items={[
            "A feeling of heavy legs and water retention",
            "Swelling, discomfort, fatigue",
            "Bloating and slower digestion",
            "More visible cellulite",
          ]} />
        </div>
        <h3 className="pt-2">A dynamic manual method</h3>
        <P>Renata França drainage is a precise, rhythmic technique designed to stimulate lymphatic circulation and promote a feeling of lightness and greater bodily ease.</P>
        <P>The treatment covers the whole body: legs, stomach, arms and back.</P>
        <LinkRows
          liens={[
            ["Renata França drainage in Paris 15", `28 rue Letellier · Commerce metro · ${euros(P15.drainage, "en")} per session`, "/en/drainage/paris15"],
            ["Renata França drainage in Sèvres", `104 Grande Rue · bus 426 and 171 · ${euros(SEV.drainage, "en")} per session`, "/en/drainage/sevres"],
          ]}
        />
      </Section>

      <Section id="bienfaits" ton="sable" titre="Most sought-after benefits" sous={<P>Effects vary from person to person. The goal is to promote comfort, lightness and overall wellbeing.</P>}>
        <InfoRows lignes={BIENFAITS} colonnes />
        <TextLink href="/en/drainage/bienfaits">Full guide to the benefits</TextLink>
      </Section>

      <Section titre="Drainage in pictures" sous={<P>Precise movements, dynamic manual techniques and a respectful approach to the body, adapted to each area.</P>}>
        <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
          {IMAGES.map(([src, alt]) => (
            <li key={src} className="relative h-[280px] w-[72%] shrink-0 snap-center overflow-hidden rounded-[14px] md:w-auto lg:h-[320px]">
              <Image src={src} alt={alt} fill sizes="(min-width: 768px) 20vw, 72vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="deroulement" ton="sable" titre="How does a session work?">
        <Steps etapes={ETAPES} />
        <P>Many patients describe a feeling of lightness from the very first session. The ideal frequency depends on your goal and how you respond.</P>
      </Section>

      <PhotoTexte
        id="pour-qui"
        photo="/drainage/drainage_jambe.webp"
        alt="Renata França drainage session on the legs – Hilary Farid's clinic"
        cadre="h-[260px] object-center"
        titre="Who is Renata França drainage for?"
      >
        <P>Renata França drainage is often chosen for comfort, aesthetics and wellbeing. I adapt it to your situation and sensitivity.</P>
        <CheckList items={[
          "Pregnancy & Post-partum",
          "Sports Recovery",
          "Sedentary Lifestyle & Remote Work",
          "Life Stages (Pregnancy, Menopause)",
          "Heavy Legs & Retention",
        ]} />
        <h3 className="pt-2">Goal: comfort & consistency</h3>
        <P>Some people come occasionally (hot weather, fatigue, water retention), others prefer regular sessions based on their needs.</P>
        <BookButton>Book via Doctolib</BookButton>
      </PhotoTexte>

      <PhotoTexte
        id="pourquoi-moi"
        ton="sable"
        inverse
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, Osteopath D.O. at the Paris 15 clinic"
        cadre="h-[400px] object-[40%_0]"
        titre="Why book Renata França drainage with me?"
      >
        <InfoRows lignes={RAISONS} />
      </PhotoTexte>

      <Reviews avis={choixAvis([["Raphaël N.", "paris15"], ["Karime C.", "sevres"]])} drainage lang="en" />

      <Section id="avant-apres" titre="Before / After Results" sous={<P>Visual illustrations for reference only. Results may vary depending on the individual, context and session frequency.</P>}>
        <p className="font-semibold text-brun">Drag the slider to compare</p>
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
          {AVANT_APRES.map((x) => (
            <figure key={x.avant} className="mx-auto w-full max-w-[380px]">
              <BeforeAfterSlider before={x.avant} after={x.apres} alt={x.alt} aspect={x.ratio} lang="en" />
              <figcaption className="mt-3 text-[15px]">{x.texte}</figcaption>
            </figure>
          ))}
        </div>
        <P>These images are not a promise of results. Renata França drainage is a wellness practice. Effects felt depend on each individual and their situation.</P>
      </Section>

      <Section id="contraindications" ton="sable" split titre="Contraindications & Precautions">
        <P>Drainage is generally well tolerated, but some situations require caution or prior medical advice. If in doubt, contact me before booking.</P>
        <CheckList neutre items={[
          "High fever, acute infection",
          "Phlebitis / suspected thrombosis / thrombotic risk",
          "Unusual pain, significant inflammation",
          "Unstable (uncontrolled) medical condition: medical advice recommended",
          "Very recent surgery: subject to your surgeon's advice",
        ]} />
        <p className="text-[16px] lg:text-[17px]">
          {"If you're unsure:"}{" "}<Tel source="page_drainage" lang="en" />
        </p>
      </Section>

      <Section id="faq" etroit titre="FAQ">
        <Faq items={FAQ} />
      </Section>

      <Cta id="cta" titre="Ready to feel light again?" texte="Book your Renata França lymphatic drainage session in a few clicks. Locations in Paris 15 and Sèvres." bouton="Book via Doctolib" liens={[["See pricing", "/en/tarifs"]]}>
        <P>A session lasts 90 minutes, including 60 minutes of drainage – book online via Doctolib.</P>
        <Petit>*Renata França drainage is a wellness practice. Effects may vary between individuals. This content does not replace medical advice.</Petit>
      </Cta>
    </>
  );
}
