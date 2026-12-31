import Image from "next/image";
import Faq from "@/components/Faq";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import {
  BookButton, CartesPrix, CheckList, Cta, EnBref, GiftBlock, Hero, InfoRows, JsonLd, LinkRows, P, Petit,
  PhotoTexte, RatingLine, Reviews, Section, Steps, Tel, TextLink, WRAP, choixAvis, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";
import { faqPage } from "@/lib/schema";

export const metadata = {
  alternates: hreflangFor("/drainage"),
};

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage
const FAQ = [
  {
    q: "En combien de séances peut-on ressentir une différence ?",
    a: "Beaucoup de patients décrivent une sensation de légèreté dès la première séance. La fréquence dépend de l’objectif et du ressenti.",
  },
  {
    q: "Est-ce douloureux ?",
    a: "La technique est dynamique et tonique tout en restant confortable. J’adapte toujours l’intensité à votre sensibilité.",
  },
  {
    q: "Peut-on faire un drainage pendant la grossesse ?",
    a: "Cela peut être envisagé, sauf pendant le 1er trimestre, pour une sensation de jambes plus légères. En cas de doute, un avis médical peut être recommandé.",
  },
  {
    q: "Quelle différence avec un massage classique ?",
    a: "Le drainage Renata França suit une logique de circulation (manœuvres spécifiques) et vise surtout une sensation de légèreté et de confort, au-delà de la simple détente.",
  },
  {
    q: "Que faire après la séance ?",
    a: "Hydratation, marche douce si possible, et écouter vos sensations. Je vous donne des conseils adaptés à votre cas.",
  },
  {
    q: "Le drainage Renata França est-il remboursé (Sécu, mutuelle, kiné) ?",
    a: "Non. Le drainage Renata França est une pratique de bien-être que je réalise en tant qu’ostéopathe D.O. — c’est différent du drainage lymphatique manuel médical, prescrit par un médecin et réalisé par un kinésithérapeute. Le drainage Renata França n’est pas un acte médical remboursable, ni par la Sécu ni par la mutuelle.",
  },
  {
    q: "Massage brésilien, drainage brésilien, méthode Renata França... c'est la même chose ?",
    a: "Oui. « Massage brésilien » et « drainage brésilien » sont des appellations courantes pour désigner la méthode Renata França, du nom de la thérapeute brésilienne qui l'a créée. C'est exactement la technique que je pratique à Sèvres et Paris 15. Seules les personnes ayant suivi la formation originale peuvent utiliser le nom Renata França : cette certification atteste d'une formation à la méthode d'origine, ce que ne garantit pas un massage dit simplement « brésilien ».",
  },
];

const BIENFAITS = [
  ["Jambes lourdes", "Aide à diminuer la sensation de lourdeur et la rétention d’eau."],
  ["Peau", "Sensation de peau plus lisse et tonique."],
  ["Sensation de légèreté", "Un corps qui se sent plus léger après la séance."],
  ["Stress & fatigue", "Effet relaxant : détente, récupération, sensation de lâcher-prise."],
  ["Ventre", "Sensation de ventre dégonflé et plus confortable."],
  ["Grossesse", "Sauf 1er trimestre, sensation de jambes plus légères (avis médical en cas de doute)."],
];

const IMAGES = [
  ["/drainage/carousel/drainage-jambes.webp", "Drainage lymphatique des jambes"],
  ["/drainage/carousel/drainage-mollet.webp", "Drainage lymphatique des mollets"],
  ["/drainage/carousel/drainage-ventre.webp", "Drainage lymphatique du ventre"],
  ["/drainage/carousel/drainage-bras.webp", "Drainage lymphatique des bras"],
  ["/drainage/carousel/drainage-mains.webp", "Drainage lymphatique des mains"],
];

const ETAPES = [
  ["Bilan & objectifs", "On définit ensemble vos attentes : confort, légèreté, rétention d’eau, récupération…", "Échange"],
  ["Technique Renata França", "Manœuvres dynamiques et précises, adaptées à votre sensibilité.", "Drainage"],
  ["Après la séance", "Conseils simples pour optimiser votre confort et prolonger les effets de confort et de fluidité.", "Conseils"],
];

const RAISONS = [
  ["La sécurité d'une Ostéopathe D.O.", "Contrairement à un institut classique, ma connaissance de l’anatomie me permet d'adapter la pression et les gestes à votre morphologie."],
  ["Méthode Renata França", "Technique structurée, dynamique et reconnue, avec un objectif de légèreté et de bien-être."],
  ["Explications claires", "Vous repartez avec des conseils simples (hydratation, rythme, sensations attendues) pour optimiser le confort."],
  ["Deux cabinets accessibles", "Séances à Paris 15 et Sèvres, proches transports. Prise de RDV rapide sur Doctolib."],
];

const AVANT_APRES = [
  { avant: "/drainage/ba_jambe_avant.png", apres: "/drainage/ba_jambe_apres.png", alt: "Drainage Renata França jambes – résultats Hilary Farid", ratio: 432 / 1060, texte: "Exemple visuel – sensation de jambes plus légères." },
  { avant: "/drainage/ba_ventre_avant.png", apres: "/drainage/ba_ventre_apres.png", alt: "Drainage Renata França ventre – résultats Hilary Farid", ratio: 432 / 648, texte: "Exemple visuel – sensation de ventre dégonflé." },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#page",
    url: "https://www.hilaryfarid-osteopathe.fr/drainage",
    name: "Drainage Renata França – Hilary Farid Ostéopathe DO",
    description:
      "Drainage Renata França : bien-être, sensation de légèreté, amélioration possible de la rétention d’eau. Séances à Paris 15 et Sèvres. Technique manuelle différente du drainage lymphatique médical remboursé.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Drainage Renata França", item: "https://www.hilaryfarid-osteopathe.fr/drainage" },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service",
    serviceType: "Drainage Renata França (méthode Renata França)",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Paris 15", "Sèvres"],
    description:
      "Séance de drainage Renata França réalisée par Hilary Farid, ostéopathe DO. Technique manuelle spécifique, différente du drainage lymphatique médical. Objectifs : sensation de légèreté, détente.",
  },
  clinicSchema("sevres", { withRating: true, extra: { makesOffer: { "@type": "Service", "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service" } } }),
  clinicSchema("paris15", { withRating: true, extra: { makesOffer: { "@type": "Service", "@id": "https://www.hilaryfarid-osteopathe.fr/drainage#service" } } }),
  faqPage(FAQ),
];

