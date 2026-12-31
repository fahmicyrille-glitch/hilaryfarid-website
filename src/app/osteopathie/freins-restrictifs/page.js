import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, RatingLine, Reviews,
  Section, TextLink, choixAvis, euros,
  MentionOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Mon bébé a un frein de langue — dois-je d'abord voir un chirurgien ou un ostéopathe ?",
    a: "Les deux approches sont complémentaires. L'idéal est de consulter l'ostéopathe dès que possible pour travailler sur les tensions, puis de planifier l'évaluation chirurgicale. Les deux peuvent se mener en parallèle.",
  },
  {
    q: "Combien de séances faut-il pour les freins restrictifs ?",
    a: "En général, 2 à 4 séances : une ou deux avant la frénectomie pour préparer les tissus, une ou deux après pour accompagner la récupération. Le protocole est adapté selon la sévérité et la progression.",
  },
  {
    q: "L'ostéopathie peut-elle remplacer la frénectomie ?",
    a: "Non. L'ostéopathie ne raccourcit pas un frein. Elle optimise la mécanique corporelle autour du frein et améliore la récupération après sa section. Le geste chirurgical ou laser reste nécessaire si le frein est fonctionnellement restrictif.",
  },
  {
    q: "Mon bébé a 3 mois — est-il trop tard pour agir ?",
    a: "Non. L'ostéopathie et la frénectomie restent efficaces jusqu'à 6-12 mois et au-delà. Les priorités évoluent (allaitement, introduction solides, phonation) mais la prise en charge reste pertinente.",
  },
  {
    q: "Peut-on s'en occuper si j'allaite au biberon ?",
    a: "Oui. Les difficultés liées aux freins restrictifs touchent aussi l'alimentation au biberon (fatigue, prise d'air, reflux). La prise en charge est identique.",
  },
];

const SIGNES = [
  ["Difficultés à l'allaitement", "Bébé ne maintient pas la prise, glisse du sein, doit recommencer. La tétée dure longtemps et bébé semble épuisé sans être rassasié."],
  ["Clics pendant la tétée", "Bruits de succion anormaux (clics, smacks) signalant une mauvaise étanchéité buccale et une ingestion d'air excessive."],
  ["Gaz et ballonnements", "L'air ingéré par mauvais joint labial distend l'intestin et provoque coliques, gaz et inconfort digestif."],
  ["Tétées épuisantes", "Bébé se fatigue avant d'être rassasié, s'endort au sein mais réclame à nouveau très rapidement. Prise de poids insuffisante possible."],
  ["Douleurs maternelles", "Crevasses, douleurs lors de la mise au sein persistant au-delà des premiers jours. Signe d'une mauvaise mécanique de succion."],
  ["Reflux associé", "La succion inefficace crée une pression négative qui favorise les remontées gastriques. Un frein restrictif peut aggraver un RGO existant."],
];

