"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

// Ordinateur seulement : sur téléphone, le bas de l'écran est pris par StickyBar.
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!show) return null;

  return (
    <button
      onClick={handleBackToTop}
      className="fixed bottom-8 right-8 z-40 hidden h-11 w-11 items-center justify-center rounded-xl bg-brun text-lg text-offwhite transition-colors hover:bg-lien lg:flex"
      aria-label={isEn ? "Back to top" : "Revenir en haut de la page"}
    >
      ↑
    </button>
  );
}
