import { hreflangFor } from "@/config/i18n";
import { CLINICS, clinicSchema } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";
import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CabinetCards, CheckList, EnBref, euros, GiftBlock, Hero,
  InfoRows, JsonLd, Mention, P, Petit, PhotoTexte, Question, RatingLine,
  Reviews, Section, Steps, TextLink,
} from "@/components/ui";

export const metadata = {
  alternates: hreflangFor("/drainage"),
};

const FAQ = [
  {
    q: "En combien de séances peut-on ressentir une différence ?",
    a: "Beaucoup de patients décrivent une sensation de légèreté dès la première séance. La fréquence dépend de l’objectif et du ressenti.",
  },
  {
    q: "Est-ce douloureux ?",
    a: "La technique est dynamique et tonique tout en restant confortable. J’adapte toujours l’intensité à votre sensibilité.",
  },
  {
    q: "Peut-on faire un drainage pendant la grossesse ?",
    a: "Cela peut être envisagé, sauf pendant le 1er trimestre, pour une sensation de jambes plus légères. En cas de doute, un avis médical peut être recommandé.",
  },
  {
    q: "Quelle différence avec un massage classique ?",
    a: "Le drainage Renata França suit une logique de circulation (manœuvres spécifiques) et vise surtout une sensation de légèreté et de confort, au-delà de la simple détente.",
  },
  {
    q: "Que faire après la séance ?",
    a: "Hydratation, marche douce si possible, et écouter vos sensations. Je vous donne des conseils adaptés à votre cas.",
  },
  {
    q: "Le drainage Renata França est-il remboursé (Sécu, mutuelle, kiné) ?",
    a: "Non. Le drainage Renata França est une pratique de bien-être que je réalise en tant qu’ostéopathe D.O. — c’est différent du drainage lymphatique manuel médical, prescrit par un médecin et réalisé par un kinésithérapeute. Le drainage Renata França n’est pas un acte médical remboursable, ni par la Sécu ni par la mutuelle.",
  },
  {
    q: "Massage brésilien, drainage brésilien, méthode Renata França... c'est la même chose ?",
    a: "Oui. « Massage brésilien » et « drainage brésilien » sont des appellations courantes pour désigner la méthode Renata França, du nom de la thérapeute brésilienne qui l'a créée. C'est exactement la technique que je pratique à Sèvres et Paris 15. Seules les personnes ayant suivi la formation originale peuvent utiliser le nom Renata França : cette certification atteste d'une formation à la méthode d'origine, ce que ne garantit pas un massage dit simplement « brésilien ».",
  },
];

// Hors du schéma FAQPage : contre-indications, dépliables sous la FAQ.
const PRECAUTIONS = {
  id: "contraindications",
  q: "Quelles sont les précautions ?",
  a: "Demandez un avis médical avant de réserver en cas de fièvre importante ou infection aiguë, phlébite, suspicion de thrombose ou risque thrombotique, douleur inhabituelle ou inflammation importante, pathologie non stabilisée, ou opération très récente (selon l'avis du chirurgien).",
};

const BIENFAITS = [
  ["Jambes légères", "Aide à diminuer la sensation de lourdeur et la rétention d'eau."],
  ["Ventre dégonflé", "Un ventre plus confortable et moins tendu."],
  ["Peau plus lisse", "Une sensation de peau plus lisse et tonique."],
  ["Détente", "Récupération, sensation de lâcher-prise."],
];

const ETAPES = [
  ["Échange", "On définit ensemble vos attentes : confort, légèreté, rétention d'eau, récupération."],
  ["Drainage", "Manœuvres dynamiques et précises, adaptées à votre sensibilité."],
  ["Conseils", "Des conseils simples pour prolonger la sensation de confort."],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#page",
    url: "https://www.hilaryfarid-osteopathe.fr/drainage",
    name: "Drainage Renata França – Hilary Farid Ostéopathe DO",
    description:
      "Drainage Renata França : bien-être, sensation de légèreté, amélioration possible de la rétention d’eau. Séances à Paris 15 et Sèvres. Technique manuelle différente du drainage lymphatique médical remboursé.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Drainage Renata França", item: "https://www.hilaryfarid-osteopathe.fr/drainage" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service",
    serviceType: "Drainage Renata França (méthode Renata França)",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description:
      "Séance de drainage Renata França réalisée par Hilary Farid, ostéopathe DO. Technique manuelle spécifique, différente du drainage lymphatique médical. Objectifs : sensation de légèreté, détente.",
  },
  clinicSchema("sevres", { withRating: true, extra: { makesOffer: { "@type": "Service", "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service" } } }),
  clinicSchema("paris15", { withRating: true, extra: { makesOffer: { "@type": "Service", "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service" } } }),
  faqPage(FAQ),
];

