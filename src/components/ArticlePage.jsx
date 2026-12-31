// src/components/ArticlePage.jsx — contenu d'un article, /blog/[slug] et /en/blog/[slug] (composant serveur)
import Image from "next/image";
import { SERVICES } from "@/components/ArticleServiceLinks";
import { dateArticle } from "@/components/BlogPage";
import Faq from "@/components/Faq";
import { Breadcrumb, CheckList, Cta, LinkRows, P, Section, Surtitre, TextLink } from "@/components/ui";
import { ARTICLE_PHOTOS } from "@/data/articlePhotos";
import { nb, nbTitre } from "@/lib/typo";

const T = {
  fr: {
    home: ["Accueil", "/"],
    base: "/blog",
    lecture: (duree) => `${duree} de lecture`,
    locale: "fr-FR",
    titre: "Ostéopathe D.O. — Sèvres & Paris 15",
    services: "Consulter et réserver",
    faq: "Questions fréquentes",
    cta: { titre: "Prendre rendez-vous", texte: "Consultations à Sèvres (92310) et Paris 15 (75015).", bouton: "Prendre RDV sur Doctolib", liens: [["Voir les tarifs", "/tarifs"]] },
    similaires: "Articles similaires",
    lire: "Lire",
    retour: "Retour au blog",
  },
  en: {
    home: ["Home", "/en"],
    base: "/en/blog",
    lecture: (duree) => `${duree} read`,
    locale: "en-GB",
    titre: "Osteopath D.O. — Sèvres & Paris 15",
    services: "Book or find out more",
    faq: "FAQ",
    cta: { titre: "Book an Appointment", texte: "Consultations in Sèvres (92310) and Paris 15 (75015).", bouton: "Book via Doctolib", liens: [["See Pricing", "/en/tarifs"]] },
    similaires: "Related Articles",
    lire: "Read",
    retour: "Back to Blog",
  },
};

// Pas de coche devant une contre-indication ou un signe d'alerte
const ALERTE = /contre-indication|contraindication|sign|risque|risk|trouble|cause/i;

function renderSection(section, i, sections) {
  switch (section.type) {
    case "intro":
      return <p key={i} className="text-[19px] leading-normal text-brun lg:text-[21px]">{nb(section.text)}</p>;
    case "h2":
      return <h2 key={i} className="mt-4 !text-[27px] !leading-[1.18] lg:mt-8 lg:!text-[34px]">{nb(section.text)}</h2>;
    case "h3":
      return <h3 key={i} className="mt-2 lg:mt-4">{nb(section.text)}</h3>;
    case "p":
      return <P key={i}>{section.text}</P>;
    case "ul": {
      const titre = sections.slice(0, i).reverse().find((s) => s.type === "h2")?.text ?? "";
      return <CheckList key={i} items={section.items} neutre={ALERTE.test(titre)} />;
    }
    case "callout":
      return (
        <aside key={i} className="flex flex-col gap-2 rounded-[14px] bg-sable p-5 lg:my-3 lg:p-8">
          {section.title && <h3>{nb(section.title)}</h3>}
          <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(section.text)}</p>
        </aside>
      );
    default:
      return null;
  }
}

export default function ArticlePage({ article, articles, lang = "fr" }) {
  const t = T[lang];
  const photo = ARTICLE_PHOTOS[article.slug];
  const faq = article.sections.filter((s) => s.type === "faq").flatMap((s) => s.items);
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const drainage = article.slug === "drainage-renata-franca-methode";

  return (
    <>
      <Breadcrumb lang={lang} items={[t.home, ["Blog", t.base], [article.title]]} />

      <article>
        <header className="mx-auto flex max-w-[760px] flex-col gap-4 px-5 pb-6 pt-4 md:px-0 lg:gap-6 lg:pb-10 lg:pt-10">
          <Surtitre>
            <>{article.category} · {t.lecture(article.readTime)} · <time dateTime={article.date}>{dateArticle(article.date, t.locale)}</time></>
          </Surtitre>
          <h1 className="text-brun lg:!text-[48px]">{nbTitre(article.title)}</h1>
          <P>{article.excerpt}</P>
          <div className="flex items-center gap-3">
            <span className="relative block h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full">
              <Image src="/hilary.webp" alt="" width={1200} height={900} sizes="187px" className="absolute -left-[37px] -top-[21px] h-[140px] w-[187px] max-w-none" />
            </span>
            <p className="text-[15px] leading-[1.4]">
              <strong className="block text-brun">Hilary Farid</strong>
              {t.titre}
            </p>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1120px] md:px-8 xl:px-0">
          <div className="relative h-[240px] overflow-hidden md:h-[380px] md:rounded-2xl lg:h-[480px]">
            <Image src={photo.src} alt="" fill priority sizes="(min-width: 1184px) 1120px, 100vw" className={`object-cover ${photo.cadrage}`} />
          </div>
        </div>
        <div className="mx-auto flex max-w-[760px] flex-col gap-3.5 px-5 pb-10 pt-7 md:px-0 lg:gap-5 lg:pb-[88px] lg:pt-14">
          {article.sections.map(renderSection)}
        </div>
      </article>

      {faq.length > 0 && (
        <Section etroit colle titre={t.faq}>
          <Faq items={faq} />
        </Section>
      )}

      <Section ton={drainage ? "sable" : "bleu"} split titre={t.services}>
        <LinkRows filet={drainage ? "sable" : "bleu"} liens={SERVICES[article.slug][lang].map(([href, label]) => [label, null, href])} />
      </Section>

      <Cta ton="clair" {...t.cta} />

      <Section ton="sable" titre={t.similaires}>
        <LinkRows liens={related.map((a) => [a.title, a.category, `${t.base}/${a.slug}`, t.lire])} />
        <TextLink href={t.base}>{t.retour}</TextLink>
      </Section>
    </>
  );
}
