import Link from "next/link";
import {
  BookButton, Breadcrumb, CheckList, euros, Hero, InfoRows, JsonLd, LinkRows, Mention,
  P, RatingLine, Reviews, Section, TextLink,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const PRIX = CLINICS.paris15.prices; // tarifs d'ostéopathie identiques à Sèvres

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
    a: "Non. Les priorités évoluent (allaitement, introduction des solides, langage) mais la prise en charge reste pertinente.",
  },
  {
    q: "Peut-on s'en occuper si j'allaite au biberon ?",
    a: "Oui. Les difficultés liées aux freins restrictifs touchent aussi l'alimentation au biberon (fatigue, prise d'air, reflux). La prise en charge est identique.",
  },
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

const SIGNES = [
  ["Difficultés à l'allaitement", "Bébé ne maintient pas la prise, glisse du sein, doit recommencer."],
  ["Clics pendant la tétée", "Des bruits de succion qui signalent une mauvaise étanchéité."],
  ["Gaz et ballonnements", "L'air avalé provoque coliques et inconfort digestif."],
  ["Tétées épuisantes", "Bébé s'endort au sein avant d'être rassasié, puis réclame très vite."],
  ["Douleurs maternelles", "Crevasses ou douleurs qui persistent au-delà des premiers jours."],
  ["Reflux associé", "Une succion inefficace peut favoriser les remontées."],
];

const LIRE = [
  ["Plagiocéphalie", "Tête plate, idéalement avant 4 mois", "/osteopathie/plagiocephalie"],
  ["Ostéopathie nourrisson", "Coliques, reflux, torticolis, succion", "/osteopathie/nourrisson"],
  ["Grossesse & post-partum", "Lombalgies, sciatique, préparation à l'accouchement", "/osteopathie/femme-enceinte"],
];

export default function FreinsRestrictifsPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Nourrisson", "/osteopathie/nourrisson"], ["Freins restrictifs"]]} />}
        photo="/osteopathie/nour.webp"
        alt="Nourrisson allongé sur le ventre"
        cadre="h-[290px] object-[50%_40%]"
        titre="Freins restrictifs chez le nourrisson"
        intro="Frein de langue, de lèvre ou de joue : trop court, il peut perturber l'allaitement et la succion. Hilary Farid vous accompagne avant et après la frénectomie."
        pied="Paris 15 et Sèvres"
      >
        <RatingLine prix={euros(PRIX.child)} />
        <BookButton>Prendre RDV pour mon bébé</BookButton>
      </Hero>

      <Section ton="bleu" titre="Les signes qui doivent alerter">
        <InfoRows lignes={SIGNES} filet="bleu" colonnes />
      </Section>

      <Section split titre="Le rôle de l'ostéopathie" sous={<P>L&apos;ostéopathie ne traite pas le frein lui-même : c&apos;est le rôle du chirurgien. Elle prépare et accompagne votre bébé.</P>}>
        <div className="flex flex-col gap-3">
          <h3>Avant la frénectomie</h3>
          <CheckList items={["Libérer les tensions du cou et du crâne liées à la naissance", "Réduire les compensations (torticolis, tête tournée du même côté)", "Préparer une rééducation plus rapide"]} />
        </div>
        <div className="flex flex-col gap-3">
          <h3>Après la frénectomie</h3>
          <CheckList items={["Accompagner la cicatrisation", "Libérer les tensions de la région buccale", "Compléter les exercices de mobilisation prescrits"]} />
        </div>
      </Section>

      <Section ton="bleu">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2>Un travail en réseau</h2>
            <P>Ostéopathe, consultante en lactation (IBCLC), praticien réalisant la frénectomie et parfois orthophoniste : Hilary travaille en lien étroit avec ces professionnels et peut vous orienter.</P>
          </div>
          <div className="flex flex-col gap-4">
            <h2>Une formation spécialisée</h2>
            <P>Centre YGY (Catherine Rybus, Paris) : évaluation et accompagnement des freins restrictifs, des troubles de la succion et de la mécanique buccale du nourrisson.</P>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <BookButton>Prendre RDV pour mon bébé</BookButton>
          <TextLink href="/tarifs">Voir les tarifs</TextLink>
        </div>
      </Section>

      <Reviews avis={[["Lucie C.", "paris15"]]} />

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="À lire aussi">
        <LinkRows colonnes liens={LIRE} />
      </Section>
      <Mention type="osteo" />
    </>
  );
}
