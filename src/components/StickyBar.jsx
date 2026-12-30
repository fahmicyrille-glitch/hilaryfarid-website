"use client";
// src/components/StickyBar.jsx
// Barre fixe du bas, sur téléphone et tablette (< 1024 px) : note ou prix, « Prendre RDV », téléphone.
// Sur ordinateur, ces boutons sont dans l'en-tête (Header.js).

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import PhoneCallLink from "@/components/PhoneCallLink";
import GiftPhoneLink from "@/components/GiftPhoneLink";
import GiftCardLink from "@/components/GiftCardLink";
import { EN_TO_FR } from "@/config/i18n";
import { CLINICS, GLOBAL_REVIEW_COUNT, GLOBAL_REVIEW_RATING, ratingFr } from "@/config/siteConfig";

const FORM_FIELD = "input, textarea, select";

const { paris15, sevres } = CLINICS;
const GLOBAL = { ratingValue: GLOBAL_REVIEW_RATING, reviewCount: GLOBAL_REVIEW_COUNT };

// Par page (chemin français, valable aussi pour /en) : une note, ou un prix et son libellé.
const PRIX = {
  "/drainage": { prix: paris15.prices.drainage, fr: "dès, la séance", en: "from, per session" },
  "/drainage/bienfaits": { prix: paris15.prices.drainage, fr: "dès, la séance", en: "from, per session" },
  "/drainage/paris15": { prix: paris15.prices.drainage, fr: "la séance", en: "per session" },
  "/drainage/sevres": { prix: sevres.prices.drainage, fr: "la séance", en: "per session" },
  "/blog/drainage-renata-franca-methode": { prix: paris15.prices.drainage, fr: "dès, la séance", en: "from, per session" },
  "/carte-cadeau": { prix: paris15.prices.drainage, des: true, fr: "carte cadeau", en: "gift card" },
  "/tarifs": { prix: paris15.prices.child, des: true, fr: "ostéopathie", en: "osteopathy" },
  "/osteopathie": { prix: paris15.prices.adult, fr: "adulte", en: "adult" },
  "/osteopathie/femme-enceinte": { prix: paris15.prices.adult, fr: "la consultation", en: "per consultation" },
  "/osteopathie/sport": { prix: paris15.prices.adult, fr: "la consultation", en: "per consultation" },
  "/osteopathie/nourrisson": { prix: paris15.prices.child, fr: "la consultation", en: "per consultation" },
  "/osteopathie/freins-restrictifs": { prix: paris15.prices.child, fr: "la consultation", en: "per consultation" },
  "/osteopathie/plagiocephalie": { prix: paris15.prices.child, fr: "la consultation", en: "per consultation" },
};
const NOTES = { "/paris15": paris15.rating, "/sevres": sevres.rating, "/contact": null };

const Telephone = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B2C22" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
);

export default function StickyBar() {
  const pathname = usePathname() || "/";
  const isEn = /^\/en(\/|$)/.test(pathname);
  const page = isEn ? EN_TO_FR[pathname] ?? pathname : pathname;

  // La barre disparaît tant qu'un champ de formulaire a le focus (elle recouvrirait le
  // champ et le clavier). Réaffichage différé pour ne pas clignoter d'un champ à l'autre.
  const [fieldFocused, setFieldFocused] = useState(false);
  useEffect(() => {
    let timer;
    const onFocusIn = (e) => {
      if (e.target instanceof Element && e.target.matches(FORM_FIELD)) {
        clearTimeout(timer);
        setFieldFocused(true);
      }
    };
    const onFocusOut = (e) => {
      if (e.target instanceof Element && e.target.matches(FORM_FIELD)) {
        clearTimeout(timer);
        timer = setTimeout(() => setFieldFocused(false), 150);
      }
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const p = PRIX[page];
  const rating = page in NOTES ? NOTES[page] : GLOBAL;
  let haut = null;
  let bas = null;
  if (p) {
    const montant = isEn ? `€${p.prix}` : `${p.prix} €`;
    haut = p.des ? `${isEn ? "from" : "dès"} ${montant}` : montant;
    bas = isEn ? p.en : p.fr;
  } else if (rating) {
    haut = `${isEn ? rating.ratingValue : ratingFr(rating.ratingValue)}/5`;
    bas = `${rating.reviewCount} ${isEn ? "reviews" : "avis"}`;
  }

  const cadeau = page === "/carte-cadeau";
  const action = "flex min-h-[50px] flex-1 items-center justify-center rounded-xl px-3 text-[17px] font-semibold leading-tight text-white";
  const tel = "flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#CBB299]";
  const telLabel = isEn ? "Call Hilary Farid" : "Appeler Hilary Farid";

  return (
    <div
      data-sticky-bar
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E3D3C2] bg-offwhite pb-[env(safe-area-inset-bottom)] transition-opacity duration-200 lg:hidden ${
        fieldFocused ? "invisible opacity-0" : "opacity-100"
      }`}
    >
      <div className="mx-auto flex max-w-[640px] items-center gap-3 px-4 py-2.5">
        {haut && (
          <p className="shrink-0 leading-[1.2]">
            <span className="block whitespace-nowrap font-titres text-[22px] text-brun">{haut}</span>
            <span className="block text-[13px] text-discret">{bas}</span>
          </p>
        )}
        {cadeau ? (
          <GiftCardLink href="#demande" placement="bouton_formulaire" className={`${action} bg-brun hover:bg-lien`}>
            {isEn ? "Give a drainage session" : "Offrir un drainage"}
          </GiftCardLink>
        ) : (
          <button type="button" className={`trigger-booking-modal ${action} bg-doctolib hover:bg-doctolib-dark`}>
            {isEn ? "Book now" : "Prendre RDV"}
          </button>
        )}
        {cadeau ? (
          <GiftPhoneLink className={tel} aria-label={telLabel}><Telephone /></GiftPhoneLink>
        ) : (
          <PhoneCallLink source="mobile_booking_bar" className={tel} aria-label={telLabel}><Telephone /></PhoneCallLink>
        )}
      </div>
    </div>
  );
}
