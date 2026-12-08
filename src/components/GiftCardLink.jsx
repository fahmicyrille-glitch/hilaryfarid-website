"use client";

import Link from "next/link";

/**
 * Lien « Offrir un drainage » avec suivi. Sur le modèle de PhoneCallLink :
 * pousse un NOUVEL événement `carte_cadeau_click` dans le dataLayer.
 * Il ne touche à aucun événement existant (rdv_doctolib_final, rdv_phone,
 * phone_call_click) qui alimentent les conversions Google Ads.
 *
 * placement : header | footer | bandeau | bloc_drainage | bloc_accueil | bouton_formulaire
 */
export default function GiftCardLink({ href, placement, className, children, onClick, "aria-label": ariaLabel }) {
  const track = (e) => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "carte_cadeau_click", placement });
    }
    if (onClick) onClick(e);
  };

  return (
    <Link href={href} onClick={track} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
