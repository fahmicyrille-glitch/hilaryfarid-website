// src/components/BlogPage.jsx — contenu de /blog et /en/blog (composant serveur)
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, Cta, Hero, Surtitre } from "@/components/ui";
import { ARTICLE_PHOTOS } from "@/data/articlePhotos";
import { nb, nbTitre } from "@/lib/typo";

const T = {
  fr: {
    home: ["Accueil", "/"],
    base: "/blog",
    sur: "Conseils & informations",
    intro: "Articles de conseils sur l'ostéopathie nourrisson, la grossesse, le drainage Renata França et la santé naturelle — par Hilary Farid, ostéopathe D.O.",
    lecture: (duree) => `${duree} de lecture`,
    locale: "fr-FR",
    lire: "Lire l'article",
    cta: { titre: "Une question ? Prenez RDV", texte: "Consultations à Sèvres (92310) et Paris 15 (75015).", bouton: "Prendre RDV sur Doctolib", liens: [["Nos spécialités", "/osteopathie"]] },
  },
  en: {
    home: ["Home", "/en"],
    base: "/en/blog",
    sur: "Advice & Information",
    intro: "Articles and advice on infant osteopathy, pregnancy, Renata França drainage and natural health — by Hilary Farid, Osteopath D.O.",
    lecture: (duree) => `${duree} read`,
    locale: "en-GB",
    lire: "Read article",
    cta: { titre: "Have a question? Book an appointment", texte: "Consultations in Sèvres (92310) and Paris 15 (75015).", bouton: "Book via Doctolib", liens: [["Our Specialties", "/en/osteopathie"]] },
  },
};

// L'article sur le drainage passe en premier, sur fond sombre.
const UNE = "drainage-renata-franca-methode";

export const dateArticle = (date, locale) =>
  new Date(date).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage({ articles, lang = "fr" }) {
  const t = T[lang];
  const une = articles.find((a) => a.slug === UNE);
  const autres = articles.filter((a) => a.slug !== UNE);
  const photo = ARTICLE_PHOTOS[UNE];
  return (
    <>
      <Hero haut={<Breadcrumb lang={lang} items={[t.home, ["Blog"]]} />} sur={t.sur} titre="Blog" intro={t.intro} />

      <div className="mx-auto w-full max-w-[1120px] md:px-8 xl:px-0">
        <Link href={`${t.base}/${une.slug}`} className="group flex flex-col overflow-hidden bg-brun sur-sombre md:grid md:grid-cols-2 md:rounded-2xl">
          <span className="relative block h-[220px] md:h-auto md:min-h-[320px] lg:min-h-[400px]">
            <Image src={photo.src} alt="" fill priority sizes="(min-width: 1184px) 560px, (min-width: 768px) 50vw, 100vw" className={`object-cover ${photo.cadrage}`} />
          </span>
          <span className="flex flex-col justify-center gap-2.5 px-5 pb-8 pt-6 md:p-10 lg:gap-4 lg:p-14">
            <span className="text-[14px] font-semibold text-dore">
              {une.category} · {t.lecture(une.readTime)} · <time dateTime={une.date}>{dateArticle(une.date, t.locale)}</time>
            </span>
            <h2 className="[text-wrap:wrap] !text-[28px] !text-offwhite decoration-1 underline-offset-4 group-hover:underline lg:!text-[38px]">{nbTitre(une.title)}</h2>
            <span className="text-[16px] leading-normal text-[#E9D9C8] lg:text-[17px]">{nb(une.excerpt)}</span>
            <span className="text-[16px] font-semibold text-dore underline underline-offset-4">{t.lire}</span>
          </span>
        </Link>
      </div>

      <section className="mx-auto w-full max-w-[1120px] px-5 pb-10 pt-2 md:px-8 lg:pb-[88px] lg:pt-8 xl:px-0">
        <ul className="lg:grid lg:grid-cols-2 lg:gap-x-16">
          {autres.map((a) => (
            <li key={a.slug} className="border-b border-sable-filet">
              <Link href={`${t.base}/${a.slug}`} className="group flex h-full flex-col gap-2 py-6 lg:py-8">
                <Surtitre className="lg:!text-[14px]">
                  <>{a.category} · {t.lecture(a.readTime)} · <time dateTime={a.date}>{dateArticle(a.date, t.locale)}</time></>
                </Surtitre>
                <h2 className="[text-wrap:wrap] !text-[24px] !leading-[1.2] decoration-1 underline-offset-4 group-hover:underline lg:!text-[28px]">{nbTitre(a.title)}</h2>
                <span className="text-[16px] leading-normal lg:text-[17px]">{nb(a.excerpt)}</span>
                <span className="mt-auto pt-1 text-[16px] font-semibold text-lien underline underline-offset-4">{t.lire}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Cta {...t.cta} />
    </>
  );
}