export default function DrainagePage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/drainage/carousel/drainage-mollet.webp"
        alt="Drainage Renata França par Hilary Farid ostéopathe à Sèvres et Paris 15"
        cadre="h-[260px] object-center"
        sur="Légèreté, confort & sensation de corps plus léger."
        titre="Drainage lymphatique Renata França à Sèvres & Paris 15"
        intro="Alliez la méthode Renata França à l'expertise anatomique d’une ostéopathe D.O. Une méthode précise et adaptée, pour une sensation de jambes légères, de ventre dégonflé et de bien-être."
      >
        <RatingLine suite=" Sèvres & Paris 15" />
        <BookButton>Prendre RDV sur Doctolib</BookButton>
        <TextLink href="#bienfaits">Découvrir les bienfaits</TextLink>
        <EnBref>{`En bref : Le drainage Renata França, réalisé par Hilary Farid (ostéopathe D.O.) à Sèvres et Paris 15, est une technique de drainage manuel brésilienne — différente du drainage lymphatique médical. À partir de ${euros(P15.drainage)} (Paris 15) / ${euros(SEV.drainage)} (Sèvres) pour le corps entier. Sur rendez-vous, réservation en ligne via Doctolib.`}</EnBref>
      </Hero>

      <section className="bg-sable py-10 lg:py-14">
        <div className={`${WRAP} flex flex-col gap-8 lg:gap-10`}>
          <CartesPrix
            cartes={[
              [P15.drainage, "Paris 15 (corps entier)", "/drainage/paris15"],
              [SEV.drainage, "Sèvres (corps entier)", "/drainage/sevres"],
            ]}
          />
          <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
          <dl className="grid gap-4 border-t border-sable-filet pt-7 md:grid-cols-3 md:gap-8">
            {[["Sensation de légèreté", "dès la 1ʳᵉ séance"], ["Méthode tonique", "adaptée à vous"], ["Deux cabinets", "Paris 15 & Sèvres"]].map(([titre, texte]) => (
              <div key={titre}>
                <dt className="font-semibold text-brun lg:text-[18px]">{titre}</dt>
                <dd className="text-[16px]">{texte}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <GiftBlock />

      <Section id="presentation" colle split titre="La lymphe, c’est quoi ?">
        <P>Le système lymphatique est un réseau essentiel à l’équilibre du corps. Il participe notamment à l’évacuation des liquides.</P>
        <div className="flex flex-col gap-3">
          <p className="font-semibold text-brun lg:text-[18px]">Quand la lymphe ralentit</p>
          <CheckList neutre items={[
            "Sensation de jambes lourdes et rétention d’eau",
            "Gonflements, inconfort, fatigue",
            "Ballonnements et digestion plus lente",
            "Peau d’orange plus visible (cellulite)",
          ]} />
        </div>
        <h3 className="pt-2">Une méthode manuelle dynamique</h3>
        <P>Le drainage Renata França est une technique précise et rythmée, visant à stimuler la circulation lymphatique et à favoriser une sensation de légèreté et une meilleure aisance corporelle.</P>
        <P>Le travail se fait sur l’ensemble du corps : jambes, ventre, bras et dos.</P>
        <LinkRows
          liens={[
            ["Drainage Renata França à Paris 15", `28 rue Letellier · métro Commerce · ${euros(P15.drainage)} la séance`, "/drainage/paris15"],
            ["Drainage Renata França à Sèvres", `104 Grande Rue · bus 426 et 171 · ${euros(SEV.drainage)} la séance`, "/drainage/sevres"],
          ]}
        />
        <h3 className="pt-2">Qui est Renata França ?</h3>
        <P>Renata França est une thérapeute brésilienne à l’origine du massage brésilien qui porte aujourd’hui son nom dans le monde entier. Formée aux techniques traditionnelles de drainage au Brésil, elle a développé une méthode propre — parfois appelée simplement « massage Renata » ou « drainage brésilien » — aujourd’hui enseignée dans plusieurs pays via son centre de formation, le SPA Renata França.</P>
        <P>En France, la méthode Renata França s’est imposée comme une référence du bien-être corporel, entre détente et sensation de légèreté.</P>
      </Section>

      <Section id="bienfaits" ton="sable" titre="Bienfaits les plus recherchés" sous={<P>Les effets varient selon chacun. L’objectif est de favoriser le confort, la légèreté et le bien-être global.</P>}>
        <InfoRows lignes={BIENFAITS} colonnes />
        <TextLink href="/drainage/bienfaits">Guide complet des bienfaits</TextLink>
      </Section>

      <Section titre="Le drainage en images" sous={<P>Gestes précis, techniques manuelles dynamiques et approche respectueuse du corps, adaptées à chaque zone.</P>}>
        <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
          {IMAGES.map(([src, alt]) => (
            <li key={src} className="relative h-[280px] w-[72%] shrink-0 snap-center overflow-hidden rounded-[14px] md:w-auto lg:h-[320px]">
              <Image src={src} alt={alt} fill sizes="(min-width: 768px) 20vw, 72vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="deroulement" ton="sable" titre="Comment se déroule une séance ?">
        <Steps etapes={ETAPES} />
        <P>Beaucoup de patients décrivent une sensation de légèreté dès la première séance. La fréquence idéale dépend de votre objectif et de votre ressenti.</P>
      </Section>

      <PhotoTexte
        id="pour-qui"
        photo="/drainage/drainage_jambe.webp"
        alt="Séance de drainage Renata França sur les jambes – cabinet Hilary Farid"
        cadre="h-[260px] object-center"
        titre="Pour qui est fait le drainage ?"
      >
        <P>Le drainage Renata França est souvent choisi pour le confort, l’esthétique et le bien-être. Je l’adapte à votre situation et à votre sensibilité.</P>
        <CheckList items={[
          "Grossesse & Post-partum",
          "Récupération Sportive",
          "Sédentarité & Télétravail",
          "Moments de vie (grossesse, ménopause)",
          "Jambes lourdes & Rétention",
        ]} />
        <h3 className="pt-2">Objectif : confort & régularité</h3>
        <P>Certaines personnes viennent ponctuellement (période de chaleur, fatigue, rétention), d’autres préfèrent un suivi régulier selon leurs besoins.</P>
        <BookButton>Prendre RDV sur Doctolib</BookButton>
      </PhotoTexte>

      <PhotoTexte
        id="pourquoi-moi"
        ton="sable"
        inverse
        photo="/cabinet-paris15/hilary-paris15.webp"
        alt="Hilary Farid, ostéopathe D.O. au cabinet de Paris 15"
        cadre="h-[400px] object-[40%_0]"
        titre="Pourquoi me consulter pour un drainage Renata França ?"
      >
        <InfoRows lignes={RAISONS} />
      </PhotoTexte>

      <Reviews avis={choixAvis([["Raphaël N.", "paris15"], ["Karime C.", "sevres"]])} drainage />

      <Section id="avant-apres" titre="Résultats Avant / Après" sous={<P>Illustrations visuelles à titre indicatif. Les résultats peuvent varier selon les personnes, le contexte et la régularité des séances.</P>}>
        <p className="font-semibold text-brun">Faites glisser le curseur pour comparer</p>
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
          {AVANT_APRES.map((x) => (
            <figure key={x.avant} className="mx-auto w-full max-w-[380px]">
              <BeforeAfterSlider before={x.avant} after={x.apres} alt={x.alt} aspect={x.ratio} />
              <figcaption className="mt-3 text-[15px]">{x.texte}</figcaption>
            </figure>
          ))}
        </div>
        <P>Ces images ne constituent pas une promesse de résultat. Le drainage Renata França est une pratique de bien-être. Les effets ressentis dépendent de chaque personne et de sa situation.</P>
      </Section>

      <Section id="contraindications" ton="sable" split titre="Contre-indications & précautions">
        <P>Le drainage est généralement bien toléré, mais certaines situations nécessitent précaution ou avis médical préalable. En cas de doute, contactez-moi avant de réserver.</P>
        <CheckList neutre items={[
          "Fièvre importante, infection aiguë",
          "Phlébite / suspicion de thrombose / risque thrombotique",
          "Douleur inhabituelle, inflammation importante",
          "Pathologie non stabilisée : avis médical recommandé",
          "Post-op très récent : selon indication et avis du chirurgien",
        ]} />
        <p className="text-[16px] lg:text-[17px]">
          Si vous hésitez :{" "}<Tel source="page_drainage" />
        </p>
      </Section>

      <Section id="faq" etroit titre="FAQ">
        <Faq items={FAQ} />
      </Section>

      <Cta id="cta" titre="Prêt(e) à retrouver une sensation de légèreté ?" texte="Réservez votre séance de drainage lymphatique Renata França en quelques clics. Cabinets à Paris 15 et Sèvres." bouton="Prendre RDV sur Doctolib" liens={[["Voir les tarifs", "/tarifs"]]}>
        <P>Séance de 90 minutes, dont 60 minutes de drainage – réservation en ligne sur Doctolib.</P>
        <Petit>*Le drainage Renata França est une pratique de bien-être. Les effets peuvent varier selon les personnes. Ce contenu ne remplace pas un avis médical.</Petit>
      </Cta>
    </>
  );
}
