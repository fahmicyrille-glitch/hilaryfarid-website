"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { PHONE, PHONE_LINK } from "@/config/contact";
import { CLINICS } from "@/config/siteConfig";
import {
  IconPhone,
  IconCalendar,
  IconMapPin,
  IconBone,
  IconDroplets,
  IconArrowLeft,
} from "@/components/icons/UiIcons";

// URLs profondes Doctolib (base sans langue)
const doctolibUrlsBase = {
  paris: {
    osteo: "https://www.doctolib.fr/osteopathe/sevres/hilary-farid/booking/motives?specialityId=10&telehealth=false&placeId=practice-528728&motiveCategoryIds%5B%5D=536392&pid=practice-528728&source=profile",
    drainage: "https://www.doctolib.fr/osteopathe/sevres/hilary-farid/booking/availabilities?specialityId=10&telehealth=false&placeId=practice-528728&motiveIds%5B%5D=8713974&pid=practice-528728&vmids%5B%5D=8713974&visit_motive_category_ids%5B%5D=536393&speciality_ids%5B%5D=10&source=deep_link",
  },
  sevres: {
    osteo: "https://www.doctolib.fr/osteopathe/sevres/hilary-farid/booking/motives?specialityId=10&telehealth=false&placeId=practice-201327&motiveCategoryIds%5B%5D=536392&pid=practice-201327&source=profile",
    drainage: "https://www.doctolib.fr/osteopathe/sevres/hilary-farid/booking/availabilities?specialityId=10&telehealth=false&placeId=practice-201327&motiveCategoryIds%5B%5D=536393&motiveIds%5B%5D=8713974&pid=practice-201327&source=profile",
  },
};

// Paramètre officiel Doctolib (testé et confirmé) pour forcer la langue du formulaire
const withLocale = (locale) => ({
  paris: {
    osteo: `${doctolibUrlsBase.paris.osteo}&locale=${locale}`,
    drainage: `${doctolibUrlsBase.paris.drainage}&locale=${locale}`,
  },
  sevres: {
    osteo: `${doctolibUrlsBase.sevres.osteo}&locale=${locale}`,
    drainage: `${doctolibUrlsBase.sevres.drainage}&locale=${locale}`,
  },
});

const doctolibUrls = withLocale("fr");
const doctolibUrlsEn = withLocale("en");

const CABINETS_FR = {
  paris: { label: "Cabinet Paris 15", address: "28 rue Letellier, 75015 Paris" },
  sevres: { label: "Cabinet Sèvres (92)", address: "104 Grande Rue, 92310 Sèvres" },
};

const CABINETS_EN = {
  paris: { label: "Paris 15 Clinic", address: "28 rue Letellier, 75015 Paris, France" },
  sevres: { label: "Sèvres Clinic (92)", address: "104 Grande Rue, 92310 Sèvres, France" },
};

const isMobileDevice = () =>
  typeof navigator !== "undefined" &&
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

