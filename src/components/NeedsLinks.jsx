// src/components/NeedsLinks.jsx — bloc « Consultations par besoin » de l'accueil (FR et EN)
import Link from "next/link";

const CONTENT = {
  fr: {
    title: "Consultations par besoin",
    links: [
      ["/osteopathie/nourrisson", "Ostéopathe pour bébé"],
      ["/osteopathie/femme-enceinte", "Grossesse et après l'accouchement"],
      ["/osteopathie/sport", "Ostéopathie du sport"],
      ["/osteopathie/plagiocephalie", "Tête plate du nourrisson"],
      ["/osteopathie/freins-restrictifs", "Freins restrictifs"],
    ],
  },
  en: {
    title: "Consultations by need",
    links: [
      ["/en/osteopathie/nourrisson", "Osteopath for babies"],
      ["/en/osteopathie/femme-enceinte", "Pregnancy and after birth"],
      ["/en/osteopathie/sport", "Sports osteopathy"],
      ["/en/osteopathie/plagiocephalie", "Flat head in infants"],
      ["/en/osteopathie/freins-restrictifs", "Tongue-tie and lip-tie"],
    ],
  },
};

export default function NeedsLinks({ lang = "fr" }) {
  const { title, links } = CONTENT[lang];
  return (
    <section className="pb-14 md:pb-20 px-6 bg-offwhite">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-primary text-center">{title}</h2>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
          {links.map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="h-full min-h-[56px] flex items-center justify-between gap-3 rounded-2xl bg-white border border-light/80 shadow-sm px-5 py-4 font-semibold text-primary hover:border-secondary hover:text-secondary transition-colors"
              >
                {label} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
