import Image from "next/image";
import Link from "next/link";
import StatsBand from "@/components/StatsBand";
import {
  BookButton, Cta, GiftLink, Hero, InfoRows, JsonLd, LinkRows, P, Petit, RatingLine, Reviews, Section,
  Surtitre, TextLink, WRAP, euros,
} from "@/components/ui";
import { articles } from "@/data/articles";
import { CLINICS, clinicSchema, RENATA_OFFICIAL_URL } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";
import { nb, nbTitre } from "@/lib/typo";
import { REVIEWS_HOME } from "@/data/googleReviews";

export const metadata = {
  alternates: hreflangFor("/"),
};

const P15 = CLINICS.paris15.prices;

// Bleu doux pour l'ostéopathie, sable pour le drainage
const SOINS = [
  { titre: "Ostéopathie D.O", prix: `à partir de ${euros(P15.child)}`, texte: "Une approche douce et personnalisée pour soulager vos douleurs articulaires, musculaires, et vos troubles digestifs ou liés au stress. Prise en charge des adultes, nourrissons, femmes enceintes et sportifs.", lien: "Découvrir l'ostéopathie", href: "/osteopathie", fond: "bg-bleu", photo: "/osteopathie/man.webp", alt: "Douleurs cervicales soulagées par l'ostéopathie", cadrage: "object-[50%_40%]" },
  { titre: "Drainage Renata França", prix: `à partir de ${euros(P15.drainage)}`, texte: "Un massage manuel tonique et exclusif aux résultats immédiats. Idéal pour lutter contre la rétention d'eau, obtenir des jambes légères, un ventre dégonflé et relancer le métabolisme.", lien: "Tout savoir sur le drainage Renata", href: "/drainage", fond: "bg-sable", photo: "/drainage/carousel/drainage-jambes.webp", alt: "Séance de drainage Renata França sur les jambes – cabinet Hilary Farid", cadrage: "object-[40%_40%]" },
];

const BESOINS = [
  ["Ostéopathe pour bébé", null, "/osteopathie/nourrisson"],
  ["Grossesse et après l'accouchement", null, "/osteopathie/femme-enceinte"],
  ["Ostéopathie du sport", null, "/osteopathie/sport"],
  ["Tête plate du nourrisson", null, "/osteopathie/plagiocephalie"],
  ["Freins restrictifs", null, "/osteopathie/freins-restrictifs"],
];

const CABINETS = [
  {
    titre: "Cabinet de Sèvres", ville: "Sèvres – 92310", adresse: "104 Grande Rue, 92310 Sèvres", voir: "Voir le cabinet", href: "/sevres", carte: CLINICS.sevres.mapsUrl,
    photos: [["/cabinet-sevres/cabinet-sevres-1.webp", "Salle de consultation du cabinet d'ostéopathie à Sèvres – Hilary Farid"], ["/cabinet-sevres/cabinet-sevres-2.webp", "Table de soin ostéopathie cabinet Sèvres"], ["/cabinet-sevres/cabinet-sevres-3.webp", "Salle d'attente cabinet Sèvres"]],
  },
  {
    titre: "Cabinet Paris 15", ville: "Paris 15 – 75015", adresse: "28 Rue Letellier, 75015 Paris", voir: "Voir le cabinet", href: "/paris15", carte: CLINICS.paris15.mapsUrl,
    photos: [["/cabinet-paris15/cabinet-paris15-1.webp", "Salle de consultation du cabinet d'ostéopathie Paris 15 – Hilary Farid"], ["/cabinet-paris15/cabinet-paris15-2.webp", "Table de soin ostéopathie cabinet Paris 15"], ["/cabinet-paris15/cabinet-paris15-3.webp", "Salle d'attente cabinet Paris 15"]],
  },
];

