import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CheckList, Cta, Hero, JsonLd, LinkRows, P, Paires, PriceList, RatingLine,
  Reviews, Section, Surtitre, TextLink, choixAvis, euros, prixOsteo,
  MentionOsteo,
} from "@/components/ui";
import { CLINICS } from "@/config/siteConfig";
import { faqPage } from "@/lib/schema";

const P15 = CLINICS.paris15.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "Quand consulter un ostéopathe en tant que sportif ?",
    a: "Avant une compétition (bilan préventif), après un traumatisme, en cas de douleurs chroniques limitant l'entraînement, ou en récupération. Un bilan annuel est recommandé pour tout sportif régulier.",
  },
  {
    q: "L'ostéopathie peut-elle soigner une tendinite ?",
    a: "L'ostéopathie traite les déséquilibres mécaniques qui provoquent ou entretiennent la tendinite. En libérant les tensions en amont et en aval, elle accélère la récupération et prévient les récidives.",
  },
  {
    q: "L'ostéopathie améliore-t-elle les performances sportives ?",
    a: "Oui. Meilleure mobilité globale, respiration plus efficace, récupération neuromusculaire optimisée. De nombreux sportifs de haut niveau intègrent l'ostéopathie à leur préparation physique.",
  },
  {
    q: "Combien de temps avant une compétition consulter ?",
    a: "Idéalement 7 à 10 jours avant une épreuve importante, pour laisser le corps intégrer les ajustements. Dans la semaine précédant la compétition, la séance est adaptée pour ne pas perturber la préparation.",
  },
  {
    q: "L'ostéopathie aide-t-elle à récupérer plus vite après l'effort ?",
    a: "Oui. En améliorant la circulation, libérant les tensions musculaires et optimisant la mobilité articulaire, l'ostéopathie favorise une récupération plus rapide après un effort intense.",
  },
];

const MOMENTS = [
  { sur: "Avant", titre: "Bilan préventif", items: [
    "Avant une compétition ou reprise d'activité",
    "Bilan annuel de mobilité et d'équilibre",
    "Détection des zones de compensation silencieuses",
    "Optimisation de la chaîne posturale",
  ] },
  { sur: "Pendant", titre: "Traitement des blessures", items: [
    "Tendinites (Achille, rotulienne, épaule)",
    "Entorses et suites de traumatismes",
    "Douleurs lombaires et cervicales du sportif",
    "Pubalgie, périostite, syndrome de la bandelette",
  ] },
  { sur: "Après", titre: "Récupération", items: [
    "Récupération post-compétition",
    "Soulagement des tensions musculaires résiduelles",
    "Amélioration de la qualité du sommeil et de la récupération",
    "Réduction du temps de retour à l'entraînement",
  ] },
];

const SPORTS = [
  ["Course à pied", "Syndrome de la bandelette ilio-tibiale, périostite tibiale, douleur de genou du coureur"],
  ["Natation", "Épaule du nageur, douleurs cervicales, blocages de la cage thoracique"],
  ["Cyclisme", "Cervicalgie du cycliste, genoux, dos de selle, douleurs de poignets"],
  ["Football / Rugby", "Entorses de cheville, pubalgie, douleurs lombaires, traumatismes crâniens légers"],
  ["Tennis / Padel", "Épicondylite (tennis elbow), douleurs d'épaule, blocages dorsaux"],
  ["CrossFit / Musculation", "Douleurs d'épaule, lombalgies, hanches, genoux"],
  ["Danse / Arts martiaux", "Mobilité articulaire, entorses, tensions chroniques des chaînes postérieures"],
  ["Tout sport de compétition", "Bilan semestriel préventif, préparation physique intégrative"],
];

const SPECIALITES = [
  ["Ostéopathie Nourrisson", "Coliques, reflux, plagiocéphalie, freins restrictifs. Formation Centre YGY.", "/osteopathie/nourrisson"],
  ["Grossesse & Post-partum", "Lombalgies, sciatique, préparation à l'accouchement, récupération post-partum. Formation CFPCO.", "/osteopathie/femme-enceinte"],
  ["Drainage Renata França", "Récupération musculaire, jambes légères et bien-être profond.", "/drainage"],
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

export default function SportPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Ostéopathie", "/osteopathie"], ["Ostéopathie du Sport"]]} />}
        photo="/osteopathie/man.webp"
        alt="Ostéopathie du sport par Hilary Farid à Paris 15 et Sèvres"
        cadre="h-[300px] object-[50%_40%]"
        sur="Ostéopathie du Sport · Prévention & Performance"
        titre="Ostéopathie du Sport à Paris 15 & Sèvres"
        intro="Que vous soyez coureur du dimanche, nageur compétiteur ou pratiquant régulier, l'ostéopathie vous aide à performer sans douleur, récupérer plus vite et prévenir les blessures qui bloquent votre progression."
        pied="Cabinets à Paris 15 (75015) et Sèvres (92310)"
      >
        <RatingLine point prix={euros(P15.adult, "fr")} />
        <BookButton>Prendre RDV sur Doctolib</BookButton>
        <TextLink href="/tarifs">Voir les tarifs</TextLink>
      </Hero>

      <Section ton="bleu" titre="Quand consulter un ostéopathe sportif ?">
        <div className="grid gap-[30px] md:grid-cols-3 md:gap-8 lg:gap-12">
          {MOMENTS.map(({ sur, titre, items }) => (
            <div key={titre} className="flex flex-col gap-3">
              <div>
                <Surtitre>{sur}</Surtitre>
                <h3>{titre}</h3>
              </div>
              <CheckList items={items} />
            </div>
          ))}
        </div>
      </Section>

      <Section split titre="Sports et pathologies fréquemment traités">
        <Paires lignes={SPORTS} filet="sable" />
      </Section>

      <Reviews avis={choixAvis([["Majda F.", "paris15"], ["Raphaël N.", "paris15"]])} />

      <Section ton="bleu" split titre="Consultations d'Ostéopathie">
        <PriceList lignes={prixOsteo(["adult"], "fr")} />
      </Section>

      <Section etroit titre="Questions fréquentes">
        <Faq items={FAQ} />
      </Section>

      <Section colle titre="À découvrir aussi" sous={<P>Consultez les pages dédiées à chaque spécialité pour des informations détaillées et des réponses à vos questions spécifiques.</P>}>
        <LinkRows colonnes liens={SPECIALITES} />
      </Section>

      <Cta ton="bleu" titre="Prêt(e) à performer sans douleur ?" texte="Cabinets à Paris 15 (75015) et Sèvres (92310). Prise de RDV en ligne sur Doctolib." bouton="Prendre RDV sur Doctolib" liens={[["Retour à l'ostéopathie", "/osteopathie"]]}>
        <MentionOsteo />
      </Cta>
    </>
  );
}
