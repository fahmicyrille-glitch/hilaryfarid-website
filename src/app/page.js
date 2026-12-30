// src/app/page.js — accueil (composant serveur)
import Image from "next/image";
import Link from "next/link";
import {
  BookButton, Chevron, GiftBlock, Hero, JsonLd, LinkRows, P, RatingLine, Reviews, Section, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema } from "@/config/siteConfig";
import { articles } from "@/data/articles";
import { hreflangFor } from "@/config/i18n";
import { nb } from "@/lib/typo";

export const metadata = {
  alternates: hreflangFor("/"),
};

const HOME_SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/#webpage",
    url: "https://www.hilaryfarid-osteopathe.fr/",
    name: "Hilary Farid – Ostéopathe DO à Sèvres & Paris 15",
    description:
      "Ostéopathie adulte, nourrisson, femme enceinte et sportif. Drainage Renata França. Deux cabinets : Sèvres & Paris 15.",
    mainEntity: {
      "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid",
    },
  },
  clinicSchema("sevres", { withRating: true }),
  clinicSchema("paris15", { withRating: true }),
];

const SOINS = [
  {
    titre: "Ostéopathie D.O.",
    href: "/osteopathie",
    fond: "bg-bleu",
    photo: "/osteopathie/man.webp",
    alt: "Soin d'ostéopathie du dos",
    cadrage: "object-[50%_40%]",
    texte: "Une approche douce et personnalisée pour soulager vos douleurs articulaires, musculaires, et vos troubles digestifs ou liés au stress. Adultes, nourrissons, femmes enceintes et sportifs.",
    prix: CLINICS.paris15.prices.child,
  },
  {
    titre: "Drainage Renata França",
    href: "/drainage",
    fond: "bg-sable",
    photo: "/drainage/carousel/drainage-jambes.webp",
    alt: "Mains en train de drainer une jambe",
    cadrage: "object-[40%_40%]",
    texte: "Une méthode manuelle tonique et précise : des jambes légères, un ventre dégonflé et une vraie sensation de légèreté.",
    prix: CLINICS.paris15.prices.drainage,
  },
];

const BESOINS = [
  ["Bébé et nourrisson", "Coliques, reflux, sommeil, pleurs inexpliqués", "/osteopathie/nourrisson"],
  ["Tête plate du nourrisson", "Plagiocéphalie, idéalement avant 4 mois", "/osteopathie/plagiocephalie"],
  ["Freins restrictifs", "Avant et après la frénectomie", "/osteopathie/freins-restrictifs"],
  ["Grossesse et après l'accouchement", "Dos, bassin, sciatique, confort respiratoire", "/osteopathie/femme-enceinte"],
  ["Sport", "Prévention, blessures, récupération", "/osteopathie/sport"],
  ["Dos, nuque, digestion et stress", "Toutes les indications de l'ostéopathie", "/osteopathie"],
];

const CABINETS = [
  { cle: "paris15", href: "/paris15", photo: "/cabinet-paris15/cabinet-paris15-1.webp", alt: "Le cabinet de Paris 15" },
  { cle: "sevres", href: "/sevres", photo: "/cabinet-sevres/cabinet-sevres-2.webp", alt: "Le cabinet de Sèvres" },
];

const ARTICLES = [
  ["Freins restrictifs chez le nourrisson", "freins-restrictifs-nourrisson"],
  ["Plagiocéphalie positionnelle", "plagiocephalie-nourrisson-osteopathe"],
  ["Drainage Renata França : le guide 2026", "drainage-renata-franca-methode"],
].map(([titre, slug]) => [
  titre,
  `${articles.find((a) => a.slug === slug).readTime} de lecture`,
  `/blog/${slug}`,
]);

