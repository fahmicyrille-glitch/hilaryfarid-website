import BlogPage from "@/components/BlogPage";
import { JsonLd } from "@/components/ui";
import { articles } from "@/data/articles";

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog Hilary Farid — Ostéopathie & Drainage Renata França",
  url: "https://www.hilaryfarid-osteopathe.fr/blog",
  description: "Conseils et articles sur l'ostéopathie nourrisson, la grossesse, le drainage Renata França.",
  author: {
    "@type": "Person",
    "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid",
    name: "Hilary Farid",
  },
};

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <BlogPage articles={articles} />
    </>
  );
}
