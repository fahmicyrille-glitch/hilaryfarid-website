// src/components/ArticleServiceLinks.jsx
// Liens d'un article de blog vers la ou les pages de service correspondantes.
// Fin d'article : tous les articles. Haut d'article : seulement ceux marqués `top`.
import Link from "next/link";

export const SERVICES = {
  "freins-restrictifs-nourrisson": {
    fr: [["/osteopathie/freins-restrictifs", "Consultation freins restrictifs du nourrisson"]],
    en: [["/en/osteopathie/freins-restrictifs", "Tongue-tie and lip-tie consultation"]],
  },
  "plagiocephalie-nourrisson-osteopathe": {
    fr: [["/osteopathie/plagiocephalie", "Consultation tête plate du nourrisson"]],
    en: [["/en/osteopathie/plagiocephalie", "Flat head in infants: the consultation"]],
  },
  "coliques-nourrisson-osteopathie": {
    fr: [["/osteopathie/nourrisson", "Consultation d'ostéopathie pour bébé"]],
    en: [["/en/osteopathie/nourrisson", "Osteopathy consultation for babies"]],
  },
  "osteopathie-femme-enceinte-grossesse": {
    fr: [["/osteopathie/femme-enceinte", "Ostéopathie pendant la grossesse et après l'accouchement"]],
    en: [["/en/osteopathie/femme-enceinte", "Osteopathy during pregnancy and after birth"]],
  },
  "drainage-renata-franca-methode": {
    top: true,
    fr: [
      ["/drainage", "Le drainage brésilien Renata França"],
      ["/drainage/paris15", "Drainage Renata França à Paris 15"],
      ["/drainage/sevres", "Drainage Renata França à Sèvres"],
    ],
    en: [
      ["/en/drainage", "Renata França Brazilian drainage"],
      ["/en/drainage/paris15", "Renata França drainage in Paris 15"],
      ["/en/drainage/sevres", "Renata França drainage in Sèvres"],
    ],
  },
};

export default function ArticleServiceLinks({ slug, lang = "fr", position = "bottom" }) {
  const service = SERVICES[slug];
  if (!service || (position === "top" && !service.top)) return null;
  const isEn = lang === "en";
  return (
    <nav
      aria-label={isEn ? `Related service pages (${position})` : `Pages de service liées (${position === "top" ? "haut" : "fin"} d'article)`}
      className={`${position === "top" ? "mb-8" : "mt-10"} rounded-2xl border border-secondary/30 bg-offwhite p-5 md:p-6`}
    >
      <p className="font-semibold text-primary">{isEn ? "Book or find out more" : "Consulter et réserver"}</p>
      <ul className="mt-2">
        {service[lang].map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="inline-flex items-center min-h-[44px] text-secondary font-semibold underline underline-offset-4 hover:text-primary">
              {label} →
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
