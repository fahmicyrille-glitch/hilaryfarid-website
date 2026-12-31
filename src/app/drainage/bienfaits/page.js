import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Paires, Petit, RatingLine, Section,
  TextLink, euros,
} from "@/components/ui";
import { CLINICS, GLOBAL_REVIEW_COUNT, GLOBAL_REVIEW_RATING, ratingFr } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  alternates: hreflangFor("/drainage/bienfaits"),
};

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Quels sont les principaux bienfaits du drainage Renata França ?",
    a: "Les bienfaits les plus recherchés : jambes légères, rétention d'eau réduite, meilleur aspect de la cellulite, détente profonde, soutien de l'immunité, confort digestif, récupération post-effort ou post-chirurgie.",
  },
  {
    q: "Au bout de combien de séances ressent-on les bienfaits ?",
    a: "La plupart des patients ressentent une légèreté immédiate dès la première séance. Pour des effets plus durables sur la rétention d'eau ou la cellulite, une cure de 3 à 5 séances est généralement recommandée.",
  },
  {
    q: "Le drainage Renata França est-il efficace contre la cellulite ?",
    a: "Il permet une élimination de la cellulite aqueuse, qui est due à un excès d'eau, puisque le drainage désengorge l'ensemble du corps.",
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
  { titre: "Confort circulatoire", lignes: [["Jambes légères", "Aide à réduire la sensation de lourdeur, les gonflements et la rétention d'eau dans les membres inférieurs. Effet souvent ressenti dès la première séance."], ["Rétention d'eau", "En stimulant la circulation lymphatique, le drainage favorise l'élimination de l'excès de liquides."], ["Varices & inconfort veineux", "Complément possible du suivi médical : améliore la sensation de lourdeur et de chaleur liée à l'insuffisance veineuse légère."]] },
  { titre: "Corps & silhouette", lignes: [["Cellulite & peau d'orange", "La stimulation lymphatique peut améliorer l'aspect de la peau d'orange, en favorisant l'élimination de certaines toxines stockées dans les tissus adipeux."], ["Ventre gonflé & ballonnements", "Le travail de la région abdominale lors du drainage Renata França permet d'accélérer le système lymphatique de 3 jours à une semaine, ce qui favorise une meilleure circulation de certains nutriments et soulage ainsi les ballonnements."], ["Silhouette affinée", "La diminution de l'excès de liquide et la tonification du tissu contribuent à une silhouette visuellement affinée, notamment au niveau des jambes et du ventre."]] },
  { titre: "Bien-être & vitalité", lignes: [["Relaxation & anti-stress", "La technique rythmée et profonde induit une réponse parasympathique : détente, lâcher-prise, amélioration de la qualité du sommeil."], ["Immunité & détoxification", "Le système lymphatique étant directement lié à l'immunité, son activation peut contribuer à soutenir les défenses naturelles de l'organisme."], ["Récupération sportive", "Après un effort intense, le drainage aide à l'élimination des déchets métaboliques et à la réduction des courbatures et gonflements post-effort."]] },
  { titre: "Moments de vie particuliers", lignes: [["Grossesse & post-partum", "Sauf pendant le 1er trimestre, peut aider à soulager les jambes lourdes, réduire les œdèmes de grossesse et apporter un effet relaxant bénéfique."], ["PMA & fertilité", "Accompagnement du bien-être global et gestion du stress en période de PMA, pour un soutien au confort."], ["Récupération post-opératoire", "Dans certains contextes (cicatrice, chirurgie esthétique, post-liposuccion), sur avis médical, peut accompagner la résorption des œdèmes."]] },
];

const SEANCES = [
  ["1 séance", "Sensation de légèreté immédiate, détox légère, bien-être ponctuel"],
  ["3 séances", "Amélioration notable de la rétention d'eau et des jambes lourdes"],
  ["5 séances (cure)", "Effets plus durables sur la cellulite, silhouette affinée"],
  ["Mensuel", "Entretien du confort, immunité, bien-être régulier"],
];

const RAISONS = [
  ["Ostéopathe D.O.", "La connaissance approfondie de l'anatomie et du système vasculaire permet d'adapter les pressions à votre physiologie — bien au-delà d'un institut classique."],
  ["Certifiée Renata França", "Technique structurée et précise, avec des résultats reconnus et reproductibles."],
  ["2 cabinets accessibles", "Paris 15 (75015) et Sèvres (92310), proches transports, RDV rapide sur Doctolib."],
  [`${GLOBAL_REVIEW_COUNT} avis ${ratingFr(GLOBAL_REVIEW_RATING)}/5`, "Patients réguliers et fidèles, résultats visibles et durables."],
];

const LIRE = [
  ["Tout sur le drainage", "La méthode, le déroulement, avant/après.", "/drainage"],
  ["Tarifs des séances", "Tarif séance et cure drainage Renata França.", "/tarifs"],
  ["Ostéopathie du Sport", "Récupération, prévention blessures sportifs.", "/osteopathie/sport"],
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
        alt="Séance de drainage Renata França – bienfaits jambes légères par Hilary Farid"
        cadre="h-[270px] object-[50%_40%]"
        sur="Drainage Renata França · Guide complet"
        titre="Bienfaits du Drainage Renata França"
        intro="Jambes légères, cellulite, rétention d'eau, récupération, immunité… Découvrez tous les bienfaits du drainage Renata França pratiqué par Hilary Farid, ostéopathe D.O. à Paris 15 et Sèvres."
        pied="Séances à Paris 15 (75015) et Sèvres (92310)"
      >
        <RatingLine point prix={`dès ${euros(P15.drainage, "fr")}`} />
        <BookButton>Réserver ma séance</BookButton>
        <TextLink href="/drainage">Tout sur le drainage Renata</TextLink>
      </Hero>

      <Section ton="sable" titre="Les bienfaits les plus recherchés" sous={<P>{"Les effets varient selon chaque personne. L'objectif est de favoriser le confort, la légèreté et le bien-être global."}</P>}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
          {BIENFAITS.map(({ titre, lignes }) => (
            <div key={titre}>
              <h3 className="mb-3 !font-titres !text-[25px] !font-normal lg:!text-[30px]">{titre}</h3>
              <Paires lignes={lignes} filet="sable" empile />
            </div>
          ))}
        </div>
        <Petit>Le drainage Renata França est une pratique de bien-être. Les effets ressentis varient selon les personnes et les situations. Ce contenu ne remplace pas un avis médical. Il est différent du drainage lymphatique médical prescrit et remboursé par la Sécurité sociale.</Petit>
      </Section>

      <Section split titre="À partir de combien de séances ?" sous={<P>Les résultats dépendent de votre objectif et de votre sensibilité. Voici les recommandations générales :</P>}>
        <Paires lignes={SEANCES} filet="sable" />
        <BookButton>Réserver ma séance</BookButton>
      </Section>

      <Section ton="sable" split titre="Pourquoi choisir Hilary Farid ?">
        <InfoRows lignes={RAISONS} />
      </Section>

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="À explorer aussi">
        <LinkRows colonnes liens={LIRE} />
      </Section>

      <Cta titre="Prêt(e) à retrouver légèreté et bien-être ?" texte="Séances de drainage Renata França à Paris 15 (75015) et Sèvres (92310)." bouton="Prendre RDV Doctolib" liens={[["Voir les tarifs", "/tarifs"]]} />
    </>
  );
}
