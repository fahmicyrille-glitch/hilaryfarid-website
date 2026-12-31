import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, InfoRows, JsonLd, LinkRows, P, Paires, PriceList,
  RatingLine, Reviews, Section, TextLink, choixAvis, euros, prixOsteo,
  MentionOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "L'ostéopathie est-elle sans danger pendant la grossesse ?",
    a: "Oui. Les techniques utilisées sont adaptées à chaque trimestre : approche tissulaire et viscérale douce, sans manipulation cervicale à haute vélocité. Hilary est formée (CFPCO) pour adapter chaque geste.",
  },
  {
    q: "À quel trimestre peut-on consulter enceinte ?",
    a: "À tous les trimestres. Le premier trimestre nécessite plus de précaution, mais reste possible. Les 2ème et 3ème trimestres sont les périodes les plus fréquentes de consultation.",
  },
  {
    q: "L'ostéopathie aide-t-elle à préparer l'accouchement ?",
    a: "Oui. En travaillant la mobilité du bassin, du sacrum et du diaphragme, l'ostéopathie contribue à préparer mécaniquement le corps à l'accouchement et peut améliorer la descente du bébé.",
  },
  {
    q: "Quand consulter en post-partum ?",
    a: "Idéalement dans les 4 à 8 semaines après l'accouchement (après accord médical). Cela permet de rééquilibrer le bassin, traiter les douleurs résiduelles, soutenir la cicatrice de césarienne ou d'épisiotomie.",
  },
  {
    q: "L'ostéopathie soulage-t-elle la sciatique de grossesse ?",
    a: "Oui, c'est l'une des indications les plus fréquentes. La sciatique gravidique est souvent liée à des tensions sacro-iliaques ou du piriforme. L'ostéopathie libère ces structures en toute sécurité.",
  },
];

const MOTIFS = [
  ["Lombalgies & sciatique gravidique", "Douleurs lombaires, sciatique, névralgie crurale… liées aux tensions sacro-iliaques et au déplacement du centre de gravité. L'ostéopathie libère ces structures en toute sécurité."],
  ["Douleurs du bassin & pubis", "Symphyse pubienne douloureuse, diastasis de la symphyse, instabilité pelvienne. Travail spécifique sur les ligaments et l'équilibre du bassin."],
  ["Nausées & inconfort digestif", "Au 1er trimestre, les tensions diaphragmatiques et viscérales peuvent aggraver les nausées. L'ostéopathie viscérale douce peut améliorer significativement le confort."],
  ["Gêne respiratoire", "Au 3ème trimestre, l'utérus comprime le diaphragme. Des techniques de libération diaphragmatique améliorent l'amplitude respiratoire et le confort."],
  ["Préparation à l'accouchement", "Optimisation de la mobilité du bassin, du sacrum et du diaphragme pour favoriser la descente du bébé et faciliter le travail. Idéalement en fin de 3ème trimestre."],
  ["Jambes lourdes & œdèmes", "La grossesse ralentit la circulation. L'ostéopathie améliore la mobilité des membres inférieurs et peut contribuer au confort circulatoire."],
];

const PROGRAMME = [
  ["1ᵉʳ trimestre", "Nausées, fatigue, tensions cervicales. Techniques très douces, approche viscérale principalement."],
  ["2ᵉ trimestre", "Lombalgies, bassin, début des sciatiques. Période idéale pour 1 ou 2 séances de soutien."],
  ["3ᵉ trimestre", "Préparation à l'accouchement, douleurs pelviennes, gêne respiratoire, jambes lourdes."],
  ["Post-partum", "Rééquilibrage du bassin, douleurs résiduelles, soutien de la cicatrice, reprise corporelle."],
];

