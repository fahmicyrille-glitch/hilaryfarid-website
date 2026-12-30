// src/app/carte-cadeau/page.js — Server Component
// « Offrir un drainage » : carte cadeau vendue toute l'année, livrée par e-mail
// après une demande (formulaire de la page ou téléphone). Pas de paiement en ligne.
import Image from "next/image";
import GiftCardLink from "@/components/GiftCardLink";
import GiftPhoneLink from "@/components/GiftPhoneLink";
import GiftRequestForm from "@/components/GiftRequestForm";
import { PHONE } from "@/config/contact";
import { CLINICS, PARIS15_RATING, SEVRES_RATING, ratingFr } from "@/config/siteConfig";
import {
  BOUTON_BRUN, CheckList, Hero, JsonLd, P, Petit, RatingLine, Section, Steps, TextLink, euros,
} from "@/components/ui";

const PAGE_URL = "https://www.hilaryfarid-osteopathe.fr/carte-cadeau";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    name: "Offrir un drainage Renata França – Carte cadeau",
    description:
      "Offrez une séance ou une cure de 5 séances de drainage Renata França, à Sèvres ou à Paris 15, toute l'année.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Offrir un drainage", item: PAGE_URL },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Offrir un drainage Renata França",
    serviceType: "Carte cadeau drainage Renata França",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    description:
      "Carte cadeau pour une séance ou une cure de 5 séances de drainage Renata França, valable 12 mois dans les cabinets de Sèvres et Paris 15.",
  },
];

const { paris15, sevres } = CLINICS;

// Les boutons de formule présélectionnent la formule dans GiftRequestForm (#demande-seance / #demande-cure).
const FORMULES = [
  {
    titre: "Une séance de drainage",
    texte: "90 minutes, dont 60 minutes de drainage corps entier. Très apprécié pour un post-partum, un anniversaire ou avant un grand événement.",
    prix: [`${euros(paris15.prices.drainage)} à Paris 15`, `${euros(sevres.prices.drainage)} à Sèvres`],
    href: "#demande-seance",
  },
  {
    titre: "Une cure de 5 séances",
    texte: "Le cadeau d'exception : des résultats durables sur la rétention d'eau, la silhouette et l'énergie.",
    prix: [euros(paris15.prices.drainageCourse)],
    note: "Valable 12 mois",
    href: "#demande-cure",
  },
];

const ETAPES = [
  ["Remplissez la demande", "Formule, cabinet, prénom de la personne."],
  ["Réglez", "Par virement, ou en espèces en passant au cabinet."],
  ["Hilary envoie la carte", "Par e-mail, à vous pour la remettre, ou directement à la personne."],
  ["La personne réserve", "Sur Doctolib ou par téléphone, à Sèvres ou à Paris 15, pendant 12 mois."],
];

const Carte = () => (
  <div className="bg-sable px-7 py-8 md:order-2 md:rounded-2xl md:px-10 md:py-16 lg:px-14 lg:py-24">
    <div role="img" aria-label="Illustration d'une carte cadeau Drainage Renata França" className="mx-auto max-w-[440px] rounded-2xl bg-brun p-2.5">
      <div className="flex flex-col items-center gap-3 rounded-[9px] border border-[#A9845C] px-5 pb-5 pt-[22px] text-center lg:py-10">
        <Image src="/hilary-logo.png" alt="" width={76} height={76} priority className="h-[76px] w-[76px] object-contain invert" />
        <span className="font-titres text-[26px] leading-[1.15] text-offwhite lg:text-[34px]">Carte cadeau</span>
        <span className="text-[15px] text-dore">Drainage Renata França, corps entier</span>
      </div>
    </div>
  </div>
);

export default function CarteCadeauPage() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Hero
        visuel={<Carte />}
        titre="Offrir un drainage Renata França"
        intro="Le cadeau bien-être qui fait vraiment plaisir : une séance ou une cure, à offrir à Sèvres ou à Paris 15, toute l'année."
        pied="Réponse de Hilary sous 24 h"
      >
        <div className="flex flex-col gap-1.5">
          <RatingLine rating={PARIS15_RATING} detail={`Paris 15 (${PARIS15_RATING.reviewCount} avis)`} />
          <p className="text-[15px] text-brun lg:text-[17px]">{ratingFr(SEVRES_RATING.ratingValue)}/5 à Sèvres ({SEVRES_RATING.reviewCount} avis)</p>
        </div>
        <GiftCardLink href="#demande" placement="bouton_formulaire" className={BOUTON_BRUN}>Offrir un drainage</GiftCardLink>
      </Hero>

      <Section id="formules" ton="sable" titre="Deux formules au choix">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {FORMULES.map((f) => (
            <div key={f.titre} className="flex flex-col gap-2.5 rounded-2xl bg-offwhite px-5 py-[22px] lg:gap-4 lg:p-10">
              <h3>{f.titre}</h3>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{f.texte}</p>
              <p className="font-titres text-[26px] leading-[1.2] text-brun lg:text-[34px]">
                {f.prix.map((x) => <span key={x} className="block">{x}</span>)}
              </p>
              {f.note && <Petit>{f.note}</Petit>}
              <GiftCardLink href={f.href} placement="bouton_formulaire" className={`${BOUTON_BRUN} mt-auto`}>Choisir cette formule</GiftCardLink>
            </div>
          ))}
        </div>
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

      <Section titre="Comment ça marche ?">
        <Steps etapes={ETAPES} />
      </Section>

      <Section
        id="demande"
        ton="sable"
        split
        titre="Demander ma carte cadeau"
        sous={<p className="text-[16px] leading-[1.55] lg:text-[17px]">Hilary vous recontacte pour le règlement, puis prépare la carte cadeau.</p>}
        className="relative"
      >
        {/* Ancres de présélection de la formule (lues par GiftRequestForm) */}
        <span id="demande-seance" className="absolute top-0" aria-hidden="true" />
        <span id="demande-cure" className="absolute top-0" aria-hidden="true" />
        <GiftRequestForm />
        <p className="text-[16px]">
          Une question ?{" "}
          <GiftPhoneLink className="inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold text-lien underline underline-offset-4 hover:text-brun">{PHONE}</GiftPhoneLink>
        </p>
      </Section>

      <Section id="drainage-renata-franca" split titre="Le drainage Renata França, c'est quoi ?">
        <P>
          Une technique manuelle brésilienne, précise et rythmée, qui travaille l&apos;ensemble du corps : jambes, ventre,
          bras et dos.
        </P>
        <P>
          Hilary a suivi la formation originale créée par Renata França. Seules les personnes ayant suivi cette
          formation ont le droit d&apos;utiliser ce nom.
        </P>
        <TextLink href="/drainage">En savoir plus sur le drainage</TextLink>
        <h3>Pour quelles occasions ?</h3>
        <CheckList
          colonnes
          items={[
            "Anniversaire ou fête",
            "Naissance et post-partum",
            "Remerciement ou attention",
            "Préparation d'un événement (mariage, shooting…)",
            "Récupération sportive",
            "Simplement faire du bien",
          ]}
        />
        <Petit>Le drainage Renata França est une prestation de bien-être, non remboursée par la Sécurité sociale ni par la mutuelle.</Petit>
      </Section>
    </>
  );
}
