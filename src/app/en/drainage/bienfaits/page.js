import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Paires, Petit, RatingLine, Section,
  TextLink, euros,
} from "@/components/ui";
import { CLINICS, GLOBAL_REVIEW_COUNT, GLOBAL_REVIEW_RATING } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  title: "Benefits of Renata França Drainage",
  description:
    "Full guide to the benefits of Renata França drainage: lighter legs, cellulite, water retention, immunity, pregnancy, recovery. Sessions in Paris 15 and Sèvres. English spoken.",
  alternates: hreflangForEn("/en/drainage/bienfaits"),
};

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "What are the main benefits of Renata França drainage?",
    a: "The most sought-after benefits: light legs, reduced water retention, improved appearance of cellulite, deep relaxation, immune support, digestive comfort, recovery after exercise or surgery.",
  },
  {
    q: "After how many sessions do you feel the benefits?",
    a: "Most patients feel immediate lightness from the very first session. For longer-lasting effects on water retention or cellulite, a course of 3 to 5 sessions is generally recommended.",
  },
  {
    q: "Is Renata França drainage effective against cellulite?",
    a: "It helps eliminate water-related cellulite, caused by excess fluid, since drainage helps decongest the whole body.",
  },
  {
    q: "Can I have Renata França drainage during pregnancy?",
    a: "Drainage can be considered, except during the first trimester, for circulatory comfort and to reduce swelling. Medical advice is recommended if in doubt.",
  },
  {
    q: "How is it different from medically reimbursed lymphatic drainage?",
    a: "Renata França drainage is a wellness practice, different from medical lymphatic drainage prescribed by a doctor and reimbursed by French Social Security. It is intended for healthy individuals wishing to improve their comfort and wellbeing. It is a comprehensive method covering the whole body except the face, working thoroughly on the lymphatic system — a system that naturally tends to store fluid and eliminate it slowly.",
  },
];

const BIENFAITS = [
  { titre: "Circulatory Comfort", lignes: [["Light Legs", "Helps reduce the feeling of heaviness, swelling and water retention in the lower limbs. Often felt from the first session."], ["Water Retention", "By stimulating lymphatic circulation, drainage helps eliminate excess fluid."], ["Varicose Veins & Venous Discomfort", "A possible complement to medical follow-up: improves the feeling of heaviness and warmth linked to mild venous insufficiency."]] },
  { titre: "Body & Silhouette", lignes: [["Cellulite", "Lymphatic stimulation can improve the appearance of cellulite by helping eliminate certain toxins stored in fatty tissue."], ["Bloating & Swollen Stomach", "Working the abdominal area during Renata França drainage stimulates the lymphatic system — the effects typically last from 3 days to a week — helping circulation and relieving bloating."], ["Slimmer, More Sculpted Figure", "Reducing excess fluid and toning the tissue contribute to a visibly slimmer, more sculpted figure, particularly around the legs and stomach."]] },
  { titre: "Wellbeing & Vitality", lignes: [["Relaxation & Stress Relief", "The rhythmic, deep technique triggers a parasympathetic response: relaxation, letting go, improved sleep quality."], ["Immunity & Detoxification", "As the lymphatic system is directly linked to immunity, activating it can help support the body's natural defences."], ["Sports Recovery", "After intense effort, drainage helps eliminate metabolic waste and reduce post-exercise soreness and swelling."]] },
  { titre: "Life Milestones", lignes: [["Pregnancy & Post-partum", "Except during the first trimester, may help relieve heavy legs, reduce pregnancy swelling and provide a beneficial relaxing effect."], ["IVF & Fertility", "Supports overall wellbeing and stress management during fertility treatment, for comfort and support."], ["Post-Surgery Recovery", "In certain contexts (scarring, cosmetic surgery, post-liposuction), subject to medical advice, can support the reduction of swelling."]] },
];

const SEANCES = [
  ["1 session", "Immediate feeling of lightness, light detox, one-off wellbeing boost"],
  ["3 sessions", "Noticeable improvement in water retention and heavy legs"],
  ["5 sessions (course)", "Longer-lasting effects on cellulite, a slimmer figure"],
  ["Monthly", "Ongoing comfort, immunity and wellbeing maintenance"],
];

