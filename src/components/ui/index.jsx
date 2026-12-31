// src/components/ui/index.jsx
// Composants communs de la refonte (composants serveur, FR et EN).
// Règle de couleur : sable = drainage, bleu doux = ostéopathie, bleu Doctolib =
// boutons de rendez-vous uniquement. Prix, notes et horaires viennent de siteConfig.
import Image from "next/image";
import Link from "next/link";
import GiftCardLink from "@/components/GiftCardLink";
import PhoneCallLink from "@/components/PhoneCallLink";
import { PHONE } from "@/config/contact";
import {
  CLINICS,
  GLOBAL_REVIEW_COUNT,
  GLOBAL_REVIEW_RATING,
  HOURS_DISPLAY_PARIS15,
  HOURS_DISPLAY_PARIS15_EN,
  HOURS_DISPLAY_SEVRES,
  HOURS_DISPLAY_SEVRES_EN,
  ratingFr,
} from "@/config/siteConfig";
import { GOOGLE_REVIEWS, reviewDateEn } from "@/data/googleReviews";
import { nb, nbTitre } from "@/lib/typo";

export const WRAP = "mx-auto w-full max-w-[1120px] px-5 md:px-8 xl:px-0";
const TEXTE = "max-w-[65ch] lg:text-[18px]";

const TONS = {
  clair: "bg-offwhite",
  sable: "bg-sable",
  bleu: "bg-bleu",
  sombre: "bg-brun text-[#F3E6D8] sur-sombre [&_h2]:text-offwhite",
};
const FILETS = { sable: "border-sable-filet", bleu: "border-bleu-filet" };

export const euros = (n, lang = "fr") => (lang === "en" ? `€${n}` : `${n} €`);
export const note = (rating, lang = "fr") => (lang === "en" ? rating : ratingFr(rating));
export const GLOBAL = { ratingValue: GLOBAL_REVIEW_RATING, reviewCount: GLOBAL_REVIEW_COUNT };

/* ---------- Pictogrammes utiles (étoile de la note, chevron, coche, plus) ---------- */
export const Chevron = () => (
  <svg width="12" height="18" viewBox="0 0 12 18" fill="none" stroke="#9A6A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0" aria-hidden="true">
    <path d="M2 2l7 7-7 7" />
  </svg>
);
const Coche = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#9A6A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-[5px] shrink-0" aria-hidden="true">
    <path d="M2 8.5l4 4 8-9" />
  </svg>
);
const Etoile = () => (
  <svg width="17" height="17" viewBox="0 0 20 20" fill="#C07A1E" aria-hidden="true">
    <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1l-5.3 2.9 1.1-6L1.4 7.800l6-.8z" />
  </svg>
);

/* ---------- Boutons et liens ---------- */
const BOUTON =
  "inline-flex w-full md:w-auto md:self-start min-h-[56px] items-center justify-center rounded-xl px-6 md:px-8 py-3 text-center text-[18px] font-semibold leading-tight transition-colors";

export function BookButton({ children, lang = "fr", className = "" }) {
  return (
    <button type="button" className={`trigger-booking-modal ${BOUTON} bg-doctolib text-white hover:bg-doctolib-dark ${className}`}>
      {children ?? (lang === "en" ? "Book on Doctolib" : "Prendre RDV sur Doctolib")}
    </button>
  );
}

/** Bouton brun : carte cadeau et envoi des formulaires (le bleu est réservé aux RDV). */
export const BOUTON_BRUN = `${BOUTON} bg-brun text-offwhite hover:bg-lien`;

export const BOUTON_CONTOUR = `${BOUTON} border-[1.5px] border-lien text-lien hover:bg-lien hover:text-white`;

export function OutlineLink({ href, children, className = "" }) {
  const cls = `${BOUTON_CONTOUR} ${className}`;
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}

const LIEN = "inline-flex min-h-[44px] items-center self-start text-[16px] font-semibold text-lien underline underline-offset-4 hover:text-brun";
export function TextLink({ href, children, className = "" }) {
  const cls = `${LIEN} ${className}`;
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}

/* ---------- Structure ---------- */

/**
 * Section de page.
 * @param ton    clair | sable | bleu | sombre
 * @param split  ordinateur : titre à gauche, contenu à droite
 * @param etroit contenu centré sur 760 px (FAQ)
 * @param colle  pas d'espace en haut (suite d'une section de même fond)
 * @param sous   contenu placé sous le titre (à gauche en mode split)
 */
