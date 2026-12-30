"use client";

import { PHONE_LINK } from "@/config/contact";

/**
 * Lien d'appel dans le contenu des pages carte cadeau (la barre fixe, elle, garde
 * PhoneCallLink). Pousse `carte_cadeau_phone_click`
 * et PAS `phone_call_click`, pour ne pas modifier les conversions Google Ads.
 */
export default function GiftPhoneLink({ className, children, "aria-label": ariaLabel }) {
  const track = () => {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "carte_cadeau_phone_click" });
  };

  return (
    <a href={`tel:${PHONE_LINK}`} onClick={track} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
