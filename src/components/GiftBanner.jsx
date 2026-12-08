// src/components/GiftBanner.jsx
// Bandeau de Noël « Offrir un drainage », rendu par Header.
// Présent dès le HTML serveur, hauteur fixe (44 px mobile, 48 px ordinateur) et une
// seule ligne : aucun décalage de mise en page. Il n'est pas collant : il défile avec
// la page, et le header collant (top-0) reste visible. Les boutons flottants
// (bas/droite) et la barre mobile (bas) ne sont pas concernés.
//
// Couleurs (contraste WCAG) :
//   fond ambre #FCD34D (amber-300) / texte #1E293B (ink)        : 10,15:1
//   pastille blanche #FFFFFF / texte #7B5A3E (secondary)       :  6,22:1
// Le texte reste tronqué (…) plutôt que la pastille si la largeur manque.
import GiftCardLink from "@/components/GiftCardLink";
import { IconGift } from "@/components/icons/UiIcons";
import { SHOW_GIFT_BANNER } from "@/config/giftCard";

const TXT = {
  fr: {
    region: "Idée cadeau de Noël",
    short: "Noël : offrez un drainage",
    medium: "Noël : offrez un drainage Renata França",
    long: "Noël : offrez un drainage Renata França — une séance ou une cure de 5 séances",
    btnShort: "Offrir →",
    btn: "Offrir un drainage →",
  },
  en: {
    region: "Christmas gift idea",
    short: "Christmas: give a drainage",
    medium: "Christmas: give a Renata França drainage",
    long: "Christmas gift idea: give a Renata França drainage session",
    btnShort: "Give →",
    btn: "Give a drainage session →",
  },
};

export default function GiftBanner({ isEn }) {
  if (!SHOW_GIFT_BANNER) return null;

  const t = isEn ? TXT.en : TXT.fr;
  const href = isEn ? "/en/carte-cadeau" : "/carte-cadeau";

  return (
    <div
      className="w-full h-11 sm:h-12 bg-amber-300 text-ink border-b border-amber-400 overflow-hidden"
      role="region"
      aria-label={t.region}
    >
      <GiftCardLink
        href={href}
        placement="bandeau"
        className="h-full max-w-[1400px] mx-auto px-3 sm:px-4 flex items-center justify-center gap-2 sm:gap-3 whitespace-nowrap text-ink hover:text-ink hover:bg-amber-200/60 transition-colors"
      >
        <IconGift className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-secondary" />
        <span className="min-w-0 truncate text-sm sm:text-[15px] lg:text-base font-semibold">
          <span className="sm:hidden">{t.short}</span>
          <span className="hidden sm:inline lg:hidden">{t.medium}</span>
          <span className="hidden lg:inline">{t.long}</span>
        </span>
        <span className="shrink-0 inline-flex items-center h-8 sm:h-9 px-3 sm:px-4 rounded-full bg-white text-secondary text-sm sm:text-[15px] font-bold border border-amber-500/60 shadow-sm">
          <span className="sm:hidden">{t.btnShort}</span>
          <span className="hidden sm:inline">{t.btn}</span>
        </span>
      </GiftCardLink>
    </div>
  );
}
