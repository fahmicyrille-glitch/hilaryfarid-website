import Image from "next/image";
import Link from "next/link";
import {
  BookButton, Breadcrumb, CheckList, EnBref, euros, Hero, InfoRows, JsonLd, LinkRows,
  Mention, P, Petit, PhotoTexte, PriceList, prixOsteo, Question, RatingLine, Reviews,
  Section, Steps, TextLink,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const PRIX = CLINICS.paris15.prices; // tarifs d'ostéopathie identiques à Sèvres

const FAQ = [
  {
    q: "Quand consulter un ostéopathe ?",
    a: "Il est recommandé de consulter en cas de douleurs musculo-squelettiques (dos, cervicales, articulations), de troubles digestifs, de stress, de migraines, pour le suivi de grossesse ou l'inconfort du nourrisson. Une visite annuelle préventive est également excellente pour éviter l'apparition des douleurs.",
  },
  {
    q: "L'ostéopathie est-elle adaptée aux nourrissons ?",
    a: "Oui. Je suis spécifiquement formée (Centre YGY) pour utiliser des techniques extrêmement douces et non douloureuses.",
  },
  {
    q: "Est-ce que l'ostéopathie aide pendant la grossesse ?",
    a: "Oui. Elle aide le corps à s'adapter aux changements posturaux, soulage les lombalgies, les sciatiques et les tensions du bassin, et améliore le confort respiratoire.",
  },
  {
    q: "Combien de séances sont nécessaires ?",
    a: "Cela dépend de l'ancienneté du problème. En général, 1 à 2 séances suffisent pour un trouble récent (aigu). Pour des douleurs chroniques, un suivi un peu plus régulier peut être proposé. Dans tous les cas, nous en discutons ensemble dès la première séance.",
  },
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

// Hors du schéma FAQPage : cette question n'y figurait pas.
const PRECAUTIONS = {
  id: "risques",
  q: "Quand faut-il voir un médecin d'abord ?",
  a: "En cas de fièvre importante ou d'infection aiguë, de traumatisme récent, de douleur thoracique inhabituelle, de perte de force brutale dans un membre ou de troubles neurologiques soudains. En cas de doute, appelez-moi : je saurai vous orienter.",
};

const PUBLICS = [
  { titre: "Nourrissons", texte: "Succion, coliques, reflux, plagiocéphalie, torticolis", photo: "/osteopathie/nour.webp", alt: "Nourrisson allongé sur le ventre", href: "/osteopathie/nourrisson" },
  { titre: "Femmes enceintes", texte: "Lombalgies, bassin, préparation à l'accouchement", photo: "/osteopathie/pregment.webp", alt: "Femme enceinte en consultation", href: "/osteopathie/femme-enceinte" },
  { titre: "Enfants & ados", texte: "Croissance, posture, maux de tête", photo: "/osteopathie/enfant.webp", alt: "Enfant en consultation d'ostéopathie" },
  { titre: "Adultes & seniors", texte: "Dos, nuque, épaules, digestion, stress", photo: "/osteopathie/man.webp", alt: "Soin d'ostéopathie du dos" },
];

const MOTIFS = [
  ["Dos, nuque & articulations", "Torticolis, douleurs d'épaule, de coude ou de poignet, lombalgies, douleurs de hanche, genou et cheville."],
  ["Mâchoire & migraines", "Bruxisme, serrement de dents, maux de tête chroniques, gêne à la mastication."],
  ["Sport & performance", "Récupération après l'effort, prévention des blessures, suivi des tendinites et entorses."],
];

const ETAPES = [
  ["Écoute", "Vos douleurs, vos antécédents médicaux, votre mode de vie et vos objectifs."],
  ["Bilan", "Tests de mobilité, palpation douce et analyse posturale."],
  ["Soins", "Techniques douces, spécifiquement adaptées à votre âge et à votre confort."],
];

const LIRE = [
  ["Ostéopathie nourrisson", "Coliques, reflux, torticolis, succion", "/osteopathie/nourrisson"],
  ["Freins restrictifs", "Avant et après la frénectomie", "/osteopathie/freins-restrictifs"],
  ["Plagiocéphalie", "Tête plate, idéalement avant 4 mois", "/osteopathie/plagiocephalie"],
  ["Grossesse & post-partum", "Lombalgies, sciatique, préparation à l'accouchement", "/osteopathie/femme-enceinte"],
  ["Ostéopathie du sport", "Prévention, récupération, tendinites, entorses", "/osteopathie/sport"],
];

export default function OsteopathiePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie"]]} />}
        photo="/osteopathie/woman.webp"
        alt="Ostéopathe soulageant une patiente à la nuque"
        cadre="h-[290px] object-[40%_40%]"
        titre="Soulager vos douleurs, retrouver mobilité & confort."
        intro="Une approche manuelle douce, adaptée à tous les âges : nourrissons, enfants, adultes, femmes enceintes et sportifs."
        pied="Paris 15 et Sèvres"
      >
        <RatingLine prix={`${euros(PRIX.adult)} adulte`} />
        <BookButton />
      </Hero>

      <Section id="a-qui-sadresse" ton="bleu" titre="À qui s'adresse l'ostéopathie ?">
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:gap-8 lg:grid-cols-4">
          {PUBLICS.map(({ titre, texte, photo, alt, href }) => (
            <li key={titre} className="group relative flex flex-col gap-2">
              <span className="relative mb-1 block h-[130px] overflow-hidden rounded-xl md:h-[200px] lg:rounded-2xl">
                <Image src={photo} alt={alt} fill sizes="(min-width: 1024px) 256px, 46vw" className="object-cover object-[50%_40%]" />
              </span>
              <h3>
                {href ? <Link href={href} className="underline decoration-1 underline-offset-4 after:absolute after:inset-0">{titre}</Link> : titre}
              </h3>
              <p className="text-[15px] leading-[1.45] lg:text-[16px]">{texte}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="motifs" split titre="Les motifs les plus fréquents">
        <InfoRows lignes={MOTIFS} filet="bleu" />
      </Section>

      <Section id="deroulement" ton="bleu" titre="Comment se déroule une séance">
        <Steps etapes={ETAPES} />
      </Section>

      <PhotoTexte
        id="pourquoi-consulter"
        photo="/noResize_hilary.webp"
        alt="Hilary Farid, ostéopathe D.O."
        cadre="h-[340px] object-[50%_15%]"
        titre="Pourquoi consulter Hilary Farid ?"
      >
        <P>Diplômée de l&apos;Institut Dauphine d&apos;Ostéopathie (IDO Paris), formée aux techniques structurelles, viscérales, crâniennes et tissulaires.</P>
        <CheckList
          items={[
            "Spécialisée en périnatalité : Centre YGY (Catherine Rybus) pour les nourrissons, CFPCO pour la grossesse",
            "Une explication claire et des conseils ciblés à la fin de la séance",
            "Deux cabinets accessibles, y compris avec une poussette",
          ]}
        />
        <TextLink href="/a-propos">Son parcours et ses formations</TextLink>
      </PhotoTexte>

      <Reviews ville avis={[["Léa I.", "paris15"], ["Laures", "sevres"]]} />

      <Section ton="bleu" split titre="Tarifs">
        <PriceList lignes={prixOsteo({ cles: ["adult", "child", "postnatal", "sunday"] })} />
        <BookButton />
        <Petit>Remboursement possible par la mutuelle, selon votre contrat.</Petit>
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

      <Section id="specialites" titre="Les pages spécialisées">
        <LinkRows colonnes liens={LIRE} />
      </Section>

      <Section id="faq" etroit colle titre="Questions fréquentes">
        <Faq items={[...FAQ, PRECAUTIONS]} />
        <Question />
      </Section>
      <EnBref>
        Hilary Farid, ostéopathe D.O., reçoit à Sèvres (92) et Paris 15. Consultations pour adultes, nourrissons, femmes enceintes et sportifs — {PRIX.adult}&nbsp;€ (adulte), {PRIX.child}&nbsp;€ (nourrisson/enfant). Sur rendez-vous, réservation en ligne via Doctolib.
      </EnBref>
      <Mention type="osteo" />
    </>
  );
}
