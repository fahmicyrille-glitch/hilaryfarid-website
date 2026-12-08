// src/components/GiftDrainageBlock.jsx — Server Component
// Encart « Offrez un drainage Renata França » placé sous le bloc prix / réservation
// des pages drainage. Seul JS : GiftCardLink (suivi carte_cadeau_click, placement
// "bloc_drainage"). Le bouton reste secondaire face au bouton de réservation
// (ambre / texte encre, jamais la couleur Doctolib).
//
// sessionPrices : prix de la séance à afficher.
//   - page d'un cabinet : [{ price: c.price }] → jamais l'autre cabinet (règle de Hilary) ;
//   - page générale /drainage : [{ price: 160, place: "Paris 15" }, { price: 180, place: "Sèvres" }].
// Bouton pleine largeur sur mobile (< 640 px), largeur naturelle au-delà.
// layout : "md" (pleine largeur de carte : bouton à droite du texte dès 768 px) ou
//   "stack" (colonne étroite du hero /drainage, ~450 px : bouton sous le texte,
//   côte à côte, le texte serait écrasé).
import GiftCardLink from "@/components/GiftCardLink";
import { IconGift } from "@/components/icons/UiIcons";
import { SHOW_GIFT_BANNER } from "@/config/giftCard";

const CURE_PRICE = 800;

const T = {
  fr: {
    label: "Idée cadeau",
    season: " · Noël",
    title: "Offrez un drainage Renata França",
    text: "Une séance ou une cure de 5 séances, en carte cadeau envoyée par e-mail. Valable 12 mois, toute l'année.",
    session: "Une séance",
    cure: "Cure de 5 séances",
    eur: (n) => `${n} €`,
    cta: "Offrir un drainage →",
    href: "/carte-cadeau",
  },
  en: {
    label: "Gift idea",
    season: " · Christmas",
    title: "Give a Renata França drainage session",
    text: "A single session or a course of 5, as a gift card sent by email. Valid for 12 months, all year round.",
    session: "Single session",
    cure: "Course of 5 sessions",
    eur: (n) => `€${n}`,
    cta: "Give a drainage session →",
    href: "/en/carte-cadeau",
  },
};

// Classes littérales (Tailwind ne génère que les classes écrites en entier).
const LAYOUT = {
  md: { wrap: "sm:items-start md:flex-row md:items-center md:justify-between", btn: "sm:ml-16 md:ml-0" },
  stack: { wrap: "sm:items-start", btn: "" },
};

export default function GiftDrainageBlock({ isEn = false, sessionPrices, layout = "md", className = "" }) {
  const t = isEn ? T.en : T.fr;
  const l = LAYOUT[layout] ?? LAYOUT.md;
  const sessionText = sessionPrices
    .map(({ price, place }) => (place ? `${t.eur(price)} ${place}` : t.eur(price)))
    .join(" · ");

  return (
    <aside
      aria-label={t.title}
      className={`text-left rounded-2xl border-2 border-amber-300 bg-amber-50 shadow-sm p-5 sm:p-6 text-ink ${className}`}
    >
      <div className={`flex flex-col gap-5 ${l.wrap}`}>
        <div className="flex items-start gap-4 min-w-0">
          {/* Pastille à gauche dès 640 px ; sur mobile, l'icône passe dans l'étiquette
              pour laisser toute la largeur au texte. */}
          <span className="hidden sm:flex w-12 h-12 shrink-0 rounded-full bg-amber-300 text-secondary items-center justify-center shadow-sm">
            <IconGift className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-secondary">
              <span className="sm:hidden w-7 h-7 shrink-0 rounded-full bg-amber-300 flex items-center justify-center">
                <IconGift className="w-4 h-4" />
              </span>
              <span>
                {t.label}
                {SHOW_GIFT_BANNER ? t.season : ""}
              </span>
            </p>
            <p className="mt-1 text-xl font-semibold text-ink leading-snug">{t.title}</p>
            <p className="mt-2 text-sm sm:text-base text-ink/80 leading-relaxed">{t.text}</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
              <li className="rounded-full bg-white border border-amber-300 px-3 py-1">
                {t.session} — {sessionText}
              </li>
              <li className="rounded-full bg-white border border-amber-300 px-3 py-1">
                {t.cure} — {t.eur(CURE_PRICE)}
              </li>
            </ul>
          </div>
        </div>
        <GiftCardLink
          href={t.href}
          placement="bloc_drainage"
          className={`w-full sm:w-auto ${l.btn} shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-full bg-amber-400 text-ink font-bold shadow-sm hover:bg-amber-500 hover:text-ink transition-colors whitespace-nowrap`}
        >
          {t.cta}
        </GiftCardLink>
      </div>
    </aside>
  );
}
