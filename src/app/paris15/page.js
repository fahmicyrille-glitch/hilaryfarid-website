import {
  BookButton, CheckList, DeuxPhotos, EnBref, Hero, Hours, Itineraire, JsonLd, LinkRows, Mention, P, Petit,
  PriceList, RatingLine, Reviews, Section, Steps, TextLink, WRAP, prixOsteo,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS, OPEN_DAYS_PARIS15_FR, clinicSchema } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

export const metadata = {
  alternates: hreflangFor("/paris15"),
};

const CABINET = CLINICS.paris15;

// Une seule source pour la FAQ affichée et le schéma FAQPage (toujours identiques)
const FAQ_PARIS15 = [
  {
    q: "Quels patients sont reçus au cabinet d'ostéopathie de Paris 15 ?",
    a: "Le cabinet reçoit les adultes, les nourrissons et les enfants, les femmes enceintes ou jeunes mamans, et les sportifs. Les techniques sont adaptées à chaque âge, à chaque morphologie et au motif de consultation.",
  },
  {
    q: "Comment se déroule une consultation d'ostéopathie ?",
    a: "Une consultation comprend un échange sur votre motif et vos antécédents, un bilan, puis le traitement manuel adapté, avec des conseils pour votre quotidien.",
  },
  {
    q: "Combien coûte une consultation à Paris 15 ? Est-elle remboursée ?",
    a: "La consultation adulte est à 70 €, nourrisson et enfant jusqu'à 12 ans à 50 €, dimanche et jours fériés à 90 €, et l'offre post-accouchement maman + bébé à 100 €. Une facture est remise après chaque séance : de nombreuses mutuelles prennent en charge une partie des séances d'ostéopathie, selon votre contrat.",
  },
  {
    q: "Comment venir au cabinet de la rue Letellier ?",
    a: "Le cabinet se trouve au 28 rue Letellier, 75015 Paris, à environ 3 minutes à pied des métros Commerce (ligne 8), Émile Zola (ligne 10) et La Motte-Picquet – Grenelle (lignes 6, 8 et 10). L'accueil des parents avec poussette est facilité.",
  },
  {
    q: "Comment prendre rendez-vous à Paris 15 ?",
    a: `Les rendez-vous se prennent en ligne sur Doctolib, 24h/24, ou par téléphone au 06 72 01 45 39. Le cabinet de Paris 15 est ouvert le ${OPEN_DAYS_PARIS15_FR}.`,
  },
  {
    q: "Proposez-vous le drainage Renata França à Paris 15 ?",
    a: "Oui. Hilary Farid propose le drainage Renata França au cabinet de Paris 15 (160 € la séance corps entier) et à Sèvres. C'est une approche de bien-être, différente du drainage lymphatique médical prescrit et remboursé.",
  },
];

