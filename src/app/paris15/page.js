import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, EnBref, Hero, Hours, InfoRows, JsonLd, P, Petit, Photos, PriceList,
  RatingLine, Reviews, Section, Steps, TextLink, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema, OPEN_DAYS_PARIS15_FR } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  alternates: hreflangFor("/paris15"),
};

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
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
    a: `La consultation adulte est à ${euros(P15.adult)}, nourrisson et enfant jusqu'à 12 ans à ${euros(P15.child)}, dimanche et jours fériés à ${euros(P15.sunday)}, et l'offre post-accouchement maman + bébé à ${euros(P15.postnatal)}. Une facture est remise après chaque séance : de nombreuses mutuelles prennent en charge une partie des séances d'ostéopathie, selon votre contrat.`,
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
    a: `Oui. Hilary Farid propose le drainage Renata França au cabinet de Paris 15 (${euros(P15.drainage)} la séance corps entier) et à Sèvres. C'est une approche de bien-être, différente du drainage lymphatique médical prescrit et remboursé.`,
  },
];

const SOINS = [
  ["Nourrissons et bébés", "Des gestes très doux, souvent pendant que bébé dort, pour les motifs fréquents des premiers mois : inconfort digestif, pleurs, tête qui tourne toujours du même côté, difficultés de succion. Les parents restent présents tout au long de la séance.", [["En savoir plus", "/osteopathie/nourrisson"]]],
  ["Grossesse et post-partum", "Un accompagnement adapté à chaque trimestre pour le confort du dos, du bassin et de la respiration, puis après l'accouchement pour aider le corps à retrouver ses repères. L'offre maman + bébé permet de consulter ensemble.", [["En savoir plus", "/osteopathie/femme-enceinte"]]],
  ["Adultes : dos, nuque, sciatique", "Tensions dans le dos ou la nuque, gêne le long de la jambe, raideurs liées au travail sur écran, maux de tête de tension : la séance cherche l'origine mécanique de l'inconfort pour redonner de la mobilité.", [["En savoir plus", "/osteopathie"]]],
  ["Sportifs", "Préparation d'une compétition, récupération après l'effort, gêne articulaire ou musculaire qui revient : un suivi adapté à votre pratique, du coureur du Champ-de-Mars au pratiquant de sports de raquette.", [["En savoir plus", "/osteopathie/sport"]]],
];

const MOTIFS = [
  "Mal de dos, lombalgie, sciatique",
  "Torticolis, nuque et épaules raides",
  "Douleurs de hanche, de genou ou de cheville",
  "Mâchoire et maux de tête de tension",
  "Bébé : inconfort digestif, succion, tête tournée toujours du même côté",
  "Grossesse et après l'accouchement : dos et bassin",
];

const ETAPES = [
  ["Échange", "Nous parlons de votre motif de consultation, de vos antécédents, de votre activité et de votre quotidien, pour comprendre ce qui vous amène."],
  ["Bilan", "Tests de mobilité, observation de la posture et palpation douce permettent de repérer les zones de tension et leurs liens entre elles."],
  ["Séance", "Techniques manuelles douces (tissulaires, crâniennes, viscérales ou articulaires), choisies selon votre âge, votre confort et votre ressenti."],
  ["Conseils", "Vous repartez avec des conseils simples pour le quotidien (posture, mouvements, portage pour les bébés) et, si besoin, une proposition de suivi."],
];

const TARIFS = [
  { label: "Consultation adulte", prix: P15.adult },
  { label: "Nourrisson et enfant (jusqu'à 12 ans)", prix: P15.child },
  { label: "Offre post-accouchement maman + bébé", prix: P15.postnatal },
  { label: "Dimanche et jours fériés", prix: P15.sunday },
  { label: "Drainage Renata França, corps entier (Paris 15)", prix: P15.drainage },
];

const SCHEMAS = [
  clinicSchema("paris15", {
    withRating: true,
    extra: {
      description:
        "Cabinet d'ostéopathie d'Hilary Farid à Paris 15. Consultations pour adultes, nourrissons, femmes enceintes et sportifs.",
    },
  }),
  faqPage(FAQ),
];