export function Section({ ton = "clair", id, titre, sous, split = false, etroit = false, colle = false, children, className = "" }) {
  const tete = (titre || sous) && (
    <div className="flex flex-col gap-4">
      {titre && <h2>{nbTitre(titre)}</h2>}
      {sous}
    </div>
  );
  return (
    <section id={id} className={`${TONS[ton]} py-11 md:py-16 lg:py-[88px] ${colle ? "!pt-0" : ""} ${className}`}>
      <div className={WRAP}>
        <div
          className={
            etroit
              ? "mx-auto flex max-w-[760px] flex-col gap-4 lg:gap-6"
              : split
                ? "grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-16"
                : "flex flex-col gap-6 lg:gap-10"
          }
        >
          {tete}
          {split ? <div className="flex min-w-0 flex-col gap-6">{children}</div> : children}
        </div>
      </div>
    </section>
  );
}

export const P = ({ children, className = "" }) => <p className={`${TEXTE} ${className}`}>{nb(children)}</p>;
/** Surtitre : petite ligne au-dessus d'un titre. */
export const Surtitre = ({ children, className = "" }) => (
  <p className={`text-[14px] font-semibold leading-snug text-[#8A5A30] lg:text-[16px] ${className}`}>{nb(children)}</p>
);
export const Petit = ({ children, className = "" }) => (
  <p className={`max-w-[65ch] text-[14px] leading-normal text-discret ${className}`}>{nb(children)}</p>
);