const PARIS15_SCHEMAS = [
  clinicSchema("paris15", {
    withRating: true,
    extra: {
      description:
        "Cabinet d'ostéopathie d'Hilary Farid à Paris 15. Consultations pour adultes, nourrissons, femmes enceintes et sportifs.",
    },
  }),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_PARIS15.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const SOINS = [
  ["Nourrissons et bébés", "Des gestes très doux, souvent pendant que bébé dort. Les parents restent présents tout au long de la séance.", "/osteopathie/nourrisson"],
  ["Grossesse et post-partum", "Un accompagnement adapté à chaque trimestre, puis après l'accouchement.", "/osteopathie/femme-enceinte"],
  ["Adultes : dos, nuque, sciatique", "Tensions, raideurs liées au travail sur écran, maux de tête de tension.", "/osteopathie"],
  ["Sportifs", "Préparation d'une compétition, récupération, gêne qui revient.", "/osteopathie/sport"],
  ["Drainage Renata França", `Corps entier, ${CABINET.prices.drainage} € la séance.`, "/drainage/paris15"],
];

const ETAPES = [
  ["Échange", "Votre motif de consultation, vos antécédents, votre activité et votre quotidien."],
  ["Bilan", "Tests de mobilité, observation de la posture et palpation douce."],
  ["Séance", "Techniques manuelles douces, choisies selon votre âge, votre confort et votre ressenti."],
  ["Conseils", "Des conseils simples pour le quotidien et, si besoin, une proposition de suivi."],
];

export default function Paris15Page() {
  return (
    <>
      <JsonLd data={PARIS15_SCHEMAS} />
      <Hero
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid en consultation au cabinet de Paris 15"
        cadre="h-[360px] object-[40%_0%]"
        titre="Ostéopathe Paris 15 – Cabinet rue Letellier"
        intro="Nourrissons, grossesse, adultes et sportifs, à 3 minutes des métros Commerce et La Motte-Picquet."
      >
        <RatingLine rating={CABINET.rating} />
        <BookButton />
      </Hero>

      <Section id="specialites" ton="bleu" titre="Bébés, grossesse, adultes et sportifs">
        <LinkRows liens={SOINS} filet="bleu" colonnes />
      </Section>

      <Section id="osteopathe" split titre="Votre ostéopathe">
        <div className="flex flex-col gap-4">
          <P>Ostéopathe D.O. diplômée, j&apos;accompagne les patients du 15e arrondissement dans une approche personnalisée, bienveillante et attentive à l&apos;origine des inconforts.</P>
          <P>Les techniques sont adaptées à chaque âge et à chaque morphologie.</P>
          <TextLink href="/a-propos">Mon parcours et mes formations</TextLink>
        </div>
      </Section>

      <Reviews
        id="avis"
        titre="Les avis Google du cabinet"
        rating={CABINET.rating}
        avis={[["Léa I.", "paris15"], ["Majda F.", "paris15"], ["Lucie C.", "paris15"]]}
      />

      <Section id="consultation" titre="Une consultation à Paris 15">
        <Steps etapes={ETAPES} />
        <Mention type="osteo" nu />
      </Section>

      <Section id="tarifs" ton="bleu" split titre="Tarifs à Paris 15">
        <PriceList lignes={prixOsteo({ cabinet: "paris15" })} />
        <BookButton />
        <Petit>Une facture est remise après chaque consultation : de nombreuses mutuelles en remboursent une partie, selon votre contrat.</Petit>
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

      <div id="cabinet" className="lg:pt-[88px]">
        <DeuxPhotos
          photos={[
            ["/cabinet-paris15/cabinet-paris15-3.webp", "Table de soin du cabinet de Paris 15"],
            ["/cabinet-paris15/cabinet-paris15-2.webp", "Bureau du cabinet de Paris 15"],
          ]}
        />
      </div>

      <section className={`${WRAP} grid gap-7 pb-11 pt-8 md:grid-cols-2 md:gap-12 lg:gap-16 lg:pb-[88px] lg:pt-14`}>
        <div id="pourquoi" className="flex flex-col gap-[18px]">
          <h2>Un cabinet au cœur du 15e</h2>
          <P>Un espace calme, lumineux et apaisant, récemment rénové.</P>
          <CheckList items={["Accès facilité pour les poussettes", "Quartier vivant, accessible et sécurisé"]} />
        </div>
        <div id="acces" className="flex flex-col gap-[18px]">
          <p>
            <strong className="text-brun">28 rue Letellier, 75015 Paris</strong>
            <span className="block">Commerce (ligne 8), à environ 3 min à pied</span>
            <span className="block">La Motte-Picquet – Grenelle (6, 8 et 10)</span>
            <span className="block">Émile Zola (ligne 10)</span>
          </p>
          <Itineraire cabinet="paris15" />
          <div className="flex flex-col gap-2 border-t border-sable-filet pt-[18px]">
            <h3>Horaires</h3>
            <Hours cabinet="paris15" />
          </div>
        </div>
      </section>

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={FAQ_PARIS15} />
      </Section>

      <EnBref>
        Hilary Farid, ostéopathe D.O., consulte au 28 rue Letellier (Paris 15) pour les adultes, les nourrissons, les femmes enceintes et les sportifs. Consultation à partir de {CABINET.prices.child}&nbsp;€ (enfant) et {CABINET.prices.adult}&nbsp;€ (adulte). Rendez-vous en ligne sur Doctolib.
      </EnBref>

      <Section ton="bleu" titre={<>Prendre <span className="whitespace-nowrap">rendez-vous</span> à Paris 15</>}>
        <div className="flex flex-col gap-[18px]">
          <P>Réservation en ligne sur Doctolib, 24h/24.</P>
          <BookButton />
        </div>
      </Section>
    </>
  );
}
