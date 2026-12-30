import {
  BookButton, CheckList, DeuxPhotos, Hero, Hours, Itineraire, JsonLd, LinkRows, Mention, P, Petit,
  PriceList, RatingLine, Reviews, Section, Steps, TextLink, WRAP, prixOsteo,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS, OPEN_DAYS_SEVRES_FR, clinicSchema } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

export const metadata = {
  alternates: hreflangFor("/sevres"),
};

const CABINET = CLINICS.sevres;
const PRIX = CABINET.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage (toujours identiques)
const FAQ_SEVRES = [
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
    a: `La consultation adulte est à ${PRIX.adult} €, nourrisson et enfant jusqu'à 12 ans à ${PRIX.child} €, dimanche et jours fériés à ${PRIX.sunday} €, et l'offre post-accouchement maman + bébé à ${PRIX.postnatal} €. Une facture est remise pour votre mutuelle.`,
  },
  {
    q: "Comment prendre rendez-vous au cabinet d'ostéopathie de Sèvres ?",
    a: `Les rendez-vous se prennent via Doctolib ou par téléphone. Le cabinet de Sèvres est ouvert le ${OPEN_DAYS_SEVRES_FR}.`,
  },
  {
    q: "Proposez-vous le drainage Renata França à Sèvres ?",
    a: `Oui, à ${PRIX.drainage} € la séance corps entier. Le drainage Renata França est une technique manuelle spécifique, différente du drainage lymphatique médical remboursé par la Sécurité sociale.`,
  },
];

const SEVRES_SCHEMAS = [
  clinicSchema("sevres", {
    withRating: true,
    extra: {
      description:
        "Cabinet d'ostéopathie d'Hilary Farid à Sèvres. Consultations pour adultes, nourrissons, femmes enceintes, sportifs et seniors.",
    },
  }),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_SEVRES.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const SOINS = [
  ["Bébés et jeunes enfants", "Les gestes sont très doux et vous restez à ses côtés. Pensez à apporter son carnet de santé.", "/osteopathie/nourrisson"],
  ["Grossesse et après l'accouchement", "Dos, bassin, respiration : la consultation s'adapte au stade de votre grossesse.", "/osteopathie/femme-enceinte"],
  ["Adultes et seniors", "Mal de dos, nuque raide, sciatique, tensions après une longue journée assise.", "/osteopathie"],
  ["Sportifs", "Avant une échéance, pendant une reprise ou quand une gêne revient à l'effort.", "/osteopathie/sport"],
  ["Drainage Renata França", `Corps entier, ${CABINET.prices.drainage} € la séance.`, "/drainage/sevres"],
  ["Tête plate du nourrisson", "Plagiocéphalie, idéalement avant 4 mois", "/osteopathie/plagiocephalie"],
  ["Freins restrictifs", "Avant et après la frénectomie", "/osteopathie/freins-restrictifs"],
];

const ETAPES = [
  ["Votre demande", "On commence par parler de ce qui vous amène, de vos antécédents et de vos habitudes."],
  ["L'examen", "Observation, tests de mobilité et palpation permettent de situer les tensions."],
  ["Les soins", "Les techniques sont choisies avec vous. Dites-le à tout moment si un geste vous gêne."],
  ["La suite", "Des conseils à appliquer chez vous. Un autre rendez-vous n'est proposé que s'il est utile."],
];

export default function SevresPage() {
  return (
    <>
      <JsonLd data={SEVRES_SCHEMAS} />
      <Hero
        photo="/cabinet-sevres/hilary-sevres.webp"
        alt="Hilary Farid dans son cabinet de Sèvres"
        cadre="h-[330px] object-[55%_30%]"
        titre="Ostéopathe à Sèvres (92310) – 104 Grande Rue"
        intro="Un espace moderne, calme et lumineux pensé pour votre bien-être."
      >
        <RatingLine rating={CABINET.rating} />
        <BookButton />
      </Hero>

      <Section id="specialites" ton="bleu" titre="Pour qui et pour quoi consulter ?" sous={<P>Au milieu de la Grande Rue, le cabinet reçoit les habitants de Sèvres et des villes voisines, comme Meudon, Chaville ou Boulogne-Billancourt.</P>}>
        <LinkRows liens={SOINS} filet="bleu" colonnes />
      </Section>

      <Section id="osteopathe" split titre="Votre ostéopathe">
        <div className="flex flex-col gap-4">
          <P>Ostéopathe D.O. diplômée, je vous accueille au cabinet de Sèvres dans une approche globale, douce et personnalisée.</P>
          <P>Mon objectif est de comprendre l&apos;origine de vos douleurs pour agir de manière durable, tout en respectant votre histoire et votre corps.</P>
          <TextLink href="/a-propos">Mon parcours et mes formations</TextLink>
        </div>
      </Section>

      <Reviews
        id="avis"
        titre="Les avis Google du cabinet"
        rating={CABINET.rating}
        avis={[["Fred G.", "sevres"], ["Laures", "sevres"], ["Karime C.", "sevres"]]}
      />

      <Section id="consultation" titre="Une consultation à Sèvres">
        <Steps etapes={ETAPES} />
        <Mention type="osteo" nu />
      </Section>

      <Section id="tarifs" ton="bleu" split titre="Tarifs à Sèvres">
        <PriceList lignes={prixOsteo({ cabinet: "sevres" })} />
        <BookButton />
        <Petit>Une facture est remise après chaque consultation d&apos;ostéopathie : selon votre contrat, votre mutuelle peut en prendre une partie en charge.</Petit>
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

      <div id="cabinet" className="lg:pt-[88px]">
        <DeuxPhotos
          photos={[
            ["/cabinet-sevres/cabinet-sevres-3.webp", "Table de soin du cabinet de Sèvres"],
            ["/cabinet-sevres/cabinet-sevres-1.webp", "Salle d'attente du cabinet de Sèvres"],
          ]}
        />
      </div>

      <section className={`${WRAP} grid gap-7 pb-11 pt-8 md:grid-cols-2 md:gap-12 lg:gap-16 lg:pb-[88px] lg:pt-14`}>
        <div id="pourquoi" className="flex flex-col gap-[18px]">
          <h2>Un cadre apaisant, Grande Rue</h2>
          <P>Un lieu lumineux, chaleureux et propice au relâchement.</P>
          <CheckList items={["Adapté aux nourrissons et aux parents avec poussette", "En plein cœur de la Grande Rue de Sèvres"]} />
        </div>
        <div id="acces" className="flex flex-col gap-[18px]">
          <p>
            <strong className="text-brun">104 Grande Rue, 92310 Sèvres</strong>
            <span className="block">Bus 426 (Square de la Forge), à 1 min à pied</span>
            <span className="block">Bus 171 (Place Gabriel Péri), à 3 min à pied</span>
          </p>
          <Itineraire cabinet="sevres" />
          <div className="flex flex-col gap-2 border-t border-sable-filet pt-[18px]">
            <h3>Horaires</h3>
            <Hours cabinet="sevres" />
          </div>
        </div>
      </section>

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={FAQ_SEVRES} />
      </Section>

      <Section ton="bleu" titre={<>Prendre <span className="whitespace-nowrap">rendez-vous</span> à Sèvres</>}>
        <div className="flex flex-col gap-[18px]">
          <P>Réservation en ligne sur Doctolib, 24h/24.</P>
          <BookButton />
        </div>
      </Section>
    </>
  );
}
