import BlogPage from "@/components/BlogPage";
import { JsonLd } from "@/components/ui";
import { articles } from "@/data/articles.en";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Hilary Farid Blog — Osteopathy & Renata França Drainage",
  url: "https://www.hilaryfarid-osteopathe.fr/en/blog",
  description: "Advice and articles on infant osteopathy, pregnancy and Renata França drainage.",
  inLanguage: "en",
  author: {
    "@type": "Person",
    "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid",
    name: "Hilary Farid",
  },
};

export default function BlogIndexEn() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <BlogPage articles={articles} lang="en" />
    </>
  );
}