const SPECIALITES = [
  ["Plagiocéphalie", "Tête plate positionnelle : traitement ostéopathique doux et précoce.", "/osteopathie/plagiocephalie"],
  ["Ostéopathie Nourrisson", "Coliques, reflux, torticolis, troubles de la succion. Formation Centre YGY.", "/osteopathie/nourrisson"],
  ["Grossesse & Post-partum", "Accompagnement périnatal, sciatique, préparation à l'accouchement.", "/osteopathie/femme-enceinte"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
      { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Nourrisson", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson" },
      { "@type": "ListItem", position: 4, name: "Freins restrictifs", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/freins-restrictifs" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/freins-restrictifs",
    name: "Freins Restrictifs du Nourrisson — Ostéopathie",
    description: "Frein de langue, frein de lèvre : accompagnement ostéopathique avant et après frénectomie à Paris 15 et Sèvres.",
    about: { "@type": "MedicalCondition", name: "Ankyloglossie (frein restrictif)" },
  },
  faqPage(FAQ),
];

export default function FreinsRestrictifsPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Nourrisson", "/osteopathie/nourrisson"], ["Freins restrictifs"]]} />}
        photo="/osteopathie/nour.webp"
        alt="Ostéopathie nourrisson freins restrictifs – Hilary Farid"
        cadre="h-[290px] object-[50%_40%]"
        sur="Ostéopathie pédiatrique · Formation Centre YGY"
        titre="Freins restrictifs chez le nourrisson"
        intro="Frein de langue, frein de lèvre, frein de joue — ces freins muqueux trop courts peuvent perturber l'allaitement, la succion et le confort de votre bébé. Hilary Farid vous accompagne avant et après la frénectomie pour optimiser la récupération."
        pied="Cabinets à Paris 15 (75015) et Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.child, "fr")} />
        <BookButton>Prendre RDV pour mon bébé</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
      </Hero>

      <Section ton="bleu" titre="Signes qui doivent alerter" sous={<P>Les freins restrictifs peuvent se manifester de nombreuses façons. Ces signes, isolés ou combinés, méritent une évaluation.</P>}>
        <InfoRows lignes={SIGNES} filet="bleu" colonnes />
      </Section>

      <Section titre="Le rôle de l'ostéopathie" sous={<P>{"L'ostéopathie ne traite pas le frein lui-même — c'est le rôle du chirurgien. Elle prépare et accompagne votre bébé pour des résultats optimaux."}</P>}>
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="flex flex-col gap-3">
            <h3>Avant la frénectomie</h3>
            <CheckList items={[
              "Libération des tensions cervicales et crâniennes liées à la naissance",
              "Amélioration de la mobilité de l'os hyoïde et de la base du crâne",
              "Réduction des compensations posturales (torticolis, rotation préférentielle)",
              "Préparation à une rééducation plus rapide après le geste",
            ]} />
          </div>
          <div className="flex flex-col gap-3">
            <h3>Après la frénectomie</h3>
            <CheckList items={[
              "Accompagnement de la cicatrisation pour éviter les rétractations",
              "Libération des tensions musculaires et fasciales de la région buccale",
              "Aide à l'intégration neurologique d'une nouvelle mobilité linguale",
              "Travail en complément des exercices de mobilisation prescrits",
            ]} />
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-sable-filet pt-7">
          <h3>Un accompagnement en réseau</h3>
          <P>La prise en charge optimale des freins restrictifs est pluridisciplinaire : ostéopathe, consultante en lactation (IBCLC), praticien réalisant la frénectomie et parfois orthophoniste. Hilary travaille en lien étroit avec ces professionnels et peut vous orienter si nécessaire.</P>
        </div>
      </Section>

      <Section ton="sable" split titre="Une formation spécialisée">
        <P>{"Hilary Farid a suivi une formation spécialisée au Centre YGY (Catherine Rybus, Paris) — référence nationale pour la prise en charge ostéopathique périnatale et pédiatrique. Cette formation inclut spécifiquement l'évaluation et le traitement des dysfonctions liées aux freins restrictifs, aux troubles de la succion et à la mécanique buccale du nourrisson."}</P>
        <p className="text-[16px] font-semibold leading-[1.6] text-brun">Centre YGY – Catherine Rybus · CFPCO · IDO Paris · SPA Renata França</p>
      </Section>

      <Reviews avis={choixAvis([["Lucie C.", "paris15"]])} />

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Votre bébé a du mal à téter ?" texte="Une évaluation ostéopathique permet de faire le point sur les tensions présentes et d'orienter vers les bons professionnels. Cabinets à Paris 15 (75015) et Sèvres (92310)." bouton="Prendre RDV pour mon bébé" liens={[["Ostéopathie nourrisson", "/osteopathie/nourrisson"]]}>
        <MentionOsteo />
      </Cta>

      <Section titre="À découvrir aussi" sous={<P>Consultez les pages dédiées à chaque spécialité pour des informations détaillées.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>
    </>
  );
}
