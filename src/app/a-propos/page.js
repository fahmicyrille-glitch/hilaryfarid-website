import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, Hero, JsonLd, P, PhotoTexte, RatingLine, Section,
} from "@/components/ui";
import { faqPage } from "@/lib/schema";
import { nb } from "@/lib/typo";

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Hilary est-elle spécialisée pour les nourrissons ?",
    a: "Oui, elle est formée aux troubles de succion, l'allaitement, les tensions mandibulaires et les freins restrictifs.",
  },
  {
    q: "Quel type d'approche utilise Hilary ?",
    a: "Une approche ostéopathique douce, globale et personnalisée, adaptée à chaque âge et à chaque morphologie.",
  },
  {
    q: "Est-elle formée au drainage Renata França ?",
    a: "Oui, elle est formée officiellement à la méthode Renata França pour allier l'efficacité du soin à la sécurité de l'expertise anatomique.",
  },
];

const FORMATIONS = [
  { titre: "Ostéopathie (D.O.)", lieu: "Institut Dauphine d'Ostéopathie – Paris (IDO Paris) - 2021", items: [
    "Formation complète en 5 années à temps plein",
    "Diplôme d'Ostéopathe agréé RNCP Niveau 7",
    "Études approfondies en anatomie, physiologie et biomécanique",
    "Pratique clinique encadrée en consultations réelles",
    "Techniques structurelles, viscérales, crâniennes & tissulaires",
    "Accompagnement de nourrissons, femmes enceintes, sportifs & adultes",
  ] },
  { titre: "Nourrissons – Pédiatrie", lieu: "Centre YGY – Catherine Rybus — 2023", items: [
    "Prise en charge du nourrisson (0 à 1 an)",
    "Tensions, asymétries, reflux, coliques",
  ] },
  { titre: "Troubles de la succion", lieu: "Centre YGY – Catherine Rybus — 2024", items: [
    "Allaitement et troubles mandibulaires",
    "Freins restrictifs (pré & post frénectomie)",
  ] },
  { titre: "Grossesse & Post-partum", lieu: "CFPCO — 2025", items: [
    "Douleurs du bassin & lombaires",
    "Respiration & mobilité (De l'inconfort au bien-être)",
  ] },
  { titre: "Drainage Lymphatique", lieu: "SPA Renata França — 2023", texte: "Formation officielle à la méthode de drainage Renata França." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/a-propos#page",
    url: "https://www.hilaryfarid-osteopathe.fr/a-propos",
    name: "À propos – Hilary Farid, Ostéopathe D.O.",
    description:
      "Présentation d'Hilary Farid, ostéopathe D.O. installée à Sèvres et Paris 15. Formations, approche thérapeutique, spécialisations nourrissons, femmes enceintes, adultes et sportifs.",
    image: "https://www.hilaryfarid-osteopathe.fr/hilary.webp",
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
          name: "À propos",
          item: "https://www.hilaryfarid-osteopathe.fr/a-propos",
        },
      ],
    },
  },
  faqPage(FAQ),
];

export default function AProposPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        id="intro"
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, Ostéopathe DO"
        cadre="h-[380px] object-[50%_24%]"
        titre="Faisons connaissance"
        intro="Ostéopathe D.O. diplômée, je vous accompagne avec douceur et écoute à travers une pratique adaptée aux nourrissons, femmes enceintes, adultes et sportifs."
      >
        <RatingLine suite=" Sèvres & Paris 15" />
        <BookButton>Prendre RDV sur Doctolib</BookButton>
      </Hero>

      <Section id="qui" ton="sable" split titre="Qui suis-je ?">
        <P>Je suis Hilary Farid, Ostéopathe D.O. installée à Sèvres et Paris 15.</P>
        <P>{"Passionnée par l'humain, le mouvement et l'accompagnement global, j'ai à cœur de vous proposer une pratique douce, précise et sécuritaire."}</P>
        <P>{"Mon approche s'adapte à chaque étape de la vie : que vous soyez un adulte souffrant de maux de dos, un sportif en récupération, une femme enceinte cherchant du confort, ou un parent souhaitant faire un bilan pour son nourrisson."}</P>
      </Section>

      <Section id="formations" split titre="Formations & Expertises">
        <div>
          {FORMATIONS.map(({ titre, lieu, items, texte }) => (
            <div key={titre} className="flex flex-col gap-3 border-b border-sable-filet py-6 first:pt-0 last:border-0 last:pb-0">
              <div className="flex flex-col gap-1">
                <h3>{titre}</h3>
                <p className="text-[15px] font-semibold text-[#8A5A30] lg:text-[16px]">{nb(lieu)}</p>
              </div>
              {items && <CheckList items={items} />}
              {texte && <P>{texte}</P>}
            </div>
          ))}
        </div>
      </Section>

      <PhotoTexte
        id="approche"
        ton="sable"
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, ostéopathe D.O. au cabinet de Paris 15"
        cadre="h-[400px] object-[40%_0]"
        titre="Mon approche"
      >
        <P>{"Chaque patient est unique. Je prends le temps d'écouter votre histoire, de comprendre vos douleurs et d'analyser votre posture afin de proposer un traitement précis, ciblé sur l'origine du problème plutôt que sur le simple symptôme."}</P>
        <P>Mes techniques (structurelles, viscérales, crâniennes et tissulaires) sont toujours appliquées avec respect et douceur, en totale adéquation avec vos besoins du moment.</P>
        <P>{"L'objectif final ? Vous soulager durablement, restaurer la mobilité de vos tissus et vous permettre de retrouver un équilibre corporel optimal."}</P>
      </PhotoTexte>

      <Section id="faq" etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Cta id="cta" titre="Besoin d'un rendez-vous ?" texte="Je vous reçois dans mes cabinets de Sèvres et Paris 15." bouton="Réserver une séance" />
    </>
  );
}
