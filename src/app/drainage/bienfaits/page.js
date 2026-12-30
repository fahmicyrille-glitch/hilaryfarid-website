import { hreflangFor } from "@/config/i18n";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";
import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, euros, Hero, InfoRows, JsonLd, LinkRows,
  Mention, Paires, Petit, RatingLine, Section,
} from "@/components/ui";

export const metadata = {
  alternates: hreflangFor("/drainage/bienfaits"),
};

const FAQ = [
  {
    q: "Quels sont les principaux bienfaits du drainage Renata França ?",
    a: "Les plus recherchés : jambes légères, rétention d'eau réduite, meilleur aspect de la cellulite, détente profonde, confort digestif, récupération post-effort.",
  },
  {
    q: "Au bout de combien de séances ressent-on les bienfaits ?",
    a: "La plupart des patients ressentent une légèreté immédiate dès la première séance. Pour des effets plus durables sur la rétention d'eau ou la cellulite, une cure de 3 à 5 séances est généralement recommandée.",
  },
  {
    q: "Le drainage Renata França est-il efficace contre la cellulite ?",
    a: "Il agit sur la cellulite aqueuse, qui est due à un excès d'eau, puisque le drainage désengorge l'ensemble du corps.",
  },
  {
    q: "Peut-on faire un drainage Renata França pendant la grossesse ?",
    a: "Le drainage peut être envisagé, sauf pendant le 1er trimestre, pour le confort circulatoire et réduire les gonflements. Un avis médical est recommandé en cas de doute.",
  },
  {
    q: "Quelle différence avec le drainage lymphatique médical remboursé ?",
    a: "Le drainage Renata França est une pratique de bien-être, différente du drainage lymphatique médical prescrit par un médecin et remboursé par la Sécurité sociale. Il s'adresse à des personnes en bonne santé souhaitant améliorer leur confort et bien-être. C'est une méthode globale qui travaille l'ensemble du corps, à l'exception du visage : elle permet ainsi un travail complet sur l'ensemble du système lymphatique, qui a tendance à stocker et à éliminer lentement.",
  },
];

const BIENFAITS = [
  {
    titre: "Confort circulatoire",
    lignes: [
      ["Jambes légères", "Aide à réduire la sensation de lourdeur et les gonflements. Effet souvent ressenti dès la première séance."],
      ["Rétention d'eau", "En stimulant la circulation lymphatique, le drainage favorise l'élimination de l'excès de liquides."],
      ["Inconfort veineux", "Complément possible du suivi médical, pour la sensation de lourdeur et de chaleur."],
    ],
  },
  {
    titre: "Corps et silhouette",
    lignes: [
      ["Cellulite et peau d'orange", "La stimulation lymphatique peut améliorer l'aspect de la peau d'orange."],
      ["Ventre gonflé et ballonnements", "Un travail spécifique de la région abdominale, pour un ventre plus confortable."],
      ["Silhouette affinée", "La diminution de l'excès de liquide contribue à une silhouette visuellement affinée, notamment aux jambes et au ventre."],
    ],
  },
  {
    titre: "Bien-être et vitalité",
    lignes: [
      ["Relaxation et anti-stress", "Une technique rythmée et profonde : détente et lâcher-prise."],
      ["Vitalité", "Le système lymphatique participe à l'équilibre général du corps."],
      ["Récupération sportive", "Après un effort intense, pour les courbatures et les gonflements."],
    ],
  },
  {
    titre: "Moments de vie",
    lignes: [
      ["Grossesse et post-partum", "Sauf pendant le 1er trimestre, peut aider à soulager les jambes lourdes et apporter un effet relaxant."],
      ["PMA", "Un accompagnement du bien-être global et de la gestion du stress."],
      ["Après une opération", "Dans certains contextes et sur avis médical, peut accompagner la récupération."],
    ],
  },
];

const LIRE = [
  ["Tout sur le drainage", "La méthode et le déroulement", "/drainage"],
  ["Tarifs des séances", "Séance et cure", "/tarifs"],
  ["Ostéopathie du sport", "Récupération et prévention", "/osteopathie/sport"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
      { "@type": "ListItem", position: 2, name: "Drainage Renata França", item: "https://www.hilaryfarid-osteopathe.fr/drainage" },
      { "@type": "ListItem", position: 3, name: "Bienfaits", item: "https://www.hilaryfarid-osteopathe.fr/drainage/bienfaits" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage/bienfaits#page",
    url: "https://www.hilaryfarid-osteopathe.fr/drainage/bienfaits",
    name: "Bienfaits du Drainage Renata França – Hilary Farid D.O.",
    description: "Guide complet des bienfaits du drainage Renata França : jambes légères, cellulite, rétention d'eau, immunité, grossesse, récupération. Séances à Paris 15 et Sèvres.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Drainage", item: "https://www.hilaryfarid-osteopathe.fr/drainage" },
        { "@type": "ListItem", position: 3, name: "Bienfaits", item: "https://www.hilaryfarid-osteopathe.fr/drainage/bienfaits" },
      ],
    },
  },
  faqPage(FAQ),
];

export default function DrainageBienfaitsPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Drainage Renata França", "/drainage"], ["Bienfaits"]]} />}
        photo="/drainage/carousel/drainage-bras.webp"
        alt="Drainage du bras"
        cadre="h-[270px] object-[50%_40%]"
        titre="Bienfaits du Drainage Renata França"
        intro="Jambes légères, rétention d'eau, récupération, détente : tout ce que l'on vient chercher dans cette méthode, pratiquée par une ostéopathe D.O."
        pied="Paris 15 et Sèvres"
      >
        <RatingLine prix={`dès ${euros(CLINICS.paris15.prices.drainage)}`} />
        <BookButton>Réserver ma séance</BookButton>
      </Hero>

      {BIENFAITS.map(({ titre, lignes }, i) => (
        <Section key={titre} ton={i % 2 ? "clair" : "sable"} split titre={titre}>
          <InfoRows lignes={lignes} />
        </Section>
      ))}

      <Section ton="sable" split titre="Combien de séances ?">
        <Paires
          filet="sable"
          lignes={[
            ["1 séance", "Sensation de légèreté, bien-être ponctuel"],
            ["3 séances", "Pour la rétention d'eau et les jambes lourdes"],
            ["5 séances", "La cure, pour des effets plus durables"],
            ["Mensuel", "Entretien du confort, bien-être régulier"],
          ]}
        />
        <Petit>
          Les effets varient selon chaque personne. L&apos;objectif est de favoriser le confort, la légèreté et le bien-être
          global.
        </Petit>
        <BookButton>Réserver ma séance</BookButton>
      </Section>

      <Section split titre="Pourquoi choisir Hilary Farid ?">
        <CheckList
          items={[
            "Ostéopathe D.O. : des pressions adaptées à votre physiologie",
            "Certifiée Renata França : une technique structurée et précise",
            "Deux cabinets, à Paris 15 et à Sèvres",
          ]}
        />
      </Section>

      <Section etroit colle titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="À lire aussi">
        <LinkRows colonnes liens={LIRE} />
      </Section>
      <Mention type="drainage" />
    </>
  );
}
