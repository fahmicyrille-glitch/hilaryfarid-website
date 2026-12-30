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
import { nb } from "@/lib/typo";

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

export function Itineraire({ cabinet, lang = "fr" }) {
  return (
    <div>
      <OutlineLink href={CLINICS[cabinet].mapsUrl}>{lang === "en" ? "Get directions" : "Voir l'itinéraire"}</OutlineLink>
    </div>
  );
}

export function TextLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={`inline-flex min-h-[44px] items-center self-start text-[16px] font-semibold text-lien underline underline-offset-4 hover:text-brun ${className}`}>
      {children}
    </Link>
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
      {titre && <h2>{nb(titre)}</h2>}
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

/** Ligne de note : « ★ 4,9/5 sur Google 88 avis | 160 € la séance ». */
export function RatingLine({ rating = GLOBAL, prix, detail, lang = "fr" }) {
  const en = lang === "en";
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[15px] text-brun lg:text-[17px]">
      <span className="inline-flex items-center gap-1.5 font-semibold">
        <Etoile />
        {note(rating.ratingValue, lang)}/5 {en ? "on Google" : "sur Google"}
      </span>
      <span>{detail ?? `${rating.reviewCount} ${en ? "reviews" : "avis"}`}</span>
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
 * `visuel` remplace la photo (carte cadeau dessinée).
 * `cadre` règle la hauteur sur téléphone et le cadrage (classes Tailwind entières).
 */
export function Hero({ photo, alt, cadre = "h-[330px] object-center", titre, intro, children, pied, haut, id, visuel, zoom = "absolute inset-0", largeurMobile = "100vw" }) {
  const [hauteur, position] = decoupe(cadre);
  return (
    <>
      {haut}
      <section id={id} className="md:py-10 lg:py-14">
        <div className="mx-auto grid w-full max-w-[1120px] md:grid-cols-2 md:items-center md:gap-10 md:px-8 lg:gap-16 xl:px-0">
          {photo && (
            <div className={`relative w-full overflow-hidden ${hauteur} md:order-2 md:h-[440px] md:rounded-2xl lg:h-[520px]`}>
              <div className={zoom}>
                <Image src={photo} alt={alt} fill priority sizes={`(min-width: 1184px) 528px, (min-width: 768px) 46vw, ${largeurMobile}`} className={`object-cover ${position}`} />
              </div>
            </div>
          )}
          {visuel}
          <div className={`flex flex-col gap-4 px-5 pb-10 pt-7 md:px-0 md:py-0 lg:gap-6 ${photo || visuel ? "" : "md:col-span-2 md:max-w-[760px]"}`}>
            <h1 className="text-brun">{nb(titre)}</h1>
            {intro && <P className="!leading-[1.55]">{intro}</P>}
            {children}
            {pied && <p className="text-center text-[14px] text-discret md:text-left lg:text-[15px]">{pied}</p>}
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
          {titre && <h2>{nb(titre)}</h2>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Deux photos du cabinet côte à côte. photos : [[src, alt], [src, alt]] */
export function DeuxPhotos({ photos }) {
  return (
    <div className="mx-auto grid w-full max-w-[1120px] grid-cols-2 gap-2 md:gap-6 md:px-8 xl:px-0">
      {photos.map(([src, alt]) => (
        <div key={src} className="relative h-[210px] overflow-hidden md:h-[340px] md:rounded-2xl lg:h-[440px]">
          <Image src={src} alt={alt} fill sizes="(min-width: 1184px) 548px, 50vw" className="object-cover" />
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

const PRIX_OSTEO = {
  fr: [["Consultation adulte", null, "adult"], ["Nourrisson et enfant", "jusqu'à 12 ans", "child"], ["Maman + bébé", "offre post-accouchement", "postnatal"], ["Dimanche et jours fériés", null, "sunday"]],
  en: [["Adult consultation", null, "adult"], ["Infant and child", "up to age 12", "child"], ["Mother + baby", "postnatal offer", "postnatal"], ["Sundays and public holidays", null, "sunday"]],
};
/** Tarifs d'ostéopathie d'un cabinet (identiques aux deux adresses). cles : pour n'en garder que certains. */
export const prixOsteo = ({ cabinet = "paris15", lang = "fr", cles } = {}) =>
  PRIX_OSTEO[lang]
    .filter(([, , cle]) => !cles || cles.includes(cle))
    .map(([label, detail, cle]) => ({ label, detail, prix: CLINICS[cabinet].prices[cle] }));

/** Étapes numérotées : [[titre, texte], …] */
export function Steps({ etapes }) {
  return (
    <ol className={`grid gap-[22px] md:grid-cols-2 md:gap-8 ${etapes.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:gap-10`}>
      {etapes.map(([titre, texte], i) => (
        <li key={titre} className="flex gap-[18px] lg:flex-col lg:gap-3">
          <span aria-hidden="true" className="w-[30px] shrink-0 font-titres text-[34px] leading-none text-accent lg:text-[44px]">{i + 1}</span>
          <div className="flex flex-col gap-0.5 lg:gap-1.5">
            <h3>{nb(titre)}</h3>
            <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(texte)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Liens en lignes, toute la ligne est cliquable : [[titre, texte, href], …] */
export function LinkRows({ liens, filet = "sable", colonnes = false }) {
  return (
    <ul className={`border-t ${FILETS[filet]} ${colonnes ? "lg:grid lg:grid-cols-2 lg:gap-x-16 lg:border-t-0" : ""}`}>
      {liens.map(([titre, texte, href]) => (
        <li key={href} className={`border-b ${FILETS[filet]}`}>
          <Link href={href} className="group flex min-h-[60px] items-center justify-between gap-4 py-3.5 lg:py-5">
            <span className="flex flex-col gap-0.5">
              <span className="text-[18px] font-semibold leading-[1.35] text-brun decoration-1 underline-offset-4 group-hover:underline lg:text-[20px]">{nb(titre)}</span>
              {texte && <span className="text-[15px] leading-[1.45] text-texte lg:text-[16px]">{nb(texte)}</span>}
            </span>
            <span className="transition-transform group-hover:translate-x-1"><Chevron /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Titres + textes séparés par un filet : [[titre, texte, id?], …] */
export function InfoRows({ lignes, filet = "sable", colonnes = false }) {
  return (
    <div className={colonnes ? "lg:grid lg:grid-cols-2 lg:gap-x-16" : ""}>
      {lignes.map(([titre, texte, id]) => (
        <div
          key={titre}
          id={id}
          className={`flex flex-col gap-1 border-b py-[18px] ${FILETS[filet]} ${colonnes ? "first:pt-0 last:border-0 lg:!border-b lg:!pt-[18px]" : "first:pt-0 last:border-0 last:pb-0"}`}
        >
          <h3>{nb(titre)}</h3>
          <p className="max-w-[65ch] text-[16px] leading-[1.55] lg:text-[17px]">{nb(texte)}</p>
        </div>
      ))}
    </div>
  );
}

/** Deux colonnes « repère / texte » séparées par un filet : [[repère, texte], …] */
export function Paires({ lignes, filet = "bleu" }) {
  return (
    <dl>
      {lignes.map(([repere, texte]) => (
        <div key={repere} className={`grid grid-cols-[116px_minmax(0,1fr)] gap-x-4 border-b py-4 text-[16px] leading-normal last:border-0 md:grid-cols-[200px_minmax(0,1fr)] lg:text-[17px] ${FILETS[filet]}`}>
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

/** Extrait coupé à la fin d'une phrase ou d'un mot, terminé par « … ». */
const extrait = (texte, fin) => {
  if (!fin) return texte;
  const i = texte.indexOf(fin);
  return i < 0 ? texte : `${texte.slice(0, i + fin.length).replace(/[\s.,;]+$/, "")} …`;
};

/**
 * Avis sur fond sombre. avis : [[prénom, cabinet, finDeLExtrait?], …] ; le texte vient
 * mot pour mot de src/data/googleReviews.js.
 */
export function Reviews({ id, titre, rating = GLOBAL, avis, lang = "fr", ville = false, drainage = false }) {
  const en = lang === "en";
  const liste = avis.map(([author, cabinet, fin]) => {
    const r = GOOGLE_REVIEWS.find((x) => x.author === author && x.cabinet === cabinet);
    if (!r) throw new Error(`Avis introuvable : ${author} (${cabinet})`);
    return { ...r, texte: extrait(r.text, fin) };
  });
  const cols = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3" }[Math.min(3, liste.length)];
  return (
    <section id={id} className={`${TONS.sombre} py-11 md:py-16 lg:py-[88px]`}>
      <div className={`${WRAP} flex flex-col gap-[26px] lg:gap-12`}>
        <div className="flex items-end justify-between gap-4">
          <h2 className="!text-offwhite">{titre ?? (en ? `${rating.reviewCount} Google reviews` : `${rating.reviewCount} avis Google`)}</h2>
          <p className="whitespace-nowrap font-titres text-[44px] leading-none text-dore lg:text-[64px]">{note(rating.ratingValue, lang)}/5</p>
        </div>
        <div className={`grid gap-6 lg:gap-12 ${cols}`}>
          {liste.map((r) => (
            <figure key={r.id} data-review={r.id} className="flex flex-col gap-2 border-t border-[#655143] pt-6 first:border-0 first:pt-0 md:!border-t md:!pt-6">
              <blockquote lang="fr" className="max-w-[65ch] text-[18px] leading-normal text-offwhite">«{"\u00a0"}{nb(r.texte)}{"\u00a0"}»</blockquote>
              <figcaption className="text-[14px] text-[#D9C4AF]">
                {r.author}, {en ? reviewDateEn(r.date) : r.date}
                {ville && ` – ${CLINICS[r.cabinet].label}`}
                {en && <span className="block italic">Original review in French</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        {drainage && (
          <p className="text-[14px] leading-normal text-[#D9C4AF]">
            {en ? "Reviews from osteopathy patients." : "Avis de patients venus en ostéopathie."}
          </p>
        )}
        <TextLink href={en ? "/en/temoignages" : "/temoignages"} className="!text-dore hover:!text-offwhite">
          {en ? "Read more reviews" : "Lire plus d'avis"}
        </TextLink>
      </div>
    </section>
  );
}

/* ---------- Blocs récurrents ---------- */

export function GiftBlock({ lang = "fr", placement = "bloc_drainage", colle = true }) {
  const en = lang === "en";
  return (
    <div className={`${WRAP} pb-11 lg:pb-[88px] ${colle ? "" : "pt-11 lg:pt-[88px]"}`}>
      <aside className="flex flex-col gap-2.5 rounded-2xl bg-sable px-[22px] py-[26px] md:flex-row md:items-center md:justify-between md:gap-10 md:p-10 lg:px-14">
        <div className="flex flex-col gap-2.5">
          <h2 className="!text-[26px] lg:!text-[34px]">{en ? "Give a Renata França drainage session" : "Offrez un drainage Renata França"}</h2>
          <p className="max-w-[60ch] text-[16px] leading-[1.55] lg:text-[17px]">
            {en
              ? "A single session or a course of 5, as a gift card sent by email. Valid for 12 months."
              : "Une séance ou une cure de 5 séances, en carte cadeau envoyée par e-mail. Valable 12 mois."}
          </p>
        </div>
        <GiftCardLink
          href={en ? "/en/carte-cadeau" : "/carte-cadeau"}
          placement={placement}
          className="inline-flex min-h-[44px] shrink-0 items-center self-start text-[16px] font-semibold text-lien underline underline-offset-4 hover:text-brun md:self-center md:rounded-xl md:border-[1.5px] md:border-lien md:px-7 md:py-3 md:no-underline md:hover:bg-lien md:hover:text-white"
        >
          {en ? "Give a drainage session" : "Offrir un drainage"}
        </GiftCardLink>
      </aside>
    </div>
  );
}

/** Choix du cabinet pour le drainage : adresse, prix et lien vers la page du cabinet. */
export function CabinetCards({ lang = "fr" }) {
  const en = lang === "en";
  const cartes = [
    ["paris15", en ? "28 rue Letellier, metro Commerce" : "28 rue Letellier, métro Commerce"],
    ["sevres", en ? "104 Grande Rue, bus 426 and 171" : "104 Grande Rue, bus 426 et 171"],
  ];
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {cartes.map(([cle, acces]) => (
        <li key={cle}>
          <Link href={`${en ? "/en" : ""}/drainage/${cle}`} className="group flex items-center justify-between gap-3.5 rounded-2xl bg-offwhite p-5 lg:p-8">
            <span className="flex flex-col gap-0.5">
              <span className="font-titres text-[24px] leading-[1.2] text-brun decoration-1 underline-offset-4 group-hover:underline lg:text-[30px]">{CLINICS[cle].label}</span>
              <span className="text-[15px] lg:text-[17px]">{acces}</span>
            </span>
            <span className="flex items-center gap-3">
              <span className="whitespace-nowrap font-titres text-[26px] leading-none text-brun lg:text-[34px]">{euros(CLINICS[cle].prices.drainage, lang)}</span>
              <Chevron />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const Question = ({ source, lang = "fr" }) => (
  <p className="text-[16px]">
    {lang === "en" ? "Any questions? " : "Une question ? "}
    <PhoneCallLink source={source} className="inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold text-lien underline underline-offset-4 hover:text-brun">
      {lang === "en" ? `+33 ${PHONE.slice(1)}` : PHONE}
    </PhoneCallLink>
  </p>
);

/** Résumé « En bref », en bas de page. */
export const EnBref = ({ children, lang = "fr" }) => (
  <div className={`${WRAP} pb-8 lg:pb-12`}>
    <p className="max-w-[75ch] text-[15px] leading-[1.55] lg:text-[16px]">
      <strong className="text-brun">{lang === "en" ? "In short:" : "En bref :"}</strong> {children}
    </p>
  </div>
);

const MENTIONS = {
  osteo: {
    fr: "L'ostéopathie ne remplace pas un avis médical. En cas de symptôme inhabituel, de fièvre ou de douleur intense, consultez d'abord votre médecin.",
    en: "Osteopathy does not replace medical advice. If you have unusual symptoms, a fever or intense pain, see your doctor first.",
  },
  drainage: {
    fr: "Le drainage Renata França est une pratique de bien-être, différente du drainage lymphatique médical. Ce contenu ne remplace pas un avis médical.",
    en: "Renata França drainage is a wellbeing practice, different from medical lymphatic drainage. This content does not replace medical advice.",
  },
};
export const Mention = ({ type, lang = "fr", nu = false }) =>
  nu ? <Petit>{MENTIONS[type][lang]}</Petit> : (
    <div className={`${WRAP} pb-9 lg:pb-14`}><Petit>{MENTIONS[type][lang]}</Petit></div>
  );

export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);
