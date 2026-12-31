import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Cta, Hero, Hours, InfoRows, JsonLd, P, Petit, Photos, PriceList, RatingLine,
  Reviews, Section, Steps, TextLink, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema, OPEN_DAYS_SEVRES_FR } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  alternates: hreflangFor("/sevres"),
};

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Quels types de patients sont accueillis au cabinet de Sèvres ?",
    a: "Le cabinet accueille les adultes, les nourrissons, les femmes enceintes, les sportifs et les seniors pour des douleurs musculo-squelettiques, des troubles fonctionnels ou un suivi de prévention.",
  },
  {
    q: "Comment accéder au cabinet en transports en commun ?",
    a: "Le cabinet se trouve au 104 Grande Rue, 92310 Sèvres, à 1 min à pied de l'arrêt « Square de la Forge » (bus 426) et à 3 min de l'arrêt « Place Gabriel Péri » (bus 171). Les gares de Sèvres Rive Gauche (Transilien N) et de Sèvres – Ville-d'Avray (Transilien L et U) sont à environ 12 et 14 min à pied. Depuis le métro Pont de Sèvres (ligne 9) ou le tramway T2 (Musée de Sèvres), comptez environ 7 min de trajet en bus 426 ou 171.",
  },
  {
    q: "Puis-je venir avec une poussette ou mon nourrisson ?",
    a: "Oui, le cabinet est parfaitement adapté à l'accueil des nourrissons et des parents avec poussette.",
  },
  {
    q: "Combien coûte une consultation à Sèvres ?",
    a: `La consultation adulte est à ${euros(P15.adult)}, nourrisson et enfant jusqu'à 12 ans à ${euros(P15.child)}, dimanche et jours fériés à ${euros(P15.sunday)}, et l'offre post-accouchement maman + bébé à ${euros(P15.postnatal)}. Une facture est remise pour votre mutuelle.`,
  },
  {
    q: "Comment prendre rendez-vous au cabinet d'ostéopathie de Sèvres ?",
    a: `Les rendez-vous se prennent via Doctolib ou par téléphone. Le cabinet de Sèvres est ouvert le ${OPEN_DAYS_SEVRES_FR}.`,
  },
  {
    q: "Proposez-vous le drainage Renata França à Sèvres ?",
    a: `Oui, à ${euros(SEV.drainage)} la séance corps entier. Le drainage Renata França est une technique manuelle spécifique, différente du drainage lymphatique médical remboursé par la Sécurité sociale.`,
  },
];

const SOINS = [
  ["Bébés et jeunes enfants", "Bébé tourne toujours la tête du même côté, tète difficilement ou semble tendu ? Les gestes sont très doux et vous restez à ses côtés. Pensez à apporter son carnet de santé.", [["Ostéopathe pour bébé", "/osteopathie/nourrisson"], ["Tête plate", "/osteopathie/plagiocephalie"], ["Freins restrictifs", "/osteopathie/freins-restrictifs"]]],
  ["Grossesse et après l'accouchement", "Dos, bassin, respiration : la consultation s'adapte au stade de votre grossesse et aux semaines qui suivent la naissance. Une offre maman + bébé permet de venir à deux.", [["Ostéopathie et grossesse", "/osteopathie/femme-enceinte"]]],
  ["Adultes et seniors", "Mal de dos, nuque raide, sciatique, tensions après une longue journée assise : le bilan sert à comprendre d'où vient la gêne avant de choisir les techniques.", [["Tous les motifs de consultation", "/osteopathie"]]],
  ["Sportifs", "Course à pied, vélo, natation ou sport en salle : un accompagnement avant une échéance, pendant une reprise ou quand une gêne revient à l'effort.", [["Ostéopathie du sport", "/osteopathie/sport"]]],
  ["Drainage Renata França", `La méthode brésilienne, pratiquée sur l'ensemble du corps, pour une sensation de légèreté. La séance est à ${euros(SEV.drainage)} au cabinet de la Grande Rue. C'est une pratique de bien-être, distincte de l'ostéopathie.`, [["Drainage Renata França à Sèvres", "/drainage/sevres"]]],
];

const ETAPES = [
  ["Votre demande", "On commence par parler de ce qui vous amène, de vos antécédents et de vos habitudes. Vos comptes rendus d'examens récents sont utiles si vous en avez."],
  ["L'examen", "Observation, tests de mobilité et palpation permettent de situer les tensions et de vérifier que l'ostéopathie est adaptée à votre situation."],
  ["Les soins", "Les techniques sont choisies avec vous, selon votre âge et votre confort. Dites-le à tout moment si un geste vous gêne."],
  ["La suite", "Vous repartez avec des conseils à appliquer chez vous. Un autre rendez-vous n'est proposé que s'il est utile."],
];

const TARIFS = [
  { label: "Consultation adulte", prix: SEV.adult },
  { label: "Nourrisson et enfant (jusqu'à 12 ans)", prix: SEV.child },
  { label: "Offre post-accouchement maman + bébé", prix: SEV.postnatal },
  { label: "Dimanche et jours fériés", prix: SEV.sunday },
  { label: "Drainage Renata França, corps entier", prix: SEV.drainage },
  { label: "Cure de 5 drainages Renata França", prix: SEV.drainageCourse },
];

