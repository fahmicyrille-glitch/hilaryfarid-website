import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Paires, RatingLine,
  Reviews, Section, TextLink, choixAvis, euros,
  MentionOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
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
    a: "Non. Même après 4 mois, l'ostéopathie reste utile pour améliorer la mobilité cervicale et crânienne. La correction est plus lente mais possible. Un bilan spécialisé peut être utile si la déformation est marquée.",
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
    a: "Pour les formes légères à modérées, la diversification des positions associée à un suivi ostéopathique est souvent suffisante. Le casque de remodelage est envisagé par un spécialiste pour les formes plus sévères ou persistantes, généralement autour de 5-6 mois. Il reste complémentaire à l'ostéopathie plutôt qu'une alternative — les deux peuvent être menés ensemble.",
  },
];

const SIGNES = [
  ["Rotation préférentielle", "Bébé tourne toujours la tête du même côté — même pendant le sommeil. C'est souvent le premier signe d'un torticolis fonctionnel ou d'une tension cervicale asymétrique."],
  ["Aplatissement crânien visible", "Zone aplatie à l'arrière ou sur le côté du crâne. L'oreille du côté aplati peut sembler avancée vers l'avant par rapport à l'autre."],
  ["Asymétrie du visage", "Légère proéminence frontale du même côté que l'aplatissement occipital. Le front peut être légèrement bombé d'un côté."],
  ["Tension musculaire cervicale", "Résistance à la rotation de tête d'un côté, muscle sterno-cléido-mastoïdien (SCM) tendu ou épaissi d'un côté."],
];

const SEANCES = [
  ["Avant 4 mois", "3 à 5 séances espacées de 3-4 semaines. Amélioration visible dès la 1ère séance sur la rotation de tête. Correction crânienne sur plusieurs semaines."],
  ["Entre 4 et 8 mois", "4 à 6 séances. Résultats toujours satisfaisants mais la progression est plus lente. Suivi plus rapproché."],
  ["Au-delà de 8 mois", "Avis spécialisé recommandé pour les cas sévères. Un casque de remodelage peut être envisagé. L'ostéopathie reste complémentaire."],
];

const SPECIALITES = [
  ["Freins restrictifs", "Frein de langue, frein de lèvre : accompagnement avant et après frénectomie.", "/osteopathie/freins-restrictifs"],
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

export default function PlagiocephaliePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Nourrisson", "/osteopathie/nourrisson"], ["Plagiocéphalie"]]} />}
        photo="/osteopathie/baby_1.webp"
        alt="Ostéopathie plagiocéphalie nourrisson – Hilary Farid"
        cadre="h-[300px] object-[70%_45%]"
        sur="Ostéopathie pédiatrique · Tête plate positionnelle"
        titre="Plagiocéphalie : agir tôt, agir bien"
        intro="La plagiocéphalie positionnelle est l'aplatissement du crâne de votre bébé lié à une position récurrente. Avant 4 mois, l'ostéopathie offre des résultats remarquables grâce à la plasticité naturelle des os crâniens."
        pied="Cabinets à Paris 15 (75015) et Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.child, "fr")} />
        <BookButton>Prendre RDV pour mon bébé</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
      </Hero>

      <Section ton="sombre" split titre="Le timing est crucial : avant 4 mois">
        <P>{"Entre 0 et 4 mois, la plasticité crânienne est maximale. C'est la fenêtre idéale pour l'ostéopathie. Après 6 mois, les os se rigidifient et la correction devient plus longue. N'attendez pas — consulter tôt évite souvent le port d'un casque de remodelage."}</P>
      </Section>

      <Section ton="bleu" titre="Signes à surveiller" sous={<P>Ces signes apparaissent souvent dans les premières semaines. Plus le diagnostic est précoce, meilleurs les résultats.</P>}>
        <InfoRows lignes={SIGNES} filet="bleu" colonnes />
      </Section>

      <Section split titre="Ce que fait l'ostéopathe">
        <P>{"La séance se passe entièrement sur la table, avec des techniques extrêmement douces. Votre bébé peut dormir ou être éveillé. Aucune manipulation brusque n'est pratiquée."}</P>
        <CheckList items={[
          "Évaluation des mobilités crâniennes (sutures occipitale, temporale, pariétale)",
          "Libération des tensions musculaires cervicales (muscle SCM, sous-occipitaux)",
          "Travail sur la mobilité sacrale et la connexion crâne-sacrum",
          "Conseils de positionnement et de portage pour diversifier les appuis au quotidien",
          "Évaluation globale : rotation, tensions, tonus",
        ]} />
      </Section>

      <Section ton="sable" split titre="Résultats et nombre de séances">
        <Paires lignes={SEANCES} filet="sable" />
      </Section>

      <Reviews avis={choixAvis([["Lucie C.", "paris15"]])} />

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Cta ton="bleu" titre="Votre bébé a la tête plate ?" texte="Plus tôt on commence, plus les résultats sont rapides. N'attendez pas. Cabinets à Paris 15 (75015) et Sèvres (92310)." bouton="Prendre RDV pour mon bébé" liens={[["Ostéopathie nourrisson", "/osteopathie/nourrisson"]]}>
        <MentionOsteo />
      </Cta>

      <Section titre="À découvrir aussi" sous={<P>Consultez les pages dédiées à chaque spécialité pour des informations détaillées.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>
    </>
  );
}
