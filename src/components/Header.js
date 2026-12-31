"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { IconChevronDown, FlagFR, FlagGB } from "@/components/icons/UiIcons";
import { PHONE } from "@/config/contact";
import { getAlternatePath } from "@/config/i18n";
import GiftBanner from "@/components/GiftBanner";
import GiftCardLink from "@/components/GiftCardLink";
import PhoneCallLink from "@/components/PhoneCallLink";
import { SHOW_GIFT_BANNER } from "@/config/giftCard";

// Groupes du menu, identiques sur téléphone (liste complète) et ordinateur (volets).
// 3e élément "gift" : lien suivi (carte_cadeau_click), mis en avant via SHOW_GIFT_BANNER.
const NAV = [
  {
    label: "Ostéopathie",
    href: "/osteopathie",
    sub: [
      ["Tous les soins", "/osteopathie"],
      ["Nourrisson", "/osteopathie/nourrisson"],
      ["Freins restrictifs", "/osteopathie/freins-restrictifs"],
      ["Plagiocéphalie", "/osteopathie/plagiocephalie"],
      ["Grossesse & Post-partum", "/osteopathie/femme-enceinte"],
      ["Sport", "/osteopathie/sport"],
    ],
  },
  {
    label: "Drainage Renata França",
    href: "/drainage",
    sub: [
      ["La méthode", "/drainage"],
      ["À Paris 15", "/drainage/paris15"],
      ["À Sèvres", "/drainage/sevres"],
      ["Bienfaits", "/drainage/bienfaits"],
      ["Offrir un drainage", "/carte-cadeau", "gift"],
    ],
  },
  {
    label: "Cabinets",
    href: null,
    sub: [
      ["Sèvres (92)", "/sevres"],
      ["Paris 15", "/paris15"],
    ],
  },
  {
    label: "Informations",
    href: null,
    sub: [
      ["Tarifs", "/tarifs"],
      ["À propos", "/a-propos"],
      ["Témoignages", "/temoignages"],
      ["Blog", "/blog"],
      ["Contact", "/contact"],
    ],
  },
];

const NAV_EN = [
  {
    label: "Osteopathy",
    href: "/en/osteopathie",
    sub: [
      ["All Treatments", "/en/osteopathie"],
      ["Infants", "/en/osteopathie/nourrisson"],
      ["Tongue/Lip Ties", "/en/osteopathie/freins-restrictifs"],
      ["Flat Head Syndrome", "/en/osteopathie/plagiocephalie"],
      ["Pregnancy & Postpartum", "/en/osteopathie/femme-enceinte"],
      ["Sport", "/en/osteopathie/sport"],
    ],
  },
  {
    label: "Renata França Drainage",
    href: "/en/drainage",
    sub: [
      ["The Method", "/en/drainage"],
      ["In Paris 15", "/en/drainage/paris15"],
      ["In Sèvres", "/en/drainage/sevres"],
      ["Benefits", "/en/drainage/bienfaits"],
      ["Give a drainage session", "/en/carte-cadeau", "gift"],
    ],
  },
  {
    label: "Locations",
    href: null,
    sub: [
      ["Sèvres (92)", "/en/sevres"],
      ["Paris 15", "/en/paris15"],
    ],
  },
  {
    label: "Information",
    href: null,
    sub: [
      ["Pricing", "/en/tarifs"],
      ["About", "/en/a-propos"],
      ["Testimonials", "/en/temoignages"],
      ["Blog", "/en/blog"],
      ["Contact", "/en/contact"],
    ],
  },
];

