import Image from "next/image";
import GiftRequestForm from "@/components/GiftRequestForm";
import GiftCardLink from "@/components/GiftCardLink";
import GiftPhoneLink from "@/components/GiftPhoneLink";
import {
  BOUTON_BRUN, CheckList, Hero, JsonLd, P, Petit, Section, Steps, TextLink, euros,
} from "@/components/ui";
import { CLINICS, SEVRES_RATING, PARIS15_RATING, ratingFr } from "@/config/siteConfig";
import { PHONE } from "@/config/contact";
import { nb } from "@/lib/typo";

const P15 = CLINICS.paris15.prices;
const SEV = CLINICS.sevres.prices;

const PAGE_URL = "https://www.hilaryfarid-osteopathe.fr/carte-cadeau";

const FORMULES = [
  { titre: "Une séance de drainage", texte: "Séance de 90 minutes (dont 60 minutes de drainage Renata França corps entier), sensation de légèreté immédiate. Très apprécié pour un post-partum, un anniversaire ou avant un grand événement.", prix: `${euros(P15.drainage)} à Paris 15 · ${euros(SEV.drainage)} à Sèvres`, bouton: "Offrir un drainage", appel: "Par téléphone", href: "#demande-seance" },
  { titre: "Une cure de 5 séances", texte: "Le cadeau d'exception : des résultats durables sur la rétention d'eau, la silhouette et l'énergie. Un vrai programme bien-être étalé sur plusieurs semaines.", prix: `${euros(P15.drainageCourse)} · valable 12 mois`, bouton: "Offrir un drainage", appel: "Par téléphone", href: "#demande-cure" },
];

const ETAPES = [
  ["Remplissez la demande", "Formule, cabinet, prénom de la personne."],
  ["Réglez", "Par virement, ou en espèces en passant au cabinet."],
  ["Hilary envoie la carte", "Par e-mail, à vous pour la remettre, ou directement à la personne."],
  ["La personne réserve", "Sur Doctolib ou par téléphone, à Sèvres ou à Paris 15, pendant 12 mois."],
];

const Carte = () => (
  <div className="bg-sable px-7 py-8 md:order-2 md:rounded-2xl md:px-10 md:py-16 lg:px-14 lg:py-24">
    <div aria-hidden="true" className="mx-auto max-w-[440px] rounded-2xl bg-brun p-2.5">
      <div className="flex flex-col items-center gap-3 rounded-[9px] border border-[#A9845C] px-5 pb-5 pt-[22px] text-center lg:py-10">
        <Image src="/hilary-logo.png" alt="" width={76} height={76} priority className="h-[76px] w-[76px] object-contain invert" />
        <span className="font-titres text-[26px] leading-[1.15] text-offwhite lg:text-[34px]">Carte cadeau</span>
        <span className="text-[15px] text-dore">Drainage Renata França</span>
      </div>
    </div>
  </div>
);

const TEL = "inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold text-lien underline underline-offset-4 hover:text-brun";

const SCHEMAS = [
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

export default function CarteCadeauPage() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero visuel={<Carte />} titre="Offrir un drainage Renata França" intro="Le cadeau bien-être qui fait vraiment plaisir : une séance ou une cure de drainage Renata França, à offrir à Sèvres ou à Paris 15, toute l'année.">
        <p className="text-[15px] text-brun lg:text-[17px]">
          {`Note ${ratingFr(PARIS15_RATING.ratingValue)}/5 sur Google · ${PARIS15_RATING.reviewCount} avis (Paris 15) | ${ratingFr(SEVRES_RATING.ratingValue)}/5 · ${SEVRES_RATING.reviewCount} avis (Sèvres)`}
        </p>
        <GiftCardLink href="#demande" placement="bouton_formulaire" className={BOUTON_BRUN}>Offrir un drainage</GiftCardLink>
        <p><GiftPhoneLink className={TEL}>{PHONE}</GiftPhoneLink></p>
      </Hero>

      <Section id="drainage-renata-franca" ton="sable" split titre="Le drainage Renata França, c'est quoi ?">
        <p className="font-semibold text-brun lg:text-[18px]">{["Corps entier", "90 minutes", "Sur-mesure"].join(" · ")}</p>
        <P>{"Le drainage Renata França est une technique manuelle brésilienne, précise et rythmée, qui travaille l'ensemble du corps : jambes, ventre, bras et dos. Son objectif est une sensation de légèreté et de confort."}</P>
        <P>{"Concrètement : une séance dure 90 minutes, dont 60 minutes de drainage corps entier. Hilary Farid pratique uniquement cette méthode, avec son regard d'ostéopathe D.O. : la pression et les manœuvres sont adaptées à votre morphologie et à votre sensibilité."}</P>
        <P>{"Hilary a suivi la formation originale créée par Renata França, thérapeute brésilienne. Seules les personnes ayant suivi cette formation ont le droit d'utiliser ce nom : c'est la garantie d'une formation à la méthode d'origine."}</P>
        <Petit>Le drainage Renata França est une prestation de bien-être, non remboursée par la Sécurité sociale ni par la mutuelle.</Petit>
        <TextLink href="/drainage">En savoir plus sur le drainage</TextLink>
      </Section>

      <Section id="formules" titre="Deux formules au choix">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {FORMULES.map((f) => (
            <div key={f.titre} className="flex flex-col gap-2.5 rounded-2xl bg-sable px-5 py-[22px] lg:gap-4 lg:p-10">
              <h3>{f.titre}</h3>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(f.texte)}</p>
              <p className="mt-auto font-titres text-[24px] leading-[1.25] text-brun lg:text-[28px]">{nb(f.prix)}</p>
              <GiftCardLink href={f.href} placement="bouton_formulaire" className={BOUTON_BRUN}>{f.bouton}</GiftCardLink>
              <p><GiftPhoneLink className={TEL}>{f.appel}</GiftPhoneLink></p>
            </div>
          ))}
        </div>
        <TextLink href="/tarifs">Voir tous les tarifs</TextLink>
      </Section>

      <Section id="demande" ton="sable" split titre="Demander ma carte cadeau" sous={<P>Remplissez ce formulaire : Hilary vous recontacte pour le règlement, puis prépare la carte cadeau.</P>} className="relative">
        {/* Ancres de présélection de la formule (lues par GiftRequestForm) */}
        <span id="demande-seance" className="absolute top-0" aria-hidden="true" />
        <span id="demande-cure" className="absolute top-0" aria-hidden="true" />
        <GiftRequestForm />
      </Section>

      <Section titre="Comment ça marche ?">
        <Steps etapes={ETAPES} />
        <div className="flex flex-col gap-4 border-t border-sable-filet pt-8">
          <h3>Pour quelles occasions ?</h3>
          <CheckList colonnes items={[
            "Anniversaire ou fête",
            "Naissance & post-partum",
            "Remerciement ou attention",
            "Préparation d'un événement (mariage, shooting…)",
            "Récupération sportive",
            "Simplement faire du bien",
          ]} />
        </div>
      </Section>

      <Section ton="sable" titre="Prêt(e) à offrir du bien-être ?">
        <P>{"Un message ou un appel suffit : Hilary prépare la carte cadeau et vous l'envoie par e-mail."}</P>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <GiftCardLink href="#demande" placement="bouton_formulaire" className={BOUTON_BRUN}>Offrir un drainage</GiftCardLink>
          <GiftPhoneLink className={TEL}>{PHONE}</GiftPhoneLink>
        </div>
      </Section>
    </>
  );
}