export default function Home() {
  return (
    <>
      <JsonLd data={HOME_SCHEMAS} />
      <Hero
        photo="/noResize_hilary.webp"
        alt="Hilary Farid, ostéopathe D.O., dans son cabinet"
        cadre="h-[330px] object-[50%_15%]"
        // Téléphone : photo agrandie et décalée, pour sortir le squelette du cadre.
        zoom="absolute left-0 top-0 aspect-[4/3] w-[max(153%,560px)] -translate-x-[17%] -translate-y-[19.5%] md:inset-0 md:aspect-auto md:w-full md:transform-none"
        largeurMobile="153vw"
        titre="Ostéopathe D.O. à Sèvres (92) & Paris 15"
        intro="Soulagez vos douleurs grâce à l'ostéopathie, et retrouvez légèreté et vitalité avec la méthode Renata França."
        pied={<>Mutuelles acceptées<br />Diplômée IDO Paris, praticienne certifiée Renata França</>}
      >
        <RatingLine />
        <BookButton>Prendre rendez-vous</BookButton>
      </Hero>

      {/* Les deux soins : bleu doux pour l'ostéopathie, sable pour le drainage */}
      <div className="mx-auto grid max-w-[1120px] md:grid-cols-2 md:gap-6 md:px-8 md:pb-6 lg:gap-8 xl:px-0">
        {SOINS.map((s) => (
          <section key={s.href} className={`relative flex flex-col overflow-hidden md:rounded-2xl ${s.fond}`}>
            <div className="relative h-[230px] w-full lg:h-[300px]">
              <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 1184px) 544px, (min-width: 768px) 50vw, 100vw" className={`object-cover ${s.cadrage}`} />
            </div>
            <div className="flex flex-1 flex-col gap-3 px-5 pb-[34px] pt-[26px] lg:gap-4 lg:p-10">
              <h2 className="lg:!text-[34px]">{s.titre}</h2>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(s.texte)}</p>
              <p className="mt-auto flex items-center justify-between gap-3">
                <span className="text-[16px] font-semibold text-brun">à partir de {nb(euros(s.prix))}</span>
                <Link href={s.href} aria-label={`Découvrir : ${s.titre}`} className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-lien underline underline-offset-4 after:absolute after:inset-0 hover:text-brun">
                  Découvrir
                </Link>
              </p>
            </div>
          </section>
        ))}
      </div>

      <Section titre="Pour qui, pour quoi ?">
        <LinkRows liens={BESOINS} colonnes />
      </Section>

      <Reviews
        ville
        avis={[["Lucie C.", "paris15"], ["Léa I.", "paris15"], ["Fred G.", "sevres"]]}
      />

      <Section titre="Deux cabinets" sous={<P>Plus de 2000 patients accompagnés.</P>}>
        <div className="grid gap-[26px] md:grid-cols-2 lg:gap-8">
          {CABINETS.map(({ cle, href, photo, alt }) => {
            const { label, streetLine, postalAddress: a } = CLINICS[cle];
            return (
              <Link key={cle} href={href} className="group flex flex-col text-texte">
                <span className="relative block h-[220px] overflow-hidden rounded-[14px] lg:h-[340px] lg:rounded-2xl">
                  <Image src={photo} alt={alt} fill sizes="(min-width: 1184px) 544px, (min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_60%]" />
                </span>
                <span className="flex items-center justify-between gap-3 pt-3.5">
                  <span>
                    <span className="block font-titres text-[24px] leading-[1.2] text-brun decoration-1 underline-offset-4 group-hover:underline lg:text-[28px]">{label}</span>
                    <span className="text-[16px]">{streetLine}, {a.postalCode} {a.addressLocality}</span>
                  </span>
                  <Chevron />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <GiftBlock placement="bloc_accueil" />

      <Section titre="Articles et conseils santé" split colle>
        <LinkRows liens={ARTICLES} />
      </Section>

      <Section ton="sable" titre="Prêt(e) à prendre soin de vous ?" sous={<P>Une première séance permet déjà de faire le point, que ce soit pour des douleurs ou pour un drainage Renata França.</P>}>
        <div><BookButton>Prendre rendez-vous</BookButton></div>
      </Section>
    </>
  );
}
