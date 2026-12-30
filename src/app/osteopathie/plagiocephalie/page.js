import Link from "next/link";
import {
  BookButton, Breadcrumb, CheckList, euros, Hero, InfoRows, JsonLd, LinkRows, Mention,
  P, Paires, RatingLine, Reviews, Section, TextLink,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const PRIX = CLINICS.paris15.prices; // tarifs d'ostéopathie identiques à Sèvres

const FAQ = [
  {
    q: "La plagiocéphalie peut-elle se corriger toute seule ?",
    a: "Les formes légères peuvent s'améliorer spontanément avec la diversification des positions. Pour les formes modérées à sévères, une prise en charge active (ostéopathie + positionnement) est nécessaire pour éviter une déformation persistante.",
  },
  {
    q: "Faut-il choisir entre ostéopathie et kinésithérapie ?",
    a: "Ces deux approches sont complémentaires. La kinésithérapie est indiquée s'il y a un vrai torticolis musculaire (rétraction du SCM). L'ostéopathie traite les tensions crâniennes, articulaires et myofasciales globales. Les deux peuvent être menées en même temps.",
  },
  {
    q: "Mon bébé a 6 mois et j'ai découvert la plagiocéphalie — trop tard ?",
    a: "Non. La correction est plus lente mais possible. Un bilan spécialisé peut être utile si la déformation est marquée.",
  },
  {
    q: "Combien de séances pour une plagiocéphalie ?",
    a: "En moyenne, 3 à 5 séances pour les cas pris en charge avant 4 mois. Un suivi de contrôle à 3 mois est souvent conseillé. Pour les cas plus tardifs, le protocole est adapté individuellement.",
  },
  {
    q: "Comment distinguer une plagiocéphalie positionnelle d'une craniosynostose ?",
    a: "La craniosynostose présente des signes spécifiques (crête osseuse sur la suture, forme très particulière) et nécessite un diagnostic médical. En cas de doute, votre pédiatre peut vous orienter vers un neurochirurgien pédiatrique. L'ostéopathie n'est PAS indiquée en cas de craniosynostose sans avis médical.",
  },
  {
    q: "Qu'est-ce que la brachycéphalie ? Est-ce la même chose que la plagiocéphalie ?",
    a: "La brachycéphalie est un aplatissement symétrique de l'arrière du crâne (souvent lié à la position sur le dos), alors que la plagiocéphalie est un aplatissement asymétrique, d'un seul côté. Ce sont deux formes de déformation positionnelle du crâne, prises en charge de la même façon : diversification des positions et suivi ostéopathique, idéalement avant 4 mois.",
  },
  {
    q: "Faut-il un casque de remodelage ou l'ostéopathie suffit-elle ?",
    a: "Il est envisagé par un spécialiste pour les formes plus sévères ou persistantes, généralement autour de 5-6 mois. Il est complémentaire de l'ostéopathie.",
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
      { "@type": "ListItem", position: 4, name: "Plagiocéphalie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/plagiocephalie" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/plagiocephalie",
    name: "Plagiocéphalie Positionnelle — Ostéopathie Nourrisson",
    description: "Tête plate positionnelle du nourrisson : traitement ostéopathique doux avant 4 mois. Paris 15 et Sèvres.",
    about: { "@type": "MedicalCondition", name: "Plagiocéphalie positionnelle" },
  },
  faqPage(FAQ),
];

const SIGNES = [
  ["Tête toujours du même côté", "Même pendant le sommeil : c'est souvent le premier signe."],
  ["Zone aplatie", "À l'arrière ou sur le côté du crâne. L'oreille peut sembler avancée."],
  ["Asymétrie du visage", "Le front peut être légèrement bombé d'un côté."],
  ["Cou tendu", "Une résistance quand on tourne la tête d'un côté."],
];

const SEANCES = [
  ["Avant 4 mois", "3 à 5 séances, espacées de 3 à 4 semaines"],
  ["4 à 8 mois", "4 à 6 séances, avec une progression plus lente"],
  ["Après 8 mois", "Avis spécialisé recommandé pour les cas sévères. L'ostéopathie reste complémentaire."],
];

const LIRE = [
  ["Freins restrictifs", "Avant et après la frénectomie", "/osteopathie/freins-restrictifs"],
  ["Ostéopathie nourrisson", "Coliques, reflux, torticolis, succion", "/osteopathie/nourrisson"],
  ["Grossesse & post-partum", "Lombalgies, sciatique, préparation à l'accouchement", "/osteopathie/femme-enceinte"],
];

export default function PlagiocephaliePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Nourrisson", "/osteopathie/nourrisson"], ["Plagiocéphalie"]]} />}
        photo="/osteopathie/baby_1.webp"
        alt="Mains soutenant la tête d'un bébé"
        cadre="h-[300px] object-[70%_45%]"
        titre="Plagiocéphalie : agir tôt, agir bien"
        intro="L'aplatissement du crâne de votre bébé est lié à une position récurrente. Un accompagnement doux aide à diversifier ses appuis."
        pied="Paris 15 et Sèvres"
      >
        <RatingLine prix={euros(PRIX.child)} />
        <BookButton>Prendre RDV pour mon bébé</BookButton>
      </Hero>

      <Section ton="sombre" split titre="L’idéal : avant 4 mois">
        <P>Entre 0 et 4 mois, la plasticité du crâne est maximale. Après 6 mois, la correction devient plus longue. Mieux vaut consulter tôt.</P>
      </Section>

      <Section ton="bleu" titre="Les signes à surveiller">
        <InfoRows lignes={SIGNES} filet="bleu" colonnes />
      </Section>

      <Section split titre="Ce que fait l'ostéopathe">
        <P>Des techniques extrêmement douces, sans aucune manipulation brusque. Votre bébé peut dormir ou être éveillé.</P>
        <CheckList items={["Évaluation de la mobilité du crâne et du cou", "Libération des tensions musculaires", "Conseils de positionnement et de portage au quotidien"]} />
      </Section>

      <Section ton="bleu" split titre="Combien de séances ?">
        <Paires lignes={SEANCES} />
        <BookButton>Prendre RDV pour mon bébé</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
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