const SCHEMAS = [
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

export default function Home() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, ostéopathe et praticienne Renata França à Sèvres et Paris 15"
        cadre="h-[330px] object-[50%_24%]"
        titre="Ostéopathe D.O. à Sèvres (92) & Paris 15"
        pied="Diplômée IDO Paris · Certifiée Renata França · Mutuelles acceptées"
      >
        <p className="-mt-2 text-[19px] font-semibold leading-snug text-brun lg:text-[22px]">Ostéopathie douce & Drainage Renata França</p>
        <P>{"Hilary Farid vous accompagne à Sèvres (92) et Paris 15 avec une prise en charge globale : soulagez vos douleurs grâce à l'ostéopathie, et retrouvez légèreté et vitalité avec la méthode Renata França."}</P>
        <RatingLine />
        <BookButton>Prendre rendez-vous</BookButton>
        <div className="flex flex-wrap gap-x-7">
          <TextLink href="/drainage">Le Drainage Renata França</TextLink>
          <TextLink href={RENATA_OFFICIAL_URL}>Praticienne certifiée Renata França</TextLink>
        </div>
      </Hero>

      <div className="mx-auto grid max-w-[1120px] md:grid-cols-2 md:gap-6 md:px-8 lg:gap-8 xl:px-0">
        {SOINS.map((s) => (
          <section key={s.href} className={`relative flex flex-col overflow-hidden md:rounded-2xl ${s.fond}`}>
            <div className="relative h-[230px] w-full lg:h-[300px]">
              <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 1184px) 544px, (min-width: 768px) 50vw, 100vw" className={`object-cover ${s.cadrage}`} />
            </div>
            <div className="flex flex-1 flex-col gap-3 px-5 pb-[34px] pt-[26px] lg:gap-4 lg:p-10">
              <h3 className="!font-titres !text-[28px] !font-normal !leading-[1.15] lg:!text-[34px]">{s.titre}</h3>
              <p className="text-[16px] font-semibold text-brun">{nb(s.prix)}</p>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(s.texte)}</p>
              <Link href={s.href} className="mt-auto inline-flex min-h-[44px] items-center self-start text-[16px] font-semibold text-lien underline underline-offset-4 after:absolute after:inset-0 hover:text-brun">
                {s.lien}
              </Link>
            </div>
          </section>
        ))}
      </div>

      <div className="md:pt-6 lg:pt-8">
        <div className={WRAP}>
          <div className="flex flex-col gap-2 border-t border-sable-filet py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:border-t-0">
            <p className="max-w-[60ch] text-[16px] leading-[1.55] lg:text-[17px]">Offrir un drainage — une séance ou une cure de 5 séances, en carte cadeau envoyée par e-mail.</p>
            <GiftLink href="/carte-cadeau" placement="bloc_accueil">Offrir un drainage</GiftLink>
          </div>
        </div>
      </div>

      <section className="bg-sable py-10 lg:py-14">
        <div className={WRAP}><StatsBand /></div>
      </section>

      <Section titre="Quand consulter en ostéopathie ?" sous={<P>{"L'ostéopathie aide à soulager de nombreux troubles fonctionnels, que ce soit après un faux mouvement, une grossesse, une pratique sportive intensive, ou un trop-plein de stress."}</P>}>
        <InfoRows
          colonnes
          lignes={[
            ["Douleurs & posture", "Maux de dos, nuque, épaules, sciatiques, blocages, tensions récurrentes, migraines…"],
            ["Nourrissons & enfants", "Plagiocéphalie, coliques, reflux, troubles du sommeil, pleurs inexpliqués…"],
            ["Grossesse & post-partum", "Lombalgies, préparation du bassin, sciatique, confort respiratoire…"],
            ["Digestion & stress", "Troubles digestifs, ballonnements, anxiété, sommeil agité, fatigue…"],
          ]}
        />
        <TextLink href="/osteopathie">{"Toutes les indications de l'ostéopathie"}</TextLink>
      </Section>

      <Section ton="bleu" split titre="Consultations par besoin">
        <LinkRows liens={BESOINS} filet="bleu" />
      </Section>

      <Reviews avis={REVIEWS_HOME} premiers={["Léa I.", "Laures", "Taraina F."]}>
        <BookButton>Prendre rendez-vous</BookButton>
      </Reviews>

      <Section titre="Nos cabinets de consultation" sous={<P>{"Séances d'ostéopathie et de drainage Renata França à Sèvres et Paris 15."}</P>}>
        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {CABINETS.map((c) => (
            <div key={c.titre} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                {c.photos.map(([src, alt], i) => (
                  <div key={src} className={`relative overflow-hidden rounded-[12px] ${i ? "h-[120px] lg:h-[180px]" : "col-span-2 h-[220px] lg:h-[320px]"}`}>
                    <Image src={src} alt={alt} fill sizes="(min-width: 1184px) 544px, (min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_60%]" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col pt-1">
                <Surtitre>{c.ville}</Surtitre>
                <h3 className="!font-titres !text-[24px] !font-normal lg:!text-[28px]">{c.titre}</h3>
                <p className="text-[16px]">{c.adresse}</p>
                <p className="flex flex-wrap gap-x-7">
                  <TextLink href={c.href}>{c.voir}</TextLink>
                  <TextLink href={c.carte}>Google Maps</TextLink>
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section colle titre="Articles & conseils santé" sous={<P>Nourrisson, grossesse, freins restrictifs, drainage Renata França — des ressources pour mieux comprendre votre santé.</P>}>
        <ul className="border-t border-sable-filet lg:grid lg:grid-cols-3 lg:gap-x-10 lg:border-t-0">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug} className="border-b border-sable-filet">
              <Link href={`/blog/${a.slug}`} className="group flex h-full flex-col gap-2 py-6">
                <Surtitre>{`${a.category} · ${a.readTime}`}</Surtitre>
                <h3 className="[text-wrap:wrap] !text-[20px] !leading-[1.3] decoration-1 underline-offset-4 group-hover:underline">{nbTitre(a.title)}</h3>
                <span className="text-[16px] leading-normal">{nb(a.excerpt)}</span>
                <span className="mt-auto pt-1 text-[16px] font-semibold text-lien underline underline-offset-4">{"Lire l'article"}</span>
              </Link>
            </li>
          ))}
        </ul>
        <TextLink href="/blog">Voir tous les articles</TextLink>
      </Section>

      <Cta titre="Prêt(e) à prendre soin de vous ?" texte="Une première séance permet déjà de faire le point, que ce soit pour des douleurs ou pour un drainage Renata França." bouton="Prendre rendez-vous">
        <Petit>{"En ligne sur Doctolib ou par téléphone — c'est vous qui choisissez."}</Petit>
      </Cta>
    </>
  );
}