const pushDataLayer = (payload) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
};

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  // Étapes : "channel" → ("phone") ou ("location" → "service")
  const [step, setStep] = useState("channel");
  const [location, setLocation] = useState("");
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;
  const CABINETS = isEn ? CABINETS_EN : CABINETS_FR;
  const dialogRef = useRef(null);
  const lastFocusedRef = useRef(null);

  // Cabinet pré-sélectionné selon la page visitée (FR ou /en/...)
  const presetLocation = /^\/(en\/)?sevres/.test(pathname || "")
    ? "sevres"
    : /^\/(en\/)?paris15/.test(pathname || "")
    ? "paris"
    : "";

  // Soin pré-sélectionné selon la page visitée (/drainage, /drainage/bienfaits, /en/drainage...)
  const presetService = pathname?.includes("/drainage") ? "drainage" : "";

  // Écouteur global pour ouvrir la modale
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const triggerBtn = e.target.closest(".trigger-booking-modal");
      if (triggerBtn) {
        e.preventDefault();
        lastFocusedRef.current = triggerBtn;
        setStep("channel");
        setLocation("");
        setIsOpen(true);
      }
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    // On rend le focus au bouton d'origine (a11y)
    lastFocusedRef.current?.focus?.();
  }, []);

  // Scroll lock + focus initial + Échap + focus trap
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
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
  }, [isOpen, close]);

  /* ---------- Choix du canal ---------- */
  const handlePhoneChoice = () => {
    const mobile = isMobileDevice();
    pushDataLayer({
      event: "rdv_phone",
      device: mobile ? "mobile" : "desktop",
    });

    if (mobile) {
      window.location.href = `tel:${PHONE_LINK}`;
      setIsOpen(false);
    } else {
      setStep("phone");
    }
  };

  const openDoctolib = (loc, service) => {
    const finalUrl = (isEn ? doctolibUrlsEn : doctolibUrls)[loc][service];

    pushDataLayer({
      event: "rdv_doctolib_final",
      service_type: service,
      location: loc,
    });

    window.open(finalUrl, "_blank");
    setIsOpen(false);
  };

  const handleDoctolibChoice = () => {
    if (presetLocation && presetService) {
      openDoctolib(presetLocation, presetService);
    } else if (presetLocation) {
      setLocation(presetLocation);
      setStep("service");
    } else {
      setStep("location");
    }
  };

  /* ---------- Workflow Doctolib ---------- */
  const handleLocationSelect = (loc) => {
    if (presetService) {
      openDoctolib(loc, presetService);
      return;
    }
    setLocation(loc);
    setStep("service");
  };

  const handleServiceSelect = (service) => {
    openDoctolib(location, service);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay sombre */}
      <div
        className="absolute inset-0 bg-brun/60"
        onClick={close}
      />

      {/* Conteneur de la Modale */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={isEn ? "Book an Appointment" : "Prendre rendez-vous"}
        tabIndex={-1}
        className="relative bg-offwhite rounded-2xl shadow-2xl w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 md:p-8 animate-fade-in-up outline-none"
      >
        {/* Bouton Fermer */}
        <button
          onClick={close}
          aria-label={isEn ? "Close" : "Fermer"}
          className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center text-discret hover:text-brun transition"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* ============ ÉTAPE : CANAL (téléphone ou Doctolib) ============ */}
        {step === "channel" && (
          <div className="text-center animate-fade-in">
            <h2 className="!text-[26px] text-brun mb-2 px-6">
              {isEn ? "Book an Appointment" : "Prendre rendez-vous"}
            </h2>
            <p className="text-sm text-graywarm mb-6">
              {isEn ? "Choose whichever works best for you." : "Choisissez la façon la plus simple pour vous."}
            </p>
            <div className="space-y-4">
              <button
                onClick={handleDoctolibChoice}
                className="w-full flex items-center gap-4 p-5 bg-doctolib text-white rounded-xl hover:bg-doctolib-dark transition text-left"
              >
                <span className="shrink-0 w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                  <IconCalendar className="w-6 h-6" />
                </span>
                <span>
                  <span className="block text-lg font-semibold">{isEn ? "Book via Doctolib" : "Réserver sur Doctolib"}</span>
                  <span className="block text-sm text-white/85">
                    {isEn ? "Online slots, 24/7" : "Créneaux en ligne, 24h/24"}
                  </span>
                </span>
              </button>

              <button
                onClick={handlePhoneChoice}
                className="w-full flex items-center gap-4 p-5 border-[1.5px] border-sable-filet hover:border-primary rounded-xl transition hover:bg-sable text-left group"
              >
                <span className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <IconPhone className="w-6 h-6" />
                </span>
                <span>
                  <span className="block text-lg font-semibold text-ink group-hover:text-primary transition">
                    {isEn ? "By Phone" : "Par téléphone"}
                  </span>
                  <span className="block text-sm text-graywarm">
                    {isEn ? "Speak directly with Hilary, in English" : "Échangez directement avec Hilary"}
                  </span>
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ============ ÉTAPE : TÉLÉPHONE (affichage du numéro, desktop) ============ */}
        {step === "phone" && (
          <div className="text-center animate-fade-in">
            <button
              onClick={() => setStep("channel")}
              className="text-sm text-graywarm hover:text-primary mb-2 min-h-[44px] flex items-center justify-center gap-1 mx-auto transition"
            >
              <IconArrowLeft className="w-4 h-4" /> {isEn ? "Back" : "Retour"}
            </button>
            <span className="mx-auto w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
              <IconPhone className="w-7 h-7" />
            </span>
            <h2 className="!text-[26px] text-brun mb-2 px-6">
              {isEn ? "Call Directly" : "Appelez directement"}
            </h2>
            <p className="text-sm text-graywarm mb-5">
              {isEn ? "Hilary will answer or call you back as soon as possible (English spoken)." : "Hilary vous répond ou vous rappelle au plus vite."}
            </p>
            <a
              href={`tel:${PHONE_LINK}`}
              className="block text-3xl font-semibold text-ink tracking-wide bg-offwhite border border-light rounded-xl py-4 hover:border-primary transition"
            >
              {PHONE}
            </a>
            <p className="mt-4 text-xs text-graywarm">
              {isEn ? "Monday to Saturday, depending on the location (Sèvres / Paris 15)." : "Du lundi au samedi, selon le cabinet (Sèvres / Paris 15)."}
            </p>
          </div>
        )}

        {/* ============ ÉTAPE : CABINET ============ */}
        {step === "location" && (
          <div className="text-center animate-fade-in">
            <button
              onClick={() => setStep("channel")}
              className="text-sm text-graywarm hover:text-primary mb-2 min-h-[44px] flex items-center justify-center gap-1 mx-auto transition"
            >
              <IconArrowLeft className="w-4 h-4" /> {isEn ? "Back" : "Retour"}
            </button>
            <h2 className="!text-[26px] text-brun mb-6 px-6">
              {isEn ? "Which location would you prefer?" : "Où souhaitez-vous consulter ?"}
            </h2>
            <div className="space-y-4">
              {Object.entries(CABINETS).map(([key, cab]) => (
                <button
                  key={key}
                  onClick={() => handleLocationSelect(key)}
                  className="w-full flex flex-col items-center justify-center p-5 border-[1.5px] border-sable-filet hover:border-doctolib rounded-xl transition hover:bg-sable group"
                >
                  <span className="flex items-center gap-2 text-lg font-semibold text-ink group-hover:text-doctolib transition">
                    <IconMapPin className="w-5 h-5" /> {cab.label}
                  </span>
                  <span className="text-base font-semibold text-primary mt-1.5">
                    {cab.address}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ============ ÉTAPE : SOIN ============ */}
        {step === "service" && (
          <div className="text-center animate-fade-in">
            <button
              onClick={() => setStep("location")}
              className="text-sm text-graywarm hover:text-primary mb-2 min-h-[44px] flex items-center justify-center gap-1 mx-auto transition"
            >
              <IconArrowLeft className="w-4 h-4" /> {isEn ? "Change Location" : "Changer de cabinet"}
            </button>
            <h2 className="!text-[26px] text-brun mb-2 px-6">
              {isEn ? "What type of treatment?" : "Pour quel type de soin ?"}
            </h2>
            <p className="inline-flex items-center gap-2 mb-6 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              <IconMapPin className="w-4 h-4 shrink-0" />
              {CABINETS[location]?.label} – {CABINETS[location]?.address}
            </p>
            <div className="space-y-4">
              <button
                onClick={() => handleServiceSelect("osteo")}
                className="w-full flex items-center justify-center gap-3 p-4 bg-primary text-white rounded-xl text-lg font-semibold hover:bg-primary/90 transition"
              >
                <IconBone className="w-6 h-6" /> {isEn ? "Osteopathy" : "Ostéopathie"}
              </button>
              <button
                onClick={() => handleServiceSelect("drainage")}
                className="w-full flex flex-col items-center gap-1 p-4 bg-cream border border-cream-border text-ink rounded-xl hover:bg-[#EFE0CF] transition"
              >
                <span className="flex items-center gap-3 text-lg font-semibold">
                  <IconDroplets className="w-6 h-6" /> {isEn ? "Renata França Drainage" : "Drainage Renata França"}
                </span>
                <span className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-secondary text-base">
                    {CLINICS[location === "paris" ? "paris15" : "sevres"].prices.drainage} €
                  </span>
                  <span className="text-graywarm">{isEn ? "· 90-min session (60 min drainage)" : "· séance 90 min (dont 60 min de drainage)"}</span>
                </span>
                <span className="text-xs text-discret">{isEn ? "Not covered by French health insurance – wellness treatment" : "Non remboursé – soin bien-être"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
