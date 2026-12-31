import Image from "next/image";
import Faq from "@/components/Faq";
import {
  BookButton, CheckList, Chiffres, Cta, EnBref, Hero, InfoRows, JsonLd, LinkRows, P, Petit, PhotoTexte,
  RatingLine, Reviews, Section, Steps, Surtitre, TextLink, WRAP, choixAvis, euros,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";
import { nb } from "@/lib/typo";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Quand consulter un ostéopathe ?",
    a: "Il est recommandé de consulter en cas de douleurs musculo-squelettiques (dos, cervicales, articulations), de troubles digestifs, de stress, de migraines, pour le suivi de grossesse ou l'inconfort du nourrisson. Une visite annuelle préventive est également excellente pour éviter l'apparition des douleurs.",
  },
  {
    q: "L'ostéopathie est-elle adaptée aux nourrissons ?",
    a: "Absolument. Je suis spécifiquement formée (Centre YGY) pour utiliser des techniques extrêmement douces et non douloureuses. C'est particulièrement efficace pour les torticolis, les reflux, la plagiocéphalie (tête plate), et les problèmes de succion lors de l'allaitement (freins restrictifs).",
  },
  {
    q: "Est-ce que l'ostéopathie aide pendant la grossesse ?",
    a: "Oui, c'est l'un des meilleurs moments pour consulter. L'ostéopathie aide le corps à s'adapter aux changements posturaux, soulage les lombalgies, sciatiques, les tensions du bassin et améliore la fonction respiratoire. Cela aide aussi à préparer mécaniquement l'accouchement.",
  },
  {
    q: "Combien de séances sont nécessaires ?",
    a: "Cela dépend de l'ancienneté du problème. En général, 1 à 2 séances suffisent pour un trouble récent (aigu). Pour des douleurs chroniques, un suivi un peu plus régulier peut être proposé. Dans tous les cas, nous en discutons ensemble dès la première séance.",
  },
];

const PUBLICS = [
  { titre: "Nourrissons", sur: "Expertise YGY", items: [
    "Troubles de la succion & allaitement",
    "Freins restrictifs (pré & post frénectomie)",
    "Coliques, reflux, asymétries",
    "Plagiocéphalie, torticolis",
  ], photo: "/osteopathie/nour.webp", alt: "Ostéopathie nourrisson et pédiatrique" },
  { titre: "Femmes enceintes", sur: "Formation CFPCO", items: [
    "Lombalgies & douleurs du bassin",
    "Gêne respiratoire & mobilité",
    "Préparation du corps à l'accouchement",
    "Récupération en post-partum",
  ], photo: "/osteopathie/FE.webp", alt: "Ostéopathie femme enceinte" },
  { titre: "Enfants & Ados", items: [
    "Suivi de croissance & posture",
    "Accompagnement du jeune sportif",
    "Maux de tête & fatigue liée à la scolarité",
  ], photo: "/osteopathie/enfant.webp", alt: "Ostéopathie enfant" },
  { titre: "Adultes & Seniors", items: [
    "Maux de dos, nuque, épaules",
    "Troubles digestifs & stress",
    "Posture & fatigue chronique",
    "Bilan préventif annuel",
  ], photo: "/osteopathie/woman.webp", alt: "Ostéopathie adulte" },
];

const MOTIFS = [
  { titre: "Dos, nuque & articulations", texte: "Torticolis, douleurs d'épaule, de coude ou de poignet, lombalgies, douleurs de hanche, genou et cheville.", photo: "/osteopathie/urgence.webp", alt: "Douleurs musculo-squelettiques" },
  { titre: "Mâchoire & migraines", texte: "Bruxisme, serrement de dents, migraines ophtalmiques, maux de tête chroniques, gêne à la mastication.", photo: "/osteopathie/machoir.webp", alt: "Douleurs de mâchoire ATM" },
  { titre: "Sport & performance", texte: "Récupération après l'effort, prévention des blessures, suivi post-traumatique (tendinites, entorses).", photo: "/osteopathie/sport.webp", alt: "Ostéopathie du sport" },
];