const SCHEMAS = [
  clinicSchema("sevres", {
    withRating: true,
    extra: {
      description:
        "Cabinet d'ostéopathie d'Hilary Farid à Sèvres. Consultations pour adultes, nourrissons, femmes enceintes, sportifs et seniors.",
    },
  }),
  faqPage(FAQ),
];

export default function SevresPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/cabinet-sevres/hilary-sevres.webp"
        alt="Cabinet d'ostéopathie à Sèvres – Hilary Farid, 104 Grande Rue"
        cadre="h-[330px] object-[55%_30%]"
        titre="Ostéopathe à Sèvres (92310) – 104 Grande Rue"
        intro="Un espace moderne, calme et lumineux pensé pour votre bien-être."
      >
        <RatingLine rating={CLINICS.sevres.rating} />
        <BookButton>Prendre RDV sur Doctolib</BookButton>
      </Hero>

      <Section id="specialites" ton="bleu" titre="Pour qui et pour quoi consulter à Sèvres ?" sous={<P>Au milieu de la Grande Rue, le cabinet reçoit les habitants de Sèvres et des villes voisines, comme Meudon, Chaville ou Boulogne-Billancourt.</P>}>
        <InfoRows lignes={SOINS} filet="bleu" colonnes />
      </Section>

      <Section id="cabinet" titre="Un cadre apaisant pour des soins de qualité" sous={<P>{"Le cabinet d'ostéopathie de Sèvres a été conçu pour offrir un lieu lumineux, chaleureux et propice au relâchement. Chaque détail a été pensé pour vous accueillir dans les meilleures conditions."}</P>}>
        <Photos
          photos={[
            ["/cabinet-sevres/cabinet-sevres-1.webp", "Salle de consultation du cabinet d'ostéopathie à Sèvres – Hilary Farid"],
            ["/cabinet-sevres/cabinet-sevres-2.webp", "Table de soin ostéopathie au cabinet de Sèvres – Hilary Farid"],
            ["/cabinet-sevres/cabinet-sevres-3.webp", "Salle d'attente du cabinet d'ostéopathie Sèvres – 104 Grande Rue"],
          ]}
        />
      </Section>

      <Section id="osteopathe" colle split titre="Votre ostéopathe – Hilary Farid">
        <P>{"Ostéopathe DO diplômée, je vous accueille au cabinet de Sèvres dans une approche globale, douce et personnalisée. Mon objectif est de comprendre l'origine de vos douleurs pour agir de manière durable, tout en respectant votre histoire et votre corps."}</P>
        <P>{"Formée aux techniques structurelles, viscérales, crâniennes et tissulaires, j'accompagne également les femmes enceintes, les nourrissons ainsi que les sportifs dans leur récupération physique."}</P>
      </Section>

      <Section id="consultation" ton="sable" titre="Le déroulé de votre consultation à Sèvres">
        <Steps etapes={ETAPES} />
        <Petit>{"L'ostéopathie ne remplace pas un avis médical. En cas de fièvre, de symptôme inhabituel ou de douleur intense, consultez d'abord votre médecin."}</Petit>
      </Section>

      <Reviews id="avis" cabinet="sevres" />

      <Section id="tarifs" ton="bleu" split titre="Tarifs du cabinet de Sèvres">
        <PriceList lignes={TARIFS} />
        <Petit>{"Une facture est remise après chaque consultation d'ostéopathie : selon votre contrat, votre mutuelle peut en prendre une partie en charge. Le drainage Renata França n'est pas remboursé."}</Petit>
        <BookButton>Prendre RDV sur Doctolib</BookButton>
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

      <Section id="pourquoi" split titre="Pourquoi consulter à Sèvres ?">
        <CheckList items={[
          "Cabinet lumineux, moderne et apaisant",
          "Soins adaptés aux adultes, nourrissons & femmes enceintes",
          "Situé en plein cœur de la Grande Rue de Sèvres",
          "Matériel professionnel et salle de soin premium",
          "Accueil chaleureux, écoute et accompagnement personnalisé",
        ]} />
      </Section>

      <Section id="acces" ton="sable" split titre="Adresse, accès et horaires">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col gap-3">
            <TextLink href={CLINICS.sevres.mapsUrl}>104 Grande Rue, 92310 Sèvres</TextLink>
            <P>À 1 min à pied du bus 426 (Square de la Forge) et à 3 min du bus 171 (Place Gabriel Péri).</P>
          </div>
          <div className="flex flex-col gap-3">
            <h3>Horaires du cabinet</h3>
            <Hours cabinet="sevres" />
          </div>
        </div>
      </Section>

      <Section id="faq" etroit titre="Questions fréquentes – Ostéopathe Sèvres">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Prendre rendez-vous à Sèvres" texte={`Consultations le ${OPEN_DAYS_SEVRES_FR}.`} bouton="Prendre RDV sur Doctolib" />
    </>
  );
}
