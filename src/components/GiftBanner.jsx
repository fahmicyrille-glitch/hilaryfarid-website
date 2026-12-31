// src/components/GiftBanner.jsx
// Bandeau permanent « Offrir un drainage », rendu par Header, présent dès le HTML serveur.
// Hauteur fixe et une seule ligne : aucun décalage de mise en page.
import GiftCardLink from "@/components/GiftCardLink";
import { SHOW_GIFT_BANNER } from "@/config/giftCard";

export default function GiftBanner({ isEn }) {
  if (!SHOW_GIFT_BANNER) return null;
  return (
    <div className="sur-sombre h-11 bg-brun text-[14px]" role="region" aria-label={isEn ? "Give a drainage session" : "Offrir un drainage"}>
      <GiftCardLink
        href={isEn ? "/en/carte-cadeau" : "/carte-cadeau"}
        placement="bandeau"
        className="flex h-full items-center justify-center gap-2 whitespace-nowrap px-3 text-[#FBEFE2] hover:text-white"
      >
        <span>
          {isEn ? "Give a Renata França drainage" : "Offrez un drainage Renata França"}
          <span className="hidden md:inline">{isEn ? " — a single session or a course of 5" : " — une séance ou une cure de 5 séances"}</span>
        </span>
        <span className="font-semibold text-dore underline underline-offset-4">
          {isEn ? "Give" : "Offrir"}<span className="hidden md:inline">{isEn ? " a drainage session" : " un drainage"}</span>
        </span>
      </GiftCardLink>
    </div>
  );
}
