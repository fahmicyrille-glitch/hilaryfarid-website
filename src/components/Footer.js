// src/components/Footer.js
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GiftCardLink from "@/components/GiftCardLink";
import PhoneCallLink from "@/components/PhoneCallLink";
import GiftPhoneLink from "@/components/GiftPhoneLink";
import { PHONE } from "@/config/contact";
import {
  CLINICS,
  HOURS_DISPLAY_PARIS15,
  HOURS_DISPLAY_PARIS15_EN,
  HOURS_DISPLAY_SEVRES,
  HOURS_DISPLAY_SEVRES_EN,
} from "@/config/siteConfig";

const LIEN = "flex min-h-[44px] items-center py-1 text-[16px] leading-[1.3] text-[#F3E6D8] underline-offset-4 hover:text-white hover:underline lg:min-h-[36px]";
const TITRE = "!text-[20px] !text-offwhite lg:!text-[24px]";

/** Bloc replié sous 1024 px (contenu toujours dans le HTML), toujours ouvert et sans bouton au-delà. */
function Pli({ titre, className = "", children }) {
  const ref = useRef(null);
  const [large, setLarge] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const regler = () => {
      setLarge(mq.matches);
      if (ref.current) ref.current.open = mq.matches;
    };
    regler();
    mq.addEventListener("change", regler);
    return () => mq.removeEventListener("change", regler);
  }, []);
  return (
    <details ref={ref} className={`border-b border-[#655143] lg:border-0 ${className}`}>
      <summary
        tabIndex={large ? -1 : undefined}
        className="flex min-h-[56px] items-center justify-between gap-4 lg:pointer-events-none lg:min-h-0"
      >
        {titre}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#E3BE93" strokeWidth="2" strokeLinecap="round" className="faq-plus shrink-0 transition-transform duration-200 lg:hidden" aria-hidden="true">
          <path d="M8 2v12M2 8h12" />
        </svg>
      </summary>
      <div className="pb-5 lg:pb-0">{children}</div>
    </details>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;
  // Pages carte cadeau : leur propre événement d'appel, sans conversion Google Ads.
  const Tel = pathname?.endsWith("/carte-cadeau") ? GiftPhoneLink : PhoneCallLink;

  const navLinks = isEn
    ? [
        ["Home", "/en"],
        ["Osteopathy", "/en/osteopathie"],
        ["Renata França Drainage", "/en/drainage"],
        ["Renata França drainage in Paris 15", "/en/drainage/paris15"],
        ["Renata França drainage in Sèvres", "/en/drainage/sevres"],
        ["Give a drainage session", "/en/carte-cadeau"],
        ["Pricing", "/en/tarifs"],
        ["Blog", "/en/blog"],
        ["Testimonials", "/en/temoignages"],
        ["Sèvres", "/en/sevres"],
        ["Paris 15", "/en/paris15"],
        ["About", "/en/a-propos"],
        ["Contact", "/en/contact"],
        ["Legal Notice", "/en/mentions-legales"],
        ["Privacy Policy", "/en/politique-confidentialite"],
      ]
    : [
        ["Accueil", "/"],
        ["Ostéopathie", "/osteopathie"],
        ["Drainage Renata França", "/drainage"],
        ["Drainage Renata França à Paris 15", "/drainage/paris15"],
        ["Drainage Renata França à Sèvres", "/drainage/sevres"],
        ["Offrir un drainage", "/carte-cadeau"],
        ["Tarifs", "/tarifs"],
        ["Blog", "/blog"],
        ["Témoignages", "/temoignages"],
        ["Sèvres", "/sevres"],
        ["Paris 15", "/paris15"],
        ["À propos", "/a-propos"],
        ["Contact", "/contact"],
        ["Mentions légales", "/mentions-legales"],
        ["Politique de confidentialité", "/politique-confidentialite"],
      ];

  const cabinets = [
    ["Paris 15", isEn ? HOURS_DISPLAY_PARIS15_EN : HOURS_DISPLAY_PARIS15],
    ["Sèvres (92)", isEn ? HOURS_DISPLAY_SEVRES_EN : HOURS_DISPLAY_SEVRES],
  ];

  return (
    // Sous 1024 px, l'espace en bas laisse la place de la barre fixe (StickyBar).
    <footer
      className="sur-sombre bg-brun pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-10 text-[#E9D9C8] lg:pb-10 lg:pt-20"
      aria-label={isEn ? "Footer" : "Pied de page"}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col px-5 md:px-8 lg:grid lg:grid-cols-[1.1fr_1fr_0.9fr_1.5fr] lg:gap-14 xl:px-0">
        <div className="flex flex-col gap-2 border-b border-[#655143] pb-5 lg:border-0 lg:pb-0">
          <h2 className="!text-[24px] !text-offwhite">Hilary Farid</h2>
          <p className="text-[16px] leading-normal">
            {isEn
              ? "Osteopath D.O. – Sèvres & Paris 15. Specialising in infants, pregnancy, postpartum care and Renata França method lymphatic drainage. English spoken."
              : "Ostéopathe DO – Sèvres & Paris 15. Spécialisée nourrissons, grossesse, post-accouchement et drainage lymphatique méthode Renata França."}
          </p>
          <p className="text-[15px] font-semibold text-dore">
            {isEn ? "Certified Renata França practitioner" : "Praticienne certifiée Renata França"}
          </p>
          {/* Toujours visible sur téléphone, sans ouvrir « Contact » */}
          <Tel source="footer" className={`self-start font-semibold underline lg:!hidden ${LIEN}`}>{PHONE}</Tel>
        </div>

        <div className="flex flex-col lg:gap-4">
          <h2 className={`hidden lg:block ${TITRE}`}>{isEn ? "Opening Hours" : "Horaires"}</h2>
          {cabinets.map(([nom, horaires]) => (
            <Pli
              key={nom}
              titre={
                <h3 className="!font-titres !text-[20px] !font-normal !text-offwhite lg:mb-1.5 lg:!font-sans lg:!text-[16px] lg:!font-semibold">
                  <span className="lg:hidden">{isEn ? "Opening Hours" : "Horaires"} </span>
                  {nom}
                </h3>
              }
            >
              <dl className="text-[15px] leading-[1.8]">
                {horaires.map(({ day, hours }) => (
                  <div key={day} className="flex justify-between gap-3">
                    <dt>{day}</dt>
                    <dd>{hours}</dd>
                  </div>
                ))}
              </dl>
            </Pli>
          ))}
          <button type="button" className={`trigger-booking-modal border-b border-[#655143] text-left max-lg:min-h-[56px] lg:border-0 ${LIEN}`}>
            {isEn ? "Book a slot on Doctolib" : "Réserver un créneau sur Doctolib"}
          </button>
        </div>

        <Pli titre={<h2 className={TITRE}>Contact</h2>}>
          <Tel source="footer" className={LIEN}>{PHONE}</Tel>
          <Link href={isEn ? "/en/contact" : "/contact"} className={LIEN}>{isEn ? "Contact form" : "Formulaire de contact"}</Link>
          <button type="button" className={`trigger-booking-modal text-left ${LIEN}`}>
            {isEn ? "Book an Appointment" : "Prendre rendez-vous"}
          </button>
          <a href={CLINICS.paris15.mapsUrl} target="_blank" rel="noreferrer" className={LIEN}>{isEn ? "Paris 15 clinic" : "Cabinet Paris 15"}</a>
          <a href={CLINICS.sevres.mapsUrl} target="_blank" rel="noreferrer" className={LIEN}>{isEn ? "Sèvres clinic (92)" : "Cabinet de Sèvres (92)"}</a>
        </Pli>

        <nav aria-label={isEn ? "Site navigation" : "Navigation du site"}>
          <Pli titre={<h2 className={TITRE}>Navigation</h2>}>
            <ul className="grid grid-cols-2 gap-x-4">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  {href.endsWith("/carte-cadeau") ? (
                    <GiftCardLink href={href} placement="footer" className={LIEN}>{label}</GiftCardLink>
                  ) : (
                    <Link href={href} className={LIEN}>{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </Pli>
        </nav>

        <p className="pt-6 text-[14px] leading-normal text-[#D9C4AF] lg:col-span-full lg:border-t lg:border-[#655143] lg:pt-5">
          © {new Date().getFullYear()} Hilary Farid – {isEn ? "Osteopath D.O." : "Ostéopathe DO"}
          <br />
          Sèvres & Paris 15 – {isEn ? "All rights reserved" : "Tous droits réservés"}
        </p>
      </div>
    </footer>
  );
}
