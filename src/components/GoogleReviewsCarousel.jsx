"use client";

import { useRef, useState, useEffect, useCallback, useLayoutEffect } from "react";
import ReviewCard from "@/components/ReviewCard";

/** Carrousel d'avis Google (données : src/data/googleReviews.js). */
export default function GoogleReviewsCarousel({ reviews = [], lang = "fr" }) {
  const isEn = lang === "en";
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  // Flèches et auto-défilement seulement s'il y a réellement du contenu à
  // faire défiler (ex. 3 avis tiennent entièrement dans le cadre desktop)
  const [canScroll, setCanScroll] = useState(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const check = () => setCanScroll(track.scrollWidth > track.clientWidth + 8);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(track);
    return () => ro.disconnect();
  }, [reviews.length]);

  const scrollByCard = useCallback((dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const step = card ? card.offsetWidth + 20 : 340;
    const atEnd =
      dir > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - step / 2;
    if (atEnd) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  }, []);

  // Défilement automatique doux, en pause au survol/toucher
  useEffect(() => {
    if (paused || !canScroll) return;
    const interval = setInterval(() => scrollByCard(1), 5000);
    return () => clearInterval(interval);
  }, [paused, canScroll, scrollByCard]);

  if (reviews.length === 0) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="relative">
        {/* Piste scrollable */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none"
          style={{ scrollbarWidth: "none" }}
        >
          {reviews.map((r) => (
            <ReviewCard
              key={r.id}
              review={r}
              lang={lang}
              className="snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[31%]"
            />
          ))}
        </div>

        {/* Flèches — uniquement si le contenu déborde du cadre */}
        {canScroll && (
          <>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={isEn ? "Previous reviews" : "Avis précédents"}
              className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-light shadow-md items-center justify-center text-primary hover:bg-light transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={isEn ? "Next reviews" : "Avis suivants"}
              className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-light shadow-md items-center justify-center text-primary hover:bg-light transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