export default function Paris15Page() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, ostéopathe D.O. au cabinet de Paris 15"
        cadre="h-[360px] object-[40%_0%]"
        titre="Ostéopathe Paris 15 – Cabinet rue Letellier"
        intro="Nourrissons, grossesse, adultes et sportifs, à 3 minutes des métros Commerce et La Motte-Picquet."
      >
        <RatingLine rating={CLINICS.paris15.rating} />
        <BookButton>Prendre RDV Doctolib</BookButton>
      </Hero>

      <Section id="specialites" ton="bleu" titre="Ostéopathe à Paris 15 : bébés, grossesse, adultes et sportifs">
        <InfoRows lignes={SOINS} filet="bleu" colonnes />
        <div className="flex flex-col gap-5 pt-2">
          <h3 className="!text-[20px] lg:!text-[22px]">Motifs de consultation fréquents</h3>
          <CheckList items={MOTIFS} colonnes />
        </div>
        <BookButton>Prendre RDV Doctolib</BookButton>
      </Section>

      <Section id="osteopathe" split titre="Votre ostéopathe – Hilary Farid">
        <P>{"Ostéopathe DO diplômée, j'accompagne les patients du 15e arrondissement dans une approche personnalisée, bienveillante et attentive à l'origine des inconforts."}</P>
        <P>Les consultations concernent les adultes, nourrissons, femmes enceintes, enfants et sportifs, avec des techniques adaptées à chaque âge et chaque morphologie.</P>
      </Section>

      <Section id="consultation" ton="sable" titre="Comment se passe une consultation à Paris 15 ?" sous={<P>{"Une consultation comprend un échange, un bilan puis le traitement manuel adapté. Pour une première consultation, prévoyez une tenue confortable et, si vous en avez, vos comptes rendus d'examens récents (radio, IRM) ou le carnet de santé de votre enfant."}</P>}>
        <Steps etapes={ETAPES} />
        <Petit>{"L'ostéopathie ne remplace pas un avis médical. En cas de symptôme inhabituel, de fièvre ou de douleur intense, consultez d'abord votre médecin."}</Petit>
      </Section>

      <Section id="cabinet" titre="Un cabinet d'ostéopathie au cœur du 15e arrondissement">
        <div className="flex flex-col gap-5">
          <P>{"Le cabinet d'ostéopathie de Paris 15 vous accueille dans un espace calme, lumineux et apaisant, pensé pour favoriser la détente et permettre un travail ostéopathique précis dans les meilleures conditions."}</P>
          <EnBref>{`En bref : Hilary Farid, ostéopathe D.O., consulte au 28 rue Letellier (Paris 15) pour les adultes, les nourrissons, les femmes enceintes et les sportifs. Consultation à partir de ${euros(P15.child)} (enfant) et ${euros(P15.adult)} (adulte). Rendez-vous en ligne sur Doctolib.`}</EnBref>
        </div>
        <Photos
          photos={[
            ["/cabinet-paris15/cabinet-paris15-1.webp", "Salle de consultation du cabinet Paris 15 – Hilary Farid ostéopathe"],
            ["/cabinet-paris15/cabinet-paris15-2.webp", "Table de soin ostéopathie Paris 15 – cabinet Hilary Farid"],
            ["/cabinet-paris15/cabinet-paris15-3.webp", "Salle d'attente du cabinet d'ostéopathie Paris 15 rue Letellier"],
          ]}
        />
      </Section>

      <Reviews id="avis" cabinet="paris15" />

      <Section id="tarifs" ton="bleu" split titre="Tarifs du cabinet de Paris 15">
        <PriceList lignes={TARIFS} />
        <Petit>{"Une facture est remise après chaque consultation d'ostéopathie : de nombreuses mutuelles en remboursent une partie, selon votre contrat. Le drainage Renata França est une prestation de bien-être, non remboursée."}</Petit>
        <BookButton>Réserver en ligne</BookButton>
        <div className="flex flex-wrap gap-x-7">
          <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
          <TextLink href="/drainage/paris15">Drainage Renata França à Paris 15</TextLink>
        </div>
      </Section>

      <Section id="pourquoi" split titre="Pourquoi consulter à Paris 15 ?">
        <CheckList items={[
          "Cabinet moderne, lumineux et récemment rénové",
          "Adultes, nourrissons, femmes enceintes & sportifs",
          "Situé dans un quartier vivant, accessible et sécurisé",
          "Atmosphère calme favorisant la détente",
          "Prise en charge personnalisée & centrée sur votre histoire",
        ]} />
      </Section>

      <Section id="acces" ton="sable" split titre="Adresse, accès et horaires">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col gap-3">
            <TextLink href={CLINICS.paris15.mapsUrl}>28 Rue Letellier, 75015 Paris</TextLink>
            <CheckList neutre items={[
              "Métro Commerce (ligne 8) : environ 3 minutes à pied",
              "Métro La Motte-Picquet – Grenelle (lignes 6, 8 et 10)",
              "Métro Émile Zola (ligne 10)",
              "Accès facilité pour les poussettes",
            ]} />
          </div>
          <div className="flex flex-col gap-3">
            <h3>Horaires du cabinet</h3>
            <Hours cabinet="paris15" />
          </div>
        </div>
      </Section>

      <Section id="faq" etroit titre="Questions fréquentes – Ostéopathe Paris 15">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Prendre rendez-vous à Paris 15" texte={`Réservation en ligne sur Doctolib, 24h/24. Consultations le ${OPEN_DAYS_PARIS15_FR}.`} bouton="Réserver sur Doctolib" />
    </>
  );
}