const ETAPES = [
  ["Anamnèse complète", "Discussion détaillée sur vos douleurs, vos antécédents médicaux, votre mode de vie et vos objectifs pour cette séance.", "Écoute"],
  ["Observations & tests", "Tests de mobilité actifs et passifs, palpation douce et analyse posturale pour comprendre l'origine de vos blocages.", "Bilan"],
  ["Soins personnalisés", "Techniques douces (tissulaires, crâniennes, viscérales ou articulaires), spécifiquement adaptées à votre âge et votre confort.", "Traitement"],
];

const RAISONS = [
  ["Une approche douce et sécurisante", "Diplômée de l'Institut Dauphine d'Ostéopathie (IDO Paris), je suis formée aux techniques structurelles, viscérales, crâniennes et tissulaires. J'adapte chaque geste à votre confort."],
  ["Ultra-spécialisée Périnatalité", "Formations expertes en continu : Centre YGY (Catherine Rybus) pour les nourrissons, les troubles de la succion et les freins restrictifs. CFPCO pour l'accompagnement spécifique de la femme enceinte."],
  ["Un suivi clair & personnalisé", "Le but n'est pas seulement de faire \"craquer\". Vous repartez avec une explication claire de votre schéma corporel, des conseils ciblés et un vrai plan d'accompagnement."],
  ["Deux cabinets accessibles", "Des cabinets récents et chaleureux à Sèvres et Paris 15, très bien desservis par les transports. L'accès avec une poussette y est grandement facilité."],
];

const SPECIALITES = [
  ["Ostéopathie Nourrisson", "Coliques, reflux, torticolis, troubles de la succion. Formation Centre YGY.", "/osteopathie/nourrisson", "En savoir plus"],
  ["Freins restrictifs", "Frein de langue, frein de lèvre : accompagnement avant et après frénectomie.", "/osteopathie/freins-restrictifs", "En savoir plus"],
  ["Plagiocéphalie", "Tête plate positionnelle : traitement ostéopathique doux et précoce avant 4 mois.", "/osteopathie/plagiocephalie", "En savoir plus"],
  ["Grossesse & Post-partum", "Lombalgies, sciatique, préparation à l'accouchement, récupération post-partum.", "/osteopathie/femme-enceinte", "En savoir plus"],
  ["Ostéopathie du Sport", "Prévention, récupération, tendinites, entorses. Pour amateurs et compétiteurs.", "/osteopathie/sport", "En savoir plus"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie#page",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie",
    name: "Ostéopathie – Hilary Farid Ostéopathe DO",
    description:
      "Ostéopathie douce et globale pour adultes, nourrissons, femmes enceintes, enfants et sportifs. Spécialisée en périnatalité et troubles de la succion.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie#service",
    serviceType: "Ostéopathie",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    description:
      "Consultations d'ostéopathie pour adultes, bébés, femmes enceintes, sportifs et seniors. Approche douce et personnalisée.",
    areaServed: ["Sèvres", "Paris 15"],
    audience: ["Adult", "Infant", "PregnantWomen", "Athlete", "Child"],
  },
  faqPage(FAQ, { "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie#faq" }),
];

