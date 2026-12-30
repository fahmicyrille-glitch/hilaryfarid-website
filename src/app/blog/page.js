import Image from "next/image";
import Link from "next/link";
import { BookButton, Breadcrumb, Hero, JsonLd, P, Section, TextLink } from "@/components/ui";
import { articles } from "@/data/articles";
import { nb, nbTitre } from "@/lib/typo";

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

// L'article sur le drainage passe en premier, sur fond sombre.
const UNE = "drainage-renata-franca-methode";

export default function BlogPage() {
  const une = articles.find((a) => a.slug === UNE);
  const autres = articles.filter((a) => a.slug !== UNE);
  return (
    <>
      <JsonLd data={SCHEMA} />
      <Hero
        haut={<Breadcrumb items={[["Accueil", "/"], ["Blog"]]} />}
        titre="Blog"
        intro="Conseils sur l'ostéopathie du nourrisson, la grossesse, le drainage Renata França et la santé naturelle, par Hilary Farid, ostéopathe D.O."
      />

      <div className="mx-auto w-full max-w-[1120px] md:px-8 xl:px-0">
        <Link href={`/blog/${une.slug}`} className="group flex flex-col overflow-hidden bg-brun sur-sombre md:grid md:grid-cols-2 md:rounded-2xl">
          <span className="relative block h-[220px] md:h-auto md:min-h-[320px] lg:min-h-[400px]">
            <Image src={une.photo.src} alt={une.photo.alt} fill priority sizes="(min-width: 1184px) 560px, (min-width: 768px) 50vw, 100vw" className={`object-cover ${une.photo.cadrage}`} />
          </span>
          <span className="flex flex-col justify-center gap-2.5 px-5 pb-8 pt-6 md:p-10 lg:gap-4 lg:p-14">
            <span className="text-[14px] font-semibold text-dore">{une.category} · {une.readTime} de lecture</span>
            <h2 className="[text-wrap:wrap] !text-[28px] !text-offwhite decoration-1 underline-offset-4 group-hover:underline lg:!text-[38px]">{nbTitre(une.title)}</h2>
            <span className="text-[16px] leading-normal text-[#E9D9C8] lg:text-[17px]">{nb(une.resume)}</span>
          </span>
        </Link>
      </div>

      <section className="mx-auto w-full max-w-[1120px] px-5 pb-10 pt-2 md:px-8 lg:pb-[88px] lg:pt-8 xl:px-0">
        <ul className="lg:grid lg:grid-cols-2 lg:gap-x-16">
          {autres.map((a) => (
            <li key={a.slug} className="border-b border-sable-filet">
              <Link href={`/blog/${a.slug}`} className="group flex flex-col gap-2 py-6 lg:py-8">
                <span className="text-[14px] font-semibold text-[#8A5A30]">{a.category} · {a.readTime} de lecture</span>
                <h2 className="[text-wrap:wrap] !text-[24px] !leading-[1.2] decoration-1 underline-offset-4 group-hover:underline lg:!text-[28px]">{nbTitre(a.title)}</h2>
                <span className="text-[16px] leading-normal lg:text-[17px]">{nb(a.resume)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Section ton="sable" titre="Une question ? Prenez RDV">
        <P>Consultations à Sèvres et à Paris 15.</P>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <BookButton />
          <TextLink href="/osteopathie" className="md:self-center">Voir les spécialités</TextLink>
        </div>
      </Section>
    </>
  );
}
