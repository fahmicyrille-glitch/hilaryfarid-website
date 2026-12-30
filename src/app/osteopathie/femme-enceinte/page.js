import Link from "next/link";
import {
  BookButton, Breadcrumb, CheckList, euros, Hero, InfoRows, JsonLd, LinkRows, Mention,
  P, Paires, PriceList, prixOsteo, RatingLine, Reviews, Section, TextLink,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const PRIX = CLINICS.paris15.prices; // tarifs d'ostéopathie identiques à Sèvres

const FAQ = [
  {
    q: "L'ostéopathie est-elle sans danger pendant la grossesse ?",
    a: "Les techniques sont adaptées à chaque trimestre : approche tissulaire et viscérale douce, sans manipulation cervicale à haute vélocité. Hilary est formée (CFPCO) pour adapter chaque geste.",
  },
  {
    q: "À quel trimestre peut-on consulter enceinte ?",
    a: "À tous les trimestres. Le premier trimestre nécessite plus de précaution, mais reste possible. Les 2ème et 3ème trimestres sont les périodes les plus fréquentes de consultation.",
  },
  {
    q: "L'ostéopathie aide-t-elle à préparer l'accouchement ?",
    a: "En travaillant la mobilité du bassin, du sacrum et du diaphragme, l'ostéopathie contribue à préparer le corps à l'accouchement.",
  },
  {
    q: "Quand consulter en post-partum ?",
    a: "Idéalement dans les 4 à 8 semaines après l'accouchement (après accord médical). Cela permet de rééquilibrer le bassin, traiter les douleurs résiduelles, soutenir la cicatrice de césarienne ou d'épisiotomie.",
  },
  {
    q: "L'ostéopathie soulage-t-elle la sciatique de grossesse ?",
    a: "C'est l'une des indications les plus fréquentes, souvent liée à des tensions du bassin.",
  },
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

const MOTIFS = [
  ["Lombalgies et sciatique", "Des tensions liées au bassin et au déplacement du centre de gravité."],
  ["Douleurs du bassin et du pubis", "Un travail spécifique sur les ligaments et l'équilibre du bassin."],
  ["Nausées et inconfort digestif", "Une approche viscérale douce, surtout au 1er trimestre."],
  ["Gêne respiratoire", "Des techniques pour libérer le diaphragme, au 3e trimestre."],
  ["Préparation à l'accouchement", "Mobilité du bassin, du sacrum et du diaphragme."],
  ["Jambes lourdes", "Un travail sur la mobilité, pour le confort circulatoire."],
];

const PROGRAMME = [
  ["1er trimestre", "Nausées, fatigue, tensions cervicales. Techniques très douces."],
  ["2e trimestre", "Lombalgies, bassin, sciatiques. Période idéale pour 1 ou 2 séances."],
  ["3e trimestre", "Préparation à l'accouchement, gêne respiratoire, jambes lourdes."],
  ["Post-partum", "Rééquilibrage du bassin, soutien de la cicatrice, reprise corporelle."],
];

const LIRE = [
  ["Ostéopathie nourrisson", "Coliques, reflux, torticolis, succion", "/osteopathie/nourrisson"],
  ["Ostéopathie du sport", "Prévention, récupération, tendinites, entorses", "/osteopathie/sport"],
  ["Drainage Renata França", "Jambes légères et bien-être", "/drainage"],
];

export default function OsteopathieFemmeEnceintePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Femme enceinte & Post-partum"]]} />}
        photo="/osteopathie/pregment.webp"
        alt="Femme enceinte en consultation d'ostéopathie"
        cadre="h-[320px] object-[50%_45%]"
        titre="Ostéopathie Grossesse & Post-partum à Paris 15 & Sèvres"
        intro="La grossesse transforme le corps en profondeur. Hilary Farid, formée au CFPCO, adapte chaque séance au trimestre et à vos besoins."
        pied="Paris 15 et Sèvres"
      >
        <RatingLine prix={euros(PRIX.adult)} />
        <BookButton />
      </Hero>

      <Section ton="bleu" titre="Ce que l'ostéopathie soulage pendant la grossesse">
        <InfoRows lignes={MOTIFS} filet="bleu" colonnes />
      </Section>

      <Section split titre="Trimestre par trimestre">
        <Paires lignes={PROGRAMME} />
      </Section>

      <Reviews titre="Elles ont consulté enceintes" ville avis={[["Taraina F.", "sevres"], ["Justine F.", "sevres"]]} />

      <Section ton="bleu" split titre="Après l'accouchement, récupérer en douceur">
        <CheckList
          items={[
            "Rééquilibrage du bassin (voie basse ou césarienne)",
            "Douleurs résiduelles : coccyx, périnée, lombaires",
            "Accompagnement de la cicatrice de césarienne ou d'épisiotomie",
            "Posture pour l'allaitement et le portage",
          ]}
        />
        <P>Idéalement 4 à 8 semaines après l&apos;accouchement, sur accord médical.</P>
        <PriceList
          lignes={[
            { label: "Consultation", detail: "pendant la grossesse ou après", prix: PRIX.adult },
            ...prixOsteo({ cles: ["postnatal"] }),
          ]}
        />
        <BookButton />
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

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
