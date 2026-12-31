import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, PriceList, RatingLine,
  Reviews, Section, Steps, TextLink, choixAvis, euros, prixOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "À quel âge peut-on amener un nourrisson chez l'ostéopathe ?",
    a: "Dès la naissance. De nombreux parents consultent dans les premières semaines, notamment pour coliques, reflux, difficultés à téter ou torticolis. Il n'y a pas d'âge minimum.",
  },
  {
    q: "L'ostéopathie pour nourrisson est-elle douloureuse ?",
    a: "Non. Les techniques utilisées sont extrêmement douces — pressions légères, effleurages crâniens — entièrement adaptées à la fragilité du bébé. La séance se passe souvent pendant que bébé dort ou est éveillé tranquillement.",
  },
  {
    q: "L'ostéopathie aide-t-elle contre les coliques ?",
    a: "Oui, de nombreux parents constatent une amélioration après 1 à 2 séances. L'ostéopathe libère les tensions diaphragmatiques, viscérales et crâniennes susceptibles de perturber le transit et le confort digestif.",
  },
  {
    q: "L'ostéopathie peut-elle corriger une plagiocéphalie ?",
    a: "L'ostéopathie aide à relâcher les tensions crâniennes et améliorer la mobilité cervicale pour diversifier les appuis. Plus la prise en charge est précoce, meilleurs sont les résultats. Elle se combine souvent avec des exercices de repositionnement.",
  },
  {
    q: "Qu'est-ce qu'un frein restrictif et comment l'ostéopathe intervient-il ?",
    a: "Un frein restrictif (lingual, labial ou buccal) peut gêner la succion et l'allaitement. Hilary accompagne avant et après la frénectomie, en travaillant sur les tensions cervicales, crâniennes et buccales pour optimiser la récupération fonctionnelle.",
  },
  {
    q: "Combien de séances faut-il pour mon bébé ?",
    a: "1 à 2 séances suffisent souvent pour un trouble récent. Pour des tensions plus installées, un suivi est proposé. Le plan de soin est défini lors de la première consultation.",
  },
];

const MOTIFS = [
  ["Coliques & troubles digestifs", "Pleurs inconsolables en soirée, ventre tendu, jambes ramenées. L'ostéopathie libère les tensions diaphragmatiques et viscérales qui perturbent le transit du nourrisson."],
  ["Reflux gastro-œsophagien (RGO)", "Régurgitations fréquentes, inconfort après la tétée, irritabilité. En travaillant sur le diaphragme et les structures autour de l'estomac, on améliore le confort digestif."],
  ["Plagiocéphalie (tête plate)", "Aplatissement du crâne lié à une préférence posturale. L'ostéopathie libère les tensions cervicales et crâniennes pour diversifier les appuis et favoriser la correction."],
  ["Torticolis congénital", "Bébé tourne toujours la tête du même côté. L'ostéopathie libère les tensions musculaires et articulaires cervicales pour retrouver la mobilité complète."],
  ["Troubles de la succion & allaitement", "Difficultés à téter, allaitement douloureux, mauvaise prise du sein. Hilary évalue la mécanique buccale, cervicale et crânienne pour optimiser la succion."],
  ["Freins restrictifs (pré & post frénectomie)", "Frein lingual, labial ou buccal limitant la mobilité buccale. Hilary accompagne avant et après la frénectomie pour optimiser la récupération fonctionnelle."],
];

const ETAPES = [
  ["Anamnèse complète", "Discussion sur la grossesse, l'accouchement, l'allaitement et les symptômes. Les parents sont pleinement intégrés à la séance."],
  ["Bilan ostéopathique", "Observation de la posture, mobilité cervicale et crânienne. Palpation douce et respectueuse de la fragilité du nourrisson."],
  ["Traitement doux", "Manœuvres ultra-douces souvent réalisées pendant que bébé dort."],
  ["Conseils & suivi", "Conseils personnalisés aux parents pour prolonger les effets à la maison (portage, positionnement, allaitement)."],
];