/** Fil d'Ariane visible : items [[libellé, href], …, [libellé]]. */
export function Breadcrumb({ items, lang = "fr" }) {
  return (
    <nav aria-label={lang === "en" ? "Breadcrumb" : "Fil d'Ariane"} className={`${WRAP} lg:pt-4`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-discret md:gap-x-2 md:text-[14px]">
        {items.map(([label, href], i) => (
          <li key={label} className="flex items-center gap-x-1.5 md:gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {href ? (
              <Link href={href} className="inline-flex min-h-[44px] items-center text-lien underline underline-offset-4 hover:text-brun">{label}</Link>
            ) : (
              <span aria-current="page" className="inline-flex min-h-[44px] items-center">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Ligne de note : « 4,9/5 sur Google (88 avis) », ou « 4,9/5 · 88 avis Google » avec `point`.
 * @param suite texte ajouté après le nombre d'avis, dans la parenthèse
 * @param prix  prix affiché près du bouton
 */
export function RatingLine({ rating = GLOBAL, prix, suite = "", point = false, lang = "fr" }) {
  const en = lang === "en";
  const n = rating.reviewCount;
  const texte = point
    ? ` · ${n} ${en ? "Google reviews" : "avis Google"}`
    : ` ${en ? "on Google" : "sur Google"} (${n} ${en ? "reviews" : "avis"}${suite})`;
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[15px] text-brun lg:text-[17px]">
      <span className="inline-flex items-start gap-1.5">
        <span className="mt-[3px] shrink-0"><Etoile /></span>
        <span><strong className="font-semibold">{note(rating.ratingValue, lang)}/5</strong>{texte}</span>
      </span>
      {prix && (
        <>
          <span aria-hidden="true" className="text-[#A08C7C]">|</span>
          <span className="font-semibold">{prix}</span>
        </>
      )}
    </p>
  );
}

/**
 * Haut de page. Téléphone : photo pleine largeur puis texte. À partir de 768 px :
 * texte à gauche, photo à droite. Aucune animation (LCP).
 * `sur` : surtitre. `visuel` remplace la photo (carte cadeau dessinée).
 * `cadre` règle la hauteur sur téléphone et le cadrage (classes Tailwind entières).
 */
export function Hero({ photo, alt, cadre = "h-[330px] object-center", sur, titre, intro, children, pied, haut, id, visuel }) {
  const [hauteur, position] = decoupe(cadre);
  return (
    <>
      {haut}
      <section id={id} className="md:py-10 lg:py-14">
        <div className="mx-auto grid w-full max-w-[1120px] md:grid-cols-2 md:items-center md:gap-10 md:px-8 lg:gap-16 xl:px-0">
          {photo && (
            <div className={`relative w-full overflow-hidden ${hauteur} md:order-2 md:h-[440px] md:rounded-2xl lg:h-[520px]`}>
              <Image src={photo} alt={alt} fill priority sizes="(min-width: 1184px) 528px, (min-width: 768px) 46vw, 100vw" className={`object-cover ${position}`} />
            </div>
          )}
          {visuel}
          <div className={`flex flex-col gap-4 px-5 pb-10 pt-7 md:px-0 md:py-0 lg:gap-6 ${photo || visuel ? "" : "md:col-span-2 md:max-w-[760px]"}`}>
            {sur && <Surtitre className="-mb-1 lg:-mb-2">{sur}</Surtitre>}
            <h1 className="text-brun">{nbTitre(titre)}</h1>
            {intro && <P className="!leading-[1.55]">{intro}</P>}
            {children}
            {pied && <p className="text-center text-[14px] text-discret md:text-left lg:text-[15px]">{nb(pied)}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

const decoupe = (cadre) => {
  const c = cadre.split(" ");
  return [c.filter((x) => !x.startsWith("object-")).join(" "), c.filter((x) => x.startsWith("object-")).join(" ")];
};

/** Photo + texte : l'un sous l'autre sur téléphone, côte à côte à partir de 768 px. */
export function PhotoTexte({ photo, alt, cadre = "h-[330px] object-center", ton = "clair", inverse = false, grand = "lg:h-[520px]", id, titre, children }) {
  const [hauteur, position] = decoupe(cadre);
  return (
    <section id={id} className={`${TONS[ton]} md:py-16 lg:py-[88px]`}>
      <div className="mx-auto grid w-full max-w-[1120px] md:grid-cols-2 md:items-center md:gap-10 md:px-8 lg:gap-16 xl:px-0">
        <div className={`relative w-full overflow-hidden ${hauteur} md:h-[400px] md:rounded-2xl ${grand} ${inverse ? "md:order-2" : ""}`}>
          <Image src={photo} alt={alt} fill sizes="(min-width: 1184px) 528px, (min-width: 768px) 46vw, 100vw" className={`object-cover ${position}`} />
        </div>
        <div className="flex flex-col gap-4 px-5 pb-11 pt-7 md:px-0 md:py-0 lg:gap-5">
          {titre && <h2>{nbTitre(titre)}</h2>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Trois photos d'un cabinet, la première en grand sur téléphone. photos : [[src, alt], …] */
export function Photos({ photos, className = "" }) {
  return (
    <div className={`grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-6 ${className}`}>
      {photos.map(([src, alt], i) => (
        <div key={src} className={`relative overflow-hidden rounded-[14px] md:h-[300px] md:rounded-2xl lg:h-[400px] ${i ? "h-[180px]" : "col-span-2 h-[240px] md:col-span-1"}`}>
          <Image src={src} alt={alt} fill sizes="(min-width: 1184px) 360px, (min-width: 768px) 33vw, 100vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

/* ---------- Listes ---------- */

/** Prix : lignes [{ label, detail, prix }] */
export function PriceList({ lignes, lang = "fr" }) {
  return (
    <ul className="rounded-2xl bg-offwhite px-5 py-1.5 lg:px-8 lg:py-3">
      {lignes.map(({ label, detail, prix }) => (
        <li key={label} className="flex items-center justify-between gap-3 border-b border-[#E9D9C8] py-4 last:border-0 lg:py-5">
          <span className="font-semibold leading-[1.4] text-brun">
            {label}
            {detail && <span className="block text-[14px] font-normal text-discret">{detail}</span>}
          </span>
          <span className="whitespace-nowrap font-titres text-[30px] leading-none text-brun lg:text-[34px]">{euros(prix, lang)}</span>
        </li>
      ))}
    </ul>
  );
}

// Libellés de la page Tarifs
const PRIX_OSTEO = {
  fr: { adult: "Adulte", child: "Nourrisson et enfant (jusqu'à 12 ans)", sunday: "Dimanche et jours fériés", postnatal: "Offre post-accouchement Maman + Bébé" },
  en: { adult: "Adult — Osteopathy Consultation", child: "Infant & Child (up to 12) — Osteopathy Consultation", sunday: "Public Holidays & Sundays — Osteopathy Consultation", postnatal: "Post-Birth Package: Mother + Baby" },
};
/** Tarifs d'ostéopathie (identiques aux deux adresses). cles : adult, child, sunday, postnatal. */
export const prixOsteo = (cles, lang = "fr") =>
  cles.map((cle) => ({ label: PRIX_OSTEO[lang][cle], prix: CLINICS.paris15.prices[cle] }));

/** Étapes numérotées : [[titre, texte, surtitre?], …] */
export function Steps({ etapes }) {
  return (
    <ol className={`grid gap-[22px] md:grid-cols-2 md:gap-8 ${etapes.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:gap-10`}>
      {etapes.map(([titre, texte, sur], i) => (
        <li key={titre} className="flex gap-[18px] lg:flex-col lg:gap-3">
          <span aria-hidden="true" className="w-[30px] shrink-0 font-titres text-[34px] leading-none text-accent lg:text-[44px]">{i + 1}</span>
          <div className="flex flex-col gap-0.5 lg:gap-1.5">
            {sur && <Surtitre className="lg:!text-[15px]">{sur}</Surtitre>}
            <h3>{nbTitre(titre)}</h3>
            <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(texte)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Liens en lignes, toute la ligne est cliquable : [[titre, texte, href, libellé du lien?], …] */
export function LinkRows({ liens, filet = "sable", colonnes = false }) {
  return (
    <ul className={`border-t ${FILETS[filet]} ${colonnes ? "lg:grid lg:grid-cols-2 lg:gap-x-16 lg:border-t-0" : ""}`}>
      {liens.map(([titre, texte, href, libelle]) => (
        <li key={href} className={`border-b ${FILETS[filet]}`}>
          <Link href={href} className="group flex h-full min-h-[60px] items-center justify-between gap-4 py-3.5 lg:py-5">
            <span className="flex flex-col gap-0.5">
              <span className="text-[18px] font-semibold leading-[1.35] text-brun decoration-1 underline-offset-4 group-hover:underline lg:text-[20px]">{nbTitre(titre)}</span>
              {texte && <span className="text-[15px] leading-[1.45] text-texte lg:text-[16px]">{nb(texte)}</span>}
              {libelle && <span className="mt-1 text-[15px] font-semibold text-lien underline underline-offset-4">{libelle}</span>}
            </span>
            <span className="transition-transform group-hover:translate-x-1"><Chevron /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Titres + textes séparés par un filet : [[titre, texte, liens?], …], liens : [[libellé, href], …] */
export function InfoRows({ lignes, filet = "sable", colonnes = false }) {
  return (
    <div className={colonnes ? "lg:grid lg:grid-cols-2 lg:gap-x-16" : ""}>
      {lignes.map(([titre, texte, liens]) => (
        <div
          key={titre}
          className={`flex flex-col gap-1 border-b py-[18px] ${FILETS[filet]} first:pt-0 last:border-0 ${colonnes ? "lg:!border-b lg:!pt-[18px]" : "last:pb-0"}`}
        >
          <h3>{nbTitre(titre)}</h3>
          <p className="max-w-[65ch] text-[16px] leading-[1.55] lg:text-[17px]">{nb(texte)}</p>
          {liens && (
            <p className="flex flex-wrap gap-x-6">
              {liens.map(([libelle, href]) => <TextLink key={href} href={href}>{libelle}</TextLink>)}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

/** « Repère / texte » séparés par un filet : l'un sous l'autre sur téléphone, en colonnes ensuite (sauf `empile`). */
export function Paires({ lignes, filet = "bleu", empile = false }) {
  return (
    <dl>
      {lignes.map(([repere, texte]) => (
        <div key={repere} className={`border-b py-4 text-[16px] leading-normal last:border-0 lg:text-[17px] ${empile ? "" : "md:grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-x-4"} ${FILETS[filet]}`}>
          <dt className="font-semibold text-brun">{repere}</dt>
          <dd className="max-w-[65ch]">{nb(texte)}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Liste à coches ; `neutre` remplace la coche par un tiret (contre-indications, signes d'alerte). */
export function CheckList({ items, colonnes = false, neutre = false }) {
  return (
    <ul className={`grid gap-2.5 ${colonnes ? "md:grid-cols-2 md:gap-x-10" : ""}`}>
      {items.map((t) => (
        <li key={typeof t === "string" ? t : t.key} className="flex gap-3 text-[16px] leading-normal lg:text-[17px]">
          {neutre ? <span aria-hidden="true" className="mt-[11px] h-0.5 w-4 shrink-0 bg-accent" /> : <Coche />}
          <span className="max-w-[65ch]">{nb(t)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Horaires d'un cabinet (siteConfig). */
export function Hours({ cabinet, lang = "fr", sombre = false }) {
  const en = lang === "en";
  const jours = cabinet === "paris15"
    ? (en ? HOURS_DISPLAY_PARIS15_EN : HOURS_DISPLAY_PARIS15)
    : (en ? HOURS_DISPLAY_SEVRES_EN : HOURS_DISPLAY_SEVRES);
  return (
    <dl className={`text-[15px] leading-[1.8] ${sombre ? "text-[#E9D9C8]" : "text-texte"}`}>
      {jours.map(({ day, hours }) => (
        <div key={day} className="flex justify-between gap-4">
          <dt>{day}</dt>
          <dd>{hours}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Avis Google ---------- */

const AVIS = {
  fr: { titre: "Sélection d'avis Google 5 étoiles", plus: (n) => `Voir ${n} autres avis`, moins: "Réduire les avis", google: "Voir sur Google", tous: "Lire plus d'avis", page: "/temoignages", origine: "Des avis laissés sur Google par des patients venus en ostéopathie aux cabinets de Paris 15 et de Sèvres." },
  en: { titre: "A selection of 5-star Google reviews", plus: (n) => `Show ${n} more reviews`, moins: "Show fewer reviews", google: "See on Google", tous: "All selected reviews", page: "/en/temoignages", origine: "Reviews left on Google by osteopathy patients of the Paris 15 and Sèvres clinics." },
};

/** « Paris 15 : 5/5 (24 avis) · Sèvres : 4,9/5 (64 avis) » */
const notesCabinets = (lang) =>
  ["paris15", "sevres"]
    .map((k) => CLINICS[k])
    .map(({ label, rating: r }) => (lang === "en" ? `${label}: ${r.ratingValue}/5 (${r.reviewCount} reviews)` : `${label} : ${ratingFr(r.ratingValue)}/5 (${r.reviewCount} avis)`))
    .join(" · ");

/** Un avis Google : texte exact, prénom, date, cabinet et lien vers la fiche. */
export function Avis({ avis, lang = "fr", sombre = false }) {
  const en = lang === "en";
  return (
    <figure data-review={avis.id} className={`flex flex-col gap-2 border-t py-6 lg:py-8 ${sombre ? "border-[#655143]" : "border-sable-filet"}`}>
      <blockquote lang="fr" data-review-text className={`max-w-[65ch] text-[17px] leading-normal ${sombre ? "text-offwhite" : "text-brun"}`}>
        «{"\u00a0"}{nb(avis.text)}{"\u00a0"}»
      </blockquote>
      <figcaption className={`flex flex-col text-[14px] ${sombre ? "text-[#D9C4AF]" : "text-discret"}`}>
        {en && <span className="italic">Original review in French</span>}
        <span>
          <span data-review-author className="font-semibold">{avis.author}</span> · <span data-review-date>{en ? reviewDateEn(avis.date) : avis.date}</span>
        </span>
        <span className="flex flex-wrap items-center gap-x-4">
          {CLINICS[avis.cabinet].label}
          <a
            href={CLINICS[avis.cabinet].googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-[44px] items-center underline underline-offset-4 ${sombre ? "text-dore hover:text-offwhite" : "text-lien hover:text-brun"}`}
          >
            {AVIS[lang].google}
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

/** Liste d'avis : les premiers visibles, les autres dans « Voir N autres avis ». */
export function ListeAvis({ avis, visibles = 3, lang = "fr", sombre = false }) {
  const suite = avis.slice(visibles);
  const cols = ["", "", "md:grid-cols-2"][Math.min(avis.length, 3)] ?? "md:grid-cols-2 lg:grid-cols-3";
  const grille = `grid md:gap-x-10 lg:gap-x-12 ${cols}`;
  return (
    <div>
      <div className={grille}>
        {avis.slice(0, visibles).map((r) => <Avis key={r.id} avis={r} lang={lang} sombre={sombre} />)}
      </div>
      {suite.length > 0 && (
        <details className="group">
          <summary className={`inline-flex min-h-[48px] items-center text-[16px] font-semibold underline underline-offset-4 ${sombre ? "text-dore hover:text-offwhite" : "text-lien hover:text-brun"}`}>
            <span className="group-open:hidden">{AVIS[lang].plus(suite.length)}</span>
            <span className="hidden group-open:inline">{AVIS[lang].moins}</span>
          </summary>
          <div className={`mt-4 ${grille}`}>
            {suite.map((r) => <Avis key={r.id} avis={r} lang={lang} sombre={sombre} />)}
          </div>
        </details>
      )}
    </div>
  );
}

const LONG = 350;

/**
 * Avis Google sur fond sombre (texte de src/data/googleReviews.js, mot pour mot).
 * @param avis     avis à afficher ; par défaut, tous ceux du `cabinet`
 * @param premiers prénoms à montrer d'abord ; sinon les plus récents, hors textes très longs
 * @param drainage rappelle que ces avis viennent de patients d'ostéopathie
 */
export function Reviews({ id, cabinet, avis, premiers, drainage = false, children, lang = "fr" }) {
  const t = AVIS[lang];
  const { label, rating } = cabinet ? CLINICS[cabinet] : { rating: GLOBAL };
  const liste = avis ?? GOOGLE_REVIEWS.filter((r) => r.cabinet === cabinet);
  const debut = premiers
    ? premiers.map((nom) => liste.find((r) => r.author === nom))
    : liste.filter((r) => r.text.length <= LONG).slice(0, 3);
  const phrase = !cabinet
    ? notesCabinets(lang)
    : lang === "en"
      ? `${label} clinic: ${rating.ratingValue}/5 on Google, ${rating.reviewCount} reviews.`
      : `Cabinet de ${label} : ${ratingFr(rating.ratingValue)}/5 sur Google, ${rating.reviewCount} avis.`;
  return (
    <section id={id} className={`${TONS.sombre} py-11 md:py-16 lg:py-[88px]`}>
      <div className={`${WRAP} flex flex-col gap-[26px] lg:gap-12`}>
        <div className="flex flex-col gap-3">
          <h2 className="!text-offwhite">{nbTitre(t.titre)}</h2>
          <p className="text-[16px] text-dore lg:text-[18px]">{nb(phrase)}</p>
          {drainage && <p className="text-[14px] leading-normal text-[#D9C4AF]">{nb(t.origine)}</p>}
        </div>
        <ListeAvis avis={[...debut, ...liste.filter((r) => !debut.includes(r))]} lang={lang} sombre />
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          {children}
          <TextLink href={t.page} className="!text-dore hover:!text-offwhite md:self-center">{t.tous}</TextLink>
        </div>
      </div>
    </section>
  );
}

/** Avis choisis par prénom et cabinet : [["Léa I.", "paris15"], …] */
export const choixAvis = (choix) =>
  choix.map(([author, cabinet]) => GOOGLE_REVIEWS.find((r) => r.author === author && r.cabinet === cabinet));

/* ---------- Blocs récurrents ---------- */

/** Appel à l'action de fin de page : titre, texte, bouton de rendez-vous et liens [[libellé, href], …]. */
export function Cta({ id, ton = "sable", titre, texte, bouton, liens = [], lang = "fr", children }) {
  return (
    <Section id={id} ton={ton} titre={titre} className="[&_h2]:max-w-[22ch]">
      {texte && <P>{texte}</P>}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
        <BookButton lang={lang}>{bouton}</BookButton>
        {liens.map(([libelle, href]) => <TextLink key={href} href={href} className="md:self-center">{libelle}</TextLink>)}
      </div>
      {children}
    </Section>
  );
}

const CADEAU = {
  fr: { sur: "Idée cadeau", titre: "Offrez un drainage Renata França", texte: "Une séance ou une cure de 5 séances, en carte cadeau envoyée par e-mail. Valable 12 mois, toute l'année.", seance: "Une séance", cure: "Cure de 5 séances", bouton: "Offrir un drainage", href: "/carte-cadeau" },
  en: { sur: "Gift idea", titre: "Give a Renata França drainage session", texte: "A single session or a course of 5, as a gift card sent by email. Valid for 12 months, all year round.", seance: "Single session", cure: "Course of 5 sessions", bouton: "Give a drainage session", href: "/en/carte-cadeau" },
};

/** Lien vers la carte cadeau (suivi `carte_cadeau_click`), en bouton contour à partir de 768 px. */
export const GiftLink = ({ href, placement, children }) => (
  <GiftCardLink
    href={href}
    placement={placement}
    className="inline-flex min-h-[44px] shrink-0 items-center self-start text-[16px] font-semibold text-lien underline underline-offset-4 hover:text-brun md:self-center md:rounded-xl md:border-[1.5px] md:border-lien md:px-7 md:py-3 md:no-underline md:hover:bg-lien md:hover:text-white"
  >
    {children}
  </GiftCardLink>
);

/** Encart « Offrez un drainage ». cabinet : un seul prix ; sans cabinet : les deux. */
export function GiftBlock({ cabinet, lang = "fr", placement = "bloc_drainage" }) {
  const t = CADEAU[lang];
  const seance = cabinet
    ? euros(CLINICS[cabinet].prices.drainage, lang)
    : ["paris15", "sevres"].map((k) => `${euros(CLINICS[k].prices.drainage, lang)} ${CLINICS[k].label}`).join(" · ");
  return (
    <div className={`${WRAP} py-11 lg:py-[88px]`}>
      <aside aria-label={t.titre} className="flex flex-col gap-4 rounded-2xl bg-sable px-[22px] py-[26px] md:flex-row md:items-center md:justify-between md:gap-10 md:p-10 lg:px-14">
        <div className="flex flex-col gap-2.5">
          <Surtitre>{t.sur}</Surtitre>
          <h2 className="!text-[26px] lg:!text-[34px]">{t.titre}</h2>
          <p className="max-w-[60ch] text-[16px] leading-[1.55] lg:text-[17px]">{t.texte}</p>
          <ul className="text-[16px] font-semibold leading-[1.6] text-brun lg:text-[17px]">
            <li>{t.seance} — {seance}</li>
            <li>{t.cure} — {euros(CLINICS.paris15.prices.drainageCourse, lang)}</li>
          </ul>
        </div>
        <GiftLink href={t.href} placement={placement}>{t.bouton}</GiftLink>
      </aside>
    </div>
  );
}

/** Cartes « prix + libellé » cliquables : [[prix, texte, href], …] */
export function CartesPrix({ cartes, lang = "fr" }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {cartes.map(([prix, texte, href]) => (
        <li key={href}>
          <Link href={href} className="group flex items-center justify-between gap-3.5 rounded-2xl bg-offwhite p-5 lg:p-8">
            <span className="flex flex-col gap-1">
              <span className="whitespace-nowrap font-titres text-[30px] leading-none text-brun lg:text-[38px]">{euros(prix, lang)}</span>
              <span className="text-[16px] decoration-1 underline-offset-4 group-hover:underline lg:text-[17px]">{texte}</span>
            </span>
            <Chevron />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Chiffres clés : [[valeur, libellé], …], deux colonnes sur téléphone, quatre sur ordinateur. */
export function Chiffres({ items }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-4">
      {items.map(([valeur, libelle]) => (
        <div key={libelle}>
          <p className="font-titres text-[36px] leading-none text-brun lg:text-[48px]">{valeur}</p>
          <p className="mt-2 text-[15px] leading-snug lg:text-[16px]">{libelle}</p>
        </div>
      ))}
    </div>
  );
}

/** Lien téléphone dans une phrase. */
export const Tel = ({ source, lang = "fr", children }) => (
  <PhoneCallLink source={source} className="inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold text-lien underline underline-offset-4 hover:text-brun">
    {children ?? (lang === "en" ? `+33 ${PHONE.slice(1)}` : PHONE)}
  </PhoneCallLink>
);

/** Résumé « En bref » : la partie avant les deux-points est en gras. */
export const EnBref = ({ children }) => {
  const i = children.indexOf(":") + 1;
  return (
    <p className="max-w-[75ch] border-l-2 border-accent pl-4 text-[15px] leading-[1.55] lg:text-[16px]">
      <strong className="text-brun">{nb(children.slice(0, i))}</strong>{nb(children.slice(i))}
    </p>
  );
};

/** Suite d'un texte long, repliée : reste entière dans le HTML. */
export const Suite = ({ lang = "fr", children }) => (
  <details className="group">
    <summary className={`${LIEN} group-open:hidden`}>{lang === "en" ? "Read more" : "Lire la suite"}</summary>
    <div className="flex flex-col gap-4 lg:gap-5">{children}</div>
  </details>
);

/** Rappel des pages d'ostéopathie françaises (même phrase que /paris15). */
export const MentionOsteo = () => (
  <Petit>{"L'ostéopathie ne remplace pas un avis médical. En cas de symptôme inhabituel, de fièvre ou de douleur intense, consultez d'abord votre médecin."}</Petit>
);

export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);
