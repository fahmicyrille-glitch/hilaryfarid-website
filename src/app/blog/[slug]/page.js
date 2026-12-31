import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { JsonLd } from "@/components/ui";
import { hreflangFor } from "@/config/i18n";
import { articles, getArticleBySlug, getAllSlugs } from "@/data/articles";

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

export default function BlogArticle({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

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
      <ArticlePage article={article} articles={articles} />
    </>
  );
}