export default function OsteopathiePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/osteopathie/man.webp"
        alt="Douleurs cervicales soulagées par l'ostéopathie"
        cadre="h-[290px] object-[50%_40%]"
        sur="Ostéopathie douce & globale"
        titre="Soulager vos douleurs, retrouver mobilité & confort."
        intro="L'ostéopathie est une approche manuelle douce visant à améliorer la mobilité, diminuer la douleur et rééquilibrer le corps dans sa globalité. Adaptée à tous les âges : nourrissons, enfants, adolescents, adultes, femmes enceintes et sportifs."
      >
        <RatingLine />
        <BookButton>Prendre RDV Doctolib</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
      </Hero>

      <section className="bg-bleu py-9 lg:py-14">
        <div className={`${WRAP} flex flex-col gap-6 lg:gap-8`}>
          <Chiffres
            items={[
              [euros(P15.adult, "fr"), "Adulte"],
              [euros(P15.child, "fr"), "Nourrisson / Enfant"],
              [euros(P15.postnatal, "fr"), "Maman + Bébé"],
              [euros(P15.sunday, "fr"), "Dimanche / Férié"],
            ]}
          />
          <Petit>Remboursement possible par la mutuelle · Sèvres & Paris 15</Petit>
        </div>
      </section>

      <Section id="a-qui-sadresse" titre="À qui s'adresse l'ostéopathie ?" sous={<P>{"L'ostéopathie s'adapte à chaque âge et au vécu de chacun. Chaque technique est choisie selon votre confort, vos antécédents et vos besoins spécifiques."}</P>}>
        <EnBref>{`En bref : Hilary Farid, ostéopathe D.O., reçoit à Sèvres (92) et Paris 15. Consultations pour adultes, nourrissons, femmes enceintes et sportifs — ${euros(P15.adult)} (adulte), ${euros(P15.child)} (nourrisson/enfant). Sur rendez-vous, réservation en ligne via Doctolib.`}</EnBref>
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PUBLICS.map(({ titre, sur, items, photo, alt }) => (
            <li key={titre} className="flex flex-col gap-3">
              <span className="relative block h-[200px] overflow-hidden rounded-xl lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 1024px) 256px, (min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_35%]" />
              </span>
              <h3>{titre}</h3>
              {sur && <Surtitre className="-mt-2 !text-[14px]">{sur}</Surtitre>}
              <CheckList items={items} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="motifs" ton="bleu" titre="Motifs les plus fréquents">
        <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
          {MOTIFS.map(({ titre, texte, photo, alt }) => (
            <div key={titre} className="flex flex-col gap-2.5">
              <div className="relative h-[180px] overflow-hidden rounded-xl lg:h-[220px] lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 768px) 33vw, 92vw" className="object-cover object-[50%_35%]" />
              </div>
              <h3>{titre}</h3>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(texte)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="deroulement" titre="Comment se déroule une séance ?">
        <Steps etapes={ETAPES} />
        <P>Une consultation comprend un échange, un bilan puis le traitement manuel adapté.</P>
      </Section>

      <PhotoTexte
        id="pourquoi-consulter"
        ton="sable"
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, Ostéopathe DO"
        cadre="h-[340px] object-[50%_24%]"
        titre="Pourquoi consulter Hilary Farid ?"
      >
        <InfoRows lignes={RAISONS} />
      </PhotoTexte>

      <Reviews avis={choixAvis([["Léa I.", "paris15"], ["Laures", "sevres"]])} />

      <Section id="specialites" titre="Pages spécialisées" sous={<P>Consultez les pages dédiées à chaque spécialité pour des informations détaillées et des réponses à vos questions spécifiques.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Section id="risques" ton="bleu" split titre="Risques & contre-indications">
        <P>{"L'ostéopathie est une pratique douce, de première intention et non invasive. Cependant, certaines situations médicales nécessitent l'avis d'un médecin avant toute manipulation :"}</P>
        <CheckList neutre items={[
          "Fièvre importante ou infection aiguë",
          "Traumatisme récent (accident, chute violente)",
          "Douleur thoracique inhabituelle",
          "Perte de force brutale dans un membre",
          "Troubles neurologiques soudains",
        ]} />
        <P>{"En cas de doute, n'hésitez pas à m'appeler directement. Je saurai vous orienter vers la meilleure prise en charge."}</P>
      </Section>

      <Section id="faq" etroit titre="Questions Fréquentes (FAQ)">
        <Faq items={FAQ} />
      </Section>

      <Cta titre="Vous hésitez encore à consulter ?" texte="Vous avez un doute sur votre motif ou souhaitez un premier avis avant de sauter le pas ? Je reste disponible pour répondre à vos questions." bouton="Prendre rendez-vous" liens={[["Me poser une question", "/contact"]]} />
    </>
  );
}