export default function DrainageLymphatiquePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Drainage Renata França"]]} />}
        photo="/drainage/carousel/drainage-mollet.webp"
        alt="Mains en train de drainer un mollet"
        cadre="h-[260px] object-center"
        titre="Drainage lymphatique Renata França à Sèvres & Paris 15"
        intro="Alliez la méthode Renata França à l'expertise anatomique d'une ostéopathe D.O."
        pied="Séance de 90 minutes, dont 60 minutes de drainage"
      >
        <RatingLine prix={`dès ${euros(CLINICS.paris15.prices.drainage)}`} />
        <BookButton />
      </Hero>

      <Section id="cta" ton="sable" titre="Choisissez votre cabinet">
        <CabinetCards />
        <div className="flex flex-col gap-2">
          <P>{`Cure de 5 séances : ${euros(CLINICS.paris15.prices.drainageCourse)}, valable 12 mois.`}</P>
          <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
        </div>
      </Section>

      <Section id="presentation" split titre="Une méthode manuelle dynamique">
        <P>
          Le drainage Renata França est une technique précise et rythmée, visant à stimuler la circulation
          lymphatique et à favoriser une sensation de légèreté.
        </P>
        <P>Le travail se fait sur l&apos;ensemble du corps : jambes, ventre, bras et dos.</P>
        <h3>Quand la lymphe ralentit</h3>
        <CheckList
          items={[
            "Sensation de jambes lourdes et rétention d'eau",
            "Gonflements, inconfort, fatigue",
            "Ballonnements et digestion plus lente",
            "Peau d'orange plus visible (cellulite)",
          ]}
        />
      </Section>

      <PhotoTexte
        id="bienfaits"
        ton="sable"
        photo="/drainage/carousel/drainage-jambes.webp"
        alt="Drainage des jambes, serviette blanche"
        cadre="h-[240px] object-[40%_40%]"
        titre="Les bienfaits les plus recherchés"
      >
        <InfoRows lignes={BIENFAITS} />
        <div id="avant-apres"><Petit>Les effets varient selon chacun.</Petit></div>
        <TextLink href="/drainage/bienfaits">Guide complet des bienfaits</TextLink>
      </PhotoTexte>

      <Section id="deroulement" titre="Comment se déroule une séance">
        <Steps etapes={ETAPES} />
      </Section>

      <PhotoTexte
        id="pourquoi-moi"
        inverse
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, ostéopathe D.O., dans son cabinet"
        cadre="h-[400px] object-[40%_0]"
        titre="Pourquoi une ostéopathe D.O. ?"
      >
        <P>
          Contrairement à un institut classique, ma connaissance de l&apos;anatomie me permet d&apos;adapter la pression et
          les gestes à votre morphologie.
        </P>
        <h3>Formée à la méthode originale</h3>
        <P>
          Hilary a suivi la formation créée par Renata França. Seules les personnes formées à cette méthode ont le
          droit d&apos;en utiliser le nom.
        </P>
      </PhotoTexte>

      <Reviews avis={[["Raphaël N.", "paris15"], ["Karime C.", "sevres"]]} ville drainage />

      <Section id="pour-qui" split titre="Pour qui ?">
        <CheckList
          items={[
            "Jambes lourdes et rétention d'eau",
            "Grossesse (sauf 1er trimestre) et post-partum",
            "Récupération sportive",
            "Sédentarité et télétravail",
            "Moments de vie : grossesse, ménopause",
          ]}
        />
        <h3>Qui est Renata França ?</h3>
        <P>
          Une thérapeute brésilienne, à l&apos;origine du massage qui porte aujourd&apos;hui son nom dans le monde entier. Sa
          méthode est enseignée dans plusieurs pays via son centre de formation, le SPA Renata França.
        </P>
      </Section>

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={[...FAQ, PRECAUTIONS]} />
        <Question source="page_drainage" />
      </Section>

      <GiftBlock />
      <EnBref>
        Le drainage Renata França, réalisé par Hilary Farid (ostéopathe D.O.) à Sèvres et Paris 15, est une technique
        de drainage manuel brésilienne — différente du drainage lymphatique médical. À partir de 160&nbsp;€ (Paris 15)
        / 180&nbsp;€ (Sèvres) pour le corps entier. Sur rendez-vous, réservation en ligne via Doctolib.
      </EnBref>
      <Mention type="drainage" />
    </>
  );
}