const SPECIALITES = [
  ["Ostéopathie Nourrisson", "Coliques, reflux, plagiocéphalie, freins restrictifs. Formation Centre YGY.", "/osteopathie/nourrisson"],
  ["Ostéopathie du Sport", "Prévention, récupération, tendinites, entorses. Pour amateurs et compétiteurs.", "/osteopathie/sport"],
  ["Drainage Renata França", "Soulager les jambes lourdes et œdèmes de grossesse. Détox et bien-être.", "/drainage"],
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
      { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Femme enceinte & Post-partum", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte#page",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte",
    name: "Ostéopathie Femme Enceinte & Post-partum – Hilary Farid D.O.",
    description: "Ostéopathe spécialisée grossesse à Paris 15 et Sèvres. Lombalgies, sciatique, douleurs du bassin, préparation à l'accouchement, suivi post-partum. Formation CFPCO.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
        { "@type": "ListItem", position: 3, name: "Femme enceinte", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/femme-enceinte#service",
    serviceType: "Ostéopathie femme enceinte et post-partum",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description: "Consultations d'ostéopathie pour femmes enceintes et post-partum. Lombalgies, sciatique, bassin, préparation à l'accouchement, récupération après l'accouchement.",
  },
  faqPage(FAQ),
];

export default function FemmeEnceintePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Femme enceinte & Post-partum"]]} />}
        photo="/osteopathie/pregment.webp"
        alt="Séance d'ostéopathie femme enceinte par Hilary Farid à Paris 15 et Sèvres"
        cadre="h-[320px] object-[50%_45%]"
        sur="Périnatalité · Formation CFPCO"
        titre="Ostéopathie Grossesse & Post-partum à Paris 15 & Sèvres"
        intro="Lombalgies, sciatique, douleurs du bassin, nausées, préparation à l'accouchement… La grossesse transforme le corps en profondeur. Hilary Farid, formée au CFPCO, adapte chaque séance au trimestre et aux besoins spécifiques de chaque future maman."
        pied="Cabinets à Paris 15 (75015) et Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.adult, "fr")} />
        <BookButton>Prendre RDV sur Doctolib</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
      </Hero>

      <Section ton="bleu" titre="Ce que l'ostéopathie soulage pendant la grossesse">
        <InfoRows lignes={MOTIFS} filet="bleu" colonnes />
      </Section>

      <Section split titre="Le post-partum : récupérer en douceur">
        <P>{"Après l'accouchement, le corps doit récupérer des contraintes mécaniques de la grossesse et du travail. Une ou deux séances d'ostéopathie en post-partum peuvent transformer la récupération."}</P>
        <CheckList items={[
          "Rééquilibrage du bassin après l'accouchement (voie basse ou césarienne)",
          "Traitement des douleurs résiduelles : coccyx, périnée, lombaires",
          "Accompagnement de la cicatrice de césarienne ou d'épisiotomie",
          "Soutien de la fatigue et du vécu émotionnel du post-partum",
          "Optimisation de la posture pour l'allaitement et le portage",
        ]} />
        <P>{"Idéalement 4 à 8 semaines après l'accouchement, sur accord médical."}</P>
        <BookButton>Prendre RDV sur Doctolib</BookButton>
      </Section>

      <Section ton="sable" split titre="Programme type">
        <Paires lignes={PROGRAMME} filet="sable" />
      </Section>

      <Reviews avis={choixAvis([["Taraina F.", "sevres"], ["Justine F.", "sevres"]])} />

      <Section ton="bleu" split titre="Consultations d'Ostéopathie">
        <PriceList lignes={prixOsteo(["adult", "postnatal"], "fr")} />
      </Section>

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="À découvrir aussi" sous={<P>Consultez les pages dédiées à chaque spécialité pour des informations détaillées et des réponses à vos questions spécifiques.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Cta ton="bleu" titre="Vous êtes enceinte ou venez d'accoucher ?" texte="Prenez soin de vous et de votre bébé dès maintenant. Cabinets à Paris 15 (75015) et Sèvres (92310)." bouton="Prendre RDV sur Doctolib" liens={[["Retour à l'ostéopathie", "/osteopathie"]]}>
        <MentionOsteo />
      </Cta>
    </>
  );
}
