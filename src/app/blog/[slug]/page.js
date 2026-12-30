import Image from "next/image";
import { notFound } from "next/navigation";
import { SERVICES } from "@/components/ArticleServiceLinks";
import Faq from "@/components/Faq";
import {
  BookButton, Breadcrumb, CabinetCards, CheckList, JsonLd, LinkRows, Mention, P, Section, TextLink,
} from "@/components/ui";
import { hreflangFor } from "@/config/i18n";
import { articles, getArticleBySlug, getAllSlugs } from "@/data/articles";
import { nb, nbTitre } from "@/lib/typo";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: `${article.title} | Hilary Farid`,
    description: article.description,
    alternates: {
      canonical: `https://www.hilaryfarid-osteopathe.fr/blog/${article.slug}`,
      ...hreflangFor(`/blog/${article.slug}`),
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://www.hilaryfarid-osteopathe.fr/blog/${article.slug}`,
      images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
      type: "article",
      publishedTime: article.date,
    },
  };
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

// Pas de coche devant une contre-indication ou un signe d'alerte
const ALERTE = /contre-indication|sign|risque|trouble|cause/i;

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

export default function ArticlePage({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const drainage = article.category === "Drainage";
  const { photo } = article;
  const faq = article.sections.filter((s) => s.type === "faq").flatMap((s) => s.items);
  const services = SERVICES[article.slug].fr;
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const SITE = "https://www.hilaryfarid-osteopathe.fr";
  const articleUrl = `${SITE}/blog/${article.slug}`;
  const articleImage = article.image
    ? `${SITE}${article.image}`
    : `${SITE}/og-image.webp`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      image: articleImage,
      datePublished: article.date,
      author: {
        "@type": "Person",
        "@id": `${SITE}/#hilary-farid`,
        name: "Hilary Farid",
        jobTitle: "Ostéopathe D.O.",
      },
      publisher: {
        "@type": "Organization",
        name: "Hilary Farid – Ostéopathe D.O.",
        url: SITE,
        logo: { "@type": "ImageObject", url: `${SITE}/hilary-logo.svg` },
      },
      mainEntityOfPage: articleUrl,
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <Breadcrumb items={[["Accueil", "/"], ["Blog", "/blog"], [article.titreCourt]]} />

      <article>
        <header className="mx-auto flex max-w-[760px] flex-col gap-4 px-5 pb-6 pt-4 md:px-0 lg:gap-6 lg:pb-10 lg:pt-10">
          <p className="text-[14px] font-semibold text-[#8A5A30] lg:text-[16px]">{article.category} · {article.readTime} de lecture</p>
          <h1 className="text-brun lg:!text-[48px]">{nbTitre(article.title)}</h1>
          <P>{article.excerpt}</P>
          <div className="flex items-center gap-3">
            <span className="relative block h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full">
              <Image src="/hilary.webp" alt="Hilary Farid" width={1200} height={900} sizes="187px" className="absolute -left-[37px] -top-[21px] h-[140px] w-[187px] max-w-none" />
            </span>
            <p className="text-[15px] leading-[1.4]">
              <strong className="block text-brun">Hilary Farid</strong>
              Ostéopathe D.O., <time dateTime={article.date}>{formatDate(article.date)}</time>
            </p>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1120px] md:px-8 xl:px-0">
          <div className="relative h-[240px] overflow-hidden md:h-[380px] md:rounded-2xl lg:h-[480px]">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1184px) 1120px, 100vw" className={`object-cover ${photo.cadrage}`} />
          </div>
        </div>
        <div className="mx-auto flex max-w-[760px] flex-col gap-3.5 px-5 pb-10 pt-7 md:px-0 lg:gap-5 lg:pb-[88px] lg:pt-14">
          {article.sections.map(renderSection)}
        </div>
      </article>

      {drainage ? (
        <Section ton="sable" titre="Choisissez votre cabinet">
          <CabinetCards />
          <TextLink href="/drainage">Le drainage brésilien Renata França</TextLink>
        </Section>
      ) : (
        <Section ton="bleu" split titre="Consulter et réserver">
          <LinkRows filet="bleu" liens={services.map(([href, label]) => [label, null, href])} />
        </Section>
      )}

      {faq.length > 0 && (
        <Section etroit titre="Questions fréquentes">
          <Faq items={faq} />
        </Section>
      )}

      <Section ton="sable" titre="Prendre rendez-vous">
        <P>Consultations à Sèvres et à Paris 15.</P>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <BookButton />
          <TextLink href="/tarifs" className="md:self-center">Voir les tarifs</TextLink>
        </div>
      </Section>

      <Section titre="Articles similaires">
        <LinkRows liens={related.map((a) => [a.titreCourt, `${a.readTime} de lecture`, `/blog/${a.slug}`])} />
      </Section>
      <Mention type={drainage ? "drainage" : "osteo"} />
    </>
  );
}
