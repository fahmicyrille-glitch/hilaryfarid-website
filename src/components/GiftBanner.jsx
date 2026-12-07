// src/components/GiftBanner.jsx
// Bandeau fin de Noël « Offrir un drainage », rendu par Header.
// Présent dès le HTML serveur, hauteur fixe (36 px) et une seule ligne :
// aucun décalage de mise en page. Il n'est pas collant : il défile avec la page,
// et le header collant (top-0) reste visible. Les boutons flottants (bas/droite)
// et la barre mobile (bas) ne sont pas concernés.
import GiftCardLink from "@/components/GiftCardLink";
import { IconGift } from "@/components/icons/UiIcons";
import { SHOW_GIFT_BANNER } from "@/config/giftCard";

export default function GiftBanner({ isEn }) {
  if (!SHOW_GIFT_BANNER) return null;

  const href = isEn ? "/en/carte-cadeau" : "/carte-cadeau";

  return (
    <div className="w-full h-9 bg-primary text-offwhite overflow-hidden" role="region" aria-label={isEn ? "Christmas gift idea" : "Idée cadeau de Noël"}>
      <GiftCardLink
        href={href}
        placement="bandeau"
        className="h-full max-w-[1400px] mx-auto px-4 flex items-center justify-center gap-2 text-[13px] sm:text-sm whitespace-nowrap text-offwhite hover:text-white hover:bg-white/5 transition-colors"
      >
        <IconGift className="w-4 h-4 shrink-0 text-amber-300" />
        {isEn ? (
          <span className="truncate">
            <span className="sm:hidden">Christmas: give a Renata França drainage</span>
            <span className="hidden sm:inline">Christmas gift idea: give a Renata França drainage session</span>
          </span>
        ) : (
          <span className="truncate">
            <span className="sm:hidden">Noël : offrez un drainage Renata França</span>
            <span className="hidden sm:inline">Noël : offrez un drainage Renata França — une séance ou une cure de 5 séances</span>
          </span>
        )}
        <span className="hidden sm:inline font-semibold underline underline-offset-4 shrink-0">
          {isEn ? "Give a drainage session →" : "Offrir un drainage →"}
        </span>
        <span className="sm:hidden font-semibold shrink-0" aria-hidden="true">→</span>
      </GiftCardLink>
    </div>
  );
}