function SubLink({ item: [label, href, kind], onClick, className }) {
  return kind === "gift" ? (
    <GiftCardLink href={href} placement="header" onClick={onClick} className={className}>{label}</GiftCardLink>
  ) : (
    <Link href={href} onClick={onClick} className={className}>{label}</Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);
  const pathname = usePathname() || "/";
  const isEn = /^\/en(\/|$)/.test(pathname);
  const nav = isEn ? NAV_EN : NAV;
  const switchHref = getAlternatePath(pathname) ?? (isEn ? "/" : "/en");
  const home = isEn ? "/en" : "/";

  useEffect(() => setMounted(true), []);

  /* Ferme tout à chaque navigation */
  useEffect(() => {
    setOpenDropdown(null);
    setOpen(false);
  }, [pathname]);

  /* Menu mobile : page figée, focus gardé dans le menu, Échap pour fermer */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const menu = menuRef.current;
    menu?.querySelector("button")?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menu) return;
      const f = menu.querySelectorAll("a[href], button");
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (item) => item.sub.some(([, href]) => pathname === href || pathname.startsWith(`${href}/`));
  const closeAll = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

  const Logo = (
    <Link href={home} onClick={closeAll} className="flex shrink-0 items-center gap-2.5 text-brun" aria-label={isEn ? "Hilary Farid, back to home" : "Hilary Farid, retour à l'accueil"}>
      <Image src="/hilary-logo.svg" alt="" width={44} height={44} priority className="h-11 w-11 object-contain" />
      <span className="flex flex-col leading-tight">
        <span className="font-titres text-[20px] min-[1100px]:text-[22px]">Hilary Farid</span>
        <span className="hidden max-w-[170px] text-[12px] leading-[1.3] text-discret xl:block">
          {isEn ? "Osteopath D.O. – Renata França Lymphatic Drainage" : "Ostéopathe DO – Drainage Lymphatique Renata França"}
        </span>
      </span>
    </Link>
  );

  const Langue = (
    <Link
      href={switchHref}
      className="inline-flex min-h-[44px] items-center gap-2 px-2.5 text-[16px] font-semibold text-brun hover:text-lien lg:px-1 min-[1100px]:px-2.5"
      aria-label={isEn ? "Switch to French" : "Passer en anglais"}
    >
      {isEn ? <FlagFR className="h-4 w-6 rounded-[2px]" /> : <FlagGB className="h-4 w-6 rounded-[2px]" />}
      {isEn ? "FR" : "EN"}
    </Link>
  );

  const mobileMenu = open && (
    <div
      ref={menuRef}
      className="fixed inset-0 z-[90] flex flex-col bg-offwhite animate-fadeInMenu lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? "Mobile menu" : "Menu mobile"}
    >
      <div className="flex shrink-0 items-center justify-between px-5 py-2.5">
        {Logo}
        <button
          type="button"
          onClick={() => { setOpen(false); burgerRef.current?.focus(); }}
          className="flex h-11 w-11 items-center justify-center"
          aria-label={isEn ? "Close menu" : "Fermer le menu"}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B2C22" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>
      </div>
      <nav aria-label={isEn ? "Main menu" : "Menu principal"} className="flex flex-1 flex-col gap-[18px] overflow-y-auto px-5 pb-10 pt-3">
        {nav.map((group) => (
          <div key={group.label} className="flex flex-col">
            <p className="pb-0.5 text-[14px] font-semibold text-[#8A5A30]">{group.label}</p>
            {group.sub.map((item) => (
              <SubLink
                key={item[1]}
                item={item}
                onClick={closeAll}
                className={`flex min-h-[44px] items-center text-[18px] ${
                  pathname === item[1]
                    ? "font-semibold text-brun underline decoration-accent decoration-2 underline-offset-[6px]"
                    : item[2] === "gift" && SHOW_GIFT_BANNER
                      ? "font-semibold text-lien"
                      : "text-brun"
                }`}
              />
            ))}
          </div>
        ))}
      </nav>
      <div className="flex shrink-0 gap-3 border-t border-[#E3D3C2] px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5">
        <button type="button" onClick={closeAll} className="trigger-booking-modal min-h-[50px] flex-1 rounded-xl bg-doctolib px-4 text-[17px] font-semibold text-white">
          {isEn ? "Book now" : "Prendre RDV"}
        </button>
        <PhoneCallLink source="mobile_menu" className="flex min-h-[50px] items-center rounded-xl border-[1.5px] border-[#CBB299] px-4 text-[16px] font-semibold text-brun">
          {PHONE}
        </PhoneCallLink>
      </div>
    </div>
  );

  return (
    <>
      <GiftBanner isEn={isEn} />
      <header className="z-[70] w-full bg-offwhite lg:sticky lg:top-0 lg:border-b lg:border-[#E9D9C8]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-5 py-2.5 lg:h-20 lg:px-6 lg:py-0 min-[1100px]:px-8">
          {Logo}

          <nav className="hidden items-center gap-1.5 lg:flex min-[1100px]:gap-4 xl:gap-7" aria-label={isEn ? "Main menu" : "Menu principal"}>
            {nav.map((group) => {
              const shown = openDropdown === group.label;
              const cls = `inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[15px] xl:text-[16px] hover:text-lien ${
                isActive(group) ? "font-semibold text-brun" : "text-texte"
              }`;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setOpenDropdown(null);
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null);
                  }}
                >
                  {group.href ? (
                    <span className="flex items-center">
                      <Link href={group.href} onClick={closeAll} className={cls}>{group.label}</Link>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(shown ? null : group.label)}
                        aria-expanded={shown}
                        aria-label={`${isEn ? "Submenu" : "Sous-menu"} ${group.label}`}
                        className="flex h-11 w-6 items-center justify-center text-accent"
                      >
                        <IconChevronDown className="h-3 w-3" />
                      </button>
                    </span>
                  ) : (
                    <button type="button" onClick={() => setOpenDropdown(group.label)} aria-expanded={shown} className={cls}>
                      {group.label}
                      <IconChevronDown className="h-3 w-3 text-accent" />
                    </button>
                  )}
                  {/* Toujours dans le HTML (liens internes), masqué tant que le volet est fermé.
                      pt-2 et non une marge : la zone reste survolée entre le lien et le volet. */}
                  <div className={`absolute left-0 top-full z-50 pt-2 ${shown ? "" : "hidden"}`}>
                    <ul className="min-w-[240px] rounded-xl border border-[#E9D9C8] bg-offwhite py-2 shadow-lg">
                      {group.sub.map((item) => (
                        <li key={item[1]}>
                          <SubLink
                            item={item}
                            onClick={closeAll}
                            className={`flex min-h-[44px] items-center px-5 text-[16px] hover:bg-sable ${
                              pathname === item[1] || (item[2] === "gift" && SHOW_GIFT_BANNER) ? "font-semibold text-lien" : "text-brun"
                            }`}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 lg:gap-2 min-[1100px]:gap-3">
            {Langue}
            <PhoneCallLink
              source="floating_phone_button"
              className="hidden min-h-[44px] items-center whitespace-nowrap text-[15px] font-semibold text-lien hover:text-brun xl:inline-flex"
            >
              {PHONE}
            </PhoneCallLink>
            <PhoneCallLink
              source="floating_phone_button"
              aria-label={isEn ? "Call Hilary Farid" : "Appeler Hilary Farid"}
              className="hidden h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#CBB299] lg:flex xl:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2C22" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
              </svg>
            </PhoneCallLink>
            <button
              type="button"
              className="trigger-booking-modal hidden min-h-[48px] items-center whitespace-nowrap rounded-xl bg-doctolib px-5 text-[16px] font-semibold text-white transition-colors hover:bg-doctolib-dark lg:inline-flex"
            >
              {isEn ? "Book now" : "Prendre RDV"}
            </button>
            <button
              ref={burgerRef}
              type="button"
              className="flex h-11 w-11 items-center justify-center lg:hidden"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label={isEn ? "Open menu" : "Ouvrir le menu"}
            >
              <svg width="26" height="18" viewBox="0 0 26 18" fill="none" stroke="#3B2C22" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path d="M1 2h24M1 9h24M9 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mounted && mobileMenu && createPortal(mobileMenu, document.body)}
    </>
  );
}
