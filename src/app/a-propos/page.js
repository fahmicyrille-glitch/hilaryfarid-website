import { faqPage } from "@/lib/schema";
import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, Hero, JsonLd, P, PhotoTexte, RatingLine, Reviews,
  Section,
} from "@/components/ui";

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
    a: "Oui, elle est formée officiellement à la méthode Renata França, qu'elle pratique avec son expertise de l'anatomie.",
  },
];

// [année, titre, école, contenu]
const FORMATIONS = [
  ["2021", "Ostéopathie (D.O.)", "Institut Dauphine d'Ostéopathie, Paris", "5 années à temps plein, diplôme agréé RNCP niveau 7. Techniques structurelles, viscérales, crâniennes et tissulaires."],
  ["2023", "Nourrissons et pédiatrie", "Centre YGY – Catherine Rybus", "De 0 à 1 an : tensions, asymétries, reflux, coliques."],
  ["2023", "Drainage Renata França", "SPA Renata França", "Formation officielle à la méthode."],
  ["2024", "Troubles de la succion", "Centre YGY – Catherine Rybus", "Allaitement, troubles mandibulaires, freins restrictifs."],
  ["2025", "Grossesse et post-partum", "CFPCO", "Bassin, lombaires, respiration et mobilité."],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/a-propos#page",
    url: "https://www.hilaryfarid-osteopathe.fr/a-propos",
    name: "À propos – Hilary Farid, Ostéopathe D.O.",
    description: "Présentation d'Hilary Farid, ostéopathe D.O. installée à Sèvres et Paris 15. Formations, approche thérapeutique, spécialisations nourrissons, femmes enceintes, adultes et sportifs.",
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
        haut={<Breadcrumb items={[["Accueil", "/"], ["À propos"]]} />}
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, ostéopathe D.O., souriante dans son cabinet"
        cadre="h-[380px] object-[50%_24%]"
        titre="Faisons connaissance"
        intro="Ostéopathe D.O. diplômée, je vous accompagne avec douceur et écoute à travers une pratique adaptée aux nourrissons, femmes enceintes, adultes et sportifs."
        pied="Je vous reçois à Paris 15 et à Sèvres"
      >
        <RatingLine />
        <BookButton />
      </Hero>

      <Section id="qui" ton="sable" split titre="Qui suis-je ?">
        <P>Je suis Hilary Farid, ostéopathe D.O. installée à Sèvres et Paris 15.</P>
        <P>
          Passionnée par l&apos;humain, le mouvement et l&apos;accompagnement global, j&apos;ai à cœur de vous proposer une pratique
          douce, précise et sécuritaire.
        </P>
        <P>
          Adulte souffrant de maux de dos, sportif en récupération, femme enceinte cherchant du confort ou parent
          souhaitant faire un bilan pour son nourrisson : mon approche s&apos;adapte à chaque étape de la vie.
        </P>
      </Section>

      <Section id="formations" split titre="Formations et expertises">
        <ol className="border-t border-sable-filet">
          {FORMATIONS.map(([annee, titre, ecole, contenu]) => (
            <li key={titre} className="grid grid-cols-[64px_minmax(0,1fr)] gap-x-3.5 border-b border-sable-filet py-[18px] md:grid-cols-[120px_minmax(0,1fr)] lg:py-6">
              <span className="font-titres text-[24px] leading-[1.2] text-[#8A5A30] lg:text-[32px]">{annee}</span>
              <div className="flex flex-col gap-[3px]">
                <h3>{titre}</h3>
                <p className="text-[15px] font-medium leading-[1.45] text-brun lg:text-[16px]">{ecole}</p>
                <p className="text-[15px] leading-[1.55] lg:text-[16px]">{contenu}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <PhotoTexte
        id="approche"
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid en soin dans son cabinet de Paris 15"
        cadre="h-[400px] object-[40%_0]"
        titre="Mon approche"
      >
        <P>
          Chaque patient est unique. Je prends le temps d&apos;écouter votre histoire, de comprendre vos douleurs et
          d&apos;analyser votre posture, pour un traitement ciblé sur l&apos;origine du problème plutôt que sur le simple
          symptôme.
        </P>
        <P>Mes techniques sont toujours appliquées avec respect et douceur, en adéquation avec vos besoins du moment.</P>
      </PhotoTexte>

      <Reviews avis={[["Mayer A.", "paris15"], ["Karime C.", "sevres"]]} ville />

      <Section id="faq" etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section id="cta" ton="sable" titre="Besoin d'un rendez-vous ?">
        <P>Je vous reçois dans mes cabinets de Sèvres et Paris 15.</P>
        <BookButton />
      </Section>
    </>
  );
}