const RAISONS = [
  ["Osteopath D.O.", "In-depth knowledge of anatomy and the vascular system allows pressure to be adapted to your physiology — well beyond a standard spa or beauty salon."],
  ["Certified Renata França", "A structured, precise technique, with recognised and reproducible results."],
  ["2 Convenient Locations", "Paris 15 (75015) and Sèvres (92310), near public transport, quick booking via Doctolib."],
  [`${GLOBAL_REVIEW_COUNT} reviews, ${GLOBAL_REVIEW_RATING}/5`, "Loyal, returning patients, visible and lasting results."],
];

const LIRE = [
  ["Everything about drainage", "The method, how it works, before/after.", "/en/drainage"],
  ["Session pricing", "Prices for single sessions and drainage courses.", "/en/tarifs"],
  ["Sports Osteopathy", "Recovery, injury prevention for athletes.", "/en/osteopathie/sport"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
      { "@type": "ListItem", position: 2, name: "Renata França Drainage", item: "https://www.hilaryfarid-osteopathe.fr/en/drainage" },
      { "@type": "ListItem", position: 3, name: "Benefits", item: "https://www.hilaryfarid-osteopathe.fr/en/drainage/bienfaits" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en/drainage/bienfaits#page",
    url: "https://www.hilaryfarid-osteopathe.fr/en/drainage/bienfaits",
    inLanguage: "en",
    name: "Benefits of Renata França Drainage – Hilary Farid D.O.",
    description: "Full guide to the benefits of Renata França drainage: light legs, cellulite, water retention, immunity, pregnancy, recovery. Sessions in Paris 15 and Sèvres.",
  },
  faqPage(FAQ),
];

export default function DrainageBenefitsPageEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb lang="en" items={[["Home", "/en"], ["Renata França Drainage", "/en/drainage"], ["Benefits"]]} />}
        photo="/drainage/carousel/drainage-bras.webp"
        alt="Renata França drainage session – light legs benefits by Hilary Farid"
        cadre="h-[270px] object-[50%_40%]"
        sur="Renata França Drainage · Full Guide"
        titre="Benefits of Renata França Drainage"
        intro="Light legs, cellulite, water retention, recovery, immunity… Discover all the benefits of Renata França drainage practised by Hilary Farid, Osteopath D.O. in Paris 15 and Sèvres. English spoken."
        pied="Sessions in Paris 15 (75015) and Sèvres (92310)"
      >
        <RatingLine point prix={`from ${euros(P15.drainage, "en")}`} lang="en" />
        <BookButton>Book My Session</BookButton>
        <TextLink href="/en/drainage">Everything about Renata França drainage</TextLink>
      </Hero>

      <Section ton="sable" titre="The most sought-after benefits" sous={<P>Effects vary from person to person. The goal is to promote comfort, lightness and overall wellbeing.</P>}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
          {BIENFAITS.map(({ titre, lignes }) => (
            <div key={titre}>
              <h3 className="mb-3 !font-titres !text-[25px] !font-normal lg:!text-[30px]">{titre}</h3>
              <Paires lignes={lignes} filet="sable" empile />
            </div>
          ))}
        </div>
        <Petit>Renata França drainage is a wellness practice. Effects felt vary between individuals and situations. This content does not replace medical advice. It is different from medical lymphatic drainage prescribed and reimbursed by French Social Security.</Petit>
      </Section>

      <Section split titre="How many sessions should you start with?" sous={<P>Results depend on your goal and sensitivity. Here are general recommendations:</P>}>
        <Paires lignes={SEANCES} filet="sable" />
        <BookButton>Book My Session</BookButton>
      </Section>

      <Section ton="sable" split titre="Why choose Hilary Farid?">
        <InfoRows lignes={RAISONS} />
      </Section>

      <Section etroit titre="Frequently Asked Questions">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="Also explore">
        <LinkRows colonnes liens={LIRE} />
      </Section>

      <Cta titre="Ready to feel light and well again?" texte="Renata França drainage sessions in Paris 15 (75015) and Sèvres (92310)." bouton="Book via Doctolib" liens={[["See Pricing", "/en/tarifs"]]} />
    </>
  );
}
