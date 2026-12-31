// src/components/Footer.js
"use client";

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

const LIEN = "flex min-h-[44px] items-center text-[16px] leading-[1.3] text-[#F3E6D8] underline-offset-4 hover:text-white hover:underline lg:min-h-[36px]";
const TITRE = "!text-[24px] !text-offwhite";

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
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 px-5 md:grid md:grid-cols-2 md:gap-12 md:px-8 lg:grid-cols-[1.1fr_1fr_0.9fr_1.5fr] lg:gap-14 xl:px-0">
        <div className="flex flex-col gap-2">
          <h2 className={TITRE}>Hilary Farid</h2>
          <p className="text-[16px] leading-normal">
            {isEn
              ? "Osteopath D.O. – Sèvres & Paris 15. Specialising in infants, pregnancy, postpartum care and Renata França method lymphatic drainage. English spoken."
              : "Ostéopathe DO – Sèvres & Paris 15. Spécialisée nourrissons, grossesse, post-accouchement et drainage lymphatique méthode Renata França."}
          </p>
          <p className="text-[15px] font-semibold text-dore">
            {isEn ? "Certified Renata França practitioner" : "Praticienne certifiée Renata França"}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className={TITRE}>{isEn ? "Opening Hours" : "Horaires"}</h2>
          {cabinets.map(([nom, horaires]) => (
            <div key={nom}>
              <h3 className="mb-1.5 !text-[16px] !text-offwhite">{nom}</h3>
              <dl className="text-[15px] leading-[1.8]">
                {horaires.map(({ day, hours }) => (
                  <div key={day} className="flex justify-between gap-3">
                    <dt>{day}</dt>
                    <dd>{hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <button type="button" className={`trigger-booking-modal text-left ${LIEN}`}>
            {isEn ? "Book a slot on Doctolib" : "Réserver un créneau sur Doctolib"}
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className={TITRE}>Contact</h2>
          <Tel source="footer" className={LIEN}>{PHONE}</Tel>
          <Link href={isEn ? "/en/contact" : "/contact"} className={LIEN}>{isEn ? "Contact form" : "Formulaire de contact"}</Link>
          <button type="button" className={`trigger-booking-modal text-left ${LIEN}`}>
            {isEn ? "Book an Appointment" : "Prendre rendez-vous"}
          </button>
          <a href={CLINICS.paris15.mapsUrl} target="_blank" rel="noreferrer" className={LIEN}>{isEn ? "Paris 15 clinic" : "Cabinet Paris 15"}</a>
          <a href={CLINICS.sevres.mapsUrl} target="_blank" rel="noreferrer" className={LIEN}>{isEn ? "Sèvres clinic (92)" : "Cabinet de Sèvres (92)"}</a>
        </div>

        <nav className="flex flex-col gap-1" aria-label={isEn ? "Site navigation" : "Navigation du site"}>
          <h2 className={TITRE}>Navigation</h2>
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
        </nav>

        <p className="border-t border-[#655143] pt-5 text-[14px] leading-normal text-[#D9C4AF] md:col-span-full">
          © {new Date().getFullYear()} Hilary Farid – {isEn ? "Osteopath D.O." : "Ostéopathe DO"}
          <br />
          Sèvres & Paris 15 – {isEn ? "All rights reserved" : "Tous droits réservés"}
        </p>
      </div>
    </footer>
  );
}