const SPECIALITES = [
  ["Freins restrictifs", "Frein de langue, frein de lèvre : accompagnement ostéopathique avant et après frénectomie.", "/osteopathie/freins-restrictifs", "En savoir plus"],
  ["Plagiocéphalie", "Tête plate positionnelle : traitement doux et précoce, idéalement avant 4 mois.", "/osteopathie/plagiocephalie", "En savoir plus"],
  ["Grossesse & Post-partum", "Lombalgies, sciatique, préparation à l'accouchement, récupération post-partum.", "/osteopathie/femme-enceinte", "En savoir plus"],
  ["Drainage Renata França", "Technique manuelle douce pour jambes légères, détox et bien-être profond.", "/drainage", "En savoir plus"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
      { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Nourrisson & Bébé", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson#page",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson",
    name: "Ostéopathie Nourrisson & Bébé – Hilary Farid D.O.",
    description: "Ostéopathe spécialisée nourrisson à Paris 15 et Sèvres. Coliques, reflux, plagiocéphalie, frein restrictif, torticolis congénital. Formation Centre YGY.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
        { "@type": "ListItem", position: 3, name: "Nourrisson", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/nourrisson#service",
    serviceType: "Ostéopathie pédiatrique nourrisson",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description: "Séances d'ostéopathie ultra-douces pour nourrissons. Coliques, reflux, plagiocéphalie, torticolis, troubles de la succion, freins restrictifs.",
  },
  faqPage(FAQ),
];

export default function NourrissonPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Nourrisson & Bébé"]]} />}
        photo="/osteopathie/baby_1.webp"
        alt="Séance d'ostéopathie nourrisson par Hilary Farid ostéopathe à Paris 15 et Sèvres"
        cadre="h-[285px] object-[60%_42%]"
        sur="Ostéopathie pédiatrique · Formation Centre YGY"
        titre="Ostéopathie Nourrisson à Paris 15 & Sèvres"
        intro="Coliques, reflux, torticolis, plagiocéphalie, frein restrictif… Des symptômes fréquents qui répondent souvent très bien à l'ostéopathie douce. Hilary Farid est formée au Centre YGY (Catherine Rybus), référence nationale pour la prise en charge ostéopathique du nourrisson."
        pied="Cabinets à Paris 15 (75015) et Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.child, "fr")} />
        <BookButton>Prendre RDV pour mon bébé</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
      </Hero>

      <Section ton="bleu" titre="Quand consulter pour votre bébé ?" sous={<P>{"De nombreux symptômes du nourrisson sont liés à des tensions mécaniques survenues durant la grossesse ou l'accouchement."}</P>}>
        <InfoRows lignes={MOTIFS} filet="bleu" colonnes />
        <P>Et aussi : nervosité, troubles du sommeil, asymétries posturales, suivi après accouchement difficile (forceps, ventouse, césarienne), bébé ne trouvant pas de position confortable.</P>
      </Section>

      <Section split titre="Une expertise reconnue en ostéopathie pédiatrique">
        <P>Hilary Farid a suivi des formations avancées au Centre YGY avec Catherine Rybus, référence nationale pour la prise en charge ostéopathique des nourrissons, notamment pour les troubles de la succion, les freins restrictifs et les asymétries crâniennes.</P>
        <CheckList items={[
          "Techniques exclusivement douces, adaptées à la fragilité du nourrisson",
          "Approche globale : crânien, viscéral, cervical, buccal",
          "Travail avec les parents : conseils portage, positionnement, tétée",
          "Réseau pluridisciplinaire : orthophonistes, podologues, sages-femmes",
        ]} />
        <BookButton>Prendre RDV</BookButton>
      </Section>

      <Section ton="sable" titre="Déroulement d'une séance">
        <Steps etapes={ETAPES} />
      </Section>

      <Reviews avis={choixAvis([["Lucie C.", "paris15"]])} />

      <Section ton="bleu" split titre="Consultations d'Ostéopathie">
        <PriceList lignes={prixOsteo(["child", "postnatal"], "fr")} />
      </Section>

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="Pages spécialisées" sous={<P>Consultez les pages dédiées à chaque spécialité pour des informations détaillées et des réponses à vos questions spécifiques.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Cta ton="bleu" titre="Votre bébé a besoin d'une consultation ?" texte="Cabinets à Paris 15 (75015) et Sèvres (92310). Prise de RDV en ligne sur Doctolib." bouton="Prendre RDV Doctolib" liens={[["Retour à l'ostéopathie", "/osteopathie"]]} />
    </>
  );
}
