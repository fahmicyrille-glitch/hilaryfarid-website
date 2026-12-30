import Link from "next/link";
import {
  BookButton, Breadcrumb, CheckList, euros, Hero, JsonLd, LinkRows, Mention, Paires,
  Petit, PriceList, prixOsteo, RatingLine, Reviews, Section, TextLink,
} from "@/components/ui";
import Faq from "@/components/Faq";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const PRIX = CLINICS.paris15.prices; // tarifs d'ostéopathie identiques à Sèvres

const FAQ = [
  {
    q: "Quand consulter un ostéopathe en tant que sportif ?",
    a: "Avant une compétition (bilan préventif), après un traumatisme, en cas de douleurs chroniques limitant l'entraînement, ou en récupération. Un bilan annuel est recommandé pour tout sportif régulier.",
  },
  {
    q: "L'ostéopathie peut-elle soigner une tendinite ?",
    a: "L'ostéopathie travaille sur les déséquilibres mécaniques qui provoquent ou entretiennent la tendinite.",
  },
  {
    q: "L'ostéopathie améliore-t-elle les performances sportives ?",
    a: "Elle favorise une meilleure mobilité globale et une respiration plus efficace. De nombreux sportifs l'intègrent à leur préparation.",
  },
  {
    q: "Combien de temps avant une compétition consulter ?",
    a: "Idéalement 7 à 10 jours avant une épreuve importante, pour laisser le corps intégrer les ajustements. Dans la semaine précédant la compétition, la séance est adaptée pour ne pas perturber la préparation.",
  },
  {
    q: "L'ostéopathie aide-t-elle à récupérer plus vite après l'effort ?",
    a: "En libérant les tensions musculaires et en travaillant la mobilité articulaire, elle favorise la récupération après un effort intense.",
  },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
      { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
      { "@type": "ListItem", position: 3, name: "Ostéopathie du Sport", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/sport" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/sport#page",
    url: "https://www.hilaryfarid-osteopathe.fr/osteopathie/sport",
    name: "Ostéopathie du Sport – Hilary Farid D.O.",
    description: "Ostéopathe du sport à Paris 15 et Sèvres. Récupération, prévention des blessures, tendinites, entorses. Pour sportifs amateurs et compétiteurs.",
    about: { "@type": "MedicalSpecialty", name: "Osteopathy" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Ostéopathie", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie" },
        { "@type": "ListItem", position: 3, name: "Sport", item: "https://www.hilaryfarid-osteopathe.fr/osteopathie/sport" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/osteopathie/sport#service",
    serviceType: "Ostéopathie du sport",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description: "Consultations d'ostéopathie pour sportifs amateurs et compétiteurs. Récupération, prévention des blessures, traitement post-traumatique.",
  },
  faqPage(FAQ),
];

const MOMENTS = [
  ["Avant", "Bilan préventif", ["Avant une compétition ou une reprise d'activité", "Bilan annuel de mobilité et d'équilibre", "Détection des zones de compensation"]],
  ["Pendant", "Traitement des blessures", ["Tendinites (Achille, rotulienne, épaule)", "Entorses et suites de traumatismes", "Douleurs lombaires et cervicales", "Pubalgie, périostite, syndrome de la bandelette"]],
  ["Après", "Récupération", ["Récupération après une compétition", "Tensions musculaires résiduelles", "Retour à l'entraînement"]],
];

const SPORTS = [
  ["Course à pied", "Bandelette ilio-tibiale, périostite, genou du coureur"],
  ["Natation", "Épaule du nageur, cervicales, cage thoracique"],
  ["Cyclisme", "Cervicales, genoux, dos, poignets"],
  ["Football, rugby", "Entorses de cheville, pubalgie, lombaires"],
  ["Tennis, padel", "Tennis elbow, épaule, blocages dorsaux"],
  ["CrossFit, musculation", "Épaules, lombaires, hanches, genoux"],
  ["Danse, arts martiaux", "Mobilité articulaire, entorses, tensions chroniques"],
];

const LIRE = [
  ["Drainage Renata França", "Jambes légères et bien-être", "/drainage"],
  ["Ostéopathie nourrisson", "Coliques, reflux, torticolis, succion", "/osteopathie/nourrisson"],
  ["Grossesse & post-partum", "Lombalgies, sciatique, préparation à l'accouchement", "/osteopathie/femme-enceinte"],
];

export default function OsteopathieSportPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Ostéopathie du Sport"]]} />}
        photo="/osteopathie/man.webp"
        alt="Soin d'ostéopathie du dos et de la nuque"
        cadre="h-[300px] object-[50%_40%]"
        titre="Ostéopathie du Sport à Paris 15 & Sèvres"
        intro="Coureur du dimanche, nageur compétiteur ou pratiquant régulier : récupérer plus vite et prévenir les blessures qui bloquent votre progression."
        pied="Paris 15 et Sèvres"
      >
        <RatingLine prix={euros(PRIX.adult)} />
        <BookButton />
      </Hero>

      <Section ton="bleu" titre="Quand consulter ?">
        <div className="grid gap-[30px] md:grid-cols-3 md:gap-8 lg:gap-12">
          {MOMENTS.map(([moment, titre, items]) => (
            <div key={moment} className="flex flex-col gap-3">
              <h3>{moment} : {titre.toLowerCase()}</h3>
              <CheckList items={items} />
            </div>
          ))}
        </div>
      </Section>

      <Section split titre="Votre sport, vos douleurs">
        <Paires lignes={SPORTS} />
      </Section>

      <Reviews avis={[["Majda F.", "paris15"], ["Raphaël N.", "paris15"]]} ville />

      <Section ton="bleu" split titre="Tarif">
        <PriceList lignes={prixOsteo({ cles: ["adult"] })} />
        <BookButton />
        <Petit>Remboursement possible par la mutuelle, selon votre contrat.</Petit>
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
